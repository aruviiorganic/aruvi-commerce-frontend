
import { Skeleton } from "@/components/ui/skeleton";

type ProductSkeletonProps = {
  count?: number;
};

const ProductSkeleton = ({ count = 1 }: ProductSkeletonProps) => {
  return (
    <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-4">
      {Array.from({ length: count }).map((_, index) => (
        <div
          key={index}
          className="overflow-hidden rounded-3xl border bg-white shadow-sm"
        >
          <div className="relative bg-gradient-to-br from-green-50 to-yellow-50 p-8">
            <Skeleton className="h-6 w-3/4" />
            <Skeleton className="mx-auto mt-4 h-56 w-40 rounded-xl" />
          </div>

          <div className="space-y-4 p-6">
            <Skeleton className="h-6 w-3/4" />

            <div className="flex gap-2">
              <Skeleton className="h-11 w-full rounded-full" />
              <Skeleton className="h-8 w-20" />
            </div>

            <div className="flex gap-3">
              <Skeleton className="h-8 w-20" />
              <div className="h-6 w-16 rounded bg-gray-200 animate-pulse" />
            </div>

            <div className="h-11 w-full rounded-full bg-gray-200 animate-pulse" />
          </div>
        </div>
      ))}
    </div>
  );
};

export default ProductSkeleton;