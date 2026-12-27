import crypto from "node:crypto";
import type { VerificationChannel } from "@prisma/client";
import { db } from "@/server/db";
import { env } from "@/lib/env";
import { logger } from "@/lib/logger";
import { getWhatsAppProvider } from "@/server/services/whatsapp.service";

const OTP_TTL_MS = 10 * 60 * 1000; // 10 minutes
const MAX_ATTEMPTS = 5;

export function generateOtpCode(): string {
  return String(crypto.randomInt(100000, 1000000));
}

export function hashOtpCode(channel: VerificationChannel, target: string, code: string): string {
  return crypto
    .createHmac("sha256", env.AUTH_SECRET)
    .update(`${channel}:${target}:${code}`)
    .digest("hex");
}

export function isLiveEmailConfigured(): boolean {
  return Boolean(env.RESEND_API_KEY);
}

export function isLivePhoneConfigured(): boolean {
  return env.WHATSAPP_PROVIDER === "meta" && Boolean(env.WHATSAPP_ACCESS_TOKEN && env.WHATSAPP_PHONE_NUMBER_ID);
}

async function sendEmailOtp(to: string, code: string): Promise<"resend" | "mock"> {
  if (!env.RESEND_API_KEY) {
    logger.info({ channel: "EMAIL", target: to }, "Mock email OTP dispatched (set RESEND_API_KEY for real delivery)");
    return "mock";
  }

  const from = env.RESEND_FROM_EMAIL || "DineLoop <onboarding@resend.dev>";
  const res = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: {
      Authorization: `Bearer ${env.RESEND_API_KEY}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      from,
      to: [to],
      subject: `${code} is your DineLoop verification code`,
      text: `Your DineLoop verification code is ${code}. It expires in 10 minutes. Do not share this code with anyone.`,
    }),
  });

  if (!res.ok) {
    const errText = await res.text();
    throw new Error(`Resend email delivery failed (${res.status}): ${errText.slice(0, 160)}`);
  }

  return "resend";
}

async function sendPhoneOtp(toPhoneE164: string, code: string): Promise<"meta" | "mock"> {
  if (!isLivePhoneConfigured()) {
    logger.info({ channel: "PHONE" }, "Mock WhatsApp OTP dispatched (set WHATSAPP_PROVIDER=meta for real delivery)");
    return "mock";
  }

  const wa = getWhatsAppProvider();
  await wa.sendTemplate({
    toPhoneE164,
    templateName: "otp_verification",
    variables: [code],
  });
  return "meta";
}

export async function createAndSendVerificationCode(params: {
  channel: VerificationChannel;
  target: string;
}): Promise<{ delivery: "resend" | "meta" | "mock"; expiresInSeconds: number; devCode?: string }> {
  const code = generateOtpCode();
  const codeHash = hashOtpCode(params.channel, params.target, code);
  const expiresAt = new Date(Date.now() + OTP_TTL_MS);

  await db.verificationCode.create({
    data: {
      channel: params.channel,
      target: params.target,
      codeHash,
      expiresAt,
    },
  });

  const delivery =
    params.channel === "EMAIL"
      ? await sendEmailOtp(params.target, code)
      : await sendPhoneOtp(params.target, code);

  return {
    delivery,
    expiresInSeconds: OTP_TTL_MS / 1000,
    ...(delivery === "mock" && env.NODE_ENV !== "production" ? { devCode: code } : {}),
  };
}

export async function verifyAndConsumeCode(params: {
  channel: VerificationChannel;
  target: string;
  code: string;
}): Promise<{ ok: true } | { ok: false; reason: string }> {
  const record = await db.verificationCode.findFirst({
    where: {
      channel: params.channel,
      target: params.target,
      consumedAt: null,
      expiresAt: { gt: new Date() },
    },
    orderBy: { createdAt: "desc" },
  });

  if (!record) {
    return { ok: false, reason: "Code expired or not found. Please request a new OTP." };
  }

  if (record.attempts >= MAX_ATTEMPTS) {
    return { ok: false, reason: "Too many wrong attempts. Please request a new OTP." };
  }

  const expectedHash = hashOtpCode(params.channel, params.target, params.code.trim());
  const providedBuf = Buffer.from(expectedHash, "hex");
  const storedBuf = Buffer.from(record.codeHash, "hex");
  const matches =
    providedBuf.length === storedBuf.length && crypto.timingSafeEqual(providedBuf, storedBuf);

  if (!matches) {
    await db.verificationCode.update({
      where: { id: record.id },
      data: { attempts: { increment: 1 } },
    });
    return { ok: false, reason: "Invalid verification code." };
  }

  await db.verificationCode.update({
    where: { id: record.id },
    data: { consumedAt: new Date() },
  });

  return { ok: true };
}

/**
 * Checks if a target was successfully verified within the last 30 minutes (used during /register).
 */
export async function wasRecentlyVerified(
  channel: VerificationChannel,
  target: string,
  withinMinutes = 30,
): Promise<boolean> {
  const cutoff = new Date(Date.now() - withinMinutes * 60 * 1000);
  const found = await db.verificationCode.findFirst({
    where: {
      channel,
      target,
      consumedAt: { gte: cutoff },
    },
    select: { id: true },
  });
  return Boolean(found);
}
