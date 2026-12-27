import { describe, expect, it } from "vitest";
import {
  hashPassword,
  verifyPassword,
  signSessionToken,
  verifySessionToken,
} from "@/lib/auth";

describe("password hashing", () => {
  it("verifies a matching password and rejects wrong passwords", () => {
    const hash = hashPassword("brewhouse123");
    expect(verifyPassword("brewhouse123", hash)).toBe(true);
    expect(verifyPassword("wrong-pass", hash)).toBe(false);
  });
});

describe("session tokens", () => {
  it("signs and verifies a valid tenant session token", () => {
    const token = signSessionToken({
      userId: "user_1",
      restaurantId: "rest_1",
      role: "OWNER",
    });
    const decoded = verifySessionToken(token);
    expect(decoded).not.toBeNull();
    expect(decoded?.restaurantId).toBe("rest_1");
    expect(decoded?.role).toBe("OWNER");
  });

  it("rejects tampered tokens", () => {
    const token = signSessionToken({
      userId: "user_1",
      restaurantId: "rest_1",
      role: "OWNER",
    });
    expect(verifySessionToken(`${token}tampered`)).toBeNull();
  });
});
