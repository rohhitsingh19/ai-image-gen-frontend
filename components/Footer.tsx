"use client";

import { Separator } from "@/components/ui/separator";

export default function Footer() {
  return (
    <footer className="mt-20">
      <Separator className="opacity-30" />
      <div className="flex flex-col sm:flex-row items-center justify-between gap-4 py-6 px-4 sm:px-10 md:px-14 lg:px-28 bg-gradient-to-r from-orange-500/5 to-red-500/5 backdrop-blur-sm">
        <p className="flex-1 text-center text-sm text-muted-foreground font-medium">
          Made with ❤️ by Rohit
        </p>

        <Separator
          orientation="vertical"
          className="h-6 hidden sm:block opacity-30"
        />

        <p className="flex-1 text-center text-sm text-muted-foreground font-light italic">
          Make your imagination true
        </p>
      </div>
    </footer>
  );
}
