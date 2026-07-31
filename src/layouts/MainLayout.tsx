import { Outlet } from "react-router-dom";
import { useEffect } from "react";

import Navbar from "../components/layout/Navbar";
import Footer from "../components/layout/Footer";

import { useAuth } from "@/features/products/hooks/useAuth";
import { useCart } from "@/features/products/hooks/useCart";

const MainLayout = () => {
  const { isAuthenticated } = useAuth();
  const { fetchCart } = useCart();

  useEffect(() => {
    if (isAuthenticated()) {
      fetchCart();
    }
  }, [fetchCart]);

  return (
    <>
      <Navbar />

      <main className="min-h-screen">
        <Outlet />
      </main>

      <Footer />
    </>
  );
};

export default MainLayout;