import { DEFAULT_PAGE_SIZE, isPageSizeOption } from '@/constants/pagination';

export function readPageParam(value: string | null): number {
  if (!value) {
    return 1;
  }

  const parsed = Number.parseInt(value, 10);
  return Number.isFinite(parsed) && parsed > 0 ? parsed : 1;
}

export function readPageSizeParam(value: string | null): number {
  if (!value) {
    return DEFAULT_PAGE_SIZE;
  }

  const parsed = Number.parseInt(value, 10);
  return isPageSizeOption(parsed) ? parsed : DEFAULT_PAGE_SIZE;
}
