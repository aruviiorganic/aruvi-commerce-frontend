import { useState } from "react";
import OrderDrawer from "../components/OrderDrawer";
import { useOrders } from "../hooks/useOrders";
import StatusBadge from "../components/StatusBadge";
import { Eye, Search } from "lucide-react";
import type { Order } from "../types/order";

const Orders = () => {
   const {
    orders,
    loading,
    error,
    fetchOrders,
} = useOrders();

    const [selectedOrder, setSelectedOrder] =
        useState<Order | null>(null);

    const [drawerOpen, setDrawerOpen] =
        useState(false);

    const [search, setSearch] = useState("");

    if (loading) return <p>Loading...</p>;

    if (error) return <p>{error}</p>;

    const filteredOrders = orders.filter((order) =>
        order.orderId.toString().includes(search)
    );

    return (
        <div>

            <div className="mb-8 flex items-center justify-between">

                <h1 className="text-4xl font-bold">
                    Orders
                </h1>

            </div>

            <div className="relative mb-6 max-w-sm">

                <Search className="absolute left-3 top-3 h-4 w-4 text-gray-400" />

                <input
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                    placeholder="Search Order ID..."
                    className="w-full rounded-xl border bg-white py-2 pl-10 pr-4 outline-none focus:border-green-600"
                />

            </div>

            <div className="overflow-hidden rounded-2xl border bg-white shadow-sm">

                <table className="w-full">

                    <thead>

                        <tr className="bg-gray-50">

                            <th className="p-4 text-left">Order</th>

                            <th className="p-4 text-left">Date</th>

                            <th className="p-4 text-left">Status</th>

                            <th className="p-4 text-right">Amount</th>

                            <th className="p-4 text-center">Action</th>

                        </tr>

                    </thead>

                    <tbody>

                        {filteredOrders.map((order) => (

                            <tr
                                key={order.orderId}
                                className="border-t hover:bg-gray-50"
                            >

                                <td className="p-4 font-semibold">
                                    #{order.orderId}
                                </td>

                                <td className="p-4">
                                    {new Date(order.orderDate).toLocaleDateString()}
                                </td>

                                <td className="p-4">
                                    <StatusBadge status={order.status} />
                                </td>

                                <td className="p-4 text-right">
                                    ₹{order.totalAmount}
                                </td>

                                <td className="p-4 text-center">

                                    <button
                                        onClick={() => {
                                            setSelectedOrder(order);
                                            setDrawerOpen(true);
                                        }}
                                        className="rounded-lg border p-2 hover:bg-green-50"
                                    >
                                        <Eye className="h-5 w-5 text-green-700" />
                                    </button>

                                </td>

                            </tr>

                        ))}

                    </tbody>

                </table>

                <OrderDrawer
                    open={drawerOpen}
                    order={selectedOrder}
                    onClose={() => setDrawerOpen(false)}
                    onUpdated={fetchOrders}
                />

            </div>

        </div>
    );
};

export default Orders;