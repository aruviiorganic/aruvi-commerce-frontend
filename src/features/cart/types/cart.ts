export interface CartItem {
  productId: number;
  productName: string;
  quantity: number;
  price: number;
  total: number;
  imageUrl?: string;
}

export interface CartResponse {
  items: CartItem[];
  grandTotal: number;
}

export interface AddToCartRequest {
  productId: number;
  quantity: number;
}

export interface UpdateCartRequest {
  productId: number;
  quantity: number;
}