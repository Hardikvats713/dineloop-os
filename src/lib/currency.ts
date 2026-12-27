/**
 * Formats integer paise (e.g., 24000) into Indian Rupee display (e.g., "₹240").
 */
export function formatPaiseToInr(pricePaise: number): string {
  const rupees = pricePaise / 100;
  return new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: rupees % 1 === 0 ? 0 : 2,
  }).format(rupees);
}
