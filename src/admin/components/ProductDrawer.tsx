import { useEffect } from "react";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { toast } from "sonner";
import type {
  Product,
  // CreateProductRequest,
  UpdateProductRequest,
} from "../types/product";

import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
} from "@/components/ui/sheet";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";

export const productSchema = z.object({
  name: z.string().min(2, "Product name is required"),
  description: z.string().min(5, "Description is too short"),
  category: z.string().min(1, "Category is required"),
  brand: z.string().min(1, "Brand is required"),
  mrp: z.number().positive("MRP must be greater than 0"),
  sellingPrice: z.number().positive("Selling price must be greater than 0"),
  stock: z.number().min(0, "Stock cannot be negative"),
  weight: z.number().positive("Weight must be greater than 0"),
});

type ProductForm = z.infer<typeof productSchema>;

interface Props {
  open: boolean;
  onClose: () => void;
  product?: Product;

  onSave: () => void;

  // createProduct: (
  //   product: CreateProductRequest
  // ) => Promise<void>;

  updateProduct: (
    id: number,
    product: UpdateProductRequest
  ) => Promise<void>;
}
const ProductDrawer = ({
  open,
  onClose,
  product,
  onSave,
  // createProduct,
  updateProduct,
}: Props) => {



const {
  register,
  handleSubmit,
  reset,
  formState: {
    errors,
    isSubmitting,
  },
} = useForm<ProductForm>({
  resolver: zodResolver(productSchema),
});

useEffect(() => {

  if (product) {

    reset({
      name: product.name,
      description: product.description,
      category: product.category,
      brand: product.brand,
      mrp: product.mrp,
      sellingPrice: product.sellingPrice,
      stock: product.stock,
      weight: product.weight,
    });

  } else {

    reset({
      name: "",
      description: "",
      category: "",
      brand: "Aruvi Organics",
      mrp: 0,
      sellingPrice: 0,
      stock: 0,
      weight: 0,
    });

  }

}, [product, reset]);



const onSubmit = async (
  data: ProductForm
) => {

  try {

    if (product) {

      await updateProduct(product.id, {
        ...product,
        ...data,
      });

      toast.success("Product Updated");

    } else {

      // await createProduct(data);

      toast.success("Product Added");

    }

    onSave();

    onClose();

  } catch {

    toast.error("Something went wrong.");

  }

};

return (
  <Sheet open={open} onOpenChange={onClose}>
    <SheetContent className="w-full overflow-y-auto sm:max-w-2xl">

      <SheetHeader>
        <SheetTitle className="text-2xl font-bold">
          {product ? "Edit Product" : "Add Product"}
        </SheetTitle>
      </SheetHeader>

      <form
        onSubmit={handleSubmit(onSubmit)}
        className="mt-8 flex h-full flex-col"
      >
        <div className="space-y-6">

  <div>

    <h3 className="mb-4 text-lg font-semibold">
      Basic Information
    </h3>

    <div className="grid gap-5">

      <div>

        <label className="mb-2 block text-sm font-medium">
          Product Name
        </label>

        <Input
          {...register("name")}
          placeholder="Bilona Cow Ghee"
        />

        {errors.name && (
          <p className="mt-1 text-sm text-red-500">
            {errors.name.message}
          </p>
        )}

      </div>

      <div>

        <label className="mb-2 block text-sm font-medium">
          Brand
        </label>

        <Input
          {...register("brand")}
        />

      </div>

      <div>

        <label className="mb-2 block text-sm font-medium">
          Category
        </label>

        <Input
          {...register("category")}
          placeholder="Ghee"
        />

      </div>

    </div>

  </div>



  <div>

  <h3 className="mb-4 text-lg font-semibold">
    Pricing
  </h3>

  <div className="grid grid-cols-2 gap-5">

    <div>

      <label className="mb-2 block text-sm font-medium">
        MRP
      </label>

      <Input
        type="number"
        {...register("mrp", { valueAsNumber: true })}
      />

    </div>

    <div>

      <label className="mb-2 block text-sm font-medium">
        Selling Price
      </label>

      <Input
        type="number"
        {...register("sellingPrice", { valueAsNumber: true })}
      />

    </div>

  </div>

</div>

<div>

  <h3 className="mb-4 text-lg font-semibold">
    Inventory
  </h3>

  <div className="grid grid-cols-2 gap-5">

    <div>

      <label className="mb-2 block text-sm font-medium">
        Weight
      </label>

      <Input
        type="number"
        {...register("weight", { valueAsNumber: true })}
      />

    </div>

    <div>

      <label className="mb-2 block text-sm font-medium">
        Stock
      </label>

      <Input
        type="number"
        {...register("stock", { valueAsNumber: true })}
      />

    </div>

  </div>

</div>


<div>

  <h3 className="mb-4 text-lg font-semibold">
    Description
  </h3>

  <Textarea
    rows={6}
    {...register("description")}
    placeholder="Describe your product..."
  />

</div>

</div>

<div className="sticky bottom-0 mt-10 flex justify-end gap-3 border-t bg-white py-5">

  <Button
    type="button"
    variant="outline"
    onClick={onClose}
  >
    Cancel
  </Button>

  <Button
    type="submit"
    disabled={isSubmitting}
    className="min-w-[160px] bg-green-700 hover:bg-green-800"
  >
    {isSubmitting
      ? "Saving..."
      : product
      ? "Update Product"
      : "Save Product"}
  </Button>

</div>

</form>

</SheetContent>

</Sheet>
);
};

export default ProductDrawer;