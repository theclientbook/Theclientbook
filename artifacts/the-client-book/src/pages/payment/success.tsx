import { Link } from "wouter";
import { Check } from "lucide-react";
import { usePricing, formatPrice } from "@/lib/pricing";

function TcbLogo() {
  return (
    <span className="text-xl font-sans tracking-tight select-none">
      <span className="text-[#4a4a4a] font-normal">the </span>
      <span className="text-[#c2a3a3] font-semibold">client</span>
      <span className="text-[#4a4a4a] font-normal"> book</span>
    </span>
  );
}

function getPeriodEnd(plan: string): string {
  const d = new Date();
  if (plan === "YEARLY") {
    d.setFullYear(d.getFullYear() + 1);
  } else {
    d.setMonth(d.getMonth() + 1);
  }
  return d.toLocaleDateString("en-US", { month: "long", day: "numeric", year: "numeric" });
}

export default function PaymentSuccess() {
  const params = new URLSearchParams(window.location.search);
  const plan = params.get("plan") ?? "MONTHLY";
  const isYearly = plan === "YEARLY";
  const planLabel = isYearly ? "Yearly · Best value" : "Monthly";
  const { pricing } = usePricing();
  const amount = isYearly
    ? `${formatPrice(pricing.yearlyPrice, pricing.currency)} / year`
    : `${formatPrice(pricing.monthlyPrice, pricing.currency)} / month`;
  // autoRenew is passed from the subscribe page; default true for safety.
  const autoRenew = params.get("autoRenew") !== "false";
  const periodEnd = getPeriodEnd(plan);

  return (
    <div className="min-h-screen bg-[#f7f6f4]">
      <header className="bg-[rgba(247,246,244,0.92)] border-b border-[#e8e3e3] h-[64px] flex items-center px-[64px]">
        <Link href="/"><TcbLogo /></Link>
      </header>

      <main className="flex items-start justify-center pt-[64px] px-4 pb-12">
        <div className="bg-white border border-[#e8e3e3] rounded-[20px] shadow-[0px_2px_4px_rgba(74,74,74,0.06),0px_8px_24px_rgba(74,74,74,0.1)] w-[560px] max-w-full px-[56px] pt-[48px] pb-[48px]">

          {/* Icon */}
          <div className="flex justify-center mb-[32px]">
            <div className="bg-[rgba(194,163,163,0.15)] rounded-full size-[56px] flex items-center justify-center">
              <Check size={26} className="text-[#c2a3a3]" strokeWidth={2.5} />
            </div>
          </div>

          {/* Heading */}
          <h1 className="text-[26px] font-bold text-[#4a4a4a] text-center mb-[10px]">You're all set!</h1>
          <p className="text-[13px] text-[#7a7a7a] text-center leading-[21px] mb-[36px]">
            Your subscription is active. A confirmation has been sent to your email.
          </p>

          {/* Receipt */}
          <div className="bg-[#f7f6f4] border border-[#e8e3e3] rounded-[14px] px-[25px] pt-[21px] pb-[4px] mb-[36px]">
            <div className="flex items-center justify-between pb-[12px]">
              <span className="text-[13.5px] text-[#7a7a7a]">Plan</span>
              <span className="text-[13.5px] font-semibold text-[#4a4a4a]">{planLabel}</span>
            </div>
            <div className="border-t border-[#e8e3e3] flex items-center justify-between pt-[12px] pb-[12px]">
              <span className="text-[13.5px] text-[#7a7a7a]">Amount charged</span>
              <span className="text-[13.5px] font-semibold text-[#4a4a4a]">{amount}</span>
            </div>
            <div className="border-t border-[#e8e3e3] flex items-center justify-between pt-[12px] pb-[12px]">
              <span className="text-[13.5px] text-[#7a7a7a]">
                {autoRenew ? "Next renewal" : "Access until"}
              </span>
              <span className="text-[13.5px] font-semibold text-[#4a4a4a]">{periodEnd}</span>
            </div>
            <div className="border-t border-[#e8e3e3] flex items-center justify-between pt-[12px] pb-[12px]">
              <span className="text-[13.5px] text-[#7a7a7a]">Status</span>
              <span className="text-[13.5px] font-semibold text-[#c2a3a3]">Active</span>
            </div>
          </div>

          {/* What's next */}
          <div className="mb-[36px]">
            <p className="text-[11px] font-bold text-[#9e9e9e] tracking-[1.32px] uppercase mb-[14px]">What's next</p>
            <div className="flex flex-col gap-[12px]">
              {[
                {
                  n: 1,
                  bold: "Download the app",
                  rest: " — available on iOS and Android. Log in with the account you just created.",
                },
                {
                  n: 2,
                  bold: "Set up your profile",
                  rest: " — add your business name, services, and working hours.",
                },
                {
                  n: 3,
                  bold: "Add your first client",
                  rest: " — start building your client book.",
                },
              ].map(({ n, bold, rest }) => (
                <div key={n} className="flex gap-[12px] items-start">
                  <div className="shrink-0 bg-[#c2a3a3] rounded-full size-[22px] flex items-center justify-center">
                    <span className="text-[11px] font-bold text-white">{n}</span>
                  </div>
                  <p className="text-[13px] text-[#4a4a4a] leading-[20px]">
                    <span className="font-semibold">{bold}</span>
                    <span className="text-[#7a7a7a]">{rest}</span>
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* App store buttons */}
          <div className="flex gap-[10px] mb-[28px]">
            <a
              href="#"
              className="flex-1 bg-[#4a4a4a] rounded-[10px] h-[46px] flex items-center justify-center gap-[10px] hover:bg-[#3a3a3a] transition-colors"
            >
              <svg width="20" height="20" viewBox="0 0 24 24" fill="white">
                <path d="M18.71 19.5c-.83 1.24-1.71 2.45-3.05 2.47-1.34.03-1.77-.79-3.29-.79-1.53 0-2 .77-3.27.82-1.31.05-2.3-1.32-3.14-2.53C4.25 17 2.94 12.45 4.7 9.39c.87-1.52 2.43-2.48 4.12-2.51 1.28-.02 2.5.87 3.29.87.78 0 2.26-1.07 3.8-.91.65.03 2.47.26 3.64 1.98l-.09.06c-.22.14-2.19 1.28-2.17 3.81.03 3.02 2.65 4.03 2.68 4.04-.03.07-.42 1.44-1.38 2.77M13 3.5c.73-.83 1.94-1.46 2.94-1.5.13 1.17-.34 2.35-1.04 3.19-.69.85-1.83 1.51-2.95 1.42-.15-1.15.41-2.35 1.05-3.11z"/>
              </svg>
              <div className="text-left">
                <p className="text-white text-[9px] opacity-65 leading-none">Download on the</p>
                <p className="text-white text-[13px] font-semibold leading-[17px]">App Store</p>
              </div>
            </a>
            <a
              href="#"
              className="flex-1 bg-[#4a4a4a] rounded-[10px] h-[46px] flex items-center justify-center gap-[10px] hover:bg-[#3a3a3a] transition-colors"
            >
              <svg width="20" height="20" viewBox="0 0 24 24" fill="white">
                <path d="M3.18 23.76c.3.17.64.22.99.15l12.6-7.27-2.61-2.61L3.18 23.76zM20.45 10.27L17.3 8.43l-2.93 2.93 2.93 2.93 3.17-1.83c.9-.52.9-1.67-.02-2.19zM2.43.73C2.16 1.02 2 1.47 2 2.06v19.89c0 .59.16 1.04.43 1.33l.07.07L13.67 12.1v-.2L2.5.66l-.07.07zM14.07 7.53l-11.64-6.8 10.97 10.97 2.61-2.61-1.94-1.56z"/>
              </svg>
              <div className="text-left">
                <p className="text-white text-[9px] opacity-65 leading-none">Get it on</p>
                <p className="text-white text-[13px] font-semibold leading-[17px]">Google Play</p>
              </div>
            </a>
          </div>

          {/* Back to home */}
          <div className="flex justify-center">
            <Link href="/" className="text-[13px] text-[#9e9e9e] font-medium hover:text-[#4a4a4a] transition-colors">
              ← Back to home
            </Link>
          </div>
        </div>
      </main>
    </div>
  );
}
