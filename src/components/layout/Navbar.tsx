import { motion } from "framer-motion";

import {
  ShoppingCart,
  User,
  Package,
  LogOut,
  ChevronDown,
  Menu,
} from "lucide-react"; 
import {
  Sheet,
  SheetContent,
  SheetTrigger,
} from "@/components/ui/sheet";
import { useAppSelector } from "@/redux/hooks";
import { Button } from "@/components/ui/button";

import { NavLink, useLocation } from "react-router-dom";
import { useEffect, useState } from "react";
import Container from "./Container";
import { useAuth } from "@/features/products/hooks/useAuth";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
  DropdownMenuSeparator,
} from "@/components/ui/dropdown-menu"; 
import logo from "@/assets/images/Aruvi_logo.png";

const Navbar = () => {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  const cartItems = useAppSelector((state) => state.cart.items);
  const { logout, isAuthenticated, user } = useAuth();

  const loggedIn = isAuthenticated();
  const location = useLocation();

  const isAuthPage =
    location.pathname === "/login" ||
    location.pathname === "/register";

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

  const navItems = [
    { label: "Home", path: "/" },
    { label: "Products", path: "/shop" },
    ...(user?.role === "ROLE_ADMIN"
      ? [
        {
          label: "Admin",
          path: "/admin",
        },
      ]
      : []),
  ];

  return (
    <motion.header
      initial={{ y: -70 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.6 }}
      className={`sticky top-0 z-50 transition-all duration-300 ${scrolled
        ? "border-b border-gray-200 bg-white/80 shadow-md backdrop-blur-lg"
        : "bg-transparent"
        }`}
    >
      <Container>
        <div className="flex h-20 items-center justify-between">
          {/* Logo */}
          <NavLink
            to="/"
            className="flex items-center gap-2 transition-transform duration-300 hover:scale-105"
          >
            <div className="flex items-center gap-3">
              <motion.img
                alt="Aruvi Organics Logo"
                src={logo}

                animate={{
                  scale: [1, 1.05, 1]
                }}

                transition={{
                  repeat: Infinity,
                  duration: 3
                }}

               className="h-16 md:h-28"
              />
             <span className="hidden text-2xl font-bold tracking-tight text-green-700 md:block">
    Aruvi Organics
</span>
            </div>
          </NavLink>

          {/* Desktop Navigation */}
          <div className="hidden items-center gap-8 md:flex">
            <nav className="flex items-center gap-8">
              {navItems.map((item) => (
                <NavLink
                  key={item.path}
                  to={item.path}
                  className={({ isActive }) =>
                    `relative text-sm font-medium transition-colors duration-300 ${isActive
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

            {/* Cart */}

            {/* {isAuthenticated() && ( */}
              <NavLink
                to="/cart"
                className="relative rounded-full p-2 hover:bg-green-50"
              >
                <ShoppingCart className="h-6 w-6 text-green-700" />

                {cartCount > 0 && (
                  <motion.span
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    className="absolute -right-2 -top-2 flex h-5 w-5 items-center justify-center rounded-full bg-red-500 text-xs font-bold text-white"
                  >
                    {cartCount}
                  </motion.span>
                )}
              </NavLink>
            {/* )} */}

            {loggedIn ? (

              <DropdownMenu>

                <DropdownMenuTrigger >

                  <Button
                    variant="ghost"
                    className="rounded-full border border-gray-200 px-4 hover:bg-green-50 hover:text-green-700"
                  >
                    <User className="h-5 w-5" />

                    <div className="flex flex-col items-start">

                      <span className="text-sm font-semibold">

                        Hey, {user?.name}

                      </span>


                    </div>
                    <ChevronDown className="h-4 w-4" />
                  </Button>

                </DropdownMenuTrigger>

                <DropdownMenuContent
                  align="end"
                  className="w-60 rounded-2xl border border-green-100 p-2 shadow-xl"
                >

                  <DropdownMenuItem >

                    <NavLink
                      to="/orders"
                      className="flex w-full items-center gap-2"
                    >
                      <Package className="h-4 w-4" />

                      My Orders

                    </NavLink>

                  </DropdownMenuItem>

                  <DropdownMenuSeparator />
                  <DropdownMenuItem
                    onClick={logout}
                    className="cursor-pointer text-red-600"
                  >

                    <LogOut className="mr-2 h-4 w-4" />

                    Logout

                  </DropdownMenuItem>

                </DropdownMenuContent>

              </DropdownMenu>

            ) : (

              !isAuthPage && (

                <NavLink to="/login">

                  <Button>

                    Login / Register

                  </Button>

                </NavLink>

              )

            )}
          </div>

          <div className="flex items-center gap-2 md:hidden">

    {/* {loggedIn && ( */}

        <NavLink to="/cart" className="relative">

            <ShoppingCart className="h-6 w-6 text-green-700" />

            {cartCount > 0 && (

                <span className="absolute -right-2 -top-2 flex h-5 w-5 items-center justify-center rounded-full bg-red-500 text-xs text-white">

                    {cartCount}

                </span>

            )}

        </NavLink>

    {/* )} */}

   <Sheet
  open={open}
  onOpenChange={setOpen}
>

     <SheetTrigger >
  <Button
    variant="ghost"
    size="icon"
  >
    <Menu className="h-6 w-6" />
  </Button>
</SheetTrigger>

   <SheetContent side="right" className="w-72">

  {loggedIn && (

    <div className="border-b pb-5">

      <h2 className="text-lg font-semibold">
        Hey, {user?.name} 👋
      </h2>

      <p className="text-sm text-gray-500">
        Welcome back
      </p>

    </div>

  )}

  <nav className="mt-6 space-y-2">

    <NavLink
      to="/"
      onClick={() => setOpen(false)}
      className="block rounded-xl px-4 py-3 hover:bg-green-50"
    >
      Home
    </NavLink>

    <NavLink
      to="/shop"
      onClick={() => setOpen(false)}
      className="block rounded-xl px-4 py-3 hover:bg-green-50"
    >
      Products
    </NavLink>

    {loggedIn && (

      <>
        <NavLink
          to="/orders"
          onClick={() => setOpen(false)}
          className="block rounded-xl px-4 py-3 hover:bg-green-50"
        >
          My Orders
        </NavLink>

        {user?.role === "ROLE_ADMIN" && (

          <NavLink
            to="/admin"
            onClick={() => setOpen(false)}
            className="block rounded-xl px-4 py-3 hover:bg-green-50"
          >
            Admin Dashboard
          </NavLink>

        )}

      </>

    )}

    {!loggedIn && (

      <>
        <NavLink
          to="/login"
          onClick={() => setOpen(false)}
          className="block rounded-xl px-4 py-3 hover:bg-green-50"
        >
          Login
        </NavLink>

        <NavLink
          to="/register"
          onClick={() => setOpen(false)}
          className="block rounded-xl px-4 py-3 hover:bg-green-50"
        >
          Register
        </NavLink>

      </>

    )}

  </nav>

  {loggedIn && (

    <Button
      variant="destructive"
      className="mt-8 w-full"
      onClick={() => {
        setOpen(false);
        logout();
      }}
    >
      Logout
    </Button>

  )}

</SheetContent>

    </Sheet>

</div>
        </div>
      </Container>
    </motion.header>
  );
};

export default Navbar;