export interface ProductDimensions {
  width: number;
  height: number;
  depth: number;
}

/**
 * The shape returned by the listing endpoints when the card-level `select`
 * fields are requested. Keeping listing and detail types separate means the
 * UI never pretends to have a field the endpoint did not send.
 */
export interface ProductSummary {
  id: number;
  title: string;
  price: number;
  thumbnail: string;
  discountPercentage: number;
  rating: number;
  category: string;
  brand?: string;
  stock?: number;
}

export interface Product extends ProductSummary {
  description: string;
  images: string[];
  tags?: string[];
  sku?: string;
  weight?: number;
  dimensions?: ProductDimensions;
  warrantyInformation?: string;
  shippingInformation?: string;
  returnPolicy?: string;
  availabilityStatus?: string;
  minimumOrderQuantity?: number;
}

export interface ProductListResponse {
  products: ProductSummary[];
  total: number;
  skip: number;
  limit: number;
}

export type ProductSort =
  | 'featured'
  | 'price-asc'
  | 'price-desc'
  | 'rating-desc'
  | 'discount-desc'
  | 'title-asc';

export interface ProductListQuery {
  page: number;
  pageSize: number;
  sort: ProductSort;
  category?: string;
  query?: string;
}
