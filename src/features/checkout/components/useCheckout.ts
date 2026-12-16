import { useState } from "react";
import { toast } from "sonner";
import { useCart } from "@/features/products/hooks/useCart";
import { useNavigate } from "react-router-dom";

// import { placeOrder } from "@/features/orders/api/orderApi";
// import {
//   createPaymentOrder,
//   verifyPayment,
// } from "@/features/payment/api/paymentApi";

// declare global {
//   interface Window {
//     Razorpay: any;
//   }
// }

export const useCheckout = () => {
  const navigate = useNavigate();

  // const { fetchCart } = useCart();
  const { cart, clearLocalCart } = useCart();

  const [loading, setLoading] = useState(false);

  // const loadRazorpay = () => {
  //   return new Promise<boolean>((resolve) => {
  //     if (window.Razorpay) {
  //       resolve(true);
  //       return;
  //     }

  //     const script = document.createElement("script");

  //     script.src = "https://checkout.razorpay.com/v1/checkout.js";

  //     script.onload = () => resolve(true);

  //     script.onerror = () => resolve(false);

  //     document.body.appendChild(script);
  //   });
  // };

//   const checkout = async () => {

//     const savedAddress = localStorage.getItem("shippingAddress");

// if (!savedAddress) {
//   toast.error("Please save your shipping address.");
//   return;
// }

//     try {
//       setLoading(true);

//       // Step 1
//       const order = await placeOrder();

//       // Step 2
//       const payment = await createPaymentOrder(order.paymentId);

//       // Step 3
//       const loaded = await loadRazorpay();

//       if (!loaded) {
//         toast.error("Failed to load Razorpay.");
//         return;
//       }

//       const options = {
//         key: payment.key,

//         amount: payment.amount,

//         currency: payment.currency,

//         name: "Aruvi Organics",

//         description: "Order Payment",

//         order_id: payment.razorpayOrderId,

//         handler: async (response: any) => {
//           try {
//             await verifyPayment({
//               razorpayOrderId: response.razorpay_order_id,
//               razorpayPaymentId: response.razorpay_payment_id,
//               razorpaySignature: response.razorpay_signature,
//             });

//             await fetchCart();

//             toast.success("Payment Successful");

//             navigate("/payment-success", {
//               state: {
//                 orderId: order.orderId,
//               },
//             });
//           } catch (error) {
//             toast.error("Payment verification failed.");
//             console.error(error);
//           }
//         },

//         modal: {
//           ondismiss: () => {
//             toast.error("Payment cancelled.");
//           },
//         },

//         theme: {
//           color: "#16a34a",
//         },
//       };

//       const razorpay = new window.Razorpay(options);

//       razorpay.open();
//     } catch (error) {
//       console.error(error);

//       toast.error("Unable to place order.");
//     } finally {
//       setLoading(false);
//     }
//   };

  const checkout = async () => {
  const savedAddress = localStorage.getItem("shippingAddress");

  if (!savedAddress) {
    toast.error("Please save your shipping address.");
    return;
  }

  if (!cart.items.length) {
    toast.error("Your cart is empty.");
    return;
  }

  try {
    setLoading(true);

    const address = JSON.parse(savedAddress);

    const response = await fetch(
      "https://aruvi-order-notification.aruviorganics.workers.dev/",
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          fullName: address.fullName,
          phone: address.phone,
          addressLine: address.addressLine,
          city: address.city,
          state: address.state,
          pincode: address.pincode,
          items: cart.items.map((item) => ({
            productId: item.productId,
            productName: item.productName,
            quantity: item.quantity,
            price: item.price,
          })),
          totalAmount: cart.grandTotal,
        }),
      }
    );

    const result = await response.json();

    if (!response.ok || !result.success) {
      throw new Error(result.error || "Unable to place order.");
    }

    clearLocalCart();

    toast.success(
      `Order placed successfully! Reference: ${result.orderReference}`
    );

    navigate("/");
  } catch (error) {
    console.error("Checkout error:", error);

    toast.error(
      error instanceof Error
        ? error.message
        : "Unable to place order. Please try again."
    );
  } finally {
    setLoading(false);
  }
};

return {
  checkout,
  loading,
};
};