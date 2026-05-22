import { useState, useRef, useEffect } from "react";
import { Link, useLocation } from "wouter";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { markAuthenticated } from "@/lib/auth";

export default function SignUpVerifyCode() {
  const [, navigate] = useLocation();
  const email = new URLSearchParams(window.location.search).get("email") ?? "";
  const [code, setCode] = useState<string[]>(Array(6).fill(""));
  const [error, setError] = useState("");
  const [isPending, setIsPending] = useState(false);
  const [seconds, setSeconds] = useState(600);
  const inputRefs = useRef<(HTMLInputElement | null)[]>([]);

  useEffect(() => {
    inputRefs.current[0]?.focus();
  }, []);

  useEffect(() => {
    const timer = setInterval(() => setSeconds((s) => (s > 0 ? s - 1 : 0)), 1000);
    return () => clearInterval(timer);
  }, []);

  const formatTime = (s: number) =>
    `${String(Math.floor(s / 60)).padStart(2, "0")}:${String(s % 60).padStart(2, "0")}`;

  const handleChange = (index: number, value: string) => {
    if (!/^\d*$/.test(value)) return;
    const next = [...code];
    next[index] = value.slice(-1);
    setCode(next);
    if (value && index < 5) inputRefs.current[index + 1]?.focus();
  };

  const handleKeyDown = (index: number, e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Backspace" && !code[index] && index > 0) {
      inputRefs.current[index - 1]?.focus();
    }
  };

  const handlePaste = (e: React.ClipboardEvent<HTMLInputElement>) => {
    const pasted = e.clipboardData.getData("text").replace(/\D/g, "").slice(0, 6);
    if (!pasted) return;
    e.preventDefault();
    const next = Array(6).fill("");
    pasted.split("").forEach((ch, i) => { next[i] = ch; });
    setCode(next);
    const focusIdx = Math.min(pasted.length, 5);
    inputRefs.current[focusIdx]?.focus();
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const fullCode = code.join("");
    if (fullCode.length < 6) return;
    setError("");
    setIsPending(true);
    try {
      const res = await fetch(`${import.meta.env.VITE_API_URL}/auth/verify-otp`, {
        method: "POST",
        credentials: "include",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, code: fullCode }),
      });
      const json = await res.json();
      if (!res.ok) {
        setError(json.message ?? "Invalid code. Please try again.");
        return;
      }
      // Backend sets httpOnly auth cookies on successful verify — Odoo #1213.
      // Flip the JS session marker so the rest of the app knows we're logged in.
      markAuthenticated();
    } catch {
      setError("Network error. Please check your connection.");
      return;
    } finally {
      setIsPending(false);
    }
    navigate("/signup/success");
  };

  const isFilled = code.every((c) => c !== "");

  return (
    <div className="min-h-screen bg-[#F7F6F4]">
      {/* Header */}
      <header className="bg-[#F7F6F4] border-b border-[#e8e4e4] px-6 h-16 flex items-center">
        <Link href="/" className="flex items-center select-none">
          <span className="text-lg tracking-tight">
            <span className="text-[#4A4A4A] font-normal">the </span>
            <span className="text-[#C2A3A3] font-semibold">client</span>
            <span className="text-[#4A4A4A] font-normal"> book</span>
          </span>
        </Link>
      </header>

      {/* Content */}
      <main className="flex items-start justify-center px-4 py-10 min-h-[calc(100vh-4rem)]">
        <div className="bg-white rounded-2xl shadow-sm border border-[#e8e4e4] p-8 sm:p-10 w-full max-w-lg">
          {/* Back link */}
          <Link
            href={`/signup/check-email?email=${encodeURIComponent(email)}`}
            className="inline-flex items-center gap-1.5 text-sm text-[#9a9a9a] hover:text-[#4A4A4A] mb-6 transition-colors"
          >
            <ArrowLeft size={15} />
            Back
          </Link>

          {/* Heading */}
          <h1 className="text-[26px] font-bold text-[#4A4A4A] leading-tight mb-2">
            Enter your code
          </h1>
          <p className="text-[13px] text-[#7a7a7a] mb-7">
            Enter the 6-digit code sent to{" "}
            <span className="font-semibold text-[#4A4A4A]">{email || "your email"}</span>
          </p>

          <form onSubmit={handleSubmit} className="flex flex-col gap-6">
            {/* OTP boxes */}
            <div className="flex gap-2.5">
              {code.map((digit, i) => (
                <Input
                  key={i}
                  ref={(el) => { inputRefs.current[i] = el; }}
                  type="text"
                  inputMode="numeric"
                  maxLength={1}
                  value={digit}
                  onChange={(e) => handleChange(i, e.target.value)}
                  onKeyDown={(e) => handleKeyDown(i, e)}
                  onPaste={i === 0 ? handlePaste : undefined}
                  className="flex-1 min-w-0 h-[72px] text-center text-2xl font-semibold rounded-xl border-[#e8e4e4] focus:border-[#C2A3A3] text-[#4A4A4A]"
                />
              ))}
            </div>

            {/* Expiry */}
            <p className="text-[12.5px] text-[#9e9e9e] text-center">
              Code expires in{" "}
              <span className={`font-semibold ${seconds < 60 ? "text-red-400" : "text-[#4A4A4A]"}`}>
                {formatTime(seconds)}
              </span>
            </p>

            {error && <p className="text-red-500 text-sm">{error}</p>}

            {/* Submit */}
            <Button
              type="submit"
              disabled={!isFilled || isPending || seconds === 0}
              className="bg-[#C2A3A3] text-white hover:bg-[#b09191] rounded-full h-12 w-full gap-2 shadow-[0px_4px_10px_rgba(194,163,163,0.35)] disabled:opacity-50"
            >
              {isPending ? "Verifying…" : (
                <>
                  Verify account
                  <ArrowRight size={16} />
                </>
              )}
            </Button>
          </form>

          {/* Resend */}
          <div className="flex items-center justify-center gap-1.5 mt-5">
            <span className="text-[12.5px] text-[#9e9e9e]">Didn't receive it?</span>
            <Link
              href={`/signup/check-email?email=${encodeURIComponent(email)}`}
              className="text-[13px] font-semibold text-[#C2A3A3] hover:underline"
            >
              Resend code
            </Link>
          </div>
        </div>
      </main>
    </div>
  );
}
