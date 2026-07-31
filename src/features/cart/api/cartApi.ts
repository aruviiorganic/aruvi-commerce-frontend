import api from "@/config/axios";
import type {
    AddToCartRequest,
    UpdateCartRequest,
    CartResponse,
} from "../types/cart";

export const getCart = async (): Promise<CartResponse> => {
  const { data } = await api.get("/cart");
  return data;
};

export const addToCart = async (request: AddToCartRequest) => {
  const { data } = await api.post("/cart/add", request);
  return data;
};

export const updateCart = async (request: UpdateCartRequest) => {
  const { data } = await api.put("/cart/update", request);
  return data;
};

export const removeFromCart = async (productId: number) => {
  const { data } = await api.delete(
    `/cart/remove/${productId}`
  );
  return data;
};