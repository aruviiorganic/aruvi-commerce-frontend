import Container from "@/components/layout/Container";
import { useProducts } from "../hooks/useProducts";
import ProductGrid from "./ProductGrid";
import ProductSkeleton from "./ProductSkeleton";

const FeaturedProducts = () => {
  const { products, loading, error } = useProducts();

  const featuredProducts =
   products && products?.filter((p) => p.featured).length > 0
      ? products.filter((p) => p.featured)
      : products.slice(0, 4);

  return (
    <section className="py-24">
      <Container>

        <div className="mb-14 text-center">

          <p className="font-semibold uppercase tracking-widest text-green-700">
            Our Collection
          </p>

          <h2 className="mt-3 text-4xl font-bold">
            Best Sellers
          </h2>

          <p className="mx-auto mt-5 max-w-2xl text-gray-600">
            Handcrafted, farm-fresh and naturally processed products
            made with care for your family.
          </p>

        </div>

        {loading && (
          <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
            {[...Array(4)].map((_, index) => (
              <ProductSkeleton key={index} />
            ))}
          </div>
        )}

        {!loading && error && (
          <div className="text-center text-red-500">
            {error}
          </div>
        )}

        {!loading && !error && (
          <ProductGrid products={featuredProducts} />
        )}

      </Container>
    </section>
  );
};

export default FeaturedProducts;