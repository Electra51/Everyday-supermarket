import { useMutation } from '@tanstack/react-query';
import { useCallback } from 'react';

import { useToast } from '@/components/common/ToastProvider';
import { addToCart } from '@/services/carts.service';
import { useCartStore, type AddLineInput } from '@/store/cart.store';

interface AddToCartVariables {
  product: AddLineInput;
  quantity: number;
}

export function useAddToCart() {
  const { showToast } = useToast();
  const addItem = useCartStore((state) => state.addItem);

  const mutation = useMutation({
    mutationFn: ({ product, quantity }: AddToCartVariables) =>
      addToCart(product.id, quantity),
  });

  const add = useCallback(
    async (product: AddLineInput, quantity = 1): Promise<boolean> => {
      try {
        await mutation.mutateAsync({ product, quantity });
        addItem(product, quantity);
        showToast(`${product.title} added to your cart`);
        return true;
      } catch (error) {
        showToast(
          error instanceof Error
            ? error.message
            : 'Unable to add this item. Please try again.',
          'error',
        );
        return false;
      }
    },
    [addItem, mutation, showToast],
  );

  const isAdding = useCallback(
    (productId: number) =>
      mutation.isPending && mutation.variables?.product.id === productId,
    [mutation.isPending, mutation.variables],
  );

  return { add, isAdding };
}
