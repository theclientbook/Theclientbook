import { Footer } from "@/components/layout/Footer";

// TODO(#2425): replace with the finalised Terms of Service text provided by the
// client/legal. The sections below are structured PLACEHOLDER copy so the
// footer/checkbox links to /terms resolve and the page reads as real — the
// wording is NOT legally reviewed and must be swapped before launch.

const LAST_UPDATED = "1 July 2026";

const SECTIONS: { title: string; body: string }[] = [
  {
    title: "1. Acceptance of Terms",
    body: "By creating an account or using The Client Book, you agree to be bound by these Terms of Service. If you do not agree, you may not use the service. [PLACEHOLDER — pending final legal copy.]",
  },
  {
    title: "2. Use of the Service",
    body: "You are responsible for maintaining the confidentiality of your account and for all activity that occurs under it. You agree to use the service only for lawful purposes and in accordance with these terms. [PLACEHOLDER]",
  },
  {
    title: "3. Client Data & Records",
    body: "You retain ownership of the client records, notes, forms, and photos you store. We process this data on your behalf to provide the service. [PLACEHOLDER — data-handling terms to be confirmed with legal.]",
  },
  {
    title: "4. Subscriptions & Billing",
    body: "Paid plans are billed on the interval you select (monthly or yearly) and renew automatically unless cancelled. [PLACEHOLDER — refund and cancellation terms pending.]",
  },
  {
    title: "5. Limitation of Liability",
    body: "The service is provided on an \"as is\" basis. To the fullest extent permitted by law, The Client Book shall not be liable for indirect or consequential losses. [PLACEHOLDER]",
  },
  {
    title: "6. Changes to These Terms",
    body: "We may update these terms from time to time. Continued use of the service after changes take effect constitutes acceptance of the revised terms. [PLACEHOLDER]",
  },
  {
    title: "7. Contact",
    body: "Questions about these terms can be sent to hello@theclientbookapp.com. [PLACEHOLDER]",
  },
];

export default function Terms() {
  return (
    <main className="w-full flex flex-col min-h-screen pt-28 pb-20 bg-[#F7F6F4]">
      <div className="max-w-3xl mx-auto px-6 w-full">
        <div className="mb-12">
          <h1 className="text-4xl md:text-5xl font-brand font-medium mb-4 text-foreground">
            Terms of Service
          </h1>
          <p className="text-sm text-[#9a9a9a]">Last updated: {LAST_UPDATED}</p>
        </div>

        {/* Placeholder notice — visible so it's obvious this is not final copy */}
        <div className="mb-10 rounded-2xl border border-[#C2A3A3]/40 bg-[rgba(194,163,163,0.10)] px-5 py-4">
          <p className="text-sm text-[#4A4A4A] leading-relaxed">
            <span className="font-semibold text-[#C2A3A3]">Placeholder content.</span>{" "}
            This Terms of Service page is a work in progress (Odoo #2425). The
            finalised legal text has not yet been provided and will replace the
            sections below before launch.
          </p>
        </div>

        <div className="bg-white p-8 md:p-10 rounded-3xl shadow-sm border border-border/40 space-y-8">
          {SECTIONS.map((s) => (
            <section key={s.title}>
              <h2 className="text-lg font-semibold text-foreground mb-2">{s.title}</h2>
              <p className="text-muted-foreground leading-relaxed">{s.body}</p>
            </section>
          ))}
        </div>
      </div>

      <div className="mt-20">
        <Footer />
      </div>
    </main>
  );
}
