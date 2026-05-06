import { useState, useRef, useEffect } from "react";
import { useLocation } from "wouter";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

export default function SignUpVerifyCode() {
  const [, navigate] = useLocation();
  const email = new URLSearchParams(window.location.search).get("email") ?? "";
  const [code, setCode] = useState<string[]>(Array(6).fill(""));
  const [error, setError] = useState("");
  const [isPending, setIsPending] = useState(false);
  const [seconds, setSeconds] = useState(600);
  const inputRefs = useRef<(HTMLInputElement | null)[]>([]);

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

  const handleKeyDown = (index: number, e: React.KeyboardEvent) => {
    if (e.key === "Backspace" && !code[index] && index > 0) {
      inputRefs.current[index - 1]?.focus();
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const fullCode = code.join("");
    if (fullCode.length < 6) return;
    setError("");
    setIsPending(true);
    // TODO: POST /auth/verify-otp { email, code: fullCode }
    // const res = await fetch(`${import.meta.env.VITE_API_URL}/auth/verify-otp`, {
    //   method: "POST",
    //   headers: { "Content-Type": "application/json" },
    //   body: JSON.stringify({ email, code: fullCode }),
    // });
    // if (!res.ok) { setError("Invalid code. Please try again."); setIsPending(false); return; }
    setIsPending(false);
    navigate("/signup/success");
  };

  const isFilled = code.every((c) => c !== "");

  return (
    <main className="min-h-screen bg-[#F7F6F4] flex items-center justify-center px-4 py-12">
      <div className="bg-white rounded-3xl shadow-2xl p-10 max-w-md w-full">
        <h1 className="font-brand text-2xl font-medium text-[#4A4A4A] mb-1 text-center">Enter your code</h1>
        <p className="text-muted-foreground text-sm text-center mb-8">
          Enter the 6-digit code sent to{" "}
          <span className="font-medium text-[#4A4A4A]">{email}</span>
        </p>

        <form onSubmit={handleSubmit} className="flex flex-col items-center gap-6">
          <div className="flex gap-2">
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
                className="w-12 h-12 text-center text-lg font-medium rounded-xl border-border"
              />
            ))}
          </div>

          <p className="text-sm text-muted-foreground">
            Code expires in <span className="font-medium text-[#4A4A4A]">{formatTime(seconds)}</span>
          </p>

          {error && <p className="text-red-500 text-sm">{error}</p>}

          <Button
            type="submit"
            disabled={!isFilled || isPending}
            className="bg-[#C2A3A3] text-white hover:bg-[#b09191] rounded-full h-12 text-base w-full disabled:opacity-50"
          >
            {isPending ? "Verifying…" : "Verify account"}
          </Button>
        </form>
      </div>
    </main>
  );
}
