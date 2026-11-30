import { ApiError, apiRequest, toQueryString } from '@/api/client';
import { DEFAULT_SORT, getSortDefinition } from '@/constants/sorting';
import type {
  Product,
  ProductListQuery,
  ProductListResponse,
  ProductSummary,
} from '@/types';

/** Card-level fields only, keeping listing responses small. */
const LIST_SELECT =
  'id,title,thumbnail,price,discountPercentage,rating,category,brand,stock';

export interface GetProductListParams extends ProductListQuery {
  signal?: AbortSignal;
}

/**
 * Single entry point for listings. Pagination is always derived from the
 * requested page and page size — limit/skip are never hardcoded.
 */
export function getProductList({
  page,
  pageSize,
  sort = DEFAULT_SORT,
  category,
  query,
  signal,
}: GetProductListParams): Promise<ProductListResponse> {
  const limit = pageSize;
  const skip = Math.max(0, (page - 1) * pageSize);
  const sortDefinition = getSortDefinition(sort);

  const params = {
    limit,
    skip,
    select: LIST_SELECT,
    sortBy: sortDefinition.sortBy,
    order: sortDefinition.order,
  };

  if (query) {
    return apiRequest<ProductListResponse>(
      `/products/search${toQueryString({ ...params, q: query })}`,
      { signal },
    );
  }

  if (category) {
    return apiRequest<ProductListResponse>(
      `/products/category/${encodeURIComponent(category)}${toQueryString(params)}`,
      { signal },
    );
  }

  return apiRequest<ProductListResponse>(`/products${toQueryString(params)}`, {
    signal,
  });
}

export function getProductById(
  productId: number,
  signal?: AbortSignal,
): Promise<Product> {
  if (!Number.isInteger(productId) || productId <= 0) {
    return Promise.reject(new ApiError('Product not found.', 404));
  }

  return apiRequest<Product>(`/products/${productId}`, { signal });
}

export async function getRelatedProducts(
  category: string,
  excludeProductId: number,
  limit = 4,
  signal?: AbortSignal,
): Promise<ProductSummary[]> {
  if (!category) {
    return [];
  }

  const response = await getProductList({
    page: 1,
    pageSize: limit + 1,
    sort: 'rating-desc',
    category,
    signal,
  });

  return response.products
    .filter((product) => product.id !== excludeProductId)
    .slice(0, limit);
}

export function searchProducts(
  term: string,
  limit = 6,
  signal?: AbortSignal,
): Promise<ProductListResponse> {
  const query = term.trim();

  if (!query) {
    return Promise.resolve({ products: [], total: 0, skip: 0, limit });
  }

  return apiRequest<ProductListResponse>(
    `/products/search${toQueryString({
      q: query,
      limit,
      skip: 0,
      select: LIST_SELECT,
    })}`,
    { signal },
  );
}

export async function getCategoryList(signal?: AbortSignal): Promise<string[]> {
  const payload = await apiRequest<unknown>('/products/category-list', { signal });

  if (!Array.isArray(payload)) {
    throw new ApiError('The category list was not in the expected format.', 500);
  }

  return payload.filter((category): category is string => typeof category === 'string');
}
