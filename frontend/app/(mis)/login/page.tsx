"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { useRouter } from "next/navigation";
import { Eye, EyeOff, Loader2 } from "lucide-react";
import { useAuthStore } from "@/lib/auth";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export default function LoginPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState("");
  const [fieldErrors, setFieldErrors] = useState<{ email?: string; password?: string }>({});
  const [loading, setLoading] = useState(false);
  const { login } = useAuthStore();
  const router = useRouter();

  function validate() {
    const next: { email?: string; password?: string } = {};
    if (!email.trim()) next.email = "Please enter your username / email.";
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      next.email = "Enter a valid email address.";
    }
    if (!password) next.password = "Please enter your password.";
    else if (password.length < 6) next.password = "Password must be at least 6 characters.";
    setFieldErrors(next);
    return Object.keys(next).length === 0;
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError("");
    if (!validate()) return;

    setLoading(true);
    try {
      await login(email.trim(), password);
      router.push("/dashboard");
    } catch {
      setError("Invalid username or password. Please check your credentials and try again.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="min-h-screen flex flex-col bg-[#f5f6f8]">
      <div className="bg-[#111827] text-white text-xs">
        <div className="container mx-auto px-4 h-8 flex items-center justify-between">
          <span>Government of Uttar Pradesh · Authorized Staff Access</span>
          <Link href="/" className="hover:text-primary transition-colors duration-200">
            ← Back to Public Portal
          </Link>
        </div>
      </div>

      <div className="flex-1 flex items-center justify-center px-4 py-10">
        <Card className="w-full max-w-md border shadow-sm rounded-sm overflow-hidden reveal">
          <CardHeader className="text-center border-b bg-white space-y-3 pb-5">
            <Image
              src="/images/up-emblem.png"
              alt="Emblem of the Government of Uttar Pradesh"
              width={64}
              height={64}
              className="mx-auto h-16 w-16 object-contain"
              priority
            />
            <div>
              <CardTitle className="text-xl text-secondary">MIS Staff Login</CardTitle>
              <p className="text-sm text-muted-foreground mt-1">
                Uruwa Bazar Nagar Panchayat · Gorakhpur
              </p>
            </div>
          </CardHeader>
          <CardContent className="pt-6">
            <form onSubmit={handleSubmit} className="space-y-4" noValidate>
              <div className="space-y-1.5">
                <Label htmlFor="login-email">Username</Label>
                <Input
                  id="login-email"
                  type="email"
                  autoComplete="username"
                  required
                  placeholder="Enter your username"
                  value={email}
                  onChange={(e) => {
                    setEmail(e.target.value);
                    if (fieldErrors.email) setFieldErrors((f) => ({ ...f, email: undefined }));
                  }}
                  aria-invalid={!!fieldErrors.email}
                  className="transition-shadow duration-200"
                />
                {fieldErrors.email && (
                  <p className="text-destructive text-xs" role="alert">
                    {fieldErrors.email}
                  </p>
                )}
              </div>

              <div className="space-y-1.5">
                <Label htmlFor="login-password">Password</Label>
                <div className="relative">
                  <Input
                    id="login-password"
                    type={showPassword ? "text" : "password"}
                    autoComplete="current-password"
                    required
                    placeholder="Enter your password"
                    value={password}
                    onChange={(e) => {
                      setPassword(e.target.value);
                      if (fieldErrors.password) setFieldErrors((f) => ({ ...f, password: undefined }));
                    }}
                    aria-invalid={!!fieldErrors.password}
                    className="pr-10 transition-shadow duration-200"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword((v) => !v)}
                    className="absolute right-2 top-1/2 -translate-y-1/2 h-8 w-8 inline-flex items-center justify-center text-muted-foreground hover:text-secondary transition-colors duration-200"
                    aria-label={showPassword ? "Hide password" : "Show password"}
                  >
                    {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                  </button>
                </div>
                {fieldErrors.password && (
                  <p className="text-destructive text-xs" role="alert">
                    {fieldErrors.password}
                  </p>
                )}
              </div>

              {error && (
                <div
                  className="rounded-sm border border-destructive/30 bg-red-50 px-3 py-2 text-destructive text-sm"
                  role="alert"
                >
                  {error}
                </div>
              )}

              <Button
                type="submit"
                className="w-full transition-all duration-200 active:scale-[0.99]"
                disabled={loading}
              >
                {loading ? (
                  <span className="inline-flex items-center gap-2">
                    <Loader2 className="h-4 w-4 animate-spin" />
                    Signing in...
                  </span>
                ) : (
                  "Sign In"
                )}
              </Button>
            </form>

            <p className="text-xs text-muted-foreground mt-5 text-center leading-relaxed">
              Demo credentials (sample): <span className="font-medium">admin@uruwabazar.gov.in</span>{" "}
              / <span className="font-medium">Admin@123</span>
            </p>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
