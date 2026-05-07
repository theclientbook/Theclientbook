import { useState } from "react";
import { Link, useLocation } from "wouter";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { PasswordInput } from "@/components/ui/PasswordInput";

export default function ForgotPasswordNewPassword() {
  const [, navigate] = useLocation();
  const params = new URLSearchParams(window.location.search);
  const token = params.get("token") ?? "";
  const id = params.get("id") ?? "";
  const email = params.get("email") ?? "";

  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [error, setError] = useState("");
  const [isPending, setIsPending] = useState(false);

  const handleSubmit = async (e: React.SyntheticEvent<HTMLFormElement>) => {
    e.preventDefault();
    setError("");
    if (password !== confirmPassword) {
      setError("Passwords do not match.");
      return;
    }
    if (password.length < 8) {
      setError("Password must be at least 8 characters.");
      return;
    }
    setIsPending(true);
    try {
      const res = await fetch(
        `${import.meta.env.VITE_API_URL}/auth/reset-password${id ? `?id=${id}` : ""}`,
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ token, password, email: email || undefined }),
        }
      );
      const json = await res.json();
      if (!res.ok) {
        setError(json.message ?? "Reset failed. Link may have expired.");
        return;
      }
    } catch {
      setError("Network error. Please check your connection.");
      return;
    } finally {
      setIsPending(false);
    }
    navigate("/forgot-password/success");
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
            href="/forgot-password/check-email"
            className="inline-flex items-center gap-1.5 text-sm text-[#9a9a9a] hover:text-[#4A4A4A] mb-6 transition-colors"
          >
            <ArrowLeft size={15} />
            Back
          </Link>

          <h1 className="text-[26px] font-bold text-[#3a3a3a] leading-tight mb-2">
            New password
          </h1>
          <p className="text-sm text-[#9a9a9a] leading-relaxed mb-7">
            Choose a strong password for your account.
          </p>

          <form onSubmit={handleSubmit} className="flex flex-col gap-4">
            <div className="flex flex-col gap-1.5">
              <Label htmlFor="password" className="text-sm text-[#4A4A4A]">New password</Label>
              <PasswordInput
                id="password"
                required
                placeholder="Min. 8 characters"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="h-11 rounded-xl bg-[#F7F6F4] border-transparent focus:border-[#C2A3A3]"
              />
            </div>

            <div className="flex flex-col gap-1.5">
              <Label htmlFor="confirmPassword" className="text-sm text-[#4A4A4A]">Confirm new password</Label>
              <PasswordInput
                id="confirmPassword"
                required
                placeholder="Re-enter password"
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
                className="h-11 rounded-xl bg-[#F7F6F4] border-transparent focus:border-[#C2A3A3]"
              />
            </div>

            {error && <p className="text-red-500 text-sm">{error}</p>}

            <Button
              type="submit"
              disabled={isPending}
              className="bg-[#C2A3A3] text-white hover:bg-[#b09191] rounded-full h-12 text-sm font-medium mt-2 w-full gap-2 shadow-[0px_4px_12px_rgba(194,163,163,0.4)]"
            >
              {isPending ? "Resetting…" : (
                <>
                  Reset password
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
