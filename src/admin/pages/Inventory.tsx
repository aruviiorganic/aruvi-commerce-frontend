import { useMemo, useState } from "react";
import {
  Package,
  BadgeCheck,
  TriangleAlert,
  CircleOff,
  Search,
} from "lucide-react";

import StatCard from "../components/StatCard";
import InventoryTable from "../components/InventoryTable";
import InventoryHistoryDrawer from "../components/InventoryHistoryDrawer";
import AdjustStockDrawer from "../components/AdjustStockDrawer";

import { useInventory } from "../hooks/useInventory";

import type { Inventory as InventoryType } from "../types/inventory";

const Inventory = () => {
  const {
    inventory,
    loading,
    history,
    fetchHistory,
    fetchInventory,
  } = useInventory();

  const [selectedProduct, setSelectedProduct] =
    useState<InventoryType>();

  const [historyOpen, setHistoryOpen] =
    useState(false);

  const [adjustOpen, setAdjustOpen] =
    useState(false);

  const [search, setSearch] =
    useState("");

  const filteredInventory = useMemo(() => {

    return inventory.filter((product) =>
      product.productName
        .toLowerCase()
        .includes(search.toLowerCase())
    );

  }, [inventory, search]);

  const totalProducts = inventory.length;

  const healthyProducts =
    inventory.filter(
      (p) => p.status === "HEALTHY"
    ).length;

  const lowStockProducts =
    inventory.filter(
      (p) => p.status === "LOW_STOCK"
    ).length;

  const outOfStockProducts =
    inventory.filter(
      (p) => p.status === "OUT_OF_STOCK"
    ).length;

  return (
    <div>

      <div className="mb-8 flex items-center justify-between">

        <div>

          <h1 className="text-4xl font-bold">

            Inventory

          </h1>

          <p className="mt-2 text-gray-500">

            Manage stock and inventory

          </p>

        </div>

      </div>

      <div className="mb-8 grid gap-5 md:grid-cols-4">

        <StatCard
          title="Products"
          value={totalProducts}
          icon={<Package className="h-6 w-6" />}
        />

        <StatCard
          title="Healthy"
          value={healthyProducts}
          icon={<BadgeCheck className="h-6 w-6 text-green-600" />}
        />

        <StatCard
          title="Low Stock"
          value={lowStockProducts}
          icon={<TriangleAlert className="h-6 w-6 text-yellow-600" />}
        />

        <StatCard
          title="Out Of Stock"
          value={outOfStockProducts}
          icon={<CircleOff className="h-6 w-6 text-red-600" />}
        />

      </div>

      <div className="relative mb-8 max-w-md">

        <Search className="absolute left-3 top-3.5 h-4 w-4 text-gray-400" />

        <input
          value={search}
          onChange={(e) =>
            setSearch(e.target.value)
          }
          placeholder="Search products..."
          className="w-full rounded-xl border py-3 pl-10 pr-4 outline-none focus:border-green-700"
        />

      </div>

      <InventoryTable
        inventory={filteredInventory}
        loading={loading}
        onAdjust={(product) => {

          setSelectedProduct(product);

          setAdjustOpen(true);

        }}
        onHistory={async (product) => {

          setSelectedProduct(product);

          await fetchHistory();

          setHistoryOpen(true);

        }}
      />

      <AdjustStockDrawer
        open={adjustOpen}
        onClose={() =>
          setAdjustOpen(false)
        }
        product={selectedProduct}
        onSuccess={fetchInventory}
      />

      <InventoryHistoryDrawer
        open={historyOpen}
        onClose={() =>
          setHistoryOpen(false)
        }
        product={selectedProduct}
        history={history}
      />

    </div>
  );
};

export default Inventory;