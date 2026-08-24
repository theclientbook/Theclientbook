import { useState } from "react";
import {
  PaymentElement,
  useStripe,
  useElements,
} from "@stripe/react-stripe-js";
import { Button } from "@/components/ui/button";

interface StripePaymentFormProps {
  plan: "MONTHLY" | "YEARLY";
  amount: string;
  onSuccess: () => void;
  onCancel: () => void;
}

export function StripePaymentForm({ plan, amount, onSuccess, onCancel }: StripePaymentFormProps) {
  const stripe = useStripe();
  const elements = useElements();
  const [error, setError] = useState<string | null>(null);
  const [isProcessing, setIsProcessing] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!stripe || !elements) return;

    setIsProcessing(true);
    setError(null);

    const { error: stripeError } = await stripe.confirmPayment({
      elements,
      confirmParams: {
        return_url: `${window.location.origin}/payment/success?plan=${plan}`,
      },
      // Redirect only on success; stay on page for errors
      redirect: "if_required",
    });

    if (stripeError) {
      setError(stripeError.message ?? "Payment failed. Please try again.");
      setIsProcessing(false);
    } else {
      onSuccess();
    }
  };

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-5">
      <div className="bg-[#F7F6F4] rounded-xl p-4 text-sm">
        <div className="flex justify-between">
          <span className="text-muted-foreground">Plan</span>
          <span className="font-medium text-[#4A4A4A]">
            {plan === "MONTHLY" ? "Monthly Plan" : "Yearly Plan"}
          </span>
        </div>
        <div className="flex justify-between mt-1">
          <span className="text-muted-foreground">Amount</span>
          <span className="font-medium text-[#4A4A4A]">{amount}</span>
        </div>
      </div>

      <div className="rounded-xl border border-border p-4 bg-white">
        <PaymentElement
          options={{
            layout: "tabs",
            fields: { billingDetails: { address: { country: "auto", postalCode: "auto" } } },
          }}
        />
      </div>

      {error && (
        <p className="text-red-500 text-sm rounded-xl bg-red-50 px-4 py-3">{error}</p>
      )}

      <Button
        type="submit"
        disabled={!stripe || isProcessing}
        className="bg-[#C2A3A3] text-white hover:bg-[#b09191] rounded-full h-12 text-base w-full"
      >
        {isProcessing ? "Processing…" : `Pay ${amount}`}
      </Button>

      <Button
        type="button"
        variant="outline"
        onClick={onCancel}
        className="rounded-full h-12 text-base w-full border-[#C2A3A3] text-[#C2A3A3] hover:bg-[#F7F6F4]"
      >
        Cancel
      </Button>

      <p className="text-xs text-muted-foreground text-center">
        Secured by Stripe · Your card info is never stored on our servers
      </p>
    </form>
  );
}
