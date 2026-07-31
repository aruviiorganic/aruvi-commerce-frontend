import { Minus, Plus, Trash2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import type { CartItem as CartItemType } from "../types/cart";

interface Props {
  item: CartItemType;
  onIncrease: () => void;
  onDecrease: () => void;
  onRemove: () => void;
}

const CartItem = ({
  item,
  onIncrease,
  onDecrease,
  onRemove,
}: Props) => {
  return (
    <div className="rounded-2xl border border-gray-200 bg-white p-6 shadow-sm transition-all hover:shadow-lg">
      <div className="flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
        {/* Product */}
        <div className="flex items-center gap-5">
          <div className="flex h-24 w-24 items-center justify-center rounded-xl bg-gray-100 text-4xl">
            🫙
          </div>

          <div>
            <h3 className="text-xl font-semibold text-gray-900">
              {item.productName}
            </h3>

            <p className="mt-2 text-lg font-bold text-green-700">
              ₹{item.price}
            </p>
          </div>
        </div>

        {/* Quantity + Total */}
        <div className="flex flex-col items-end gap-4">
          <div className="flex items-center rounded-full border">
            <Button
              variant="ghost"
              size="icon"
              onClick={onDecrease}
              className="rounded-full"
            >
              <Minus className="h-4 w-4" />
            </Button>

            <span className="w-10 text-center font-semibold">
              {item.quantity}
            </span>

            <Button
              variant="ghost"
              size="icon"
              onClick={onIncrease}
              className="rounded-full"
            >
              <Plus className="h-4 w-4" />
            </Button>
          </div>

          <p className="text-2xl font-bold text-gray-900">
            ₹{item.total}
          </p>

          <button
            onClick={onRemove}
            className="flex items-center gap-2 text-sm font-medium text-red-600 transition-colors hover:text-red-700"
          >
            <Trash2 className="h-4 w-4" />
            Remove
          </button>
        </div>
      </div>
    </div>
  );
};

export default CartItem;