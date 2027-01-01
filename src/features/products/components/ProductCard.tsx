import { motion } from "framer-motion";
import { Link, useNavigate } from "react-router-dom";
import { ShoppingCart, Plus, Minus, Check } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import type { Product } from "../types/product";
import { useCart } from "@/features/products/hooks/useCart";
import { toast } from "sonner";

interface ProductCardProps {
  product: Product;
}

const ProductCard = ({ product }: ProductCardProps) => {
  const { addToCart, updateQuantity, removeFromCart, cart } = useCart();
  const navigate = useNavigate();
  const [justAdded, setJustAdded] = useState(false);
  const addedTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(
    () => () => {
      if (addedTimer.current) clearTimeout(addedTimer.current);
    },
    []
  );

  const cartItem = cart.items.find((item) => item.productId === product.id);
  const quantity = cartItem?.quantity ?? 0;
  const outOfStock = product.stock <= 0;
  const discount =
    product.mrp > product.sellingPrice
      ? Math.round(((product.mrp - product.sellingPrice) / product.mrp) * 100)
      : 0;

  const handleAddToCart = (e: React.MouseEvent<HTMLButtonElement>) => {
    e.preventDefault();
    e.stopPropagation();
    if (outOfStock) return;
    addToCart(product, 1);
    setJustAdded(true);
    if (addedTimer.current) clearTimeout(addedTimer.current);
    addedTimer.current = setTimeout(() => setJustAdded(false), 1100);
    toast.success("Added to cart", {
      action: {
        label: "View Cart",
        onClick: () => navigate("/cart"),
      },
    });
  };

  return (
    <motion.div whileHover={{ y: -8 }} transition={{ duration: 0.25 }}>
      <Card className="group overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-sm transition-all duration-300 hover:shadow-xl">
        <Link to={`/products/${product.id}`}>
          <div className="relative overflow-hidden bg-[#FAFAF7]">
            <span className="absolute left-4 top-4 z-10 rounded-full bg-green-700 px-3 py-1 text-xs font-semibold text-white">
              100% Natural
            </span>

            {outOfStock ? (
              <span className="absolute right-4 top-4 z-10 rounded-full bg-gray-700 px-3 py-1 text-xs font-semibold text-white">
                Out of Stock
              </span>
            ) : (
              discount > 0 && (
                <span className="absolute right-4 top-4 z-10 rounded-full bg-red-600 px-3 py-1 text-xs font-semibold text-white">
                  {discount}% OFF
                </span>
              )
            )}

            <div className="flex h-72 items-center justify-center p-8">
              <img
                src={product.imageUrl}
                alt={`${product.name} - Aruvi Organics`}
                loading="lazy"
                width={400}
                height={400}
                className={`h-full object-contain transition-transform duration-300 group-hover:scale-105 ${
                  outOfStock ? "opacity-60 grayscale" : ""
                }`}
              />
            </div>
          </div>

          <CardContent className="space-y-3 p-6">
            <h3 className="line-clamp-2 min-h-[56px] text-lg font-semibold text-gray-900">
              {product.name}
            </h3>

            <p className="text-sm font-medium text-gray-500">
              {product.sizeLabel}
            </p>

            <div className="flex items-end gap-3">
              <span className="text-3xl font-bold text-green-700">
                ₹{product.sellingPrice}
              </span>
              {product.mrp > product.sellingPrice && (
                <span className="pb-1 text-lg text-gray-400 line-through">
                  ₹{product.mrp}
                </span>
              )}
            </div>
          </CardContent>
        </Link>

        <div className="border-t bg-gray-50 p-4">
          {outOfStock ? (
            <Button
              className="w-full rounded-xl"
              variant="secondary"
              disabled
            >
              Out of Stock
            </Button>
          ) : justAdded ? (
            <Button
              className="w-full rounded-xl bg-green-600 hover:bg-green-600"
              aria-live="polite"
            >
              <Check className="mr-2 h-4 w-4" />
              Added ✓
            </Button>
          ) : quantity === 0 ? (
            <Button
              className="w-full rounded-xl bg-green-700 transition-transform duration-150 hover:bg-green-800 active:scale-95"
              onClick={handleAddToCart}
            >
              <ShoppingCart className="mr-2 h-4 w-4" />
              Add To Cart
            </Button>
          ) : (
            <div className="flex h-10 items-center justify-between rounded-xl bg-green-700 px-2 shadow-sm">
              <Button
                variant="secondary"
                size="icon"
                aria-label="Decrease quantity"
                className="h-8 w-8 rounded-full bg-white text-green-700 hover:bg-green-100"
                onClick={() =>
                  quantity === 1
                    ? removeFromCart(product.id)
                    : updateQuantity(product.id, quantity - 1)
                }
              >
                <Minus className="h-4 w-4" />
              </Button>

              <motion.span
                key={quantity}
                initial={{ scale: 0.8 }}
                animate={{ scale: 1 }}
                transition={{ duration: 0.15 }}
                className="text-base font-semibold text-white"
              >
                {quantity}
              </motion.span>

              <Button
                variant="secondary"
                size="icon"
                aria-label="Increase quantity"
                className="h-8 w-8 rounded-full bg-white text-green-700 hover:bg-green-100"
                onClick={() => updateQuantity(product.id, quantity + 1)}
              >
                <Plus className="h-4 w-4" />
              </Button>
            </div>
          )}
        </div>
      </Card>
    </motion.div>
  );
};

export default ProductCard;
