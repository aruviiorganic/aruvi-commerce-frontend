import api from "@/config/axios";
import type {
  Product,
  CreateProductRequest,
  UpdateProductRequest,
} from "../types/product";

interface ProductPage {
  content: Product[];
  totalElements: number;
  totalPages: number;
}

export const getProducts = async () => {
  const response = await api.get<ProductPage>("/products");
  return response.data.content;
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