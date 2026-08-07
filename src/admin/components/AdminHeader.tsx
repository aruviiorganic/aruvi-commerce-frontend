import { Bell, Search, User } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useAuth } from "@/features/products/hooks/useAuth";

const AdminHeader = () => {
  const { logout } = useAuth();

  return (
    <header className="flex h-20 items-center justify-between border-b bg-white px-8 shadow-sm">

      {/* Left */}

      <div>
        <h1 className="text-2xl font-bold text-gray-900">
          Dashboard
        </h1>

        <p className="text-sm text-gray-500">
          Welcome back 👋
        </p>
      </div>

      {/* Right */}

      <div className="flex items-center gap-4">

        {/* Search */}

        <div className="relative">

          <Search className="absolute left-3 top-3 h-4 w-4 text-gray-400" />

          <input
            placeholder="Search..."
            className="rounded-xl border bg-gray-50 py-2 pl-10 pr-4 outline-none focus:border-green-600"
          />

        </div>

        {/* Notification */}

        <button className="rounded-xl border p-2 hover:bg-gray-100">
          <Bell className="h-5 w-5" />
        </button>

      </div>

    </header>
  );
};

export default AdminHeader;