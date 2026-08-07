import {
    Eye,
    Loader2,
} from "lucide-react";

import { Button } from "@/components/ui/button";
import type { Sale } from "../types/sale";

interface Props {

    sales: Sale[];

    loading: boolean;

    onView: (sale: Sale) => void;

}

const SaleTable = ({
    sales,
    loading,
    onView,
}: Props) => {

    if (loading) {

        return (

            <div className="flex justify-center py-20">

                <Loader2 className="h-8 w-8 animate-spin text-green-700" />

            </div>

        );

    }

    if (sales.length === 0) {

        return (

            <div className="rounded-xl border py-20 text-center">

                <h3 className="text-lg font-semibold">

                    No Sales Found

                </h3>

                <p className="mt-2 text-gray-500">

                    Record your first offline sale.

                </p>

            </div>

        );

    }

    return (

        <div className="overflow-hidden rounded-xl border bg-white">

            <table className="w-full">

                <thead className="bg-gray-50">

                    <tr>

                        <th className="px-6 py-4 text-left">

                            Customer

                        </th>

                        <th className="px-6 py-4 text-left">

                            Amount

                        </th>

                        <th className="px-6 py-4 text-left">

                            Payment

                        </th>

                        <th className="px-6 py-4 text-left">

                            Source

                        </th>

                        <th className="px-6 py-4 text-left">

                            Date

                        </th>

                        <th className="px-6 py-4 text-right">

                            Action

                        </th>

                    </tr>

                </thead>

                <tbody>

                    {sales.map((sale) => (

                        <tr
                            key={sale.id}
                            className="border-t hover:bg-gray-50"
                        >

                            <td className="px-6 py-4">

                                <div>

                                    <p className="font-medium">

                                        {sale.customerName}

                                    </p>

                                    <p className="text-sm text-gray-500">

                                        {sale.phoneNumber}

                                    </p>

                                </div>

                            </td>

                            <td className="px-6 py-4 font-semibold">

                                ₹{sale.totalAmount}

                            </td>

                            <td className="px-6 py-4">

                                <span
                                    className="
                                    rounded-full
                                    bg-blue-100
                                    px-3
                                    py-1
                                    text-xs
                                    font-medium
                                    text-blue-700
                                    "
                                >

                                    {sale.paymentMethod}

                                </span>

                            </td>

                            <span
                                className="
rounded-full
bg-orange-100
px-3
py-1
text-xs
font-semibold
text-orange-700
"
                            >

                                {sale.source}

                            </span>

                            <td className="px-6 py-4">

                                {new Date(
                                    sale.saleDate
                                ).toLocaleDateString()}

                            </td>

                            <td className="px-6 py-4 text-right">

                                <Button
                                    size="icon"
                                    variant="outline"
                                    onClick={() =>
                                        onView(sale)
                                    }
                                >

                                    <Eye className="h-4 w-4" />

                                </Button>

                            </td>

                        </tr>

                    ))}

                </tbody>

            </table>

        </div>

    );

};

export default SaleTable;