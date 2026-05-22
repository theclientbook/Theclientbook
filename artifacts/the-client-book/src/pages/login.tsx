import { useState, useEffect } from "react";
import { Link, useLocation } from "wouter";
import { ArrowLeft } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { PasswordInput } from "@/components/ui/PasswordInput";
import { clearAuthToken, markAuthenticated } from "@/lib/auth";

export default function Login() {
  const [, navigate] = useLocation();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const isPayment = params.get("isPayment") === "true";
    const plan = params.get("plan");
    if (isPayment && (plan === "monthly" || plan === "yearly")) {
      sessionStorage.setItem("post_login_redirect", `/subscription/${plan}`);
      return;
    }
    const existing = sessionStorage.getItem("post_login_redirect");
    if (existing) return;
    if (!document.referrer) return;
    try {
      const ref = new URL(document.referrer);
      if (ref.origin !== window.location.origin) return;
      const skip = ["/login", "/signup", "/forgot-password"];
      const refPath = ref.pathname + ref.search;
      if (skip.some((p) => ref.pathname.startsWith(p))) return;
      sessionStorage.setItem("post_login_redirect", refPath);
    } catch {
      // ignore malformed referrer
    }
  }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    setError("");
    clearAuthToken();
    try {
      const res = await fetch(`${import.meta.env.VITE_API_URL}/auth/login`, {
        method: "POST",
        credentials: "include",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password }),
      });
      const json = await res.json();
      if (!res.ok) {
        setError(json.message ?? "Invalid email or password.");
        return;
      }
      markAuthenticated();
      const redirect = sessionStorage.getItem("post_login_redirect");
      sessionStorage.removeItem("post_login_redirect");
      navigate(redirect && redirect.startsWith("/") ? redirect : "/");
    } catch {
      setError("Network error. Please check your connection.");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#F7F6F4]">
      {/* Header — matches signup / forgot-password layout (Odoo #1368) */}
      <header className="bg-[#F7F6F4] border-b border-[#e8e4e4] px-6 h-16 flex items-center">
        <Link
          href="/"
          className="flex items-center select-none"
          data-testid="login-brand-logo"
        >
          <span className="text-lg tracking-tight">
            <span className="text-[#4A4A4A] font-normal">the </span>
            <span className="text-[#C2A3A3] font-semibold">client</span>
            <span className="text-[#4A4A4A] font-normal"> book</span>
          </span>
        </Link>
      </header>

      <main className="flex items-start justify-center px-4 py-10 min-h-[calc(100vh-4rem)]">
        <div className="bg-white rounded-3xl shadow-2xl p-10 max-w-md w-full">

        {/* Back to home */}
        <Link
          href="/"
          className="inline-flex items-center gap-1.5 text-sm text-[#9a9a9a] hover:text-[#4A4A4A] mb-6 transition-colors"
        >
          <ArrowLeft size={15} />
          Back to home
        </Link>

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
    </div>
  );
}
