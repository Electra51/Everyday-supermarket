import { useEffect } from 'react';

import { useServerCart } from '@/hooks/queries/useCart';
import { useCartStore } from '@/store/cart.store';

/**
 * Seeds the local cart from `/carts/1` exactly once. The persisted
 * `isInitialized` flag ensures later local changes (or a cleared cart) are not
 * overwritten by the demo server cart on the next visit.
 */
export function CartHydrator(): null {
  const { data, isSuccess } = useServerCart();
  const hydrateFromServer = useCartStore((state) => state.hydrateFromServer);

  useEffect(() => {
    if (isSuccess && data) {
      hydrateFromServer(data.products);
    }
  }, [data, hydrateFromServer, isSuccess]);

  return null;
}
