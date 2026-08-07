import {
  Package,
  IndianRupee,
  Clock3,
  CheckCircle2,
} from "lucide-react";

import DashboardCard from "../components/DashboardCard";
import { useOrders } from "../hooks/useOrders";
import RecentOrdersTable from "../components/RecentOrdersTable";

const Dashboard = () => {

  const {
    orders,
    loading,
    error,
  } = useOrders();

  if (loading) {
    return <h1>Loading...</h1>;
  }

  if (error) {
    return <h1>{error}</h1>;
  }

  const totalOrders = orders.length;

  const revenue = orders.reduce(
    (sum, order) => sum + order.totalAmount,
    0
  );

  const pendingOrders = orders.filter(
    (order) => order.status === "PENDING_PAYMENT"
  ).length;

  const deliveredOrders = orders.filter(
    (order) => order.status === "DELIVERED"
  ).length;

  return (
    <div>

      <h1 className="mb-8 text-4xl font-bold">
        Dashboard
      </h1>

      <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-4">

        <DashboardCard
          title="Total Orders"
          value={totalOrders}
          icon={<Package className="h-7 w-7 text-green-700" />}
        />

        <DashboardCard
          title="Revenue"
          value={`₹${revenue.toFixed(2)}`}
          icon={<IndianRupee className="h-7 w-7 text-green-700" />}
        />

        <DashboardCard
          title="Pending"
          value={pendingOrders}
          icon={<Clock3 className="h-7 w-7 text-green-700" />}
        />

        <DashboardCard
          title="Delivered"
          value={deliveredOrders}
          icon={<CheckCircle2 className="h-7 w-7 text-green-700" />}
        />

      </div>
      <RecentOrdersTable
    orders={orders.slice(0, 5)}
/>

    </div>
    
  );
};

export default Dashboard;