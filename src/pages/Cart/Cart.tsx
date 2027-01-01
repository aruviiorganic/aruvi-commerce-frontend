import { useNavigate } from "react-router-dom";
import { useCart } from "@/features/products/hooks/useCart";
import CartSkeleton from "@/features/cart/components/CartSkeleton";
import EmptyCart from "@/features/cart/components/EmptyCart";
import CartItem from "@/features/cart/components/CartItem";
import CartSummary from "@/features/cart/components/CartSummary";
import { useSeo } from "@/hooks/useSeo";

const Cart = () => {
    const {
        cart,
        // fetchCart,
        updateQuantity,
        removeFromCart,
    } = useCart();
    const navigate = useNavigate();
    useSeo({
        title: "Your Cart | Aruvi Organics",
        description:
            "Review your Aruvi Organics cart and place your order on WhatsApp.",
        path: "/cart",
    });

    // useEffect(() => {
    //     fetchCart();
    // }, [fetchCart]);

    if (cart.loading) {
        return <CartSkeleton />;
    }

    if (!cart.items.length) {
        return <EmptyCart />;
    }

    return (
        <div className="container mx-auto px-4 py-10">
            <button
                onClick={() => window.history.back()}
                className="mb-6 text-sm font-medium text-green-700 hover:underline"
            >
                ← Continue Shopping
            </button>

            <h1 className="text-4xl font-bold text-gray-900">
                Shopping Cart
            </h1>

            <p className="mt-2 text-gray-500">
                {cart.items.length} item{cart.items.length > 1 ? "s" : ""} selected for your family
            </p>

            <div className="mt-10 grid gap-10 lg:grid-cols-3">
                <div className="space-y-6 lg:col-span-2">
                    {cart.items.map((item) => (
                        <CartItem
                            key={item.productId}
                            item={item}
                            onIncrease={() =>
                                updateQuantity(item.productId, item.quantity + 1)
                            }
                            onDecrease={() => {
                                if (item.quantity === 1) {
                                    removeFromCart(item.productId);
                                } else {
                                    updateQuantity(item.productId, item.quantity - 1);
                                }
                            }}
                            onRemove={() =>
                                removeFromCart(item.productId)
                            }
                        />
                    ))}
                </div>

                <CartSummary
                    total={cart.grandTotal}
                    itemCount={cart.items.length}
                    loading={false}
                   onCheckout={() => navigate("/checkout")}
                />
            </div>
        </div>
    );
};

export default Cart;