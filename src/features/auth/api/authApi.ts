import api from "@/config/axios";
import type {
  LoginRequest,
  LoginResponse,
  RegisterRequest,
  RegisterResponse,
} from "../types/auth";

export const login = async (
  request: LoginRequest
): Promise<LoginResponse> => {
  const { data } = await api.post("/auth/login", request);
  return data;
};

export const register = async (
  request: RegisterRequest
): Promise<RegisterResponse> => {
  const { data } = await api.post("/auth/register", request);
  return data;
};