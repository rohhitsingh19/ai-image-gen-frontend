"use client";

import { useContext, useEffect, useState, type FormEvent } from "react";
import { motion } from "motion/react";
import { X, Mail, Lock, User } from "lucide-react";
import { toast } from "sonner";
import { AppContext, type AppContextValue } from "@/context/AppContext";
import { authApi } from "@/lib/api";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

export default function Login() {
  const [state, setState] = useState<"Login" | "Sign Up">("Login");
  const { setShowLogin, setToken, setUser } = useContext(
    AppContext,
  ) as AppContextValue;

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  const onSubmitHandler = async (e: FormEvent) => {
    e.preventDefault();
    setIsLoading(true);

    try {
      if (state === "Login") {
        const { data } = await authApi.login(email, password);
        if (data.success) {
          setToken(data.token);
          setUser(data.user);
          localStorage.setItem("token", data.token);
          setShowLogin(false);
          toast.success("Logged in successfully!");
        } else {
          toast.error(data.message ?? "Login failed");
        }
      } else {
        const { data } = await authApi.register(name, email, password);
        if (data.success) {
          setToken(data.token);
          setUser(data.user);
          localStorage.setItem("token", data.token);
          setShowLogin(false);
          toast.success("Account created successfully!");
        } else {
          toast.error(data.message ?? "Registration failed");
        }
      }
    } catch (error: unknown) {
      const message =
        error instanceof Error ? error.message : "Something went wrong";
      toast.error(message);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = "unset";
    };
  }, []);

  return (
    <div className="fixed inset-0 z-50 backdrop-blur-sm bg-black/50 flex items-center justify-center p-4">
      <motion.div
        initial={{ opacity: 0, y: 50, scale: 0.95 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ duration: 0.3 }}
      >
        <Card className="w-full max-w-md relative">
          {/* Close button */}
          <Button
            variant="ghost"
            size="icon"
            className="absolute top-3 right-3 h-8 w-8"
            onClick={() => setShowLogin(false)}
          >
            <X className="h-4 w-4" />
          </Button>

          <CardHeader className="text-center pb-2">
            <CardTitle className="text-2xl font-bold">{state}</CardTitle>
            <CardDescription>
              {state === "Login"
                ? "Welcome back! Please sign in to continue"
                : "Create an account to get started"}
            </CardDescription>
          </CardHeader>

          <CardContent>
            <form onSubmit={onSubmitHandler} className="space-y-4">
              {state !== "Login" && (
                <div className="space-y-2">
                  <Label htmlFor="name">Full Name</Label>
                  <div className="relative">
                    <User className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                    <Input
                      id="name"
                      type="text"
                      placeholder="Full Name"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      className="pl-10"
                      required
                    />
                  </div>
                </div>
              )}

              <div className="space-y-2">
                <Label htmlFor="email">Email</Label>
                <div className="relative">
                  <Mail className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                  <Input
                    id="email"
                    type="email"
                    placeholder="Email address"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="pl-10"
                    required
                  />
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="password">Password</Label>
                <div className="relative">
                  <Lock className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                  <Input
                    id="password"
                    type="password"
                    placeholder="Password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    className="pl-10"
                    required
                  />
                </div>
              </div>

              <Button
                type="submit"
                className="w-full rounded-full bg-gradient-to-r from-orange-500 to-red-600 hover:from-orange-600 hover:to-red-700 text-white"
                disabled={isLoading}
              >
                {isLoading
                  ? "Please wait..."
                  : state === "Login"
                    ? "Login"
                    : "Create Account"}
              </Button>

              <p className="text-center text-sm text-muted-foreground">
                {state === "Login" ? (
                  <>
                    Don&apos;t have an account?{" "}
                    <button
                      type="button"
                      onClick={() => setState("Sign Up")}
                      className="text-foreground font-medium hover:underline"
                    >
                      Sign up
                    </button>
                  </>
                ) : (
                  <>
                    Already have an account?{" "}
                    <button
                      type="button"
                      onClick={() => setState("Login")}
                      className="text-foreground font-medium hover:underline"
                    >
                      Login
                    </button>
                  </>
                )}
              </p>
            </form>
          </CardContent>
        </Card>
      </motion.div>
    </div>
  );
}
