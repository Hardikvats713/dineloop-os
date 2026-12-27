import { describe, expect, it } from "vitest";
import { hasRole } from "@/server/auth";

describe("hasRole RBAC guard", () => {
  it("allows any authenticated role when no restriction is passed", () => {
    expect(hasRole("STAFF")).toBe(true);
    expect(hasRole("MANAGER", [])).toBe(true);
  });

  it("blocks STAFF from OWNER/MANAGER panels", () => {
    expect(hasRole("STAFF", ["OWNER", "MANAGER"])).toBe(false);
    expect(hasRole("MANAGER", ["OWNER", "MANAGER"])).toBe(true);
    expect(hasRole("OWNER", ["OWNER", "MANAGER"])).toBe(true);
  });

  it("restricts staff management strictly to OWNER", () => {
    expect(hasRole("OWNER", ["OWNER"])).toBe(true);
    expect(hasRole("MANAGER", ["OWNER"])).toBe(false);
    expect(hasRole("STAFF", ["OWNER"])).toBe(false);
  });
});
