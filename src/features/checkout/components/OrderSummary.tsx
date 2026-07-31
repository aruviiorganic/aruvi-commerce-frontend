import { Button } from "@/components/ui/button";
import { useCart } from "@/features/products/hooks/useCart";

interface OrderSummaryProps {
  onCheckout: () => void;
  loading: boolean;
}

const OrderSummary = ({
  onCheckout,
  loading,
}: OrderSummaryProps) => {
  const { cart } = useCart();
  console.log(cart, "Cart in OrderSummary");

  return (
    <div className="sticky top-20 rounded-lg border p-6 shadow-sm">
      <h2 className="mb-5 text-xl font-bold">
        Order Summary
      </h2>

      <div className="mb-3 flex justify-between">
        <span>Items</span>
        <span>{cart.items.length}</span>
      </div>

      <div className="mb-3 flex justify-between">
        <span>Total</span>
        <span>₹{cart.grandTotal}</span>
      </div>

      <Button
        className="mt-6 w-full"
        onClick={onCheckout}
        disabled={loading || cart.items.length === 0}
      >
        {loading ? "Processing..." : "Place Order"}
      </Button>
    </div>
  );
};

export default OrderSummary;