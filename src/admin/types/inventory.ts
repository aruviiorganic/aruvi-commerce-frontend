export interface Inventory {

    productId:number;

    productName:string;

    category:string;

    currentStock:number;

    minimumStock:number;

    active:boolean;

    status:string;

}

export interface InventoryHistory {

    id:number;

    productName:string;

    quantity:number;

    type:string;

    reason:string;

    stockBefore:number;

    stockAfter:number;

    createdAt:string;

}

export interface InventoryAdjustment {

    productId:number;

    quantity:number;

    type:string;

    reason:string;

}