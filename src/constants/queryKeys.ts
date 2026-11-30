import type { ProductListQuery } from '@/types';

export const queryKeys = {
  products: (query: ProductListQuery) => ['products', 'list', query] as const,
  product: (id: number) => ['products', 'detail', id] as const,
  relatedProducts: (category: string, excludeId: number) =>
    ['products', 'related', category, excludeId] as const,
  searchSuggestions: (term: string) => ['products', 'suggestions', term] as const,
  categories: ['categories'] as const,
  cart: (userId: number) => ['cart', userId] as const,
  cartsByUser: (userId: number) => ['carts', 'user', userId] as const,
};
