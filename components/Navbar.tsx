"use client";

import { useContext } from "react";
import Link from "next/link";
import Image from "next/image";
import { useRouter } from "next/navigation";
import { LogOut, Sparkles } from "lucide-react";
import { AppContext, type AppContextValue } from "@/context/AppContext";
import { assets } from "@/assets/assets";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Avatar, AvatarImage, AvatarFallback } from "@/components/ui/avatar";

export default function Navbar() {
  const { user, setShowLogin, logout, credit } = useContext(
    AppContext,
  ) as AppContextValue;
  const router = useRouter();

  return (
    <nav className="flex flex-wrap items-center justify-between px-4 py-3 sm:px-8 lg:px-20">
      {/* Logo */}
      <Link href="/" className="flex items-center gap-2 flex-shrink-0">
        <span className="tracking-tight px-4 py-1.5 text-2xl font-black bg-gradient-to-r from-orange-500 to-red-700 text-transparent bg-clip-text">
          PixPrompt
        </span>
      </Link>

      {/* Center Links */}
      <div className="hidden md:flex items-center gap-6">
        <Link href="/gallery" className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors">
          Gallery
        </Link>
      </div>

      {/* Right Section */}
      <div>
        {user ? (
          <div className="flex items-center gap-3 sm:gap-4">
            {/* Credits Badge */}
            <Badge
              variant="secondary"
              className="flex items-center gap-2 px-4 py-2 text-sm font-medium cursor-default hover:scale-105 transition-transform duration-300"
            >
              <Sparkles className="h-4 w-4 text-orange-500" />
              Credits: {credit}
            </Badge>

            {/* Greeting */}
            <p className="text-muted-foreground hidden sm:block text-sm">
              {user.name}
            </p>

            {/* Profile Dropdown */}
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button variant="ghost" size="icon" className="rounded-full">
                  <Avatar className="h-9 w-9">
                    <AvatarImage
                      src={typeof assets.profile_icon === "string" ? assets.profile_icon : assets.profile_icon.src}
                      alt="Profile"
                    />
                    <AvatarFallback>
                      {user.name?.charAt(0)?.toUpperCase() ?? "U"}
                    </AvatarFallback>
                  </Avatar>
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end">
                <DropdownMenuItem onClick={logout} className="gap-2">
                  <LogOut className="h-4 w-4" />
                  Logout
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          </div>
        ) : (
          <div className="flex items-center gap-2 sm:gap-4">
            <Button variant="ghost" onClick={() => setShowLogin(true)}>
              Login
            </Button>
            <Button
              onClick={() => setShowLogin(true)}
              className="rounded-full px-6 bg-gradient-to-r from-orange-500 to-red-600 hover:from-orange-600 hover:to-red-700 text-white"
            >
              Get Started
            </Button>
          </div>
        )}
      </div>
    </nav>
  );
}
