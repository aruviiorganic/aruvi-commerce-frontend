import { ShieldCheck, Leaf, Truck, MessageCircle } from "lucide-react";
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
          <span>Delivery</span>
          <span className="text-right font-medium text-green-700">
            Confirmed on WhatsApp
          </span>
        </div>

        <hr />

        <div className="flex justify-between text-xl font-bold">
          <span>Subtotal</span>
          <span>₹{total}</span>
        </div>
        <p className="text-xs text-gray-500">
          Delivery charge and payment will be confirmed on WhatsApp.
        </p>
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
          Order on WhatsApp, no account needed
        </div>

        <div className="flex items-center gap-3">
          <Leaf className="h-5 w-5 text-green-700" />
          100% Natural Products
        </div>

        <div className="flex items-center gap-3">
          <Truck className="h-5 w-5 text-green-700" />
          Delivery confirmed on WhatsApp
        </div>

        <div className="flex items-center gap-3">
          <MessageCircle className="h-5 w-5 text-green-700" />
          Made fresh in small batches
        </div>
      </div>
    </div>
  );
};

export default CartSummary;