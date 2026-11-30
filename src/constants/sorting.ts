import type { ProductSort } from '@/types';

type SortField = 'price' | 'rating' | 'discountPercentage' | 'title';

export interface SortDefinition {
  value: ProductSort;
  label: string;
  sortBy?: SortField;
  order?: 'asc' | 'desc';
}

export const SORT_OPTIONS: readonly SortDefinition[] = [
  { value: 'featured', label: 'Featured' },
  { value: 'price-asc', label: 'Price: low to high', sortBy: 'price', order: 'asc' },
  { value: 'price-desc', label: 'Price: high to low', sortBy: 'price', order: 'desc' },
  { value: 'rating-desc', label: 'Top rated', sortBy: 'rating', order: 'desc' },
  { value: 'discount-desc', label: 'Biggest savings', sortBy: 'discountPercentage', order: 'desc' },
  { value: 'title-asc', label: 'Name: A to Z', sortBy: 'title', order: 'asc' },
];

export const DEFAULT_SORT: ProductSort = 'featured';

export function getSortDefinition(sort: ProductSort): SortDefinition {
  return SORT_OPTIONS.find((option) => option.value === sort) ?? SORT_OPTIONS[0]!;
}

export function parseSortParam(value: string | null): ProductSort {
  const match = SORT_OPTIONS.find((option) => option.value === value);
  return match?.value ?? DEFAULT_SORT;
}
