import { useQuery } from '@tanstack/react-query';

import { queryKeys } from '@/constants/queryKeys';
import { getCategoryList } from '@/services/products.service';

export function useCategories() {
  return useQuery({
    queryKey: queryKeys.categories,
    queryFn: ({ signal }) => getCategoryList(signal),
    staleTime: 10 * 60_000,
  });
}
