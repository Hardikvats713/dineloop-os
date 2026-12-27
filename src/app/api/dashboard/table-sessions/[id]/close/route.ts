import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import { db } from "@/server/db";
import { getSession } from "@/server/auth";

const closeSchema = z
  .object({
    paymentMethod: z.enum(["CASH", "UPI", "CARD"]).default("UPI"),
  })
  .optional();

export async function POST(
  req: NextRequest,
  context: { params: Promise<{ id: string }> },
) {
  const session = await getSession();
  if (!session) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  let paymentMethod: "CASH" | "UPI" | "CARD" = "UPI";
  try {
    const raw = await req.json();
    const parsed = closeSchema.safeParse(raw);
    if (parsed.success && parsed.data) {
      paymentMethod = parsed.data.paymentMethod;
    }
  } catch {
    // Optional body
  }

  const { id } = await context.params;
  const updated = await db.$transaction(async (tx) => {
    const res = await tx.tableSession.updateMany({
      where: { id, restaurantId: session.restaurantId, status: "OPEN" },
      data: { status: "CLOSED", paymentMethod, closedAt: new Date() },
    });
    if (res.count === 0) return 0;

    await tx.order.updateMany({
      where: { tableSessionId: id, paymentMethod: "UNPAID" },
      data: { paymentMethod },
    });
    return res.count;
  });

  if (updated === 0) {
    return NextResponse.json({ error: "Open table session not found" }, { status: 404 });
  }

  return NextResponse.json({ ok: true });
}
