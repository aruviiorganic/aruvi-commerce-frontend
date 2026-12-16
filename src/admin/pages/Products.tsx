import { useMemo, useState } from "react";
import { Search } from "lucide-react";

import { Button } from "@/components/ui/button";
import ProductDrawer from "../components/ProductDrawer";
import ProductTable from "../components/ProductTable";
import { useAdminProducts } from "../hooks/useAdminProducts";
import type { Product } from "../types/product";
import { toast } from "sonner";
import DeleteDialog from "../components/DeleteDialog";

const Products = () => {

const {
  products,
  loading,
  fetchProducts,
//   createProduct,
  updateProduct,
  deleteProduct,
} = useAdminProducts();

    const [drawerOpen, setDrawerOpen] = useState(false);
    const [selectedProduct, setSelectedProduct] =
        useState<Product | undefined>();

    const [search, setSearch] = useState("");
    const [deleteOpen, setDeleteOpen] = useState(false);

const [deleteLoading, setDeleteLoading] = useState(false);

    const filteredProducts = useMemo(() => {

        return products.filter((product) =>
            product.name
                .toLowerCase()
                .includes(search.toLowerCase())
        );

    }, [products, search]);

    return (
        <div>

            <div className="mb-8 flex items-center justify-between">

                <div>

                    <h1 className="text-4xl font-bold">
                        Products
                    </h1>

                    <p className="mt-2 text-gray-500">
                        Manage products and inventory
                    </p>

                </div>

                <Button
                    onClick={() => {
                        setSelectedProduct(undefined);
                        setDrawerOpen(true);
                    }}
                >
                    + New Product
                </Button>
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

            <ProductTable
                products={filteredProducts}
                loading={loading}
                onEdit={(product) => {
                    setSelectedProduct(product);
                    setDrawerOpen(true);
                }}
               onDelete={(product) => {
    setSelectedProduct(product);
    setDeleteOpen(true);
}}
            />

       <ProductDrawer
  open={drawerOpen}
  onClose={() => setDrawerOpen(false)}
  product={selectedProduct}
  onSave={fetchProducts}
//   createProduct={createProduct}
  updateProduct={updateProduct}
/>
<DeleteDialog
  open={deleteOpen}
  onClose={() => setDeleteOpen(false)}
  loading={deleteLoading}
  title="Delete Product"
  description={`Are you sure you want to delete "${selectedProduct?.name}"? This action cannot be undone.`}
  onDelete={async () => {
    if (!selectedProduct) return;

    try {
      setDeleteLoading(true);

      await deleteProduct(selectedProduct.id);

      toast.success("Product deleted successfully");

      setDeleteOpen(false);

    } catch {
      toast.error("Unable to delete product");
    } finally {
      setDeleteLoading(false);
    }
  }}
/>

        </div>
    );
};

export default Products;