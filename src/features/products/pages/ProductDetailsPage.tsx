import { useEffect, useRef, useState } from "react";
import { ArrowLeft, ShoppingCart, Plus, Minus, MessageCircle, Check } from "lucide-react";
import { Link, useNavigate, useParams } from "react-router-dom";
import { useProduct } from "../hooks/useProduct";
import { useCart } from "../hooks/useCart";
import { Button } from "@/components/ui/button";
import { toast } from "sonner";
import { SITE_URL, WHATSAPP_ENQUIRY_URL } from "@/config/site";
import { useSeo } from "@/hooks/useSeo";

const ProductDetailsPage = () => {
  const { id } = useParams();
  const { product, loading, error } = useProduct(Number(id));
  const { addToCart } = useCart();
  const navigate = useNavigate();
  const [quantity, setQuantity] = useState(1);
  const [justAdded, setJustAdded] = useState(false);
  const addedTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  useSeo({
    title: product
      ? `${product.name} - ₹${product.sellingPrice} | Aruvi Organics`
      : "Product | Aruvi Organics",
    description: product
      ? `${product.description} ${product.sizeLabel} for ₹${product.sellingPrice}. Order on WhatsApp from Aruvi Organics.`
      : "Aruvi Organics products. Order on WhatsApp.",
    path: product ? `/products/${product.id}` : undefined,
  });

  // Product structured data for search engines.
  useEffect(() => {
    if (!product) return;
    const image = product.imageUrl.startsWith("http")
      ? product.imageUrl
      : `${SITE_URL}${product.imageUrl}`;
    const script = document.createElement("script");
    script.type = "application/ld+json";
    script.dataset.productSchema = String(product.id);
    script.textContent = JSON.stringify({
      "@context": "https://schema.org",
      "@type": "Product",
      name: product.name,
      description: product.description,
      image,
      sku: String(product.id),
      category: product.category,
      brand: { "@type": "Brand", name: "Aruvi Organics" },
      offers: {
        "@type": "Offer",
        url: `${SITE_URL}/products/${product.id}`,
        priceCurrency: "INR",
        price: product.sellingPrice,
        availability:
          product.stock > 0
            ? "https://schema.org/InStock"
            : "https://schema.org/OutOfStock",
      },
    });
    document.head.appendChild(script);
    return () => {
      script.remove();
    };
  }, [product]);

  useEffect(
    () => () => {
      if (addedTimer.current) clearTimeout(addedTimer.current);
    },
    []
  );

  if (loading) {
    return (
      <div className="container mx-auto px-4 py-16">Loading...</div>
    );
  }

  if (error || !product) {
    return (
      <div className="container mx-auto px-4 py-16 text-center">
        <p className="text-lg font-semibold text-gray-900">
          Product not found.
        </p>
        <Link to="/shop" className="mt-4 inline-block text-green-700 hover:underline">
          Back to Shop
        </Link>
      </div>
    );
  }

  const outOfStock = product.stock <= 0;
  const discount =
    product.mrp > product.sellingPrice
      ? Math.round(((product.mrp - product.sellingPrice) / product.mrp) * 100)
      : 0;

  const handleAddToCart = () => {
    if (outOfStock) return;
    addToCart(product, quantity);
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
    <section className="container mx-auto px-4 py-12">
      <Link
        to="/shop"
        className="mb-8 inline-flex items-center gap-2 text-green-700 hover:underline"
      >
        <ArrowLeft className="h-4 w-4" />
        Back to Shop
      </Link>

      <div className="grid gap-10 md:grid-cols-2">
        <div className="relative rounded-xl border bg-[#FAFAF7] p-6">
          {outOfStock && (
            <span className="absolute left-4 top-4 z-10 rounded-full bg-gray-700 px-3 py-1 text-xs font-semibold text-white">
              Out of Stock
            </span>
          )}
          <img
            src={product.imageUrl}
            alt={`${product.name} - Aruvi Organics`}
            width={600}
            height={600}
            fetchPriority="high"
            className={`mx-auto h-[380px] object-contain md:h-[450px] ${
              outOfStock ? "opacity-60 grayscale" : ""
            }`}
          />
        </div>

        <div>
          <p className="text-sm font-semibold uppercase tracking-widest text-green-700">
            {product.category}
          </p>
          <h1 className="mt-2 text-4xl font-bold text-green-900">
            {product.name}
          </h1>
          <p className="mt-2 text-lg text-gray-500">
            {product.brand} · {product.sizeLabel}
          </p>

          <div className="mt-6 flex flex-wrap items-center gap-4">
            <span className="text-4xl font-bold text-green-700">
              ₹{product.sellingPrice}
            </span>
            {product.mrp > product.sellingPrice && (
              <>
                <span className="text-xl text-gray-400 line-through">
                  ₹{product.mrp}
                </span>
                <span className="rounded-full bg-red-100 px-3 py-1 text-sm font-semibold text-red-700">
                  {discount}% OFF
                </span>
              </>
            )}
          </div>

          <p className="mt-3 text-sm text-gray-500">
            Delivery charge and payment will be confirmed on WhatsApp.
          </p>

          <div className="mt-8">
            <h2 className="mb-2 text-xl font-semibold">Description</h2>
            <p className="leading-8 text-gray-600">{product.description}</p>
          </div>

          {outOfStock ? (
            <div className="mt-8 space-y-4">
              <Button className="w-full rounded-xl" variant="secondary" disabled>
                Out of Stock
              </Button>
              <a
                href={WHATSAPP_ENQUIRY_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center gap-2 text-sm font-medium text-green-700 hover:underline"
              >
                <MessageCircle className="h-4 w-4" />
                Ask us on WhatsApp when it will be back
              </a>
            </div>
          ) : (
            <div className="mt-8 flex flex-wrap items-center gap-4">
              <div className="flex items-center rounded-full border">
                <Button
                  variant="ghost"
                  size="icon"
                  aria-label="Decrease quantity"
                  className="rounded-full"
                  onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                >
                  <Minus className="h-4 w-4" />
                </Button>
                <span className="w-10 text-center font-semibold">
                  {quantity}
                </span>
                <Button
                  variant="ghost"
                  size="icon"
                  aria-label="Increase quantity"
                  className="rounded-full"
                  onClick={() => setQuantity((q) => q + 1)}
                >
                  <Plus className="h-4 w-4" />
                </Button>
              </div>

              <Button
                className={`flex-1 rounded-xl py-6 text-lg transition-transform duration-150 active:scale-95 ${
                  justAdded
                    ? "bg-green-600 hover:bg-green-600"
                    : "bg-green-700 hover:bg-green-800"
                }`}
                onClick={handleAddToCart}
                aria-live="polite"
              >
                {justAdded ? (
                  <>
                    <Check className="mr-2 h-5 w-5" />
                    Added ✓
                  </>
                ) : (
                  <>
                    <ShoppingCart className="mr-2 h-5 w-5" />
                    Add To Cart
                  </>
                )}
              </Button>
            </div>
          )}
        </div>
      </div>
    </section>
  );
};

export default ProductDetailsPage;
