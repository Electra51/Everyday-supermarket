import { apiRequest } from '@/api/client';
import { DEMO_CART_ID, DEMO_USER_ID } from '@/constants/app';
import type { Cart, UserCartsResponse } from '@/types';

export function getCart(
  cartId = DEMO_CART_ID,
  signal?: AbortSignal,
): Promise<Cart> {
  return apiRequest<Cart>(`/carts/${cartId}`, { signal });
}

/**
 * DummyJSON simulates cart mutations: the response looks like a real cart, but
 * nothing is persisted server-side. The client store updates from this response
 * and remains the source of truth for the session.
 */
export function addToCart(productId: number, quantity = 1): Promise<Cart> {
  return apiRequest<Cart>('/carts/add', {
    method: 'POST',
    body: {
      userId: DEMO_USER_ID,
      products: [{ id: productId, quantity }],
    },
  });
}

/** User-scoped carts stay available as part of the DummyJSON cart surface. */
export function getCartsByUser(
  userId: number,
  signal?: AbortSignal,
): Promise<UserCartsResponse> {
  return apiRequest<UserCartsResponse>(`/carts/user/${userId}`, { signal });
}
