import { useState, useEffect } from "react";
import { Link, useLocation } from "wouter";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import { Label } from "@/components/ui/label";
import { Elements } from "@stripe/react-stripe-js";
import { loadStripe } from "@stripe/stripe-js";
import { StripePaymentForm } from "@/components/payment/StripePaymentForm";
import { AutoRenewToggle } from "@/components/payment/AutoRenewToggle";
import { isAuthenticated } from "@/lib/auth";
import { apiFetch, redirectToLoginOnExpired } from "@/lib/apiFetch";
import { usePricing, formatPrice, currencySymbol } from "@/lib/pricing";
import { LegalLinkModal } from "@/components/legal/LegalLinkModal";
import { termsDoc } from "@/content/legal/terms";
import { privacyDoc } from "@/content/legal/privacy";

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
  const [autoRenew, setAutoRenew] = useState(true);
  const [termsAccepted, setTermsAccepted] = useState(false);
  const { pricing } = usePricing();
  const yearlyLabel = formatPrice(pricing.yearlyPrice, pricing.currency);
  const sym = currencySymbol(pricing.currency);
  const perMonth = (pricing.yearlyPrice / 12).toFixed(2);
  const annualSavings = Math.max(0, pricing.monthlyPrice * 12 - pricing.yearlyPrice);

  useEffect(() => {
    if (!isAuthenticated()) {
      sessionStorage.setItem("post_login_redirect", "/subscription/yearly");
      navigate("/login?isPayment=true&plan=yearly");
    }
  }, [navigate]);

  const handleNext = async () => {
    setError("");
    if (!termsAccepted) {
      setError("You must accept the Terms & Conditions to continue.");
      return;
    }
    setIsLoading(true);
    try {
      const res = await apiFetch(`/subscriptions/create`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ plan: "YEARLY", autoRenew, termsAccepted: true }),
        onSessionExpired: redirectToLoginOnExpired,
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
      <div className="h-screen flex flex-col bg-[#f7f6f4]">
        <header className="bg-[#f7f6f4] border-b border-[#e8e3e3] h-[64px] flex items-center justify-between px-[64px] shrink-0">
          <Link href="/"><TcbLogo /></Link>
          <button
            onClick={() => setStep("review")}
            className="text-[13px] font-medium text-[#9e9e9e] hover:text-[#4a4a4a] transition-colors"
          >
            ← Back to plan
          </button>
        </header>
        <main className="flex-1 overflow-y-auto">
        <div className="min-h-full flex items-center justify-center px-4 py-6">
          <div className="bg-white border border-[#e8e3e3] rounded-[20px] shadow-[0px_2px_8px_0px_rgba(74,74,74,0.06),0px_8px_48px_0px_rgba(74,74,74,0.1)] w-[560px] max-w-full px-[48px] pt-[36px] pb-[36px]">
            <h1 className="text-[24px] font-bold text-[#4a4a4a] mb-5">Complete payment</h1>
            <Elements stripe={stripePromise} options={{ clientSecret, appearance: { theme: "stripe" } }}>
              <StripePaymentForm
                plan="YEARLY"
                amount={`${yearlyLabel}/year`}
                onSuccess={() => navigate(`/payment/success?plan=YEARLY&autoRenew=${autoRenew}`)}
                onCancel={() => setStep("review")}
              />
            </Elements>
          </div>
        </div>
        </main>
      </div>
    );
  }

  return (
    <div className="h-screen flex flex-col bg-[#f7f6f4]">
      <header className="bg-[#f7f6f4] border-b border-[#e8e3e3] h-[64px] flex items-center justify-between px-[64px] shrink-0">
        <Link href="/"><TcbLogo /></Link>
        <Link href="/pricing" className="text-[13px] font-medium text-[#9e9e9e] hover:text-[#4a4a4a] transition-colors">
          ← Back to plans
        </Link>
      </header>

      <main className="flex-1 overflow-y-auto">
        <div className="min-h-full flex items-center justify-center px-4 py-6">
        <div className="bg-white border border-[#e8e3e3] rounded-[20px] shadow-[0px_2px_8px_0px_rgba(74,74,74,0.06),0px_8px_48px_0px_rgba(74,74,74,0.1)] w-[560px] max-w-full px-[48px] pt-[32px] pb-[32px]">
          <div className="bg-[rgba(194,163,163,0.12)] rounded-full px-[14px] h-[26px] inline-flex items-center mb-[20px]">
            <span className="text-[#c2a3a3] text-[10px] font-bold tracking-[1.2px]">YEARLY · BEST VALUE</span>
          </div>

          <h1 className="text-[26px] font-bold text-[#4a4a4a] mb-[6px]">Yearly plan</h1>
          <p className="text-[13px] text-[#7a7a7a] mb-[20px]">
            Review what's included, then continue to create your account.
          </p>

          <div className="flex items-baseline gap-[6px] mb-[4px]">
            <span className="text-[48px] font-bold text-[#4a4a4a] leading-none">{yearlyLabel}</span>
            <span className="text-[15px] text-[#7a7a7a] self-end pb-[6px]">/year</span>
          </div>
          <p className="text-[12px] text-[#9e9e9e] mb-[10px]">{sym}{perMonth}/month · Cancel anytime.</p>

          {annualSavings > 0 && (
            <div className="bg-[rgba(194,163,163,0.12)] rounded-full px-[16px] h-[30px] inline-flex items-center mb-[20px]">
              <span className="text-[#c2a3a3] text-[12px] font-medium whitespace-pre">{`★  You save ${sym}${annualSavings.toFixed(2)} per year vs. monthly`}</span>
            </div>
          )}

          <div className="h-px bg-[#e8e3e3] mb-[16px]" />

          <div className="flex flex-col gap-[14px] mb-[28px]">
            {FEATURES.map((f) => (
              <div key={f} className="flex items-center gap-[12px]">
                <div className="shrink-0 size-[16px] rounded-full bg-[#c2a3a3]" />
                <span className="text-[13px] text-[#7a7a7a]">{f}</span>
              </div>
            ))}
          </div>

          <AutoRenewToggle
            checked={autoRenew}
            onChange={setAutoRenew}
            intervalLabel="every year"
            disabled={isLoading}
          />

          {/* Terms — mandatory acceptance (Odoo #2425) */}
          <div className="flex items-start gap-2.5 mb-[16px]">
            <Checkbox
              id="terms-yearly"
              checked={termsAccepted}
              onCheckedChange={(v) => setTermsAccepted(v === true)}
              disabled={isLoading}
              className="mt-0.5 border-[#c2a3a3] data-[state=checked]:bg-[#c2a3a3] data-[state=checked]:border-[#c2a3a3]"
            />
            <Label htmlFor="terms-yearly" className="text-[11px] text-[#9e9e9e] leading-relaxed font-normal cursor-pointer">
              I agree to the{" "}
              <LegalLinkModal doc={termsDoc}>Terms of Service</LegalLinkModal>{" "}
              and{" "}
              <LegalLinkModal doc={privacyDoc}>Privacy Policy</LegalLinkModal>
              .
            </Label>
          </div>

          {error && <p className="text-red-500 text-sm mb-3">{error}</p>}

          <Button
            onClick={handleNext}
            disabled={isLoading || !termsAccepted}
            className="w-full h-[48px] rounded-full bg-[#c2a3a3] text-white font-semibold text-[14px] hover:bg-[#b09191] shadow-[0px_4px_20px_0px_rgba(194,163,163,0.35)] mb-[10px]"
          >
            {isLoading ? "Setting up…" : "Next →"}
          </Button>
          <Link href="/pricing">
            <Button
              variant="outline"
              className="w-full h-[44px] rounded-full border-[1.5px] border-[#e8e3e3] text-[#9e9e9e] text-[13px] font-medium hover:bg-[#f7f6f4] bg-white"
            >
              Cancel
            </Button>
          </Link>

        </div>
        </div>
      </main>
    </div>
  );
}
