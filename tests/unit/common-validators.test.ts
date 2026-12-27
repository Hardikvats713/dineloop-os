import { describe, expect, it } from "vitest";
import {
  emailSchema,
  optionalIndianPhoneSchema,
  optionalGstinSchema,
} from "@/lib/validators/common";

describe("common validators", () => {
  it("validates and lowercases email addresses", () => {
    const ok = emailSchema.safeParse("Owner@DineInFlow.COM");
    expect(ok.success).toBe(true);
    if (ok.success) expect(ok.data).toBe("owner@dineinflow.com");

    expect(emailSchema.safeParse("not-an-email").success).toBe(false);
    expect(emailSchema.safeParse("abc@").success).toBe(false);
  });

  it("validates optional Indian mobile numbers", () => {
    expect(optionalIndianPhoneSchema.safeParse("").success).toBe(true);
    const ok = optionalIndianPhoneSchema.safeParse("9876543210");
    expect(ok.success).toBe(true);
    if (ok.success) expect(ok.data).toBe("+919876543210");

    expect(optionalIndianPhoneSchema.safeParse("12345").success).toBe(false);
    expect(optionalIndianPhoneSchema.safeParse("5555555555").success).toBe(false);
    expect(optionalIndianPhoneSchema.safeParse("abcdefghij").success).toBe(false);
  });

  it("validates optional 15-character Indian GSTIN", () => {
    expect(optionalGstinSchema.safeParse("").success).toBe(true);
    expect(optionalGstinSchema.safeParse("22AAAAA0000A1Z5").success).toBe(true);
    expect(optionalGstinSchema.safeParse("INVALIDGST").success).toBe(false);
  });
});
