import {
    Pencil,
    Trash2,
    Package2,
} from "lucide-react";

import type { Product } from "../types/product";

interface Props {
    products: Product[];
    loading: boolean;
    onEdit: (product: Product) => void;
    onDelete: (product: Product) => void;
}

const ProductTable = ({
    products,
    loading,
    onEdit,
    onDelete,
}: Props) => {

    if (loading) {
        return (
            <div className="rounded-2xl border bg-white p-10 text-center">
                Loading products...
            </div>
        );
    }

    if (!products.length) {
        return (
            <div className="rounded-2xl border bg-white p-16 text-center">

                <Package2 className="mx-auto h-14 w-14 text-gray-400" />

                <h2 className="mt-4 text-2xl font-bold">
                    No Products Found
                </h2>

                <p className="mt-2 text-gray-500">
                    Start by adding your first product.
                </p>

            </div>
        );
    }

    return (
        <div className="overflow-hidden rounded-2xl border bg-white shadow-sm">

            <table className="w-full">

                <thead className="bg-gray-50">

                    <tr>

                        <th className="p-4 text-left">
                            Product
                        </th>

                        <th className="text-left">
                            Category
                        </th>

                        <th className="text-right">
                            MRP
                        </th>

                        <th className="text-right">
                            Selling
                        </th>

                        <th className="text-center">
                            Stock
                        </th>

                        <th className="text-center">
                            Status
                        </th>

                        <th className="text-center">
                            Actions
                        </th>

                    </tr>

                </thead>

                <tbody>

                    {products.map((product) => (

                        <tr
                            key={product.id}
                            className="border-t transition hover:bg-green-50/30"
                        >

                            <td className="p-4">

                                <div className="flex items-center gap-4">

                                    <img
                                        src={product.imageUrl}
                                        alt={product.name}
                                        onError={(e) => {
                                            e.currentTarget.src = "/placeholder-product.png";
                                        }}
                                        className="h-16 w-16 rounded-xl object-cover"
                                    />

                                    <div>

                                        <div className="font-semibold">
                                            {product.name}
                                        </div>

                                        <div className="text-sm text-gray-500">
                                            {product.brand}
                                        </div>

                                    </div>

                                </div>

                            </td>

                            <td>{product.category}</td>

                            <td className="text-right">
                                ₹{product.mrp}
                            </td>

                            <td className="text-right font-semibold text-green-700">
                                ₹{product.sellingPrice}
                            </td>

                            <td className="text-center">

                                <span
                                    className={`rounded-full px-3 py-1 text-xs font-semibold ${product.stock === 0
                                            ? "bg-red-100 text-red-700"
                                            : product.stock < 10
                                                ? "bg-yellow-100 text-yellow-700"
                                                : "bg-green-100 text-green-700"
                                        }`}
                                >
                                    {product.stock}
                                </span>

                            </td>

                            <td className="text-center">

                                <span
                                    className={`rounded-full px-3 py-1 text-xs font-semibold ${product.isActive
                                            ? "bg-green-100 text-green-700"
                                            : "bg-gray-200 text-gray-700"
                                        }`}
                                >
                                    {product.isActive
                                        ? "Active"
                                        : "Inactive"}
                                </span>

                            </td>

                            <td>

                                <div className="flex justify-center gap-3">

                                    <button
                                        onClick={() => onEdit(product)}
                                        className="rounded-lg p-2 transition hover:bg-blue-100"
                                    >
                                        <Pencil className="h-5 w-5 text-blue-600" />
                                    </button>

                                    <button
                                        onClick={() => onDelete(product)}
                                        className="rounded-lg p-2 transition hover:bg-red-100"
                                    >
                                        <Trash2 className="h-5 w-5 text-red-600" />
                                    </button>

                                </div>

                            </td>

                        </tr>

                    ))}

                </tbody>

            </table>

        </div>
    );
};

export default ProductTable;