export interface Product {
  id: number;
  name: string;
  description: string;
  category: string;
  brand: string;
  mrp: number;
  sellingPrice: number;
  stock: number;
  weight: number;
  imageUrl?: string;
  isActive: boolean;
}

export type CreateProductRequest = Omit<
  Product,
  "id" | "imageUrl" | "isActive"
>;

export type UpdateProductRequest = Product;