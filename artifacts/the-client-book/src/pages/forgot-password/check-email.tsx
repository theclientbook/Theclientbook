import { useState, useRef, useEffect } from "react";
import { Link, useLocation } from "wouter";
import { ArrowLeft, ArrowRight, Mail } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

export default function ForgotPasswordCheckEmail() {
  const [, navigate] = useLocation();
  const email = new URLSearchParams(window.location.search).get("email") ?? "";
  const [code, setCode] = useState<string[]>(Array(6).fill(""));
  const [error, setError] = useState("");
  const [isPending, setIsPending] = useState(false);
  const [isResending, setIsResending] = useState(false);
  const [resent, setResent] = useState(false);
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
    inputRefs.current[Math.min(pasted.length, 5)]?.focus();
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
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, code: fullCode }),
      });
      const json = await res.json();
      if (!res.ok) {
        setError(json.message ?? "Invalid code. Please try again.");
        return;
      }
      const resetToken = json.data?.resetToken ?? json.data?.token ?? "";
      navigate(`/forgot-password/new-password?email=${encodeURIComponent(email)}${resetToken ? `&token=${resetToken}` : ""}`);
    } catch {
      setError("Network error. Please check your connection.");
    } finally {
      setIsPending(false);
    }
  };

  const handleResend = async () => {
    if (isResending) return;
    setIsResending(true);
    try {
      await fetch(`${import.meta.env.VITE_API_URL}/auth/forgot-password`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email }),
      });
      setResent(true);
      setSeconds(600);
      setCode(Array(6).fill(""));
      setTimeout(() => setResent(false), 30000);
    } catch {
      // silent
    } finally {
      setIsResending(false);
    }
  };

  const isFilled = code.every((c) => c !== "");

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
            href={`/forgot-password${email ? `?email=${encodeURIComponent(email)}` : ""}`}
            className="inline-flex items-center gap-1.5 text-sm text-[#9a9a9a] hover:text-[#4A4A4A] mb-6 transition-colors"
          >
            <ArrowLeft size={15} />
            Back
          </Link>

          <h1 className="text-[26px] font-bold text-[#3a3a3a] leading-tight mb-2">
            Enter your code
          </h1>
          <p className="text-sm text-[#9a9a9a] mb-2">
            We've sent a 6-digit code to
          </p>
          <div className="flex items-center gap-2 mb-6">
            <Mail size={15} className="text-[#C2A3A3] shrink-0" />
            <span className="text-sm font-semibold text-[#C2A3A3]">
              {email || "your email"}
            </span>
          </div>

          <form onSubmit={handleSubmit} className="flex flex-col gap-5">
            <div className="flex gap-2 justify-between">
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
                  className="w-full aspect-square text-center text-xl font-semibold rounded-xl bg-[#F7F6F4] border-transparent focus:border-[#C2A3A3] text-[#4A4A4A]"
                />
              ))}
            </div>

            <p className="text-xs text-[#9e9e9e] text-center">
              Code expires in{" "}
              <span className={`font-bold ${seconds < 60 ? "text-red-400" : "text-[#4A4A4A]"}`}>
                {formatTime(seconds)}
              </span>
            </p>

            {error && <p className="text-red-500 text-sm">{error}</p>}

            <Button
              type="submit"
              disabled={!isFilled || isPending || seconds === 0}
              className="bg-[#C2A3A3] text-white hover:bg-[#b09191] rounded-full h-12 text-sm font-medium w-full gap-2 shadow-[0px_4px_12px_rgba(194,163,163,0.4)] disabled:opacity-50"
            >
              {isPending ? "Verifying…" : (
                <>
                  Verify code
                  <ArrowRight size={16} />
                </>
              )}
            </Button>
          </form>

          <div className="flex items-center justify-center gap-1.5 mt-5">
            <span className="text-[12.5px] text-[#9e9e9e]">Didn't receive it?</span>
            <button
              type="button"
              onClick={handleResend}
              disabled={isResending}
              className="text-[13px] font-semibold text-[#C2A3A3] hover:underline disabled:opacity-60"
            >
              {resent ? "Sent!" : isResending ? "Sending…" : "Resend code"}
            </button>
          </div>
        </div>
      </main>
    </div>
  );
}
