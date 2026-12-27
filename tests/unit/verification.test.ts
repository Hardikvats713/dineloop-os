import { describe, expect, it } from "vitest";
import { generateOtpCode, hashOtpCode } from "@/server/services/verification.service";

describe("OTP verification helpers", () => {
  it("generates a 6-digit numeric OTP code", () => {
    const code = generateOtpCode();
    expect(code).toMatch(/^\d{6}$/);
  });

  it("hashes OTP deterministically per channel and target", () => {
    const h1 = hashOtpCode("EMAIL", "owner@dineinflow.com", "123456");
    const h2 = hashOtpCode("EMAIL", "owner@dineinflow.com", "123456");
    const h3 = hashOtpCode("PHONE", "owner@dineinflow.com", "123456");
    const h4 = hashOtpCode("EMAIL", "owner@dineinflow.com", "654321");

    expect(h1).toBe(h2);
    expect(h1).not.toBe(h3);
    expect(h1).not.toBe(h4);
  });
});
