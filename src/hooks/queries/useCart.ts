import { useQuery } from '@tanstack/react-query';

import { queryKeys } from '@/constants/queryKeys';
import { DEMO_CART_ID } from '@/constants/app';
import { getCart } from '@/services/carts.service';

export function useServerCart() {
  return useQuery({
    queryKey: queryKeys.cart(DEMO_CART_ID),
    queryFn: ({ signal }) => getCart(DEMO_CART_ID, signal),
    staleTime: Number.POSITIVE_INFINITY,
    retry: 1,
  });
}
