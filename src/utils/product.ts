import { roundCurrency } from './format';

/**
 * DummyJSON's `price` is already the discounted price. The crossed-out price is
 * therefore derived from the current price and the discount percentage rather
 * than adding the discount on top of it.
 */
export function getOriginalPrice(
  price: number,
  discountPercentage?: number,
): number | undefined {
  if (!discountPercentage || discountPercentage <= 0 || discountPercentage >= 100) {
    return undefined;
  }

  const original = price / (1 - discountPercentage / 100);
  return Number.isFinite(original) ? roundCurrency(original) : undefined;
}

export function getSavings(price: number, discountPercentage?: number): number {
  const original = getOriginalPrice(price, discountPercentage);
  return original === undefined ? 0 : roundCurrency(original - price);
}

export type StockTone = 'in-stock' | 'low-stock' | 'out-of-stock';

export interface StockStatus {
  label: string;
  tone: StockTone;
}

export function getStockStatus(stock?: number): StockStatus | null {
  if (stock === undefined) {
    return null;
  }

  if (stock <= 0) {
    return { label: 'Out of stock', tone: 'out-of-stock' };
  }

  if (stock <= 10) {
    return { label: `Only ${stock} left`, tone: 'low-stock' };
  }

  return { label: `In stock · ${stock} available`, tone: 'in-stock' };
}

const MAX_LINE_QUANTITY = 99;

export function getMaxQuantity(stock?: number): number {
  if (stock === undefined) {
    return MAX_LINE_QUANTITY;
  }

  if (stock <= 0) {
    return 1;
  }

  return Math.min(stock, MAX_LINE_QUANTITY);
}
