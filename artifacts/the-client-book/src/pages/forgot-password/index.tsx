import { useState } from "react";
import { Link, useLocation } from "wouter";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

export default function ForgotPassword() {
  const [, navigate] = useLocation();
  const [email, setEmail] = useState("");
  const [isPending, setIsPending] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsPending(true);
    try {
      await fetch(`${import.meta.env.VITE_API_URL}/auth/forgot-password`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email }),
      });
    } catch {
      // silently continue — backend always responds with generic message
    } finally {
      setIsPending(false);
    }
    navigate(`/forgot-password/check-email?email=${encodeURIComponent(email)}`);
  };

  return (
    <main className="min-h-screen bg-[#F7F6F4] flex items-center justify-center px-4 py-12">
      <div className="bg-white rounded-3xl shadow-2xl p-10 max-w-md w-full">
        <h1 className="font-brand text-2xl font-medium text-[#4A4A4A] mb-2">Forgot password?</h1>
        <p className="text-muted-foreground text-sm mb-8">
          Enter your email address and we'll send you a link to reset your password.
        </p>

        <form onSubmit={handleSubmit} className="flex flex-col gap-4">
          <Input
            type="email"
            required
            placeholder="your@email.com"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="h-12 rounded-xl border-border"
          />
          <Button
            type="submit"
            disabled={isPending}
            className="bg-[#C2A3A3] text-white hover:bg-[#b09191] rounded-full h-12 text-base"
          >
            {isPending ? "Sending…" : "Send reset link"}
          </Button>
        </form>

        <p className="text-sm text-center text-muted-foreground mt-6">
          <Link href="/login" className="text-[#C2A3A3] font-medium hover:underline">
            Back to login
          </Link>
        </p>
      </div>
    </main>
  );
}
