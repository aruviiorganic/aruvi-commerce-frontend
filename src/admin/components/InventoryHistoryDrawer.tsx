import {
    Sheet,
    SheetContent,
    SheetHeader,
    SheetTitle,
} from "@/components/ui/sheet";

import type {
    Inventory,
    InventoryHistory,
} from "../types/inventory";

interface Props{

open:boolean;

onClose:()=>void;

product?:Inventory;

history:InventoryHistory[];

}

const InventoryHistoryDrawer=({

open,

onClose,

product,

history,

}:Props)=>{

const rows=

history.filter(

item=>

item.productName===

product?.productName

);

return(

<Sheet

open={open}

onOpenChange={onClose}

>

<SheetContent className="sm:max-w-xl overflow-y-auto">

<SheetHeader>

<SheetTitle>

Inventory History

</SheetTitle>

</SheetHeader>

<div className="mt-8 space-y-4">

{

rows.map(row=>(

<div

key={row.id}

className="rounded-xl border p-5"

>

<div className="flex justify-between">

<div>

<p className="font-semibold">

{row.type}

</p>

<p className="text-sm text-gray-500">

{row.reason}

</p>

</div>

<div>

{

row.quantity>0

?

<span className="font-bold text-green-700">

+{row.quantity}

</span>

:

<span className="font-bold text-red-700">

{row.quantity}

</span>

}

</div>

</div>

<div className="mt-3 text-sm text-gray-500">

{row.stockBefore}

{" → "}

{row.stockAfter}

</div>

<div className="mt-2 text-xs text-gray-400">

{

new Date(

row.createdAt

)

.toLocaleString()

}

</div>

</div>

))

}

</div>

</SheetContent>

</Sheet>

);

};

export default InventoryHistoryDrawer;