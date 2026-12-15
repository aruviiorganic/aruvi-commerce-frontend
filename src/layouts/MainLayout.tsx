import { Outlet } from "react-router-dom";
// import { useEffect } from "react";

import Navbar from "../components/layout/Navbar";
import Footer from "../components/layout/Footer";

// import { useAuth } from "@/features/products/hooks/useAuth";
// import { useCart } from "@/features/products/hooks/useCart";

const MainLayout = () => {
  // const { isAuthenticated } = useAuth();
  // const { fetchCart } = useCart();

  // const authenticated = isAuthenticated();

  // useEffect(() => {
  //   if (isAuthenticated()) {
  //     fetchCart();
  //   }
  // }, [fetchCart, authenticated]);

  return (
    <div className="flex min-h-screen flex-col">

      <Navbar />

      <main className="flex-1">

        <Outlet />

      </main>

      <Footer />

    </div>
  );
};

export default MainLayout;