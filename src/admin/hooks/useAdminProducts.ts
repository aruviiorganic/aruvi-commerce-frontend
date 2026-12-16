import { useCallback, useEffect, useState } from "react";
import * as productApi from "../api/productApi";
import type {
  Product,
  // CreateProductRequest,
  UpdateProductRequest,
} from "../types/product";

export const useAdminProducts = () => {
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(false);

  const fetchProducts = useCallback(async () => {
    try {
      setLoading(true);

      const data = await productApi.getProducts();

      setProducts(data);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchProducts();
  }, [fetchProducts]);

// const createProduct = async (
//   product: CreateProductRequest
// ): Promise<void> => {

//   // await productApi.createProduct(product);

//   // await fetchProducts();

//   return;
// };
const updateProduct = async (
  id: number,
  product: UpdateProductRequest
): Promise<void> => {

  await productApi.updateProduct(id, product);

  await fetchProducts();

  return;
};

  const deleteProduct = async (id: number) => {
    await productApi.deleteProduct(id);
    await fetchProducts();
  };

  
  return {
    products,
    loading,
    fetchProducts,
    // createProduct,
    updateProduct,
    deleteProduct,
  };
};