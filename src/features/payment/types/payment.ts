export interface RazorpayOrder {
  paymentId: number;
  razorpayOrderId: string;
  key: string;
  amount: number;
  currency: string;
}

export interface VerifyPaymentRequest {
  razorpayOrderId: string;
  razorpayPaymentId: string;
  razorpaySignature: string;
}