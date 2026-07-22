export function formatPrice(value: number, currency: string): string {
  const formatted = new Intl.NumberFormat("pt-BR", {
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  }).format(value);
  return `${currency} ${formatted}`;
}
