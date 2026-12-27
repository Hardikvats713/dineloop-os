/**
 * Normalizes Indian mobile numbers to E.164 format (+91XXXXXXXXXX).
 * Returns null if the input is not a valid 10-digit Indian mobile number.
 */
export function normalizeIndianPhoneE164(raw: string): string | null {
  const digits = raw.replace(/\D/g, "");

  let tenDigit: string;
  if (digits.length === 10) {
    tenDigit = digits;
  } else if (digits.length === 11 && digits.startsWith("0")) {
    tenDigit = digits.slice(1);
  } else if (digits.length === 12 && digits.startsWith("91")) {
    tenDigit = digits.slice(2);
  } else {
    return null;
  }

  if (!/^[6-9]\d{9}$/.test(tenDigit)) {
    return null;
  }

  return `+91${tenDigit}`;
}
