import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { Link } from "react-router-dom";
import { useLocation, useNavigate } from "react-router-dom";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { useAuth } from "@/features/products/hooks/useAuth";
import logo from "@/assets/images/Aruvi_logo.png";
// import { useCart } from "@/features/products/hooks/useCart";
// import { toast } from "sonner";

const loginSchema = z.object({
  email: z.string().email("Please enter a valid email"),
  password: z.string().min(1, "Password is required"),
});

type LoginForm = z.infer<typeof loginSchema>;

const Login = () => {
  const { login } = useAuth();

  const navigate = useNavigate();
  const location = useLocation();
  // const { addToCart } = useCart();
  

  const state = location.state as {
    from?: { pathname: string };
    productId?: number;
  };

  const from = state?.from?.pathname || "/";

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<LoginForm>({
    resolver: zodResolver(loginSchema),
  });

  const onSubmit = async (data: LoginForm) => {
    try {
      await login(data);
      // User came from Add To Cart
      // if (state?.productId) {

      //   await addToCart(state.productId, 1);

      //   toast.success("Product added to cart");


      //   navigate("/cart", { replace: true });

      //   return;
      // }

      // Normal login
      navigate(from, { replace: true });

    } catch (error) {
      console.error(error);
    }
  };

  return (
    <div className="flex h-full flex-1 items-center justify-center bg-gray-50 px-4 py-12">
      <div className="w-full max-w-md rounded-2xl bg-white p-8 shadow-lg">
        <div className="flex justify-center mb-6">
          <img
            src={logo}
            className="h-25 "
            alt="Aruvi Organics"
          />
        </div>
        <h1 className="mb-6 text-center text-3xl font-bold">
          Welcome Back
        </h1>

        <form
          onSubmit={handleSubmit(onSubmit)}
          className="space-y-5"
        >
          <div>
            <Input
              type="email"
              placeholder="Email"
              {...register("email")}
            />

            {errors.email && (
              <p className="mt-1 text-sm text-red-500">
                {errors.email.message}
              </p>
            )}
          </div>

          <div>
            <Input
              type="password"
              placeholder="Password"
              {...register("password")}
            />

            {errors.password && (
              <p className="mt-1 text-sm text-red-500">
                {errors.password.message}
              </p>
            )}
          </div>

          <Button
            type="submit"
            className="w-full"
            disabled={isSubmitting}
          >
            {isSubmitting ? "Signing In..." : "Login"}
          </Button>
        </form>

        <p className="mt-6 text-center text-sm text-gray-600">
          Don't have an account?{" "}
          <Link
            to="/register"
            className="font-medium text-green-600 hover:underline"
          >
            Register
          </Link>
        </p>
      </div>
    </div>
  );
};

export default Login;