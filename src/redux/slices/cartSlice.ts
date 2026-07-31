import { createSlice, type PayloadAction } from "@reduxjs/toolkit";
import type { CartItem, CartResponse } from "@/features/cart/types/cart";

interface CartState {
  items: CartItem[];
  grandTotal: number;
  loading: boolean;
}

const initialState: CartState = {
  items: [],
  grandTotal: 0,
  loading: false,
};

const cartSlice = createSlice({
  name: "cart",
  initialState,

  reducers: {
    setCart(state, action: PayloadAction<CartResponse>) {
      state.items = action.payload.items;
      state.grandTotal = action.payload.grandTotal;
      state.loading = false;
    },

    setLoading(state, action: PayloadAction<boolean>) {
      state.loading = action.payload;
    },

    clearCart(state) {
      state.items = [];
      state.grandTotal = 0;
      state.loading = false;
    },
  },
});

export const {
  setCart,
  setLoading,
  clearCart,
} = cartSlice.actions;

export default cartSlice.reducer;