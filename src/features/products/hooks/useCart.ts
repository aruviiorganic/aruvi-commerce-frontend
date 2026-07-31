import { useCallback } from "react";
import { useAppDispatch, useAppSelector } from "@/redux/hooks";
import { setCart, setLoading } from "@/redux/slices/cartSlice";
import * as cartApi from "@/features/cart/api/cartApi";

export const useCart = () => {
  const dispatch = useAppDispatch();

  const cart = useAppSelector((state) => state.cart);

  const fetchCart = useCallback(async () => {
    try {
      dispatch(setLoading(true));

      const response = await cartApi.getCart();

      dispatch(setCart(response));
    } catch (error) {
      console.error("Failed to fetch cart", error);
    } finally {
      dispatch(setLoading(false));
    }
  }, [dispatch]);

  const addToCart = async (productId: number, quantity = 1) => {
    try {
      await cartApi.addToCart({
        productId,
        quantity,
      });

      await fetchCart();
    } catch (error) {
      console.error("Failed to add product", error);
      throw error;
    }
  };

  const updateQuantity = async (
    productId: number,
    quantity: number
  ) => {
    try {
      await cartApi.updateCart({
        productId,
        quantity,
      });

      await fetchCart();
    } catch (error) {
      console.error("Failed to update cart", error);
      throw error;
    }
  };

  const removeFromCart = async (productId: number) => {
    try {
      await cartApi.removeFromCart(productId);

      await fetchCart();
    } catch (error) {
      console.error("Failed to remove item", error);
      throw error;
    }
  };

  return {
    cart,
    fetchCart,
    addToCart,
    updateQuantity,
    removeFromCart,
  };
};