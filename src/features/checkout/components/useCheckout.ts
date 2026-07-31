import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { toast } from "sonner";

import { placeOrder } from "@/features/orders/api/orderApi";
import {
  createPaymentOrder,
  verifyPayment,
} from "@/features/payment/api/paymentApi";
import { useCart } from "@/features/products/hooks/useCart";

declare global {
  interface Window {
    Razorpay: any;
  }
}

export const useCheckout = () => {
  const navigate = useNavigate();

  const { fetchCart } = useCart();

  const [loading, setLoading] = useState(false);

  const loadRazorpay = () => {
    return new Promise<boolean>((resolve) => {
      if (window.Razorpay) {
        resolve(true);
        return;
      }

      const script = document.createElement("script");

      script.src = "https://checkout.razorpay.com/v1/checkout.js";

      script.onload = () => resolve(true);

      script.onerror = () => resolve(false);

      document.body.appendChild(script);
    });
  };

  const checkout = async () => {

    const savedAddress = localStorage.getItem("shippingAddress");

if (!savedAddress) {
  toast.error("Please save your shipping address.");
  return;
}

    try {
      setLoading(true);

      // Step 1
      const order = await placeOrder();

      // Step 2
      const payment = await createPaymentOrder(order.paymentId);

      // Step 3
      const loaded = await loadRazorpay();

      if (!loaded) {
        toast.error("Failed to load Razorpay.");
        return;
      }

      const options = {
        key: payment.key,

        amount: payment.amount,

        currency: payment.currency,

        name: "Aruvi Organics",

        description: "Order Payment",

        order_id: payment.razorpayOrderId,

        handler: async (response: any) => {
          try {
            await verifyPayment({
              razorpayOrderId: response.razorpay_order_id,
              razorpayPaymentId: response.razorpay_payment_id,
              razorpaySignature: response.razorpay_signature,
            });

            await fetchCart();

            toast.success("Payment Successful");

            navigate("/payment-success", {
              state: {
                orderId: order.orderId,
              },
            });
          } catch (error) {
            toast.error("Payment verification failed.");
            console.error(error);
          }
        },

        modal: {
          ondismiss: () => {
            toast.error("Payment cancelled.");
          },
        },

        theme: {
          color: "#16a34a",
        },
      };

      const razorpay = new window.Razorpay(options);

      razorpay.open();
    } catch (error) {
      console.error(error);

      toast.error("Unable to place order.");
    } finally {
      setLoading(false);
    }
  };

  return {
    checkout,
    loading,
  };
};