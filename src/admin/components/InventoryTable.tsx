import {
    Edit,
    History,
    Loader2,
} from "lucide-react";

import { Button } from "@/components/ui/button";
import StatusBadge from "./StatusBadge";
import type { Inventory } from "../types/inventory";

interface Props {

    inventory: Inventory[];

    loading: boolean;

    onAdjust: (
        product: Inventory
    ) => void;

    onHistory: (
        product: Inventory
    ) => void;

}

const InventoryTable = ({
    inventory,
    loading,
    onAdjust,
    onHistory,
}: Props) => {

    if (loading) {

        return (

            <div className="flex justify-center py-20">

                <Loader2 className="h-8 w-8 animate-spin text-green-700" />

            </div>

        );

    }

    if (!inventory.length) {

        return (

            <div className="rounded-xl border bg-white py-20 text-center">

                <h3 className="text-lg font-semibold">

                    No Products

                </h3>

                <p className="mt-2 text-gray-500">

                    Inventory is empty.

                </p>

            </div>

        );

    }

    return (

        <div className="overflow-hidden rounded-xl border bg-white shadow-sm">

            <table className="w-full">

                <thead className="bg-gray-50">

                    <tr>

                        <th className="px-6 py-4 text-left">

                            Product

                        </th>

                        <th className="px-6 py-4 text-left">

                            Category

                        </th>

                        <th className="px-6 py-4 text-center">

                            Stock

                        </th>

                        <th className="px-6 py-4 text-center">

                            Minimum

                        </th>

                        <th className="px-6 py-4 text-center">

                            Status

                        </th>

                        <th className="px-6 py-4 text-right">

                            Actions

                        </th>

                    </tr>

                </thead>

                <tbody>

                    {inventory.map((product) => (

                        <tr
                            key={product.productId}
                            className="border-t hover:bg-gray-50"
                        >

                            <td className="px-6 py-4 font-medium">

                                {product.productName}

                            </td>

                            <td className="px-6 py-4">

                                {product.category}

                            </td>

                            <td className="px-6 py-4 text-center font-semibold">

                                {product.currentStock}

                            </td>

                            <td className="px-6 py-4 text-center">

                                {product.minimumStock}

                            </td>

                            <td className="px-6 py-4 text-center">

                                <StatusBadge
                                    status={product.status}
                                />

                            </td>

                            <td className="px-6 py-4">

                                <div className="flex justify-end gap-2">

                                    <Button
                                        variant="outline"
                                        size="icon"
                                        onClick={() =>
                                            onAdjust(product)
                                        }
                                    >

                                        <Edit className="h-4 w-4" />

                                    </Button>

                                    <Button
                                        variant="outline"
                                        size="icon"
                                        onClick={() =>
                                            onHistory(product)
                                        }
                                    >

                                        <History className="h-4 w-4" />

                                    </Button>

                                </div>

                            </td>

                        </tr>

                    ))}

                </tbody>

            </table>

        </div>

    );

};

export default InventoryTable;