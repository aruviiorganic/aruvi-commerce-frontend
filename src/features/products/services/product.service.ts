import type { Product } from "../types/product";

import gheeImage from "@/assets/images/ghee.png";
import honeyImage from "@/assets/images/honey.png";
import coconutOilImage from "@/assets/images/coconut_oil.png";
// TODO: replace these two placeholders with real pack photos when available.
import groundnutOilImage from "@/assets/images/groundnut-oil-placeholder.svg";
import blackPepperImage from "@/assets/images/black-pepper-placeholder.svg";

/**
 * Single source of truth for the product catalogue.
 * There is no backend: products live here and orders go to WhatsApp.
 * Prices confirmed by Sangeetha on 2027-01-01 - do not change casually.
 * Moringa Powder is not listed yet: size, price and photo are awaited.
 */
export const PRODUCTS: Product[] = [
  { id: 1, name: "Fresh Cow Ghee - 200 ml", description: "Pure cow ghee from Aruvi Organics, made fresh in small batches.", category: "Ghee", brand: "Aruvi Organics", mrp: 250, sellingPrice: 250, stock: 10, weight: 200, sizeLabel: "200 ml", imageUrl: gheeImage, isActive: true },
  { id: 2, name: "Fresh Cow Ghee - 500 ml", description: "Pure cow ghee from Aruvi Organics, made fresh in small batches.", category: "Ghee", brand: "Aruvi Organics", mrp: 490, sellingPrice: 490, stock: 10, weight: 500, sizeLabel: "500 ml", imageUrl: gheeImage, featured: true, isActive: true },
  { id: 3, name: "Fresh Cow Ghee - 1 Litre", description: "Pure cow ghee from Aruvi Organics, made fresh in small batches.", category: "Ghee", brand: "Aruvi Organics", mrp: 989, sellingPrice: 989, stock: 10, weight: 1000, sizeLabel: "1 Litre", imageUrl: gheeImage, isActive: true },
  { id: 4, name: "Hill Harvest Honey - 250 g", description: "Hill Harvest Honey from Aruvi Organics.", category: "Honey", brand: "Aruvi Organics", mrp: 250, sellingPrice: 250, stock: 0, weight: 250, sizeLabel: "250 g", imageUrl: honeyImage, isActive: true },
  { id: 5, name: "Hill Harvest Honey - 500 g", description: "Hill Harvest Honey from Aruvi Organics.", category: "Honey", brand: "Aruvi Organics", mrp: 849, sellingPrice: 849, stock: 0, weight: 500, sizeLabel: "500 g", imageUrl: honeyImage, isActive: true },
  { id: 6, name: "Pure Coconut Oil - 500 ml", description: "Wood-pressed pure coconut oil from Aruvi Organics.", category: "Coconut Oil", brand: "Aruvi Organics", mrp: 280, sellingPrice: 280, stock: 10, weight: 500, sizeLabel: "500 ml", imageUrl: coconutOilImage, isActive: true },
  { id: 7, name: "Pure Coconut Oil - 1 Litre", description: "Wood-pressed pure coconut oil from Aruvi Organics.", category: "Coconut Oil", brand: "Aruvi Organics", mrp: 480, sellingPrice: 480, stock: 10, weight: 1000, sizeLabel: "1 Litre", imageUrl: coconutOilImage, featured: true, isActive: true },
  { id: 8, name: "Wood-Pressed Groundnut Oil - 500 ml", description: "Wood-pressed groundnut oil from Aruvi Organics.", category: "Groundnut Oil", brand: "Aruvi Organics", mrp: 300, sellingPrice: 300, stock: 10, weight: 500, sizeLabel: "500 ml", imageUrl: groundnutOilImage, isActive: true },
  { id: 9, name: "Wood-Pressed Groundnut Oil - 1 Litre", description: "Wood-pressed groundnut oil from Aruvi Organics.", category: "Groundnut Oil", brand: "Aruvi Organics", mrp: 450, sellingPrice: 450, stock: 10, weight: 1000, sizeLabel: "1 Litre", imageUrl: groundnutOilImage, featured: true, isActive: true },
  { id: 10, name: "Black Pepper - 250 g", description: "Whole black pepper from Aruvi Organics.", category: "Spices", brand: "Aruvi Organics", mrp: 399, sellingPrice: 399, stock: 10, weight: 250, sizeLabel: "250 g", imageUrl: blackPepperImage, featured: true, isActive: true },
];

export const getProducts = async (): Promise<Product[]> => PRODUCTS;

export const getProductById = async (id: number): Promise<Product> => {
  const product = PRODUCTS.find((item) => item.id === id);
  if (!product) {
    throw new Error("Product not found");
  }
  return product;
};
