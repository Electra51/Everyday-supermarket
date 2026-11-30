import { useMemo } from 'react';

import { buildNavigationGroups } from '@/utils/category';

import { useCategories } from './queries/useCategories';

export function useNavigationGroups() {
  const categoriesQuery = useCategories();

  const groups = useMemo(
    () => buildNavigationGroups(categoriesQuery.data ?? []),
    [categoriesQuery.data],
  );

  return {
    groups,
    isLoading: categoriesQuery.isPending,
    isError: categoriesQuery.isError,
    refetch: categoriesQuery.refetch,
  };
}
