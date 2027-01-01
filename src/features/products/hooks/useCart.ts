import { useCallback } from "react";
import { useAppDispatch, useAppSelector } from "@/redux/hooks";
import type { Product } from "@/features/products/types/product";
import {
  addItem,
  updateItemQuantity,
  removeItem,
  clearCart,
  setLoading,
} from "@/redux/slices/cartSlice";

// Cart lives entirely in the browser (Redux + localStorage).
// No backend is involved; checkout sends the cart to WhatsApp.
export const useCart = () => {
  const dispatch = useAppDispatch();
  const cart = useAppSelector((state) => state.cart);

  const fetchCart = useCallback(async () => {
    dispatch(setLoading(false));
  }, [dispatch]);

  const addToCart = (product: Product, quantity = 1) => {
    dispatch(addItem({ product, quantity }));
  };

  const updateQuantity = (productId: number, quantity: number) => {
    if (quantity < 1) {
      dispatch(removeItem(productId));
      return;
    }
    dispatch(updateItemQuantity({ productId, quantity }));
  };

  const removeFromCart = (productId: number) => {
    dispatch(removeItem(productId));
  };

  const clearLocalCart = () => {
    dispatch(clearCart());
  };

  return {
    cart,
    fetchCart,
    addToCart,
    updateQuantity,
    removeFromCart,
    clearLocalCart,
  };
};
