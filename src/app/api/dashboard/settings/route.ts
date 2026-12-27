import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import { db } from "@/server/db";
import { getSession } from "@/server/auth";
import {
  optionalIndianPhoneSchema,
  optionalGstinSchema,
} from "@/lib/validators/common";

const settingsSchema = z.object({
  name: z.string().trim().min(2, "Restaurant name must be at least 2 characters").max(80),
  phone: optionalIndianPhoneSchema,
  address: z.string().trim().max(200).optional(),
  gstNumber: optionalGstinSchema,
  timezone: z.string().trim().min(3).max(60),
  whatsappPhoneId: z.string().trim().max(80).optional(),
});

export async function PATCH(req: NextRequest) {
  const session = await getSession();
  if (!session) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }
  if (session.role === "STAFF") {
    return NextResponse.json({ error: "Only owners or managers can update settings" }, { status: 403 });
  }

  let body: unknown;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ error: "Invalid JSON" }, { status: 400 });
  }

  const parsed = settingsSchema.safeParse(body);
  if (!parsed.success) {
    const firstErr = parsed.error.issues[0]?.message ?? "Invalid settings";
    return NextResponse.json({ error: firstErr }, { status: 400 });
  }

  await db.restaurant.update({
    where: { id: session.restaurantId },
    data: {
      name: parsed.data.name,
      phone: parsed.data.phone || null,
      address: parsed.data.address || null,
      gstNumber: parsed.data.gstNumber || null,
      timezone: parsed.data.timezone,
      whatsappPhoneId: parsed.data.whatsappPhoneId || null,
    },
  });

  return NextResponse.json({ ok: true });
}
