import { ArrowLeft } from "lucide-react";
import { Link, useParams } from "react-router-dom";
import { useProduct } from "../hooks/useProduct";

const ProductDetailsPage = () => {
  const { id } = useParams();

  const {
    product,
    loading,
    error,
  } = useProduct(Number(id));

  if (loading) {
    return (
      <div className="container mx-auto px-4 py-16">
        Loading...
      </div>
    );
  }

  if (error || !product) {
    return (
      <div className="container mx-auto px-4 py-16 text-red-500">
        Product not found.
      </div>
    );
  }

  const discount = Math.round(
    ((product.mrp - product.sellingPrice) /
      product.mrp) *
    100
  );

  return (
    <section className="container mx-auto px-4 py-12">

      <Link
        to="/shop"
        className="mb-8 inline-flex items-center gap-2 text-green-700 hover:underline"
      >
        <ArrowLeft className="h-4 w-4" />
        Back to Shop
      </Link>

      <div className="grid gap-10 md:grid-cols-2">

        {/* Left */}

        <div className="rounded-xl border bg-white p-6">

          <img
            src={product.imageUrl}
            alt={product.name}
            onError={(e) => {
              e.currentTarget.src = "/placeholder-product.png";
            }}
            className="mx-auto h-[450px] object-contain"
          />

        </div>

        {/* Right */}
        <h1 className="text-4xl font-bold text-green-900">
          {product.name}
        </h1>
        <p className="mt-2 text-lg text-gray-500">
          {product.brand}
        </p>
        <div className="mt-5 flex items-center gap-2">

          <span className="text-yellow-500">
            ⭐⭐⭐⭐⭐
          </span>

          <span className="text-gray-600">
            4.9 (128 Reviews)
          </span>

        </div>
        <div className="mt-8 flex items-center gap-4">

          <span className="text-4xl font-bold text-green-700">
            ₹{product.sellingPrice}
          </span>

          <span className="text-xl text-gray-400 line-through">
            ₹{product.mrp}
          </span>

          <span className="rounded-full bg-red-100 px-3 py-1 text-sm font-semibold text-red-700">
            {discount}% OFF
          </span>

        </div>
        <div className="mt-8">

          <h2 className="mb-2 text-xl font-semibold">
            Description
          </h2>

          <p className="leading-8 text-gray-600">
            {product.description}
          </p>

        </div>

        <div>

        </div>

      </div>

    </section>
  );
};

export default ProductDetailsPage;