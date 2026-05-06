import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { CheckCircle2 } from "lucide-react";

export default function PaymentSuccess() {
  const params = new URLSearchParams(window.location.search);
  const plan = params.get("plan") ?? "Monthly Plan";
  const amount = plan === "YEARLY" ? "$276/year" : "$29/month";

  // TODO: GET /payments/transactions or verify via webhook (Stripe handles confirmation server-side)
  // The webhook at /payments/webhook sets subscription to ACTIVE when invoice.payment_succeeded fires

  return (
    <main className="min-h-screen bg-[#F7F6F4] flex items-center justify-center px-4 py-12">
      <div className="bg-white rounded-3xl shadow-2xl p-10 max-w-md w-full text-center">
        <CheckCircle2 size={64} className="text-[#C2A3A3] mx-auto mb-6" />
        <h1 className="font-brand text-2xl font-medium text-[#4A4A4A] mb-2">You're all set!</h1>
        <p className="text-muted-foreground text-sm mb-6">
          Your subscription is active. Download the app to get started.
        </p>

        <div className="bg-[#F7F6F4] rounded-xl p-4 text-left mb-6">
          <table className="w-full text-sm">
            <tbody>
              <tr className="border-b border-white/60">
                <td className="py-2 text-muted-foreground">Plan</td>
                <td className="py-2 font-medium text-[#4A4A4A] text-right">
                  {plan === "YEARLY" ? "Yearly Plan" : "Monthly Plan"}
                </td>
              </tr>
              <tr className="border-b border-white/60">
                <td className="py-2 text-muted-foreground">Amount</td>
                <td className="py-2 font-medium text-[#4A4A4A] text-right">{amount}</td>
              </tr>
              <tr>
                <td className="py-2 text-muted-foreground">Status</td>
                <td className="py-2 text-right">
                  <span className="bg-green-100 text-green-700 rounded-full px-3 py-0.5 text-xs font-medium">
                    Active
                  </span>
                </td>
              </tr>
            </tbody>
          </table>
        </div>

        <div className="flex gap-3 justify-center mb-6">
          <Button variant="outline" className="rounded-full border-[#C2A3A3] text-[#C2A3A3] hover:bg-[#F7F6F4] flex-1">
            App Store
          </Button>
          <Button variant="outline" className="rounded-full border-[#C2A3A3] text-[#C2A3A3] hover:bg-[#F7F6F4] flex-1">
            Google Play
          </Button>
        </div>

        <Link href="/profile" className="text-sm text-[#C2A3A3] hover:underline">
          Go to my profile
        </Link>
      </div>
    </main>
  );
}
