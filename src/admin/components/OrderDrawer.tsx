import {
    Sheet,
    SheetContent,
    SheetHeader,
    SheetTitle,
} from "@/components/ui/sheet";

import { Button } from "@/components/ui/button";
import type { Order } from "../types/order";
import StatusBadge from "./StatusBadge";
import { useEffect, useState } from "react";
import { updateOrderStatus } from "../services/admin.service";
import { toast } from "sonner";

interface Props {
  open: boolean;
  order: Order | null;
  onClose: () => void;
  onUpdated: () => void;
}

const OrderDrawer = ({
  open,
  order,
  onClose,
  onUpdated,
}: Props) => {
    if (!order) return null;

    const orderStatuses = [
        "PENDING_PAYMENT",
        "CONFIRMED",
        "PACKED",
        "SHIPPED",
        "DELIVERED",
        "CANCELLED",
    ];
    const [status, setStatus] = useState("");
    useEffect(() => {
        if (order) {
            setStatus(order.status);
        }
    }, [order]);

    const handleUpdate = async () => {
        try {

            await updateOrderStatus(
                order.orderId,
                status
            );

            toast.success("Order updated");
            onUpdated();

            onClose();

        } catch {

            toast.error("Failed to update");

        }
    };

    return (
        <Sheet
            open={open}
            onOpenChange={onClose}
        >
            <SheetContent className="w-[500px] overflow-y-auto">

                <SheetHeader>

                    <SheetTitle>
                        Order #{order.orderId}
                    </SheetTitle>

                </SheetHeader>

                <div className="mt-8 space-y-6">

                    <div>

                        <h3 className="font-semibold">
                            Status
                        </h3>

                        <div className="mt-2">
                            <select
                                value={status}
                                onChange={(e) => setStatus(e.target.value)}
                                className="mt-2 w-full rounded-xl border p-3"
                            >
                                {orderStatuses.map((item) => (
                                    <option
                                        key={item}
                                        value={item}
                                    >
                                        {item.replaceAll("_", " ")}
                                    </option>
                                ))}
                            </select>
                        </div>

                    </div>

                    <div>

                        <h3 className="mb-4 font-semibold">
                            Products
                        </h3>

                        <div className="space-y-4">

                            {order.items.map((item) => (

                                <div
                                    key={item.productId}
                                    className="rounded-xl border p-4"
                                >

                                    <div className="font-medium">
                                        {item.productName}
                                    </div>

                                    <div className="mt-2 text-sm text-gray-500">
                                        Qty : {item.quantity}
                                    </div>

                                    <div className="font-semibold">
                                        ₹{item.total}
                                    </div>

                                </div>

                            ))}

                        </div>

                    </div>

                    <div className="flex justify-between border-t pt-6">

                        <span className="text-lg font-bold">
                            Total
                        </span>

                        <span className="text-lg font-bold">
                            ₹{order.totalAmount}
                        </span>

                    </div>

                    <Button
                        onClick={handleUpdate}
                        className="w-full"
                    >
                        Save Changes
                    </Button>

                </div>

            </SheetContent>

        </Sheet>
    );
};

export default OrderDrawer;