export interface CartProduct {
  id: number;
  title: string;
  price: number;
  quantity: number;
  total: number;
  discountPercentage: number;
  discountedTotal: number;
  thumbnail: string;
}

export interface Cart {
  id: number;
  products: CartProduct[];
  total: number;
  discountedTotal: number;
  userId: number;
  totalProducts: number;
  totalQuantity: number;
}

export interface UserCartsResponse {
  carts: Cart[];
  total: number;
  skip: number;
  limit: number;
}

/** Client-side cart line. DummyJSON mutations are simulated, so this is the source of truth. */
export interface CartLine {
  id: number;
  title: string;
  price: number;
  quantity: number;
  thumbnail: string;
  discountPercentage: number;
  category?: string;
  brand?: string;
  stock?: number;
}

export interface CartTotals {
  lineCount: number;
  itemCount: number;
  subtotal: number;
  savings: number;
  total: number;
}
