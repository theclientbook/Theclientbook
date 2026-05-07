import { useState } from "react";
import { Link, useLocation } from "wouter";
import { Button } from "@/components/ui/button";
import { Elements } from "@stripe/react-stripe-js";
import { loadStripe } from "@stripe/stripe-js";
import { StripePaymentForm } from "@/components/payment/StripePaymentForm";
import { getAuthToken } from "@/lib/auth";

const stripePromise = loadStripe(import.meta.env.VITE_STRIPE_PK ?? "");

const FEATURES = [
  "Everything in Monthly",
  "2 months free",
  "Priority support",
  "Early access to new features",
  "Dedicated onboarding session",
];

function TcbLogo() {
  return (
    <span className="text-xl font-sans tracking-tight select-none">
      <span className="text-[#4a4a4a] font-normal">the </span>
      <span className="text-[#c2a3a3] font-semibold">client</span>
      <span className="text-[#4a4a4a] font-normal"> book</span>
    </span>
  );
}

export default function SubscriptionYearly() {
  const [, navigate] = useLocation();
  const [step, setStep] = useState<"review" | "payment">("review");
  const [clientSecret, setClientSecret] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState("");

  const handleNext = async () => {
    setIsLoading(true);
    setError("");
    try {
      const token = getAuthToken();
      const res = await fetch(`${import.meta.env.VITE_API_URL}/subscriptions/create`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({ plan: "YEARLY" }),
      });
      if (!res.ok) {
        const body = await res.json().catch(() => ({}));
        setError(body.message ?? "Failed to start subscription. Please try again.");
        return;
      }
      const json = await res.json();
      const secret = json.data?.clientSecret ?? json.clientSecret;
      if (!secret) {
        setError("Payment setup failed. Please try again.");
        return;
      }
      setClientSecret(secret);
      setStep("payment");
    } catch {
      setError("Network error. Please check your connection and try again.");
    } finally {
      setIsLoading(false);
    }
  };

  if (step === "payment" && clientSecret) {
    return (
      <div className="min-h-screen bg-[#f7f6f4]">
        <header className="bg-[#f7f6f4] border-b border-[#e8e3e3] h-[64px] flex items-center justify-between px-[64px]">
          <Link href="/"><TcbLogo /></Link>
          <button
            onClick={() => setStep("review")}
            className="text-[13px] font-medium text-[#9e9e9e] hover:text-[#4a4a4a] transition-colors"
          >
            ← Back to plan
          </button>
        </header>
        <main className="flex items-start justify-center pt-[100px] px-4 pb-12">
          <div className="bg-white border border-[#e8e3e3] rounded-[20px] shadow-[0px_2px_8px_0px_rgba(74,74,74,0.06),0px_8px_48px_0px_rgba(74,74,74,0.1)] w-[560px] max-w-full px-[55px] pt-[47px] pb-[44px]">
            <h1 className="text-[26px] font-bold text-[#4a4a4a] mb-6">Complete payment</h1>
            <Elements stripe={stripePromise} options={{ clientSecret, appearance: { theme: "stripe" } }}>
              <StripePaymentForm
                plan="YEARLY"
                amount="$276/year"
                onSuccess={() => navigate("/payment/success?plan=YEARLY")}
                onCancel={() => setStep("review")}
              />
            </Elements>
          </div>
        </main>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#f7f6f4]">
      <header className="bg-[#f7f6f4] border-b border-[#e8e3e3] h-[64px] flex items-center justify-between px-[64px]">
        <Link href="/"><TcbLogo /></Link>
        <Link href="/pricing" className="text-[13px] font-medium text-[#9e9e9e] hover:text-[#4a4a4a] transition-colors">
          ← Back to plans
        </Link>
      </header>

      <main className="flex items-start justify-center pt-[100px] px-4 pb-12">
        <div className="bg-white border border-[#e8e3e3] rounded-[20px] shadow-[0px_2px_8px_0px_rgba(74,74,74,0.06),0px_8px_48px_0px_rgba(74,74,74,0.1)] w-[560px] max-w-full px-[55px] pt-[47px] pb-[44px]">
          <div className="bg-[rgba(194,163,163,0.12)] rounded-full px-[14px] h-[26px] inline-flex items-center mb-[40px]">
            <span className="text-[#c2a3a3] text-[10px] font-bold tracking-[1.2px]">YEARLY · BEST VALUE</span>
          </div>

          <h1 className="text-[30px] font-bold text-[#4a4a4a] mb-[10px]">Yearly plan</h1>
          <p className="text-[14px] text-[#7a7a7a] mb-[30px]">
            Review what's included, then continue to create your account.
          </p>

          <div className="flex items-baseline gap-[6px] mb-[8px]">
            <span className="text-[64px] font-bold text-[#4a4a4a] leading-none">$276</span>
            <span className="text-[16px] text-[#7a7a7a] self-end pb-[8px]">/year</span>
          </div>
          <p className="text-[13px] text-[#9e9e9e] mb-[14px]">$23/month · Cancel anytime.</p>

          <div className="bg-[rgba(194,163,163,0.12)] rounded-full px-[16px] h-[34px] inline-flex items-center mb-[32px]">
            <span className="text-[#c2a3a3] text-[13px] font-medium whitespace-pre">★  You save $23 per year vs. monthly</span>
          </div>

          <div className="h-px bg-[#e8e3e3] mb-[24px]" />

          <div className="flex flex-col gap-[22px] mb-[54px]">
            {FEATURES.map((f) => (
              <div key={f} className="flex items-center gap-[12px]">
                <div className="shrink-0 size-[18px] rounded-full bg-[#c2a3a3]" />
                <span className="text-[14px] text-[#7a7a7a]">{f}</span>
              </div>
            ))}
          </div>

          {error && <p className="text-red-500 text-sm mb-4">{error}</p>}

          <Button
            onClick={handleNext}
            disabled={isLoading}
            className="w-full h-[52px] rounded-full bg-[#c2a3a3] text-white font-semibold text-[14px] hover:bg-[#b09191] shadow-[0px_4px_20px_0px_rgba(194,163,163,0.35)] mb-[12px]"
          >
            {isLoading ? "Setting up…" : "Next →"}
          </Button>
          <Link href="/pricing">
            <Button
              variant="outline"
              className="w-full h-[48px] rounded-full border-[1.5px] border-[#e8e3e3] text-[#9e9e9e] text-[13px] font-medium hover:bg-[#f7f6f4] bg-white"
            >
              Cancel
            </Button>
          </Link>

          <p className="text-center text-[12px] text-[#9e9e9e] mt-[24px]">
            By continuing you agree to our Terms of Service and Privacy Policy.
          </p>
        </div>
      </main>
    </div>
  );
}
