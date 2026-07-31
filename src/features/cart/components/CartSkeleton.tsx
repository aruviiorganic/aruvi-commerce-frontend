import { Skeleton } from "@/components/ui/skeleton";

const CartSkeleton = () => {
  return (
    <div className="space-y-5">
      {Array.from({ length: 3 }).map((_, index) => (
        <Skeleton
          key={index}
          className="h-32 w-full rounded-lg"
        />
      ))}
    </div>
  );
};

export default CartSkeleton;