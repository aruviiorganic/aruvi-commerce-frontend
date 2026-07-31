import api from "@/config/axios";
import type { OrderResponse } from "@/features/orders/types/order";

export const placeOrder = async (): Promise<OrderResponse> => {
  const response = await api.post<OrderResponse>("/orders/place");
  return response.data;
};

export const getMyOrders = async (): Promise<OrderResponse[]> => {
  const response = await api.get<OrderResponse[]>("/orders");
  return response.data;
};

export const getOrder = async (
  orderId: number
): Promise<OrderResponse> => {
  const response = await api.get<OrderResponse>(`/orders/${orderId}`);
  return response.data;
};

export const cancelOrder = async (
  orderId: number
): Promise<OrderResponse> => {
  const response = await api.put<OrderResponse>(
    `/orders/${orderId}/cancel`
  );

  return response.data;
};