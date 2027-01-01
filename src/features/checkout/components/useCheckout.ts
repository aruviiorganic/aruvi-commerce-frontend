import { useState } from "react";
import { toast } from "sonner";
import { useCart } from "@/features/products/hooks/useCart";
import {
  addressSchema,
  type AddressFormData,
} from "../validation/addressSchema";
import { buildWhatsAppOrderUrl } from "../whatsappOrder";

/**
 * WhatsApp checkout: validates the address and cart, then opens
 * WhatsApp with the full order prefilled. No backend is called and
 * the cart is kept intact until the customer actually sends the
 * message, so nothing is lost if they come back.
 */
export const useCheckout = () => {
  const { cart } = useCart();
  const [loading, setLoading] = useState(false);

  const checkout = (address: AddressFormData) => {
    if (!cart.items.length) {
      toast.error("Your cart is empty.");
      return;
    }

    const parsed = addressSchema.safeParse(address);
    if (!parsed.success) {
      toast.error("Please fill your delivery details correctly.");
      return;
    }

    setLoading(true);
    try {
      const url = buildWhatsAppOrderUrl(
        parsed.data,
        cart.items,
        cart.grandTotal
      );

      const opened = window.open(url, "_blank", "noopener,noreferrer");
      if (!opened) {
        // Popup blocked: navigate in the same tab instead.
        window.location.href = url;
        return;
      }

      toast.success(
        "Opening WhatsApp with your order. Please press send to place it."
      );
    } finally {
      setLoading(false);
    }
  };

  return { checkout, loading };
};
