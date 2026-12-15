import { ShieldCheck, Leaf, Truck, BadgeCheck } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useCart } from "@/features/products/hooks/useCart";

interface OrderSummaryProps {
    total: number;
    itemCount: number;
  onCheckout: () => void;
  loading: boolean;
}

const CartSummary = ({
    total,
  onCheckout,
  loading,
}: OrderSummaryProps) => {
  const { cart } = useCart();

  return (
<div className="rounded-2xl border border-gray-200 bg-white p-4 shadow-sm transition-all hover:shadow-md">
          <h2 className="text-2xl font-bold text-gray-900">
        Order Summary
      </h2>

      <div className="mt-6 space-y-4 text-gray-700">
        <div className="flex justify-between">
          <span>Items</span>
          <span>{cart.items.length}</span>
        </div>

        <div className="flex justify-between">
          <span>Subtotal</span>
          <span>₹{total}</span>
        </div>

        <div className="flex justify-between">
          <span>Shipping</span>
          <span className="font-semibold text-green-600">
            FREE
          </span>
        </div>

        <div className="flex justify-between">
          <span>Discount</span>
          <span>₹0</span>
        </div>

        <hr />

        <div className="flex justify-between text-xl font-bold">
          <span>Total</span>
          <span>₹{total}</span>
        </div>
      </div>

      <Button
        className="mt-8 w-full rounded-xl bg-green-700 py-6 text-lg hover:bg-green-800"
        onClick={onCheckout}
        disabled={loading || cart.items.length === 0}
      >
        {loading ? "Processing..." : "Proceed to Checkout →"}
      </Button>

      <div className="mt-8 space-y-3 text-sm text-gray-600">
        <div className="flex items-center gap-3">
          <ShieldCheck className="h-5 w-5 text-green-700" />
          Secure Order Placement
        </div>

        <div className="flex items-center gap-3">
          <Leaf className="h-5 w-5 text-green-700" />
          100% Natural Products
        </div>

        <div className="flex items-center gap-3">
          <Truck className="h-5 w-5 text-green-700" />
          Fast Delivery
        </div>

        <div className="flex items-center gap-3">
          <BadgeCheck className="h-5 w-5 text-green-700" />
          Lab Tested Quality
        </div>
      </div>
    </div>
  );
};

export default CartSummary;