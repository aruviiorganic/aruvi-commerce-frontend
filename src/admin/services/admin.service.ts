import api from "@/config/axios";
import type { Order } from "../types/order";

export const getOrders = async (): Promise<Order[]> => {
  const response = await api.get("/admin/orders");

  return response.data;
};

export const updateOrderStatus = async (
  orderId: number,
  status: string
) => {
  const response = await api.put(
    `/admin/orders/${orderId}/status`,
    {
      status,
    }
  );

  return response.data;
};