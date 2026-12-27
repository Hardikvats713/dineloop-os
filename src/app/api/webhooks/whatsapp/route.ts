import crypto from "node:crypto";
import { NextRequest, NextResponse } from "next/server";
import type { MessageStatus, Prisma } from "@prisma/client";
import { env } from "@/lib/env";
import { db } from "@/server/db";
import { logger } from "@/lib/logger";

const STATUS_MAP: Record<string, MessageStatus> = {
  sent: "SENT",
  delivered: "DELIVERED",
  read: "READ",
  failed: "FAILED",
};

function verifyMetaSignature(rawBody: string, signatureHeader: string | null): boolean {
  if (!env.WHATSAPP_APP_SECRET) {
    // Allow unsigned webhooks only outside production when secret isn't configured yet.
    return env.NODE_ENV !== "production";
  }
  if (!signatureHeader || !signatureHeader.startsWith("sha256=")) {
    return false;
  }
  const providedHex = signatureHeader.slice("sha256=".length).trim();
  const expectedHex = crypto
    .createHmac("sha256", env.WHATSAPP_APP_SECRET)
    .update(rawBody, "utf8")
    .digest("hex");

  const providedBuf = Buffer.from(providedHex, "hex");
  const expectedBuf = Buffer.from(expectedHex, "hex");
  if (providedBuf.length !== expectedBuf.length) return false;
  return crypto.timingSafeEqual(providedBuf, expectedBuf);
}

export async function GET(req: NextRequest) {
  const mode = req.nextUrl.searchParams.get("hub.mode");
  const token = req.nextUrl.searchParams.get("hub.verify_token");
  const challenge = req.nextUrl.searchParams.get("hub.challenge");

  if (
    mode === "subscribe" &&
    env.WHATSAPP_WEBHOOK_VERIFY_TOKEN &&
    token === env.WHATSAPP_WEBHOOK_VERIFY_TOKEN &&
    challenge
  ) {
    return new NextResponse(challenge, { status: 200 });
  }

  return NextResponse.json({ error: "Forbidden" }, { status: 403 });
}

interface MetaWebhookPayload {
  entry?: Array<{
    id?: string;
    changes?: Array<{
      value?: {
        statuses?: Array<{
          id?: string;
          status?: string;
          timestamp?: string;
        }>;
        messages?: Array<{
          id?: string;
          from?: string;
          text?: { body?: string };
        }>;
      };
    }>;
  }>;
}

export async function POST(req: NextRequest) {
  const rawBody = await req.text();
  if (!verifyMetaSignature(rawBody, req.headers.get("x-hub-signature-256"))) {
    logger.warn("Rejected WhatsApp webhook with invalid X-Hub-Signature-256");
    return NextResponse.json({ error: "Invalid signature" }, { status: 401 });
  }

  let payload: MetaWebhookPayload;
  try {
    payload = JSON.parse(rawBody) as MetaWebhookPayload;
  } catch {
    return NextResponse.json({ error: "Invalid JSON" }, { status: 400 });
  }

  for (const entry of payload.entry ?? []) {
    for (const change of entry.changes ?? []) {
      const value = change.value;
      if (!value) continue;

      for (const st of value.statuses ?? []) {
        if (!st.id || !st.status) continue;
        const mappedStatus = STATUS_MAP[st.status];
        if (!mappedStatus) continue;

        const eventId = `status:${st.id}:${st.status}`;
        try {
          await db.webhookEvent.create({
            data: {
              provider: "meta_whatsapp",
              externalEventId: eventId,
              payload: st as unknown as Prisma.InputJsonValue,
            },
          });
        } catch {
          // Duplicate webhook delivery; already processed.
          continue;
        }

        await db.messageLog.updateMany({
          where: { providerMessageId: st.id },
          data: { status: mappedStatus },
        });
      }

      for (const msg of value.messages ?? []) {
        if (!msg.id || !msg.from) continue;
        const eventId = `msg:${msg.id}`;
        try {
          await db.webhookEvent.create({
            data: {
              provider: "meta_whatsapp",
              externalEventId: eventId,
              payload: msg as unknown as Prisma.InputJsonValue,
            },
          });
        } catch {
          continue;
        }

        const text = msg.text?.body?.trim().toUpperCase() ?? "";
        if (text === "STOP" || text === "UNSUBSCRIBE") {
          const phoneE164 = msg.from.startsWith("+") ? msg.from : `+${msg.from}`;
          await db.customer.updateMany({
            where: { phoneE164 },
            data: { optedIn: false, optedOutAt: new Date() },
          });
          logger.info({ eventId }, "Processed WhatsApp STOP opt-out");
        }
      }
    }
  }

  return NextResponse.json({ ok: true });
}
