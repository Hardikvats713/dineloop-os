import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import { db } from "@/server/db";
import { getSession } from "@/server/auth";

const configSchema = z.object({
  type: z.enum(["WELCOME", "BIRTHDAY", "WINBACK"]),
  enabled: z.boolean(),
  offerLabel: z.string().trim().min(2, "Offer text is required").max(80),
  validDays: z.number().int().min(1).max(365),
  messageTemplate: z.string().trim().min(10, "Message template is too short").max(600),
});

export async function PUT(req: NextRequest) {
  const session = await getSession();
  if (!session) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }
  if (session.role === "STAFF") {
    return NextResponse.json(
      { error: "Only owners or managers can edit campaign templates" },
      { status: 403 },
    );
  }

  let body: unknown;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ error: "Invalid JSON" }, { status: 400 });
  }

  const parsed = configSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      { error: "Invalid campaign settings", details: parsed.error.flatten().fieldErrors },
      { status: 400 },
    );
  }

  const saved = await db.campaignConfig.upsert({
    where: {
      restaurantId_type: {
        restaurantId: session.restaurantId,
        type: parsed.data.type,
      },
    },
    create: {
      restaurantId: session.restaurantId,
      type: parsed.data.type,
      enabled: parsed.data.enabled,
      offerLabel: parsed.data.offerLabel,
      validDays: parsed.data.validDays,
      messageTemplate: parsed.data.messageTemplate,
    },
    update: {
      enabled: parsed.data.enabled,
      offerLabel: parsed.data.offerLabel,
      validDays: parsed.data.validDays,
      messageTemplate: parsed.data.messageTemplate,
    },
    select: {
      type: true,
      enabled: true,
      offerLabel: true,
      validDays: true,
      messageTemplate: true,
    },
  });

  return NextResponse.json({ ok: true, config: saved });
}
