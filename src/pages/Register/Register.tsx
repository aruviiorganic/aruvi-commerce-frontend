import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { Link, useNavigate } from "react-router-dom";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { useAuth } from "@/features/products/hooks/useAuth";
import logo from "@/assets/images/Aruvi_logo.png";

const registerSchema = z.object({
  name: z.string().min(2, "Name is required"),

  email: z.string().email("Invalid email"),

  password: z
    .string()
    .min(8, "Password must be at least 8 characters")
    .max(20, "Password cannot exceed 20 characters"),
});

type RegisterForm = z.infer<typeof registerSchema>;

const Register = () => {
    const { register: registerUser } = useAuth();
    const navigate = useNavigate();

    const {
        register,
        handleSubmit,
        formState: { errors, isSubmitting },
    } = useForm<RegisterForm>({
        resolver: zodResolver(registerSchema),
    });

    const onSubmit = async (data: RegisterForm) => {

        try {

            await registerUser(data);

            navigate("/");

        } catch (error) {

            console.error(error);

        };
    }

        return (
            <div className="flex h-full flex-1 items-center justify-center bg-gray-50 px-4 py-12">
                <div className="w-full max-w-md rounded-2xl bg-white p-8 shadow-lg">

                    <div className="flex justify-center mb-6">
                        <img
                            src={logo}
                            className="h-30"
                            alt="Aruvi Organics"
                        />
                    </div>
                    <h1 className="mb-6 text-center text-3xl font-bold">
                        Create Account
                    </h1>

                    <form
                        onSubmit={handleSubmit(onSubmit)}
                        className="space-y-5"
                    >

                        <div>
                            <Input
                                placeholder="Full Name"
                                {...register("name")}
                            />
                            {errors.name && (
                                <p className="mt-1 text-sm text-red-500">
                                    {errors.name.message}
                                </p>
                            )}
                        </div>

                        <div>
                            <Input
                                placeholder="Email"
                                type="email"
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
                                placeholder="Password"
                                type="password"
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
                            {isSubmitting ? "Creating..." : "Create Account"}
                        </Button>

                    </form>

                    <p className="mt-6 text-center text-sm">
                        Already have an account?{" "}
                        <Link
                            to="/login"
                            className="font-medium text-green-600 hover:underline"
                        >
                            Login
                        </Link>
                    </p>

                </div>
            </div>
        );
    };

    export default Register;