import type { Order } from "../types/order";
import StatusBadge from "./StatusBadge";

interface Props {
  orders: Order[];
}

const RecentOrdersTable = ({
  orders,
}: Props) => {
  return (
    <div className="mt-10 rounded-2xl border bg-white shadow-sm">

      <div className="border-b p-6">

        <h2 className="text-xl font-bold">
          Recent Orders
        </h2>

      </div>

      <table className="w-full">

        <thead>

          <tr className="border-b bg-gray-50 text-left">

            <th className="p-4">
              Order
            </th>

            <th className="p-4">
              Date
            </th>

            <th className="p-4">
              Status
            </th>

            <th className="p-4 text-right">
              Amount
            </th>

          </tr>

        </thead>

        <tbody>

          {orders.map((order) => (

            <tr
              key={order.orderId}
              className="border-b hover:bg-gray-50"
            >

              <td className="p-4 font-semibold">
                #{order.orderId}
              </td>

              <td className="p-4">

                {new Date(
                  order.orderDate
                ).toLocaleDateString()}

              </td>

              <td className="p-4">

                <StatusBadge
                  status={order.status}
                />

              </td>

              <td className="p-4 text-right font-semibold">
                ₹{order.totalAmount}
              </td>

            </tr>

          ))}

        </tbody>

      </table>

    </div>
  );
};

export default RecentOrdersTable;