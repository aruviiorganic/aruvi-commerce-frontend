import api from "@/config/axios";
import type {
  RazorpayOrder,
  VerifyPaymentRequest,
} from "../types/payment";

export const createPaymentOrder = async (
  paymentId: number
): Promise<RazorpayOrder> => {
  const response = await api.post<RazorpayOrder>(
    `/payments/${paymentId}/create-order`
  );

  return response.data;
};

export const verifyPayment = async (
  request: VerifyPaymentRequest
): Promise<void> => {
  await api.post("/payments/verify", request);
};