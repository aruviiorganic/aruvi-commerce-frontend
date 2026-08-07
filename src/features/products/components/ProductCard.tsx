import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { ShoppingCart, Star } from "lucide-react";

import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

import type { Product } from "../types/product";
import { useCart } from "@/features/products/hooks/useCart";
import { useState } from "react";

import { toast } from "sonner";
import { Loader2 } from "lucide-react";

interface ProductCardProps {
  product: Product;
}

const ProductCard = ({
  product
}: ProductCardProps) => {
  const discount = Math.round(
    ((product.mrp - product.sellingPrice) / product.mrp) * 100
  );

  const { addToCart } = useCart();

  const [adding, setAdding] = useState(false);

  const weightLabel =
    product.weight >= 1000
      ? `${product.weight / 1000} L`
      : `${product.weight} ml`;

  const handleAddToCart = async (
    e: React.MouseEvent<HTMLButtonElement>
  ) => {
    e.preventDefault();
    e.stopPropagation();

    try {
      setAdding(true);

      await addToCart(product.id, 1);
      toast.success("Added to cart");

    } finally {
      setAdding(false);
    }
  };

  return (
    <motion.div
      whileHover={{
        y: -8,
      }}
      transition={{
        duration: 0.25,
      }}
    >
      <Card className="group overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-sm transition-all duration-300 hover:shadow-xl">

        {/* Clickable Area */}

        <Link to={`/products/${product.id}`}>

          {/* Image */}

          <div className="relative overflow-hidden bg-[#FAFAF7]">

            {/* Organic Badge */}

            <span className="absolute left-4 top-4 z-10 rounded-full bg-green-700 px-3 py-1 text-xs font-semibold text-white">
              Organic
            </span>

            {/* Discount */}

            <span className="absolute right-4 top-4 z-10 rounded-full bg-red-600 px-3 py-1 text-xs font-semibold text-white">
              {discount}% OFF
            </span>

            <div className="flex h-72 items-center justify-center p-8">

              <img
                src={product.imageUrl}
                alt={product.name}
                onError={(e) => {
                  e.currentTarget.src = "/placeholder-product.png";
                }}
                className="h-full object-contain transition-transform duration-300 group-hover:scale-105"
              />

            </div>

          </div>

          <CardContent className="space-y-4 p-6">

            {/* Name */}

            <h3 className="line-clamp-2 min-h-[56px] text-lg font-semibold text-gray-900">
              {product.name}
            </h3>

            {/* Weight */}

            <p className="text-sm font-medium text-gray-500">
              {weightLabel}
            </p>

            {/* Rating */}

            <div className="flex items-center gap-2">

              <Star
                className="h-4 w-4 fill-yellow-400 text-yellow-400"
              />

              <span className="text-sm font-medium">
                4.9
              </span>

              <span className="text-sm text-gray-400">
                (128)
              </span>

            </div>

            {/* Price */}

            <div>

              <div className="flex items-end gap-3">

                <span className="text-3xl font-bold text-green-700">
                  ₹{product.sellingPrice}
                </span>

                <span className="pb-1 text-lg text-gray-400 line-through">
                  ₹{product.mrp}
                </span>

              </div>

              <p className="mt-1 text-sm text-gray-500">
                Inclusive of all taxes
              </p>

            </div>

          </CardContent>

        </Link>

        {/* Footer */}

        <div className="border-t bg-gray-50 p-4">

          <Button
            className="w-full rounded-xl bg-green-700 hover:bg-green-800"
            onClick={handleAddToCart}
            disabled={adding}
          >
            {adding ? (
              <>
                <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                Adding...
              </>
            ) : (
              <>
                <ShoppingCart className="mr-2 h-4 w-4" />
                Add To Cart
              </>
            )}
          </Button>
        </div>

      </Card>
    </motion.div>
  );
};

export default ProductCard;