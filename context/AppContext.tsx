"use client";

import { createContext, useState, useEffect, useCallback, type ReactNode } from "react";
import { useRouter } from "next/navigation";
import { toast } from "sonner";
import { authApi, imageApi } from "@/lib/api";
import type { User } from "@/lib/types";

// ── Context value shape ──

export interface AppContextValue {
  user: User | null;
  setUser: (user: User | null) => void;
  showLogin: boolean;
  setShowLogin: (show: boolean) => void;
  token: string;
  setToken: (token: string) => void;
  credit: number;
  setCredit: (credit: number) => void;
  loadCreditData: () => Promise<void>;
  logout: () => void;
  generateImage: (prompt: string) => Promise<string | undefined>;
}

export const AppContext = createContext<AppContextValue | null>(null);

// ── Provider ──

export function AppContextProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [showLogin, setShowLogin] = useState(false);
  const [token, setToken] = useState<string>(() => {
    if (typeof window !== "undefined") {
      return localStorage.getItem("token") ?? "";
    }
    return "";
  });
  const [credit, setCredit] = useState(0);

  const router = useRouter();

  const loadCreditData = useCallback(async () => {
    if (!token) return;
    try {
      const { data } = await authApi.getCredit(token);
      if (data.success) {
        setCredit(data.credit);
        setUser(data.user);
      }
    } catch (error: unknown) {
      const message = error instanceof Error ? error.message : "Failed to load credits";
      console.error(error);
      toast.error(message);
    }
  }, [token]);

  const generateImage = useCallback(
    async (prompt: string): Promise<string | undefined> => {
      if (!token) return undefined;
      try {
        const { data } = await imageApi.generate(prompt, token);
        if (data.success) {
          loadCreditData();
          return data.resultImage;
        } else {
          toast.error(data.message ?? "Image generation failed");
          loadCreditData();
          if (data.creditBalance === 0) {
            router.push("/");
          }
        }
      } catch (error: unknown) {
        const message = error instanceof Error ? error.message : "Image generation failed";
        toast.error(message);
      }
      return undefined;
    },
    [token, loadCreditData, router],
  );

  const logout = useCallback(() => {
    localStorage.removeItem("token");
    setToken("");
    setUser(null);
    toast.success("Logged out successfully");
  }, []);

  useEffect(() => {
    if (token) {
      loadCreditData();
    }
  }, [token, loadCreditData]);

  const value: AppContextValue = {
    user,
    setUser,
    showLogin,
    setShowLogin,
    token,
    setToken,
    credit,
    setCredit,
    loadCreditData,
    logout,
    generateImage,
  };

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
}
