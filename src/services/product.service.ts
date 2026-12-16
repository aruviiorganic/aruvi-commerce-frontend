import {getProducts as getLocalProducts } from "@/admin/api/productApi";


// import api from "@/config/axios";

// Old Spring Boot API calls retained for reference:
//
// export const getProducts = async () => {
//   const response = await api.get("/products");
//   return response.data;
// };
//
// export const getProductById = async (id: number) => {
//   const response = await api.get(`/products/${id}`);
//   return response.data;
// };

export const getProducts = async () => {
  return getLocalProducts();
};

export const getProductById = async (id: number) => {
  const products = await getLocalProducts();
  const product = products.find((item) => item.id === id);

  if (!product) {
    throw new Error("Product not found");
  }

  return product;
};