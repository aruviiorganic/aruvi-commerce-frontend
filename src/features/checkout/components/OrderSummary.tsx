import { MessageCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useCart } from "@/features/products/hooks/useCart";
import { ADDRESS_FORM_ID } from "./AddressForm";

interface OrderSummaryProps {
  loading: boolean;
}

const OrderSummary = ({ loading }: OrderSummaryProps) => {
  const { cart } = useCart();

  return (
    <div className="rounded-lg border bg-white p-6 shadow-sm lg:sticky lg:top-24">
      <h2 className="mb-5 text-xl font-bold">Order Summary</h2>

      {cart.items.length === 0 ? (
        <p className="text-sm text-gray-500">Your cart is empty.</p>
      ) : (
        <ul className="space-y-3 text-sm">
          {cart.items.map((item) => (
            <li
              key={item.productId}
              className="flex items-start justify-between gap-3"
            >
              <span className="text-gray-700">
                {item.productName}
                <span className="text-gray-400"> × {item.quantity}</span>
              </span>
              <span className="font-medium">₹{item.total}</span>
            </li>
          ))}
        </ul>
      )}

      <hr className="my-4" />

      <div className="flex justify-between">
        <span>Delivery</span>
        <span className="text-right font-medium text-green-700">
          Confirmed on WhatsApp
        </span>
      </div>

      <div className="mt-3 flex justify-between text-lg font-bold">
        <span>Subtotal</span>
        <span>₹{cart.grandTotal}</span>
      </div>

      <Button
        type="submit"
        form={ADDRESS_FORM_ID}
        className="mt-6 w-full rounded-xl bg-[#25D366] py-6 text-lg font-semibold text-white hover:bg-[#1eb856]"
        disabled={loading || cart.items.length === 0}
      >
        <MessageCircle className="mr-2 h-5 w-5" />
        {loading ? "Opening WhatsApp..." : "Order on WhatsApp"}
      </Button>

      <p className="mt-4 text-center text-xs leading-5 text-gray-500">
        Tapping this opens WhatsApp with your order filled in. Please
        press send there to place your order. Delivery charge and
        payment will be confirmed on WhatsApp.
      </p>
    </div>
  );
};

export default OrderSummary;
