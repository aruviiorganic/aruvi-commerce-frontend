export interface SaleItem {
  productId: number;
  productName: string;
  quantity: number;
  sellingPrice: number;
  total: number;
}

export interface Sale {
  id: number;
  customerName: string;
  phoneNumber: string;
  paymentMethod: string;
  source: string;
  notes: string;
  totalAmount: number;
  saleDate: string;
  items: SaleItem[];
}

export interface SalePage {
  content: Sale[];
  totalPages: number;
  totalElements: number;
}

export interface SelectedProduct {

    productId:number;

    productName:string;

    sellingPrice:number;

    quantity:number;

    stock:number;

}

export interface CreateSaleItemRequest {
    productId: number;
    quantity: number;
    sellingPrice: number;
}

export interface CreateSaleRequest {
    customerName?: string;
    phoneNumber?: string;
    paymentMethod: string;
    source: string;
    notes?: string;
    items: CreateSaleItemRequest[];
}