import crypto from "node:crypto";
import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import { db } from "@/server/db";
import { hashPassword, SESSION_COOKIE_NAME, signSessionToken } from "@/lib/auth";

const registerSchema = z.object({
  restaurantName: z.string().trim().min(2, "Restaurant name is required").max(80),
  ownerName: z.string().trim().min(2, "Your name is required").max(80),
  email: z.string().trim().email("Valid email is required"),
  password: z.string().min(6, "Password must be at least 6 characters").max(80),
  phone: z.string().trim().max(24).optional(),
  address: z.string().trim().max(200).optional(),
  gstNumber: z.string().trim().max(32).optional(),
});

function toSlug(name: string): string {
  const base = name
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 50);
  return base || "restaurant";
}

export async function POST(req: NextRequest) {
  let body: unknown;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ error: "Invalid JSON" }, { status: 400 });
  }

  const parsed = registerSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      { error: "Please check your registration details", details: parsed.error.flatten().fieldErrors },
      { status: 400 },
    );
  }

  const email = parsed.data.email.toLowerCase();
  const existingUser = await db.user.findUnique({ where: { email }, select: { id: true } });
  if (existingUser) {
    return NextResponse.json(
      { error: "An account with this email already exists. Please sign in." },
      { status: 409 },
    );
  }

  const baseSlug = toSlug(parsed.data.restaurantName);
  const slugTaken = await db.restaurant.findUnique({ where: { slug: baseSlug }, select: { id: true } });
  const slug = slugTaken
    ? `${baseSlug}-${crypto.randomBytes(2).toString("hex")}`
    : baseSlug;

  const { user, restaurant } = await db.$transaction(async (tx) => {
    const createdRestaurant = await tx.restaurant.create({
      data: {
        name: parsed.data.restaurantName,
        slug,
        phone: parsed.data.phone || null,
        address: parsed.data.address || null,
        gstNumber: parsed.data.gstNumber || null,
        timezone: "Asia/Kolkata",
        tables: {
          create: [
            { label: "Table 1" },
            { label: "Table 2" },
            { label: "Table 3" },
          ],
        },
      },
      select: { id: true, name: true, slug: true },
    });

    const createdUser = await tx.user.create({
      data: {
        email,
        name: parsed.data.ownerName,
        passwordHash: hashPassword(parsed.data.password),
      },
      select: { id: true },
    });

    await tx.restaurantMember.create({
      data: {
        restaurantId: createdRestaurant.id,
        userId: createdUser.id,
        role: "OWNER",
      },
    });

    return { user: createdUser, restaurant: createdRestaurant };
  });

  const token = signSessionToken({
    userId: user.id,
    restaurantId: restaurant.id,
    role: "OWNER",
  });

  const res = NextResponse.json({ ok: true, restaurant }, { status: 201 });
  res.cookies.set(SESSION_COOKIE_NAME, token, {
    httpOnly: true,
    sameSite: "lax",
    secure: process.env.NODE_ENV === "production",
    path: "/",
    maxAge: 7 * 24 * 3600,
  });

  return res;
}
