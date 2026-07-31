// import { startLoading, stopLoading } from "@/redux/slices/loadingSlice";
// import { store } from "@/redux/store/store";
import axios from "axios";

const api = axios.create({
  baseURL: import.meta.env.VITE_API_BASE_URL,
  headers: {
    "Content-Type": "application/json",
  },
});

api.interceptors.request.use((config) => {
  // store.dispatch(startLoading());
  const token = localStorage.getItem("token");

  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }

  return config;
});

api.interceptors.response.use(

    (response) => {

        // store.dispatch(stopLoading());

        return response;

    },

    (error) => {

        // store.dispatch(stopLoading());

        return Promise.reject(error);

    }

);

export default api;