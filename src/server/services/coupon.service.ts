import crypto from "node:crypto";
import type { CouponType } from "@prisma/client";
import { db } from "@/server/db";

const CODE_ALPHABET = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";

const PREFIX_BY_TYPE: Record<CouponType, string> = {
  WELCOME: "WLCM",
  BIRTHDAY: "BDAY",
  WINBACK: "MISS",
  MANUAL: "PROMO",
};

/**
 * Generates an unambiguous, human-readable coupon code (e.g., BDAY-7X9K2M).
 */
export function generateCouponCode(type: CouponType): string {
  const bytes = crypto.randomBytes(6);
  let suffix = "";
  for (const byte of bytes) {
    suffix += CODE_ALPHABET[byte % CODE_ALPHABET.length];
  }
  return `${PREFIX_BY_TYPE[type]}-${suffix}`;
}

/**
 * Atomically redeems an active, unredeemed coupon for a specific restaurant.
 * Prevents double-redemption under concurrent staff requests.
 */
export async function redeemCouponAtomically(params: {
  restaurantId: string;
  code: string;
  redeemedByUserId: string;
}) {
  const normalizedCode = params.code.trim().toUpperCase();

  const updated = await db.coupon.updateMany({
    where: {
      restaurantId: params.restaurantId,
      code: normalizedCode,
      redeemedAt: null,
      expiresAt: { gt: new Date() },
    },
    data: {
      redeemedAt: new Date(),
      redeemedByUserId: params.redeemedByUserId,
    },
  });

  if (updated.count === 0) {
    return { ok: false as const, reason: "Coupon is invalid, expired, or already redeemed" };
  }

  return { ok: true as const, code: normalizedCode };
}
