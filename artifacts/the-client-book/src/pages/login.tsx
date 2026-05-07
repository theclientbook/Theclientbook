import { useState } from "react";
import { Link, useLocation } from "wouter";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { PasswordInput } from "@/components/ui/PasswordInput";
import { setAuthToken, setRefreshToken } from "@/lib/auth";

export default function Login() {
  const [, navigate] = useLocation();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState("");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    setError("");
    try {
      const res = await fetch(`${import.meta.env.VITE_API_URL}/auth/login`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password }),
      });
      const json = await res.json();
      if (!res.ok) {
        setError(json.message ?? "Invalid email or password.");
        return;
      }
      const { accessToken, refreshToken } = json.data;
      setAuthToken(accessToken);
      setRefreshToken(refreshToken);
      navigate("/profile");
    } catch {
      setError("Network error. Please check your connection.");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <main className="min-h-screen bg-[#F7F6F4] flex items-center justify-center">
      <div className="bg-white rounded-3xl shadow-2xl p-10 max-w-md w-full mx-4">

        {/* Brand mark */}
        <div className="text-center mb-6">
          <span className="font-brand text-sm font-medium text-[#C2A3A3] select-none">
            The Client Book
          </span>
        </div>

        {/* Heading */}
        <h1 className="font-brand text-2xl font-medium text-[#4A4A4A] text-center">
          Welcome back
        </h1>
        <p className="text-muted-foreground text-sm text-center mt-1 mb-6">
          Sign in to your account
        </p>

        <form onSubmit={handleSubmit} className="flex flex-col gap-3">
          {/* Email */}
          <Input
            type="email"
            placeholder="your@email.com"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
            className="h-12 rounded-xl"
          />

          {/* Password */}
          <PasswordInput
            placeholder="Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
            className="h-12 rounded-xl"
          />

          {/* Forgot password */}
          <div className="text-right">
            <Link
              href="/forgot-password"
              className="text-sm text-[#C2A3A3] hover:underline"
            >
              Forgot password?
            </Link>
          </div>

          {error && <p className="text-red-500 text-sm">{error}</p>}

          {/* Submit */}
          <Button
            type="submit"
            disabled={isLoading}
            className="bg-[#C2A3A3] text-white hover:bg-[#b09191] rounded-full h-12 w-full mt-2"
          >
            {isLoading ? "Signing in…" : "Log in"}
          </Button>
        </form>

        {/* Divider */}
        <div className="flex items-center gap-3 my-6">
          <div className="flex-1 h-px bg-border" />
          <span className="text-xs text-muted-foreground">or</span>
          <div className="flex-1 h-px bg-border" />
        </div>

        {/* Sign up link */}
        <p className="text-sm text-center text-muted-foreground">
          Don&apos;t have an account?{" "}
          <Link href="/signup" className="text-[#C2A3A3] hover:underline font-medium">
            Sign up
          </Link>
        </p>
      </div>
    </main>
  );
}
