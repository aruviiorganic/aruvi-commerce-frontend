import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import MainLayout from "../layouts/MainLayout";
import Home from "../pages/Home/Home";
import ShopPage from "@/features/products/pages/ShopPage";
import Cart from "@/pages/Cart/Cart";
import Checkout from "@/pages/Checkout";
import ProductDetailsPage from "@/features/products/pages/ProductDetailsPage";
import NotFound from "@/pages/NotFound";

// Customer site only: no login, register, orders or admin pages.
// Ordering happens on WhatsApp, so no backend is needed.
const AppRoutes = () => {
  return (
    <BrowserRouter>
      <Routes>
        <Route element={<MainLayout />}>
          <Route path="/" element={<Home />} />
          <Route path="/shop" element={<ShopPage />} />
          <Route path="/products" element={<Navigate to="/shop" replace />} />
          <Route path="/products/:id" element={<ProductDetailsPage />} />
          <Route path="/cart" element={<Cart />} />
          <Route path="/checkout" element={<Checkout />} />
          <Route path="*" element={<NotFound />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
};

export default AppRoutes;
