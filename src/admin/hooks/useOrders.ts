import { useCallback, useEffect, useState } from "react";
import { getOrders } from "../services/admin.service";
import type { Order } from "../types/order";

export const useOrders = () => {
  const [orders, setOrders] = useState<Order[]>([]);

  const [loading, setLoading] = useState(true);

  const [error, setError] = useState("");

  const fetchOrders = useCallback(async () => {
    try {
      setLoading(true);

      const data = await getOrders();

      setOrders(data);

    } catch {

      setError("Failed to load orders.");

    } finally {

      setLoading(false);

    }
  }, []);

  useEffect(() => {
    fetchOrders();
  }, [fetchOrders]);

  return {
    orders,
    loading,
    error,
    fetchOrders,
  };
};