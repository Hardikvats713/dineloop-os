import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import { getSession } from "@/server/auth";
import { redeemCouponAtomically } from "@/server/services/coupon.service";

const redeemSchema = z.object({
  code: z.string().trim().min(4).max(32),
});

export async function POST(req: NextRequest) {
  const session = await getSession();
  if (!session) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  let body: unknown;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ error: "Invalid JSON" }, { status: 400 });
  }

  const parsed = redeemSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json({ error: "Enter a valid coupon code" }, { status: 400 });
  }

  const result = await redeemCouponAtomically({
    restaurantId: session.restaurantId,
    code: parsed.data.code,
    redeemedByUserId: session.userId,
  });

  if (!result.ok) {
    return NextResponse.json({ error: result.reason }, { status: 400 });
  }

  return NextResponse.json({ ok: true, code: result.code });
}
