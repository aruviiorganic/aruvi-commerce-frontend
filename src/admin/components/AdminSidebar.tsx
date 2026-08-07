import {
    LayoutDashboard,
    Package,
    ShoppingCart,
    BarChart3,
    Boxes,
    Users,
    Settings,
    Leaf,
} from "lucide-react";

import { NavLink } from "react-router-dom";

const menuItems = [
    {
        name: "Dashboard",
        icon: LayoutDashboard,
        path: "/admin",
    },
    {
        name: "Orders",
        icon: Package,
        path: "/admin/orders",
    },
    {
        name: "Products",
        icon: ShoppingCart,
        path: "/admin/products",
    },
    {
        name: "Sales",
        icon: BarChart3,
        path: "/admin/sales",
    },
    {
        name: "Inventory",
        icon: Boxes,
        path: "/admin/inventory",
    },
    //   {
    //     name: "Customers",
    //     icon: Users,
    //     path: "/admin/customers",
    //   },
    //   {
    //     name: "Settings",
    //     icon: Settings,
    //     path: "/admin/settings",
    //   },
];

const AdminSidebar = () => {
    return (
        <aside className="flex h-screen w-72 flex-col border-r bg-white shadow-sm">

            {/* Logo */}

            <div className="flex items-center gap-3 border-b p-6">

                <div>
                    <h2 className="text-lg font-bold text-green-700">
                        Admin Panel
                    </h2>

                    
                </div>

            </div>

            {/* Menu */}

            <nav className="mt-6 flex-1 px-4">

                {menuItems.map((item) => {

                    const Icon = item.icon;

                    return (
                        <NavLink
                            key={item.path}
                            to={item.path}
                            end={item.path === "/admin"}
                            className={({ isActive }) =>
                                `m]b-2 flex items-center gap-3 rounded-xl px-4 py-3 transition-all ${isActive
                                    ? "bg-green-700 text-white shadow"
                                    : "text-gray-600 hover:bg-green-50 hover:text-green-700"
                                }`
                            }
                        >
                            <Icon className="h-5 w-5" />

                            {item.name}
                        </NavLink>
                    );
                })}
            </nav>

        </aside>
    );
};

export default AdminSidebar;