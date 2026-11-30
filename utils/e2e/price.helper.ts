export function parseCurrency(priceText: string | null): number {
  if (!priceText) return 0;
  return parseFloat(priceText.replace(/[^0-9.]/g, ""));
}
