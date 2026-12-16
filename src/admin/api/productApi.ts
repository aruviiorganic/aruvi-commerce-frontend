import api from "@/config/axios";
import type {
  Product,
  CreateProductRequest,
  UpdateProductRequest,
} from "../types/product";

// interface ProductPage {
//   content: Product[];
//   totalElements: number;
//   totalPages: number;
// }


const localProducts: Product[] = [
  {
    id: 1,
    name: "Fresh Cow Ghee - 200 ml",
    description: "Traditional fresh cow ghee from Aruvi Organics.",
    category: "Ghee",
    brand: "Aruvi Organics",
    mrp: 250,
    sellingPrice: 250,
    stock: 10,
    weight: 200,
    imageUrl: "/favicon.png",
    isActive: true,
  },
  {
    id: 2,
    name: "Fresh Cow Ghee - 500 ml",
    description: "Traditional fresh cow ghee from Aruvi Organics.",
    category: "Ghee",
    brand: "Aruvi Organics",
    mrp: 490,
    sellingPrice: 490,
    stock: 10,
    weight: 500,
    imageUrl: "/favicon.png",
    isActive: true,
  },
  {
    id: 3,
    name: "Fresh Cow Ghee - 1 Litre",
    description: "Traditional fresh cow ghee from Aruvi Organics.",
    category: "Ghee",
    brand: "Aruvi Organics",
    mrp: 989,
    sellingPrice: 989,
    stock: 10,
    weight: 1000,
    imageUrl: "/favicon.png",
    isActive: true,
  },
  {
    id: 4,
    name: "Hill Harvest Honey - 250 g",
    description: "Hill Harvest Honey from Aruvi Organics.",
    category: "Honey",
    brand: "Aruvi Organics",
    mrp: 250,
    sellingPrice: 250,
    stock: 0,
    weight: 250,
    imageUrl: "/favicon.png",
    isActive: true,
  },
  {
    id: 5,
    name: "Hill Harvest Honey - 500 g",
    description: "Hill Harvest Honey from Aruvi Organics.",
    category: "Honey",
    brand: "Aruvi Organics",
    mrp: 849,
    sellingPrice: 849,
    stock: 0,
    weight: 500,
    imageUrl: "/favicon.png",
    isActive: true,
  },
  {
    id: 6,
    name: "Pure Coconut Oil - 500 ml",
    description: "Pure coconut oil from Aruvi Organics.",
    category: "Coconut Oil",
    brand: "Aruvi Organics",
    mrp: 280,
    sellingPrice: 280,
    stock: 10,
    weight: 500,
    imageUrl: "/favicon.png",
    isActive: true,
  },
  {
    id: 7,
    name: "Pure Coconut Oil - 1 Litre",
    description: "Pure coconut oil from Aruvi Organics.",
    category: "Coconut Oil",
    brand: "Aruvi Organics",
    mrp: 480,
    sellingPrice: 480,
    stock: 10,
    weight: 1000,
    imageUrl: "/favicon.png",
    isActive: true,
  },
  {
    id: 8,
    name: "Wood-Pressed Groundnut Oil - 500 ml",
    description: "Wood-pressed groundnut oil from Aruvi Organics.",
    category: "Groundnut Oil",
    brand: "Aruvi Organics",
    mrp: 300,
    sellingPrice: 300,
    stock: 10,
    weight: 500,
    imageUrl: "/favicon.png",
    isActive: true,
  },
  {
    id: 9,
    name: "Wood-Pressed Groundnut Oil - 1 Litre",
    description: "Wood-pressed groundnut oil from Aruvi Organics.",
    category: "Groundnut Oil",
    brand: "Aruvi Organics",
    mrp: 450,
    sellingPrice: 450,
    stock: 10,
    weight: 1000,
    imageUrl: "/favicon.png",
    isActive: true,
  },
  {
    id: 10,
    name: "Black Pepper - 250 g",
    description: "Black pepper from Aruvi Organics.",
    category: "Spices",
    brand: "Aruvi Organics",
    mrp: 399,
    sellingPrice: 399,
    stock: 10,
    weight: 250,
    imageUrl: "/favicon.png",
    isActive: true,
  },
];

export const getProducts = async (): Promise<Product[]> => {
  return localProducts;
};


export const createProduct = async (
  product: CreateProductRequest
) => {
  const response = await api.post<Product>(
    "/products",
    product
  );

  return response.data;
};

export const updateProduct = async (
  id: number,
  product: UpdateProductRequest
) => {
  const response = await api.put<Product>(
    `/products/${id}`,
    product
  );

  return response.data;
};

export const deleteProduct = async (id: number) => {
  await api.delete(`/products/${id}`);
};

export const uploadImage = async (file: File) => {
  const formData = new FormData();

  formData.append("file", file);

  const response = await api.post(
    "/products/upload",
    formData,
    {
      headers: {
        "Content-Type": "multipart/form-data",
      },
    }
  );

  return response.data;
};