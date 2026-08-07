export interface OrderItem {
  productId: number;
  productName: string;
  quantity: number;
  price: number;
  total: number;
}

export interface Order {
  orderId: number;
  paymentId: number;
  orderDate: string;
  status: string;
  totalAmount: number;
  items: OrderItem[];
}