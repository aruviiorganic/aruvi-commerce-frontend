import { useEffect, useState } from "react";
import { getMyOrders } from "@/features/orders/api/orderApi";
import type { OrderResponse } from "@/features/orders/types/order";

const Orders = () => {
  const [orders, setOrders] = useState<OrderResponse[]>([]);

  useEffect(() => {
    getMyOrders().then(setOrders);
  }, []);

  return (
    <div className="container py-8">
      <h1 className="mb-8 text-3xl font-bold">
        My Orders
      </h1>

      {orders.length === 0 ? (
        <p>No orders found.</p>
      ) : (
        <div className="space-y-5">
          {orders.map((order: any) => (
            <div
              key={order.orderId}
              className="rounded-lg border p-5"
            >
              <div className="flex justify-between">
                <span>
                  Order #{order.orderId}
                </span>

                <span>{order.status}</span>
              </div>

              <div className="mt-2">
                ₹{order.totalAmount}
              </div>

              <div className="mt-2 text-sm text-muted-foreground">
                {new Date(order.orderDate).toLocaleString()}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default Orders;