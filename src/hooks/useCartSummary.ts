import { useMemo } from 'react';

import { useCartStore } from '@/store/cart.store';
import type { CartTotals } from '@/types';
import { roundCurrency } from '@/utils/format';
import { getSavings } from '@/utils/product';

export function useCartSummary(): CartTotals {
  const items = useCartStore((state) => state.items);

  return useMemo(() => {
    let itemCount = 0;
    let subtotal = 0;
    let savings = 0;

    for (const item of items) {
      itemCount += item.quantity;
      subtotal += item.price * item.quantity;
      savings += getSavings(item.price, item.discountPercentage) * item.quantity;
    }

    const roundedSubtotal = roundCurrency(subtotal);

    return {
      lineCount: items.length,
      itemCount,
      subtotal: roundedSubtotal,
      savings: roundCurrency(savings),
      total: roundedSubtotal,
    };
  }, [items]);
}
