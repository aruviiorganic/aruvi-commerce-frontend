import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
} from "@/components/ui/sheet";

import type { Sale } from "../types/sale";

interface Props {
  open: boolean;
  onClose: () => void;
  sale?: Sale;
}

const SaleViewDrawer = ({
  open,
  onClose,
  sale,
}: Props) => {

  if (!sale) return null;

  return (
    <Sheet
      open={open}
      onOpenChange={onClose}
    >
      <SheetContent className="sm:max-w-xl overflow-y-auto">

        <SheetHeader>

          <SheetTitle>

            Sale #{sale.id}

          </SheetTitle>

        </SheetHeader>

        <div className="mt-8 space-y-8">

          <div>

            <h3 className="font-semibold mb-3">

              Customer

            </h3>

            <p>{sale.customerName}</p>

            <p className="text-gray-500">

              {sale.phoneNumber}

            </p>

          </div>

          <div>

            <h3 className="font-semibold mb-3">

              Products

            </h3>

            <div className="space-y-3">

              {sale.items.map(item => (

                <div
                  key={item.productId}
                  className="rounded-xl border p-4 flex justify-between"
                >

                  <div>

                    <p className="font-medium">

                      {item.productName}

                    </p>

                    <p className="text-sm text-gray-500">

                      {item.quantity} × ₹{item.sellingPrice}

                    </p>

                  </div>

                  <div className="font-semibold">

                    ₹{item.total}

                  </div>

                </div>

              ))}

            </div>

          </div>

          <div className="border-t pt-5">

            <div className="flex justify-between">

              <span>Total</span>

              <span className="text-2xl font-bold">

                ₹{sale.totalAmount}

              </span>

            </div>

          </div>

        </div>

      </SheetContent>

    </Sheet>
  );

};

export default SaleViewDrawer;