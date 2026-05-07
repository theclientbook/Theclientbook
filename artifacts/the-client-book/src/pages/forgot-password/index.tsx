import { useState } from "react";
import { Link, useLocation } from "wouter";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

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
      // silently continue
    } finally {
      setIsPending(false);
    }
    navigate(`/forgot-password/check-email?email=${encodeURIComponent(email)}`);
  };

  return (
    <div className="min-h-screen bg-[#F7F6F4]">
      <header className="bg-[#F7F6F4] border-b border-[#e8e4e4] px-6 h-16 flex items-center">
        <Link href="/" className="flex items-center select-none">
          <span className="text-lg tracking-tight">
            <span className="text-[#4A4A4A] font-normal">the </span>
            <span className="text-[#C2A3A3] font-semibold">client</span>
            <span className="text-[#4A4A4A] font-normal"> book</span>
          </span>
        </Link>
      </header>

      <main className="flex items-center justify-center px-4 min-h-[calc(100vh-4rem)]">
        <div className="bg-white rounded-3xl shadow-md p-8 sm:p-10 w-full max-w-[480px]">
          <Link
            href="/"
            className="inline-flex items-center gap-1.5 text-sm text-[#9a9a9a] hover:text-[#4A4A4A] mb-6 transition-colors"
          >
            <ArrowLeft size={15} />
            Home
          </Link>

          <h1 className="text-[26px] font-bold text-[#3a3a3a] leading-tight mb-2">
            Reset your password
          </h1>
          <p className="text-sm text-[#9a9a9a] leading-relaxed mb-7">
            Enter the email address on your account and we'll send you a verification code.
          </p>

          <form onSubmit={handleSubmit} className="flex flex-col gap-4">
            <div className="flex flex-col gap-1.5">
              <Label htmlFor="email" className="text-sm text-[#4A4A4A]">Email address</Label>
              <Input
                id="email"
                type="email"
                required
                placeholder="you@example.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="h-11 rounded-xl bg-[#F7F6F4] border-transparent focus:border-[#C2A3A3]"
              />
            </div>

            <Button
              type="submit"
              disabled={isPending}
              className="bg-[#C2A3A3] text-white hover:bg-[#b09191] rounded-full h-12 text-sm font-medium mt-2 w-full gap-2 shadow-[0px_4px_12px_rgba(194,163,163,0.4)]"
            >
              {isPending ? "Sending…" : (
                <>
                  Send code
                  <ArrowRight size={16} />
                </>
              )}
            </Button>
          </form>
        </div>
      </main>
    </div>
  );
}
