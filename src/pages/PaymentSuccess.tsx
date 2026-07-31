import { Button } from "@/components/ui/button";
import { CheckCircle } from "lucide-react";
import { useLocation, useNavigate } from "react-router-dom";

const PaymentSuccess = () => {
  const navigate = useNavigate();
  const location = useLocation();

  const orderId = location.state?.orderId;

  return (
    <div className="container flex min-h-[70vh] items-center justify-center">
      <div className="max-w-md rounded-xl border p-8 text-center shadow-sm">
        <CheckCircle className="mx-auto mb-5 h-20 w-20 text-green-600" />

        <h1 className="mb-3 text-3xl font-bold">
          Payment Successful
        </h1>

        <p className="mb-6 text-muted-foreground">
          Thank you for shopping with Aruvi Organics.
        </p>

        {orderId && (
          <p className="mb-6 font-medium">
            Order ID : #{orderId}
          </p>
        )}

        <div className="space-y-3">
          <Button
            className="w-full"
            onClick={() => navigate("/orders")}
          >
            View Orders
          </Button>

          <Button
            variant="outline"
            className="w-full"
            onClick={() => navigate("/")}
          >
            Continue Shopping
          </Button>
        </div>
      </div>
    </div>
  );
};

export default PaymentSuccess;