import { PackageSearch } from "lucide-react";

const EmptyProducts = () => {
    return (
        <div className="py-20 text-center">

            <PackageSearch className="mx-auto h-14 w-14 text-gray-400" />

            <h3 className="mt-4 text-xl font-semibold">
                No products found
            </h3>

            <p className="mt-2 text-gray-500">
                Try changing your search or category.
            </p>

        </div>
    );
};

export default EmptyProducts;