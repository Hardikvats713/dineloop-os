import { describe, expect, it } from "vitest";
import { env } from "@/lib/env";
import { getMonthDayInTimezone, isAuthorizedCronRequest } from "@/lib/cron-auth";

describe("isAuthorizedCronRequest", () => {
  it("accepts matching bearer secret and rejects invalid headers", () => {
    expect(isAuthorizedCronRequest(`Bearer ${env.CRON_SECRET}`)).toBe(true);
    expect(isAuthorizedCronRequest("Bearer wrong-secret")).toBe(false);
    expect(isAuthorizedCronRequest(null)).toBe(false);
  });
});

describe("getMonthDayInTimezone", () => {
  it("extracts month and day in Asia/Kolkata", () => {
    // 2026-05-14T20:00:00Z is 2026-05-15T01:30:00+05:30 in IST
    const utcDate = new Date("2026-05-14T20:00:00.000Z");
    expect(getMonthDayInTimezone(utcDate, "Asia/Kolkata")).toEqual({
      month: 5,
      day: 15,
    });
  });
});
