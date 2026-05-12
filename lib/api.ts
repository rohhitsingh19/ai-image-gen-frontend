import axios from "axios";
import type {
  AuthResponse,
  CreditResponse,
  GenerateImageResponse,
  MyImagesResponse,
  AllImagesResponse,
} from "./types";

// ── Base axios instance with the backend URL ──

const apiClient = axios.create({
  baseURL: (process.env.NEXT_PUBLIC_BACKEND_URL || "http://localhost:4000") + "/api",
});

// ── Auth APIs ──

export const authApi = {
  login: (email: string, password: string) =>
    apiClient.post<AuthResponse>("/user/login", { email, password }),

  register: (name: string, email: string, password: string) =>
    apiClient.post<AuthResponse>("/user/register", { name, email, password }),

  getCredit: (token: string) =>
    apiClient.get<CreditResponse>("/user/credit", { headers: { token } }),
};

// ── Image APIs ──

export const imageApi = {
  generate: (prompt: string, token: string) =>
    apiClient.post<GenerateImageResponse>(
      "/image/generate-image",
      { prompt },
      { headers: { token } },
    ),

  getMyImages: (token: string) =>
    apiClient.get<MyImagesResponse>("/image/my-images", {
      headers: { token },
    }),

  getAllImages: () => apiClient.get<AllImagesResponse>("/image/all-images"),
};
