import { useState } from "react";
import { Link, useLocation } from "wouter";
import { Button } from "@/components/ui/button";
import { CheckCircle2 } from "lucide-react";
import { Elements } from "@stripe/react-stripe-js";
import { loadStripe } from "@stripe/stripe-js";
import { StripePaymentForm } from "@/components/payment/StripePaymentForm";
import { getAuthToken } from "@/lib/auth";

const stripePromise = loadStripe(import.meta.env.VITE_STRIPE_PK ?? "");

const features = [
  "Unlimited client profiles",
  "Appointment scheduling",
  "Treatment history tracking",
  "Progress photo gallery",
  "Client messaging",
  "Revenue analytics",
];

export default function SubscriptionYearly() {
  const [, navigate] = useLocation();
  const [step, setStep] = useState<"review" | "payment">("review");
  const [clientSecret, setClientSecret] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState("");

  const handleContinue = async () => {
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
      const data = await res.json();
      if (!data.clientSecret) {
        setError("Payment setup failed. Please try again.");
        return;
      }
      setClientSecret(data.clientSecret);
      setStep("payment");
    } catch {
      setError("Network error. Please check your connection and try again.");
    } finally {
      setIsLoading(false);
    }
  };

  if (step === "payment" && clientSecret) {
    return (
      <main className="min-h-screen bg-[#F7F6F4] flex items-center justify-center px-4 py-12">
        <div className="bg-white rounded-3xl shadow-2xl p-10 max-w-lg w-full">
          <h1 className="font-brand text-2xl font-medium text-[#4A4A4A] mb-6">Complete payment</h1>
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
    );
  }

  return (
    <main className="min-h-screen bg-[#F7F6F4] flex items-center justify-center px-4 py-12">
      <div className="bg-white rounded-3xl shadow-2xl p-10 max-w-lg w-full">
        <h1 className="font-brand text-2xl font-medium text-[#4A4A4A] mb-6">Review your plan</h1>

        <div className="flex items-center gap-3 mb-2">
          <span className="font-brand text-lg font-medium text-[#4A4A4A]">Yearly Plan</span>
          <span className="bg-[#C2A3A3]/10 text-[#C2A3A3] text-xs rounded-full px-3 py-1 font-medium">
            Best Value — Save $72
          </span>
        </div>
        <div className="flex items-baseline gap-2 mb-1">
          <span className="font-brand text-4xl font-medium text-[#4A4A4A]">$276</span>
          <span className="text-muted-foreground text-sm">/year</span>
        </div>
        <p className="text-sm text-muted-foreground mb-6">Just $23/month — save $72 vs monthly</p>

        <hr className="border-border mb-6" />

        <ul className="flex flex-col gap-3 mb-6">
          {features.map((f) => (
            <li key={f} className="flex items-center gap-3 text-sm text-[#4A4A4A]">
              <CheckCircle2 size={18} className="text-[#C2A3A3] flex-shrink-0" />
              {f}
            </li>
          ))}
        </ul>

        <hr className="border-border mb-6" />

        <div className="bg-[#F7F6F4] rounded-xl p-4 mb-6">
          <div className="flex justify-between text-sm">
            <span className="text-muted-foreground">Today's charge</span>
            <span className="font-medium text-[#4A4A4A]">$276.00</span>
          </div>
          <p className="text-xs text-muted-foreground mt-1">Billed annually, cancel anytime</p>
        </div>

        {error && <p className="text-red-500 text-sm mb-4">{error}</p>}

        <div className="flex flex-col gap-3">
          <Button
            onClick={handleContinue}
            disabled={isLoading}
            className="bg-[#C2A3A3] text-white hover:bg-[#b09191] rounded-full h-12 text-base w-full"
          >
            {isLoading ? "Setting up…" : "Continue to payment"}
          </Button>
          <Link href="/pricing">
            <Button
              variant="outline"
              className="rounded-full h-12 text-base w-full border-[#C2A3A3] text-[#C2A3A3] hover:bg-[#F7F6F4]"
            >
              Cancel
            </Button>
          </Link>
        </div>
      </div>
    </main>
  );
}
