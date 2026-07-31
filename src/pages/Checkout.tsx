import { useEffect } from "react";
import AddressForm from "@/features/checkout/components/AddressForm";
import OrderSummary from "@/features/checkout/components/OrderSummary";
import { useCheckout } from "@/features/checkout/components/useCheckout";
import { useCart } from "@/features/products/hooks/useCart";

const Checkout = () => {
  const { checkout, loading } = useCheckout();
  const { fetchCart } = useCart();

  useEffect(() => {
    fetchCart();
  }, [fetchCart]);

  return (
    <div className="container mx-auto py-8">
      <h1 className="mb-8 text-3xl font-bold">
        Checkout
      </h1>

      <div className="grid gap-8 lg:grid-cols-3">
        <div className="lg:col-span-2">
          <AddressForm />
        </div>

        <OrderSummary
          onCheckout={checkout}
          loading={loading}
        />
      </div>
    </div>
  );
};

export default Checkout;