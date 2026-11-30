import { keepPreviousData, useQuery } from '@tanstack/react-query';

import { ApiError } from '@/api/client';
import { queryKeys } from '@/constants/queryKeys';
import {
  getProductById,
  getProductList,
  getRelatedProducts,
  searchProducts,
} from '@/services/products.service';
import type { ProductListQuery } from '@/types';

interface UseProductsOptions {
  enabled?: boolean;
}

export function useProducts(
  query: ProductListQuery,
  { enabled = true }: UseProductsOptions = {},
) {
  return useQuery({
    queryKey: queryKeys.products(query),
    queryFn: ({ signal }) => getProductList({ ...query, signal }),
    placeholderData: keepPreviousData,
    staleTime: 60_000,
    enabled,
  });
}

export function useProduct(productId: number) {
  return useQuery({
    queryKey: queryKeys.product(productId),
    queryFn: ({ signal }) => getProductById(productId, signal),
    enabled: Number.isInteger(productId) && productId > 0,
    staleTime: 5 * 60_000,
    retry: (failureCount, error) => {
      if (error instanceof ApiError && error.status === 404) {
        return false;
      }

      return failureCount < 2;
    },
  });
}

export function useRelatedProducts(
  category: string | undefined,
  excludeProductId: number,
) {
  return useQuery({
    queryKey: queryKeys.relatedProducts(category ?? '', excludeProductId),
    queryFn: ({ signal }) =>
      getRelatedProducts(category ?? '', excludeProductId, 4, signal),
    enabled: Boolean(category),
    staleTime: 5 * 60_000,
  });
}

export function useSearchSuggestions(term: string) {
  const normalizedTerm = term.trim();

  return useQuery({
    queryKey: queryKeys.searchSuggestions(normalizedTerm),
    queryFn: ({ signal }) => searchProducts(normalizedTerm, 5, signal),
    enabled: normalizedTerm.length >= 2,
    staleTime: 30_000,
    placeholderData: keepPreviousData,
  });
}
