import { Loader2 } from "lucide-react";
import { useAppSelector } from "@/redux/hooks";
import logo from "@/assets/images/Aruvi_logo.png";

const GlobalLoader = () => {

    const loadingCount = useAppSelector(
        (state) => state.loading.loadingCount
    );

    if (loadingCount === 0) {
        return null;
    }

   return (
  <div className="fixed inset-0 z-[9999] flex items-center justify-center bg-white/70 backdrop-blur-sm">
    <div className="flex flex-col items-center rounded-2xl bg-white p-8 shadow-2xl">
      <img
        src={logo}
        alt="Aruvi Organics"
        className="mb-4 h-20 w-auto animate-pulse"
      />

      <Loader2 className="h-8 w-8 animate-spin text-green-700" />

      <p className="mt-4 text-sm text-gray-600">
        Loading...
      </p>
    </div>
  </div>
);

};

export default GlobalLoader;