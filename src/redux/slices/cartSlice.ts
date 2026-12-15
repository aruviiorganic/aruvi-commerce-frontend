import { createSlice, type PayloadAction } from "@reduxjs/toolkit";
import type { CartItem, CartResponse } from "@/features/cart/types/cart";
import type { Product } from "@/features/products/types/product";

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

    addItem(
  state,
  action: PayloadAction<{ product: Product; quantity: number }>
) {
  const { product, quantity } = action.payload;

  const existingItem = state.items.find(
    (item) => item.productId === product.id
  );

  if (existingItem) {
    existingItem.quantity += quantity;
    existingItem.total = existingItem.quantity * existingItem.price;
  } else {
    state.items.push({
      productId: product.id,
      productName: product.name,
      quantity,
      price: product.sellingPrice,
      total: product.sellingPrice * quantity,
    });
  }

  state.grandTotal = state.items.reduce(
    (total, item) => total + item.total,
    0
  );
},
    //     addItem(
    //   state,
    //   action: PayloadAction<{ productId: number; quantity: number }>
    // ) {
    //   const { productId, quantity } = action.payload;
    //   const existingItem = state.items.find(
    //     (item) => item.productId === productId
    //   );

    //   if (existingItem) {
    //     existingItem.quantity += quantity;
    //     existingItem.total = existingItem.quantity * existingItem.price;
    //   } else {
    //     // Product details and price will be populated from the product catalogue.
    //   }

    //   state.grandTotal = state.items.reduce(
    //     (total, item) => total + item.total,
    //     0
    //   );
    // },

    updateItemQuantity(
      state,
      action: PayloadAction<{ productId: number; quantity: number }>
    ) {
      const { productId, quantity } = action.payload;
      const item = state.items.find(
        (item) => item.productId === productId
      );

      if (item) {
        item.quantity = quantity;
        item.total = item.price * quantity;
      }

      state.grandTotal = state.items.reduce(
        (total, item) => total + item.total,
        0
      );
    },

    removeItem(state, action: PayloadAction<number>) {
      state.items = state.items.filter(
        (item) => item.productId !== action.payload
      );

      state.grandTotal = state.items.reduce(
        (total, item) => total + item.total,
        0
      );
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
  addItem,
  updateItemQuantity,
  removeItem,
} = cartSlice.actions;

export default cartSlice.reducer;