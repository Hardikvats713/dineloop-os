import { describe, expect, it } from "vitest";
import {
  calculateDiscountPaise,
  calculateGstPaise,
  generateInvoiceNumber,
} from "@/server/services/order.service";

describe("calculateDiscountPaise", () => {
  it("computes 10% for WELCOME, 15% for WINBACK, and 20% for BIRTHDAY", () => {
    expect(calculateDiscountPaise(50000, "WELCOME")).toBe(5000);
    expect(calculateDiscountPaise(50000, "WINBACK")).toBe(7500);
    expect(calculateDiscountPaise(50000, "BIRTHDAY")).toBe(10000);
  });
});

describe("calculateGstPaise & generateInvoiceNumber", () => {
  it("calculates 5% GST on taxable amount", () => {
    expect(calculateGstPaise(20000)).toBe(1000);
    expect(calculateGstPaise(0)).toBe(0);
  });

  it("generates prefixed invoice numbers", () => {
    expect(generateInvoiceNumber()).toMatch(/^INV-\d{6}-[A-Z0-9]{4}$/);
  });
});
