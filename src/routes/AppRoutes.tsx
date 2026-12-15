import { BrowserRouter, Routes, Route } from "react-router-dom";
import MainLayout from "../layouts/MainLayout";
import Home from "../pages/Home/Home";
import ShopPage from "@/features/products/pages/ShopPage";
import Register from "@/pages/Register/Register";
import Login from "@/pages/Login/Login";
import Cart from "@/pages/Cart/Cart";
// import ProtectedRoute from "./ProtectedRoute";
import Checkout from "@/pages/Checkout";
// import PaymentSuccess from "@/pages/PaymentSuccess";
import AdminOrders from "@/admin/pages/Orders";
// import Orders from "@/pages/Orders";
import ProductDetailsPage from "@/features/products/pages/ProductDetailsPage";
import AdminLayout from "@/admin/layouts/AdminLayout";
import Dashboard from "@/admin/pages/Dashboard";
import AdminRoute from "./AdminRoute";
import AdminProducts from "@/admin/pages/Products";
import Products from "@/admin/pages/Products";
import Sales from "@/admin/pages/Sales";
import Inventory from "@/admin/pages/Inventory";

const AppRoutes = () => {
  return (
    <BrowserRouter>
      <Routes>
        <Route element={<MainLayout />}>
          <Route element={<AdminRoute />}>
            <Route path="/admin" element={<AdminLayout />}>
              <Route index element={<Dashboard />} />
              <Route
                path="products"
                element={<AdminProducts />}
              />
              <Route
                path="sales"
                element={<Sales />}
              />
              <Route
                path="inventory"
                element={<Inventory />}
              />
            
            <Route
              path="orders"
              element={<AdminOrders />}
            />
          </Route>

        </Route>

        <Route
          path="products"
          element={<Products />}
        />
        <Route path="/" element={<Home />} />
        <Route path="/shop" element={<ShopPage />} />
        <Route
          path="/products/:id"
          element={<ProductDetailsPage />}
        />
        <Route path="/register" element={<Register />} />
        <Route path="/login" element={<Login />} />
        <Route path="/cart" element={<Cart />} />
<Route path="/checkout" element={<Checkout />} />
        {/* <Route element={<ProtectedRoute />}>
          <Route path="/cart" element={<Cart />} />
          <Route path="/checkout" element={<Checkout />} />
          <Route path="/payment-success" element={<PaymentSuccess />} />
          <Route path="/orders" element={<Orders />} />

        </Route> */}
      </Route>
    </Routes>
    </BrowserRouter >
  );
};

export default AppRoutes;