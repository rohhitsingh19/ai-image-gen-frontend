import type { StaticImageData } from "next/image";

// ── Shared TypeScript interfaces for API responses and data models ──

export interface User {
  name: string;
  email: string;
}

// ── Auth ──

export interface AuthResponse {
  success: boolean;
  token: string;
  user: User;
  message?: string;
}

export interface CreditResponse {
  success: boolean;
  credit: number;
  user: User;
}

// ── Image ──

export interface GenerateImageResponse {
  success: boolean;
  resultImage?: string;
  message?: string;
  creditBalance?: number;
}

export interface ImageItem {
  _id: string;
  prompt: string;
  url: string;
  user: string | { _id: string; name: string };
  createdAt: string;
}

export interface MyImagesResponse {
  success: boolean;
  images: ImageItem[];
}

export interface AllImagesResponse {
  success: boolean;
  images: ImageItem[];
}

// ── Assets ──

export interface StepData {
  title: string;
  description: string;
  icon: string | StaticImageData;
}

export interface TestimonialData {
  image: string | StaticImageData;
  name: string;
  role: string;
  stars: number;
  text: string;
}
