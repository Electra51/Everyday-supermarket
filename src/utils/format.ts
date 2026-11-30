const currencyFormatter = new Intl.NumberFormat('en-US', {
  style: 'currency',
  currency: 'USD',
});

export function formatCurrency(value: number): string {
  return currencyFormatter.format(Number.isFinite(value) ? value : 0);
}

export function formatRating(value: number): string {
  return Number.isFinite(value) ? value.toFixed(1) : '—';
}

export function roundCurrency(value: number): number {
  return Math.round(value * 100) / 100;
}
