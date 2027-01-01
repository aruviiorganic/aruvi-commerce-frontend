import { useEffect, useState } from "react";

import ProductGrid from "../components/ProductGrid";
import ProductSkeleton from "../components/ProductSkeleton";
import { Button } from "@/components/ui/button";
import { useProducts } from "../hooks/useProducts";
import SearchBar from "../components/SearchBar";
import { useSearchParams } from "react-router-dom";
import { useSeo } from "@/hooks/useSeo";

const categories = [
    "All",
    "Ghee",
    "Coconut Oil",
    "Groundnut Oil",
    "Spices",
    "Honey",
];

const ShopPage = () => {
    useSeo({
        title: "Shop Pure Cow Ghee, Oils & Whole Pepper | Aruvi Organics",
        description:
            "Shop Aruvi Organics pure cow ghee, wood-pressed coconut oil, groundnut oil, whole black pepper and honey. Prices shown on each product; order on WhatsApp.",
        path: "/shop",
    });
    const [searchParams] = useSearchParams();

const categoryFromUrl =
  searchParams.get("category") ?? "All";

const [selectedCategory, setSelectedCategory] =
  useState(categoryFromUrl);

    useEffect(() => {
        setSelectedCategory(categoryFromUrl);
    }, [categoryFromUrl]);

    const { products, loading, error } = useProducts();
    const [searchTerm, setSearchTerm] = useState("");

    // const [selectedCategory, setSelectedCategory] = useState("All");

    const filteredProducts = products.filter((product) => {
        const categoryName = product.category ?? "";
        const matchesCategory =
            selectedCategory === "All" ||
            categoryName.toLowerCase() === selectedCategory.toLowerCase();

        const matchesSearch = product.name
            .toLowerCase()
            .includes(searchTerm.toLowerCase());

        return matchesCategory && matchesSearch;
    });

    if (loading) {
        return (
            <div className="container mx-auto px-4 py-16">
                <ProductSkeleton count={8} />
            </div>
        );
    }

    if (error) {
        return (
            <div className="py-20 text-center text-red-500">
                {error}
            </div>
        );
    }

    return (
        <section className="container mx-auto px-4 py-16">

            {/* Heading */}

            <div className="mb-12 text-center">

                <h1 className="text-4xl font-bold text-green-900">
                    Our Products
                </h1>

                <p className="mt-3 text-gray-600">
                    Pure cow ghee, wood-pressed oils and whole pepper. Order on WhatsApp.
                </p>

            </div>

            {/* Search */}

            <SearchBar
                value={searchTerm}
                onChange={setSearchTerm}
            />

            {/* Categories */}

            <div className="mb-10 flex flex-wrap justify-center gap-3">

                {categories.map((category) => (

                    <Button
                        key={category}
                        variant={
                            selectedCategory === category
                                ? "default"
                                : "outline"
                        }
                        className={`rounded-full transition-all ${selectedCategory === category
                                ? "bg-green-700 text-white hover:bg-green-800"
                                : ""
                            }`}
                        onClick={() => setSelectedCategory(category)}
                    >
                        {category}
                    </Button>

                ))}

            </div>

            {/* Count */}

            <p className="mb-8 text-sm text-gray-500">
                Showing {filteredProducts.length} Products
            </p>
            {/* Grid */}

            <ProductGrid products={filteredProducts} />

        </section>
    );
};

export default ShopPage;