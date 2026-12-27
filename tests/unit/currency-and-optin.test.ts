import { describe, expect, it } from "vitest";
import { formatPaiseToInr } from "@/lib/currency";
import { optInSchema } from "@/lib/validators/opt-in";

describe("formatPaiseToInr", () => {
  it("formats whole rupees without decimals", () => {
    expect(formatPaiseToInr(24000)).toBe("₹240");
  });

  it("formats fractional rupees with paise", () => {
    expect(formatPaiseToInr(24950)).toBe("₹249.50");
  });
});

describe("optInSchema edge cases", () => {
  it("rejects opt-in without WhatsApp consent", () => {
    const parsed = optInSchema.safeParse({
      restaurantSlug: "brew-house-cafe",
      name: "Aarav",
      phone: "9876543210",
      optedIn: false,
    });
    expect(parsed.success).toBe(false);
  });

  it("rejects malformed date of birth", () => {
    const parsed = optInSchema.safeParse({
      restaurantSlug: "brew-house-cafe",
      name: "Aarav",
      phone: "9876543210",
      dob: "14-05-1999",
      optedIn: true,
    });
    expect(parsed.success).toBe(false);
  });
});
