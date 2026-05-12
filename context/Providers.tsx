"use client";

import { AppContextProvider } from "./AppContext";
import { Toaster } from "sonner";

export function Providers({ children }: { children: React.ReactNode }) {
  return (
    <AppContextProvider>
      {children}
      <Toaster richColors position="top-right" />
    </AppContextProvider>
  );
}
