import { motion } from "framer-motion";
import { ShoppingCart, Menu, MessageCircle } from "lucide-react";
import {
  Sheet,
  SheetContent,
  SheetTrigger,
} from "@/components/ui/sheet";
import { useAppSelector } from "@/redux/hooks";
import { Button } from "@/components/ui/button";
import { NavLink } from "react-router-dom";
import { useEffect, useState } from "react";
import Container from "./Container";
import logo from "@/assets/images/Aruvi_logo.png";
import { WHATSAPP_ENQUIRY_URL } from "@/config/site";

const navItems = [
  { label: "Home", path: "/" },
  { label: "Products", path: "/shop" },
  { label: "Cart", path: "/cart" },
];

const Navbar = () => {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  const cartItems = useAppSelector((state) => state.cart.items);
  const cartCount = cartItems.reduce(
    (total, item) => total + item.quantity,
    0
  );

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 30);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <motion.header
      initial={{ y: -70 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.6 }}
      className={`sticky top-0 z-50 transition-all duration-300 ${
        scrolled
          ? "border-b border-gray-200 bg-white/90 shadow-md backdrop-blur-lg"
          : "bg-white/70 backdrop-blur"
      }`}
    >
      <Container>
        <div className="flex h-20 items-center justify-between">
          <NavLink
            to="/"
            className="flex items-center gap-3 transition-transform duration-300 hover:scale-105"
          >
            <img
              alt="Aruvi Organics logo"
              src={logo}
              width={96}
              height={144}
              className="h-14 w-auto object-contain md:h-16"
            />
            <span className="text-xl font-bold tracking-tight text-green-700 md:text-2xl">
              Aruvi Organics
            </span>
          </NavLink>

          {/* Desktop navigation */}
          <div className="hidden items-center gap-8 md:flex">
            <nav className="flex items-center gap-8">
              {navItems.map((item) => (
                <NavLink
                  key={item.path}
                  to={item.path}
                  end={item.path === "/"}
                  className={({ isActive }) =>
                    `relative text-sm font-medium transition-colors duration-300 ${
                      isActive
                        ? "text-green-700"
                        : "text-gray-700 hover:text-green-700"
                    }`
                  }
                >
                  {({ isActive }) => (
                    <>
                      {item.label}
                      {isActive && (
                        <motion.span
                          layoutId="navbar-indicator"
                          className="absolute -bottom-2 left-0 h-0.5 w-full rounded-full bg-green-700"
                        />
                      )}
                    </>
                  )}
                </NavLink>
              ))}
            </nav>

            <NavLink
              to="/cart"
              aria-label="View cart"
              className="relative rounded-full p-2 hover:bg-green-50"
            >
              <ShoppingCart className="h-6 w-6 text-green-700" />
              {cartCount > 0 && (
                <motion.span
                  key={cartCount}
                  initial={{ scale: 0.4 }}
                  animate={{ scale: [1.45, 1] }}
                  transition={{ duration: 0.35, ease: "easeOut" }}
                  className="absolute -right-2 -top-2 flex h-5 w-5 items-center justify-center rounded-full bg-red-500 text-xs font-bold text-white"
                >
                  {cartCount}
                </motion.span>
              )}
            </NavLink>

            <a
              href={WHATSAPP_ENQUIRY_URL}
              target="_blank"
              rel="noopener noreferrer"
            >
              <Button className="rounded-full bg-[#25D366] text-white hover:bg-[#1eb856]">
                <MessageCircle className="mr-2 h-4 w-4" />
                WhatsApp Us
              </Button>
            </a>
          </div>

          {/* Mobile navigation */}
          <div className="flex items-center gap-2 md:hidden">
            <NavLink
              to="/cart"
              aria-label="View cart"
              className="relative rounded-full p-2"
            >
              <ShoppingCart className="h-6 w-6 text-green-700" />
              {cartCount > 0 && (
                <motion.span
                  key={cartCount}
                  initial={{ scale: 0.4 }}
                  animate={{ scale: [1.45, 1] }}
                  transition={{ duration: 0.35, ease: "easeOut" }}
                  className="absolute -right-1 -top-1 flex h-5 w-5 items-center justify-center rounded-full bg-red-500 text-xs font-bold text-white"
                >
                  {cartCount}
                </motion.span>
              )}
            </NavLink>

            <Sheet open={open} onOpenChange={setOpen}>
              <SheetTrigger>
                <Button variant="ghost" size="icon" aria-label="Open menu">
                  <Menu className="h-6 w-6" />
                </Button>
              </SheetTrigger>

              <SheetContent side="right" className="w-72">
                <nav className="mt-10 space-y-2">
                  {navItems.map((item) => (
                    <NavLink
                      key={item.path}
                      to={item.path}
                      end={item.path === "/"}
                      onClick={() => setOpen(false)}
                      className={({ isActive }) =>
                        `block rounded-xl px-4 py-3 font-medium hover:bg-green-50 ${
                          isActive ? "text-green-700" : "text-gray-800"
                        }`
                      }
                    >
                      {item.label}
                      {item.path === "/cart" && cartCount > 0
                        ? ` (${cartCount})`
                        : ""}
                    </NavLink>
                  ))}

                  <a
                    href={WHATSAPP_ENQUIRY_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={() => setOpen(false)}
                    className="flex items-center gap-2 rounded-xl bg-[#25D366] px-4 py-3 font-semibold text-white"
                  >
                    <MessageCircle className="h-5 w-5" />
                    WhatsApp Us
                  </a>
                </nav>
              </SheetContent>
            </Sheet>
          </div>
        </div>
      </Container>
    </motion.header>
  );
};

export default Navbar;
