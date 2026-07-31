import { ShoppingCart } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useNavigate } from "react-router-dom";

const EmptyCart = () => {
  const navigate = useNavigate();

  return (
    <div className="flex flex-col items-center justify-center py-24">
      <ShoppingCart
        className="mb-5 h-20 w-20 text-gray-400"
      />

      <h2 className="text-2xl font-bold">
        Your cart is empty
      </h2>

      <p className="mt-2 text-gray-500">
        Looks like you haven't added anything yet.
      </p>

      <Button className="mt-6" onClick={() => navigate("/")}>Continue Shopping</Button>
    </div>
  );
};

export default EmptyCart;