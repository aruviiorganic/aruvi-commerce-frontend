import { useEffect } from "react";
import { useForm } from "react-hook-form";
import { toast } from "sonner";

import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
} from "@/components/ui/sheet";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";

import { adjustStock } from "../api/inventoryApi";
import type {
  Inventory,
  InventoryAdjustment,
} from "../types/inventory";

interface Props {
  open: boolean;
  onClose: () => void;
  product?: Inventory;
  onSuccess: () => void;
}

const AdjustStockDrawer = ({
  open,
  onClose,
  product,
  onSuccess,
}: Props) => {

  const {
    register,
    handleSubmit,
    reset,
    watch,
    formState: {
      isSubmitting,
    },
  } = useForm<InventoryAdjustment>({
    defaultValues: {
      quantity: 0,
      reason: "",
      type: "ADJUSTMENT",
    },
  });

  useEffect(() => {

    if (open) {

      reset({
        quantity: 0,
        reason: "",
        type: "ADJUSTMENT",
      });

    }

  }, [open, reset]);

  const quantity = Number(watch("quantity")) || 0;

  const type = watch("type");

  const currentStock =
    product?.currentStock ?? 0;

  const previewStock =
    currentStock +
    (
      type === "DAMAGED"
        ? -quantity
        : quantity
    );

  const onSubmit = async (
    data: InventoryAdjustment
  ) => {

    if (!product) return;

    try {

      await adjustStock({

        productId:
          product.productId,

        quantity:
          data.type === "DAMAGED"
            ? -Math.abs(data.quantity)
            : Math.abs(data.quantity),

        reason:
          data.reason,

        type:
          data.type,

      });

      toast.success(
        "Inventory Updated Successfully"
      );

      onSuccess();

      onClose();

    } catch {

      toast.error(
        "Unable to update inventory."
      );

    }

  };

  return (

    <Sheet
      open={open}
      onOpenChange={onClose}
    >

      <SheetContent className="w-full overflow-y-auto sm:max-w-lg">

        <SheetHeader>

          <SheetTitle className="text-2xl">

            Adjust Inventory

          </SheetTitle>

        </SheetHeader>

        {product && (

          <div className="mt-8">

            <div className="mb-8 rounded-xl border bg-gray-50 p-5">

              <h3 className="font-semibold">

                {product.productName}

              </h3>

              <p className="mt-2 text-sm text-gray-500">

                Category : {product.category}

              </p>

            </div>

            <form
              onSubmit={handleSubmit(onSubmit)}
              className="space-y-6"
            >

              <div>

                <label className="mb-2 block text-sm font-medium">

                  Current Stock

                </label>

                <Input
                  value={currentStock}
                  disabled
                />

              </div>

              <div>

                <label className="mb-2 block text-sm font-medium">

                  Adjustment Type

                </label>

                <select
                  {...register("type")}
                  className="w-full rounded-md border p-3"
                >

                  <option value="MANUFACTURED">

                    Manufactured

                  </option>

                  <option value="PURCHASE">

                    Purchase

                  </option>

                  <option value="RETURN">

                    Return

                  </option>

                  <option value="DAMAGED">

                    Damaged

                  </option>

                  <option value="ADJUSTMENT">

                    Manual Adjustment

                  </option>

                </select>

              </div>

              <div>

                <label className="mb-2 block text-sm font-medium">

                  Quantity

                </label>

                <Input
                  type="number"
                  min={1}
                  {...register("quantity", {
                    valueAsNumber: true,
                  })}
                />

              </div>

              <div>

                <label className="mb-2 block text-sm font-medium">

                  Reason

                </label>

                <Textarea
                  rows={4}
                  placeholder="Fresh batch prepared..."
                  {...register("reason")}
                />

              </div>

              <div className="rounded-xl border bg-green-50 p-5">

                <p className="text-sm text-gray-600">

                  Stock Preview

                </p>

                <div className="mt-3 flex items-center justify-center gap-6">

                  <span className="text-2xl font-bold">

                    {currentStock}

                  </span>

                  <span className="text-2xl">

                    →

                  </span>

                  <span className="text-3xl font-bold text-green-700">

                    {previewStock}

                  </span>

                </div>

              </div>

              <div className="flex justify-end gap-3 border-t pt-6">

                <Button
                  type="button"
                  variant="outline"
                  onClick={onClose}
                >

                  Cancel

                </Button>

                <Button
                  type="submit"
                  disabled={
                    isSubmitting
                  }
                  className="bg-green-700 hover:bg-green-800"
                >

                  {isSubmitting
                    ? "Saving..."
                    : "Save Changes"}

                </Button>

              </div>

            </form>

          </div>

        )}

      </SheetContent>

    </Sheet>

  );

};

export default AdjustStockDrawer;