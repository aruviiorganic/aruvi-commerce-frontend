import { buildWhatsAppUrl } from "@/config/site";
import type { CartItem } from "@/features/cart/types/cart";
import type { AddressFormData } from "./validation/addressSchema";

const formatRupees = (amount: number): string =>
  `₹${amount.toLocaleString("en-IN")}`;

/**
 * Builds the prefilled WhatsApp order message sent to Aruvi Organics.
 * Delivery charge and payment are confirmed by the shop on WhatsApp,
 * so the total here is the product subtotal only.
 */
export const buildOrderMessage = (
  address: AddressFormData,
  items: CartItem[],
  grandTotal: number
): string => {
  const itemLines = items.map(
    (item, index) =>
      `${index + 1}. ${item.productName} × ${item.quantity} — ${formatRupees(item.price)} each = ${formatRupees(item.total)}`
  );

  return [
    "Hello Aruvi Organics, I would like to place an order.",
    "",
    "*Order details*",
    ...itemLines,
    "",
    `*Total: ${formatRupees(grandTotal)}*`,
    "(Delivery charge and payment to be confirmed on WhatsApp)",
    "",
    "*Delivery details*",
    `Name: ${address.fullName}`,
    `Phone: ${address.phone}`,
    `Address: ${address.addressLine}, ${address.city}, ${address.state} - ${address.pincode}`,
    "",
    "Please confirm availability and the delivery charge. Thank you!",
  ].join("\n");
};

export const buildWhatsAppOrderUrl = (
  address: AddressFormData,
  items: CartItem[],
  grandTotal: number
): string => buildWhatsAppUrl(buildOrderMessage(address, items, grandTotal));
