import { Outlet } from "react-router-dom";
import { MessageCircle } from "lucide-react";

import Navbar from "../components/layout/Navbar";
import Footer from "../components/layout/Footer";
import { WHATSAPP_ENQUIRY_URL } from "@/config/site";

const MainLayout = () => {
  return (
    <div className="flex min-h-screen flex-col">
      <Navbar />

      <main className="flex-1">
        <Outlet />
      </main>

      <Footer />

      {/* Floating WhatsApp contact button */}
      <a
        href={WHATSAPP_ENQUIRY_URL}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat with Aruvi Organics on WhatsApp"
        className="whatsapp-pulse fixed bottom-5 right-5 z-50 flex items-center gap-2 rounded-full bg-[#25D366] px-4 py-3 font-semibold text-white transition-transform hover:scale-105"
      >
        <MessageCircle className="h-6 w-6" />
        <span className="hidden sm:inline">WhatsApp Us</span>
      </a>
    </div>
  );
};

export default MainLayout;
