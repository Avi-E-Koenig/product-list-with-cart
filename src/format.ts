const usd = new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD' });

/** 6.5 → "$6.50" */
export function formatPrice(amount: number): string {
  return usd.format(amount);
}
