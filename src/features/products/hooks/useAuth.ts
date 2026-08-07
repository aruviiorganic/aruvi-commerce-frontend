import { useNavigate } from "react-router-dom";
import { toast } from "sonner";
import { jwtDecode } from "jwt-decode";

import { authService } from "@/features/auth/services/authService";
import type {
  LoginRequest,
  RegisterRequest,
} from "@/features/auth/types/auth";
import { getCurrentUser } from "@/utils/jwt";

export const useAuth = () => {
  const navigate = useNavigate();

  const login = async (request: LoginRequest) => {
    try {
      const response = await authService.login(request);

      // Save JWT
      localStorage.setItem("token", response.token);

      toast.success("Login successful");

    } catch (error) {
      toast.error("Invalid email or password");
      throw error;
    }
  };

  const register = async (request: RegisterRequest) => {
    try {
      await authService.register(request);

      toast.success("Registration successful");

    } catch (error) {
      toast.error("Registration failed");
      throw error;
    }
  };

  const logout = () => {
    localStorage.removeItem("token");

    toast.success("Logged out successfully");

    navigate("/login");
  };

const isAuthenticated = () => {
    const token = localStorage.getItem("token");

    if (!token) {
        return false;
    }

    try {
        const decoded: any = jwtDecode(token);

        if (decoded.exp * 1000 < Date.now()) {

            localStorage.removeItem("token");

            return false;
        }

        return true;

    } catch {

        localStorage.removeItem("token");

        return false;
    }
};

const getUserRole = () => {
    const token = localStorage.getItem("token");

    if (!token) return null;

    try {
        const decoded: any = jwtDecode(token);

        return decoded.role;
    } catch {
        return null;
    }
};

const isAdmin = () => {
    return getUserRole() === "ROLE_ADMIN";
};

  return {
    login,
    register,
    logout,
    isAuthenticated,
    isAdmin,
    getUserRole,
     user: getCurrentUser(),
  };
};