import { useState } from "react";
import { Link } from "wouter";
import { ArrowLeft, ArrowRight, Mail } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function SignUpCheckEmail() {
  const email = new URLSearchParams(window.location.search).get("email") ?? "";
  const [resending, setResending] = useState(false);
  const [resent, setResent] = useState(false);

  const handleResend = async () => {
    if (resending || resent) return;
    setResending(true);
    try {
      await fetch(`${import.meta.env.VITE_API_URL}/auth/resend-otp`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email }),
      });
      setResent(true);
      setTimeout(() => setResent(false), 30000);
    } catch {
      // silent
    } finally {
      setResending(false);
    }
  };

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
            href="/signup"
            className="inline-flex items-center gap-1.5 text-sm text-[#9a9a9a] hover:text-[#4A4A4A] mb-6 transition-colors"
          >
            <ArrowLeft size={15} />
            Back
          </Link>

          {/* Heading */}
          <h1 className="text-[26px] font-bold text-[#4A4A4A] leading-tight mb-2">
            Check your email
          </h1>
          <p className="text-sm text-[#7a7a7a] mb-2">
            We've sent a 6-digit code to
          </p>

          {/* Email display */}
          <div className="flex items-center gap-2 mb-4">
            <Mail size={15} className="text-[#9a9a9a] shrink-0" />
            <span className="text-[13.5px] font-semibold text-[#4A4A4A]">
              {email || "your email address"}
            </span>
          </div>

          {/* Info */}
          <p className="text-[12.5px] text-[#9e9e9e] leading-relaxed mb-8">
            Open your inbox and enter the code on the next screen. Check your spam folder if you don't see it.
          </p>

          {/* Enter code button */}
          <Link href={`/signup/verify-code?email=${encodeURIComponent(email)}`}>
            <Button className="bg-[#C2A3A3] text-white hover:bg-[#b09191] rounded-full h-12 w-full gap-2 shadow-[0px_4px_10px_rgba(194,163,163,0.35)]">
              Enter the code
              <ArrowRight size={16} />
            </Button>
          </Link>

          {/* Resend */}
          <div className="flex items-center gap-1.5 mt-5">
            <span className="text-[12.5px] text-[#9e9e9e]">Didn't receive it?</span>
            <button
              type="button"
              onClick={handleResend}
              disabled={resending || resent}
              className="text-[13px] font-semibold text-[#C2A3A3] hover:underline disabled:opacity-60"
            >
              {resent ? "Sent!" : resending ? "Sending…" : "Resend code"}
            </button>
          </div>
        </div>
      </main>
    </div>
  );
}
