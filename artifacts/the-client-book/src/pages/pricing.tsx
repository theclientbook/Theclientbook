import { useState } from "react";
import { Link, useLocation } from "wouter";
import { Button } from "@/components/ui/button";
import { Switch } from "@/components/ui/switch";
import { CheckCircle2 } from "lucide-react";
import { motion } from "framer-motion";
import { isAuthenticated } from "@/lib/auth";
import { usePricing, currencySymbol, formatPrice } from "@/lib/pricing";

export default function Pricing() {
  const [isYearly, setIsYearly] = useState(true);
  const [, navigate] = useLocation();
  const { pricing } = usePricing();

  const handleSubscribe = (plan: "monthly" | "yearly") => {
    if (isAuthenticated()) {
      navigate(`/subscription/${plan}`);
    } else {
      sessionStorage.setItem("post_login_redirect", `/subscription/${plan}`);
      navigate(`/login?isPayment=true&plan=${plan}`);
    }
  };

  const yearlyAsMonthly = pricing.yearlyPrice / 12;
  const monthlyAnnual = pricing.monthlyPrice * 12;
  const savePercent =
    monthlyAnnual > 0
      ? Math.round(((monthlyAnnual - pricing.yearlyPrice) / monthlyAnnual) * 100)
      : 0;
  const sym = currencySymbol(pricing.currency);

  return (
    <>
    <main className="w-full flex flex-col min-h-screen pt-28 pb-20 bg-white">
      <div className="max-w-7xl mx-auto px-6 w-full">

        <div className="text-center max-w-3xl mx-auto mb-16">
          <h1 className="text-4xl md:text-5xl font-brand font-medium mb-6 text-foreground">Simple, transparent pricing</h1>
          <p className="text-lg text-muted-foreground mb-10">
            Everything you need to manage your clients in one beautiful space. No hidden fees or complex tiers.
          </p>

          <div className="flex items-center justify-center space-x-4">
            <span className={`text-sm font-medium ${!isYearly ? "text-foreground" : "text-muted-foreground"}`}>Monthly</span>
            <Switch
              checked={isYearly}
              onCheckedChange={setIsYearly}
              className="data-[state=checked]:bg-[#C2A3A3]"
            />
            <span className={`text-sm font-medium ${isYearly ? "text-foreground" : "text-muted-foreground"}`}>
              Yearly
              {savePercent > 0 && (
                <span className="ml-1 text-[#C2A3A3] text-xs px-2 py-1 bg-[#F7F6F4] rounded-full">
                  Save {savePercent}%
                </span>
              )}
            </span>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">

          {/* Monthly Tier */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className={`bg-[#F7F6F4] rounded-[2rem] p-8 md:p-10 border ${!isYearly ? 'border-[#C2A3A3]' : 'border-transparent'} relative`}
          >
            {!isYearly && (
              <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-[#C2A3A3] text-white text-xs font-semibold px-4 py-1 rounded-full">
                Selected Plan
              </div>
            )}
            <h3 className="text-2xl font-brand font-medium mb-2">Monthly</h3>
            <div className="mb-6">
              <span className="text-4xl font-semibold">{formatPrice(pricing.monthlyPrice, pricing.currency)}</span>
              <span className="text-muted-foreground">/month</span>
            </div>
            <p className="text-sm text-muted-foreground mb-8">Perfect for getting started and experiencing the calm workflow.</p>

            <Button onClick={() => handleSubscribe("monthly")} className="w-full bg-white text-foreground hover:bg-gray-50 border border-border h-12 rounded-full mb-8">
              Get Started
            </Button>

            <div className="space-y-4">
              {[
                "Unlimited clients & profiles",
                "Custom consultation forms",
                "Unlimited photo uploads",
                "Treatment history & notes",
                "Email notifications & reminders",
                "Secure data encryption"
              ].map((feature, i) => (
                <div key={i} className="flex items-center">
                  <CheckCircle2 className="w-5 h-5 text-[#C2A3A3] mr-3 shrink-0" />
                  <span className="text-sm text-foreground">{feature}</span>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Yearly Tier */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className={`bg-white rounded-[2rem] p-8 md:p-10 shadow-xl border ${isYearly ? 'border-[#C2A3A3]' : 'border-gray-100'} relative`}
          >
            {isYearly && (
              <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-[#C2A3A3] text-white text-xs font-semibold px-4 py-1 rounded-full shadow-sm">
                Best Value
              </div>
            )}
            <h3 className="text-2xl font-brand font-medium mb-2">Yearly</h3>
            <div className="mb-6 flex flex-col">
              <div>
                <span className="text-4xl font-semibold">{formatPrice(pricing.yearlyPrice, pricing.currency)}</span>
                <span className="text-muted-foreground">/year</span>
              </div>
              <span className="text-sm text-[#C2A3A3] mt-1 font-medium">
                Equates to {sym}{yearlyAsMonthly.toFixed(2)}/month
              </span>
            </div>
            <p className="text-sm text-muted-foreground mb-8">For committed professionals ready to streamline their practice.</p>

            <Button onClick={() => handleSubscribe("yearly")} className="w-full bg-[#C2A3A3] text-white hover:bg-[#b09191] h-12 rounded-full mb-8 shadow-md shadow-[#C2A3A3]/20">
              Get Started
            </Button>

            <div className="space-y-4">
              {[
                "Unlimited clients & profiles",
                "Custom consultation forms",
                "Unlimited photo uploads",
                "Treatment history & notes",
                "Email notifications & reminders",
                "Secure data encryption"
              ].map((feature, i) => (
                <div key={i} className="flex items-center">
                  <CheckCircle2 className="w-5 h-5 text-[#C2A3A3] mr-3 shrink-0" />
                  <span className="text-sm text-foreground">{feature}</span>
                </div>
              ))}
            </div>
          </motion.div>

        </div>

        {/* Mini FAQ */}
        <div className="max-w-3xl mx-auto mt-24">
          <h3 className="text-2xl font-brand font-medium text-center mb-8">Frequently asked about pricing</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div>
              <h4 className="font-semibold mb-2 text-foreground">Do I need a credit card for the trial?</h4>
              <p className="text-sm text-muted-foreground">No, you can start your 14-day free trial without entering any payment details. We want you to experience the app first.</p>
            </div>
            <div>
              <h4 className="font-semibold mb-2 text-foreground">Can I cancel anytime?</h4>
              <p className="text-sm text-muted-foreground">Yes, absolutely. There are no contracts or lock-ins. If you cancel, you'll still have access until the end of your billing period.</p>
            </div>
          </div>
          <div className="text-center mt-10">
            <Link href="/faq" className="text-[#C2A3A3] font-medium hover:underline">Read all FAQs</Link>
          </div>
        </div>

      </div>
    </main>
    </>
  );
}
