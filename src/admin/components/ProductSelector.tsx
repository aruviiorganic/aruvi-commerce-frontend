import { useMemo, useState } from "react";
import { Search } from "lucide-react";

import type { Product } from "../types/product";
import type { SelectedProduct } from "../types/sale";

interface Props {

    products: Product[];

    selectedProducts: SelectedProduct[];

    setSelectedProducts: React.Dispatch<
        React.SetStateAction<
            SelectedProduct[]
        >
    >;

}

const ProductSelector = ({
    products,
    selectedProducts,
    setSelectedProducts,
}: Props) => {

    const [search, setSearch] =
        useState("");

    const filteredProducts =
        useMemo(() => {

            return products.filter(product =>

                product.name
                    .toLowerCase()
                    .includes(
                        search.toLowerCase()
                    )

            );

        }, [products, search]);

    const addProduct = (
        product: Product
    ) => {

        if (
            selectedProducts.some(
                p =>
                    p.productId === product.id
            )
        ) return;

        setSelectedProducts([
            ...selectedProducts,
            {
                productId: product.id,
                productName: product.name,
                sellingPrice:
                    product.sellingPrice,
                quantity: 1,
                stock: product.stock,
            },
        ]);

    };

    return (

        <div>

            <div className="relative">

                <Search
                    className="
                    absolute
                    left-3
                    top-3.5
                    h-4
                    w-4
                    text-gray-400
                    "
                />

                <input

                    value={search}

                    onChange={(e)=>
                        setSearch(
                            e.target.value
                        )
                    }

                    placeholder="Search products..."

                    className="
                    w-full
                    rounded-xl
                    border
                    py-3
                    pl-10
                    pr-4
                    "

                />

            </div>

            <div
                className="
                mt-5
                space-y-3
                max-h-72
                overflow-y-auto
                "
            >

                {

                    filteredProducts.map(
                        product => (

                        <div

                            key={product.id}

                            className="
                            flex
                            items-center
                            justify-between
                            rounded-xl
                            border
                            p-4
                            "

                        >

                            <div>

                                <h4
                                className="font-semibold"
                                >

                                    {product.name}

                                </h4>

                                <p
                                className="text-sm text-gray-500"
                                >

                                    ₹{product.sellingPrice}

                                </p>

                            </div>

                            <button

                                type="button"

                                onClick={()=>
                                    addProduct(product)
                                }

                                className="
                                rounded-lg
                                bg-green-700
                                px-4
                                py-2
                                text-white
                                "

                            >

                                Add

                            </button>

                        </div>

                    ))

                }

            </div>

        </div>

    );

};

export default ProductSelector;