import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";

import {
    Sheet,
    SheetContent,
    SheetHeader,
    SheetTitle,
} from "@/components/ui/sheet";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { useAdminProducts } from "../hooks/useAdminProducts";
import type { CreateSaleRequest, SelectedProduct } from "../types/sale";
import { useState } from "react";
import ProductSelector from "./ProductSelector";
import { toast } from "sonner";

const saleSchema = z.object({

    customerName: z.string().optional(),

    phoneNumber: z.string().optional(),

    paymentMethod: z.string(),

    source: z.string(),

    notes: z.string().optional(),

});

type SaleForm = z.infer<typeof saleSchema>;

interface Props {

    open: boolean;

    onClose: () => void;

    onSave: () => void;

    createSale: (
        sale: CreateSaleRequest
    ) => Promise<void>;

}

const SaleDrawer = ({
    open,
    onClose,
    onSave,
    createSale
}: Props) => {

    const {
        products,
    } = useAdminProducts();

    const [

        selectedProducts,

        setSelectedProducts,

    ] = useState<
        SelectedProduct[]
    >([]);

    const {

        register,

        handleSubmit,

        formState: {

            isSubmitting,

            errors,

        },

    } = useForm<SaleForm>({

        resolver: zodResolver(saleSchema),

        defaultValues: {

            paymentMethod: "UPI",

            source: "STORE",

        },

    });

    const onSubmit = async (
        data: SaleForm
    ) => {
try{
       await createSale({

    customerName:
        data.customerName,

    phoneNumber:
        data.phoneNumber,

    paymentMethod:
        data.paymentMethod,

    source:
        data.source,

    notes:
        data.notes,

    items:
        selectedProducts.map(
            item => ({

                productId:
                    item.productId,

                quantity:
                    item.quantity,

                sellingPrice:
                    item.sellingPrice,

            })
        ),

});
}
catch{

    toast.error(
        "Unable to save sale."
    );

}


toast.success(
    "Sale Recorded Successfully"
);

onSave();

onClose();


    };

    const grandTotal = selectedProducts.reduce(

    (total, item) =>

        total +
        item.quantity *
        item.sellingPrice,

    0

);

    return (

        <Sheet
            open={open}
            onOpenChange={onClose}
        >

            <SheetContent
                className="
                w-full
                sm:max-w-3xl
                overflow-y-auto
                "
            >

                <SheetHeader>

                    <SheetTitle
                        className="text-2xl font-bold"
                    >

                        New Sale

                    </SheetTitle>

                </SheetHeader>

                <form
                    onSubmit={handleSubmit(onSubmit)}
                    className="mt-8 flex flex-col"
                >

                    <div className="space-y-8">

                        {/* Customer */}

                        <section>

                            <h3
                                className="
                                text-lg
                                font-semibold
                                mb-5
                                "
                            >
                                Customer
                            </h3>

                            <div className="grid gap-5">

                                <div>

                                    <label className="text-sm font-medium">

                                        Customer Name

                                    </label>

                                    <Input

                                        {...register("customerName")}

                                        placeholder="Walk-in Customer"

                                        className="mt-2"

                                    />

                                </div>

                                <div>

                                    <label className="text-sm font-medium">

                                        Phone Number

                                    </label>

                                    <Input

                                        {...register("phoneNumber")}

                                        placeholder="9876543210"

                                        className="mt-2"

                                    />

                                </div>

                            </div>

                        </section>

                        {/* Products */}

                        <section>

                            <div
                                className="
                                flex
                                items-center
                                justify-between
                                mb-5
                                "
                            >

                                <h3
                                    className="
                                    text-lg
                                    font-semibold
                                    "
                                >

                                    Products

                                </h3>

                                <Button
                                    type="button"
                                    variant="outline"
                                >

                                    + Add Product

                                </Button>

                            </div>

                            <ProductSelector

                                products={products}

                                selectedProducts={
                                    selectedProducts
                                }

                                setSelectedProducts={
                                    setSelectedProducts
                                }

                            />

                            {selectedProducts.length > 0 && (

    <div className="mt-6 space-y-4">

        {selectedProducts.map((item) => (

            <div
                key={item.productId}
                className="rounded-xl border p-4"
            >

                <div className="flex items-center justify-between">

                    <div>

                        <h4 className="font-semibold">
                            {item.productName}
                        </h4>

                        <p className="text-sm text-gray-500">
                            Stock : {item.stock}
                        </p>

                    </div>

                    <button
                        type="button"
                        onClick={() =>
                            setSelectedProducts(
                                selectedProducts.filter(
                                    p =>
                                        p.productId !== item.productId
                                )
                            )
                        }
                        className="text-red-600 text-sm"
                    >
                        Remove
                    </button>

                </div>

                <div className="mt-4 flex items-center justify-between">

                    <div className="flex items-center gap-3">

                        <Button
                            type="button"
                            variant="outline"
                            size="icon"
                            onClick={() => {

                                setSelectedProducts(

                                    selectedProducts.map(product =>

                                        product.productId === item.productId

                                            ? {
                                                ...product,
                                                quantity:
                                                    Math.max(
                                                        1,
                                                        product.quantity - 1
                                                    ),
                                            }

                                            : product

                                    )

                                );

                            }}
                        >

                            -

                        </Button>

                        <span className="w-8 text-center">

                            {item.quantity}

                        </span>

                        <Button
                            type="button"
                            variant="outline"
                            size="icon"
                            onClick={() => {

                                setSelectedProducts(

                                    selectedProducts.map(product =>

                                        product.productId === item.productId

                                            ? {
                                                ...product,
                                                quantity:
                                                    Math.min(
                                                        product.stock,
                                                        product.quantity + 1
                                                    ),
                                            }

                                            : product

                                    )

                                );

                            }}
                        >

                            +

                        </Button>

                    </div>

                    <div className="text-right">

                        <p className="font-semibold">

                            ₹
                            {item.sellingPrice}

                        </p>

                        <p className="text-sm text-gray-500">

                            Subtotal ₹
                            {item.quantity *
                                item.sellingPrice}

                        </p>

                    </div>

                </div>

            </div>

        ))}

    </div>

)}

                        </section>

                        {/* Payment */}

                        <section>

                            <h3
                                className="
                                text-lg
                                font-semibold
                                mb-5
                                "
                            >

                                Payment

                            </h3>

                            <div className="grid grid-cols-2 gap-5">

                                <div>

                                    <label className="text-sm font-medium">

                                        Payment Method

                                    </label>

                                    <select

                                        {...register("paymentMethod")}

                                        className="
                                        mt-2
                                        w-full
                                        rounded-lg
                                        border
                                        p-3
                                        "
                                    >

                                        <option>

                                            CASH

                                        </option>

                                        <option>

                                            UPI

                                        </option>

                                        <option>

                                            CARD

                                        </option>

                                    </select>

                                </div>

                                <div>

                                    <label className="text-sm font-medium">

                                        Sale Source

                                    </label>

                                    <select

                                        {...register("source")}

                                        className="
                                        mt-2
                                        w-full
                                        rounded-lg
                                        border
                                        p-3
                                        "
                                    >

                                        <option>

                                            STORE

                                        </option>

                                        <option>

                                            APARTMENT

                                        </option>

                                        <option>

                                            WHATSAPP

                                        </option>

                                        <option>

                                            EXHIBITION

                                        </option>

                                    </select>

                                </div>

                            </div>

                        </section>

                        {/* Notes */}

                        <section>

                            <h3
                                className="
                                text-lg
                                font-semibold
                                mb-5
                                "
                            >

                                Notes

                            </h3>

                            <Textarea

                                {...register("notes")}

                                rows={5}

                                placeholder="Additional notes..."

                            />

                        </section>

                    </div>

                    {/* Footer */}

                    <div
                        className="
                        sticky
                        bottom-0
                        mt-10
                        flex
                        items-center
                        justify-between
                        border-t
                        bg-white
                        py-5
                        "
                    >

                        <div>

                            <p
                                className="
                                text-sm
                                text-gray-500
                                "
                            >

                                Grand Total

                            </p>

                            <p
                                className="
                                text-3xl
                                font-bold
                                text-green-700
                                "
                            >

                            ₹{grandTotal.toFixed(2)}

                            </p>

                        </div>

                        <div className="flex gap-3">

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
        isSubmitting ||
        selectedProducts.length === 0
    }
                                className="
                                bg-green-700
                                hover:bg-green-800
                                min-w-[180px]
                                "
                            >

                                {isSubmitting
                                    ? "Saving..."
                                    : "Complete Sale"}

                            </Button>

                        </div>

                    </div>

                </form>

            </SheetContent>

        </Sheet>

    );

};

export default SaleDrawer;