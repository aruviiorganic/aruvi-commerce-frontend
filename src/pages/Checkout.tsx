import { Link } from "react-router-dom";
import AddressForm from "@/features/checkout/components/AddressForm";
import OrderSummary from "@/features/checkout/components/OrderSummary";
import { useCheckout } from "@/features/checkout/components/useCheckout";
import { useCart } from "@/features/products/hooks/useCart";
import { Button } from "@/components/ui/button";
import { useSeo } from "@/hooks/useSeo";

const Checkout = () => {
  const { checkout, loading } = useCheckout();
  const { cart } = useCart();
  useSeo({
    title: "Checkout - Order on WhatsApp | Aruvi Organics",
    description:
      "Enter your delivery details and send your Aruvi Organics order on WhatsApp. Delivery charge and payment are confirmed on WhatsApp.",
    path: "/checkout",
  });

  if (!cart.items.length) {
    return (
      <section className="container mx-auto px-4 py-24 text-center">
        <h1 className="text-3xl font-bold text-gray-900">
          Your cart is empty
        </h1>
        <p className="mt-3 text-gray-500">
          Add some products first, then place your order on WhatsApp.
        </p>
        <Link to="/shop">
          <Button className="mt-8 rounded-full bg-green-700 px-8 hover:bg-green-800">
            View Products
          </Button>
        </Link>
      </section>
    );
  }

  return (
    <div className="container mx-auto px-4 py-8">
      <h1 className="mb-8 text-3xl font-bold">Checkout</h1>

      <div className="grid gap-8 lg:grid-cols-3">
        <div className="lg:col-span-2">
          <AddressForm onSubmit={checkout} />
        </div>

        <OrderSummary loading={loading} />
      </div>
    </div>
  );
};

export default Checkout;
