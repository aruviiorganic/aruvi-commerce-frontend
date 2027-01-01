export interface Product {
    id: number;
    name: string;
    description: string;
    mrp: number;
    sellingPrice: number;
    stock: number;
    imageUrl: string;
    category: string;
    brand: string;
    featured?: boolean;
    rating?: number;
    weight: number;
    /** Display size, e.g. "500 ml", "1 Litre", "250 g". */
    sizeLabel: string;
    isActive?: boolean;
}
