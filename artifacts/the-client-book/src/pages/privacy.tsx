import { Footer } from "@/components/layout/Footer";

// TODO(#2425): replace with the finalised Privacy Policy text provided by the
// client/legal. The sections below are structured PLACEHOLDER copy so the
// footer/checkbox links to /privacy resolve and the page reads as real — the
// wording is NOT legally reviewed and must be swapped before launch.

const LAST_UPDATED = "1 July 2026";

const SECTIONS: { title: string; body: string }[] = [
  {
    title: "1. Information We Collect",
    body: "We collect the account details you provide (name, email) and the client records you store within the app. [PLACEHOLDER — final data inventory pending legal review.]",
  },
  {
    title: "2. How We Use Your Information",
    body: "We use your information to provide, maintain, and improve the service, to process payments, and to communicate with you about your account. [PLACEHOLDER]",
  },
  {
    title: "3. Data Storage & Security",
    body: "Data is encrypted in transit and at rest and stored on secure, compliant cloud infrastructure. [PLACEHOLDER — specific certifications to be confirmed.]",
  },
  {
    title: "4. Sharing Your Information",
    body: "We do not sell your data. We share it only with service providers necessary to operate the platform (e.g. payment processing) and as required by law. [PLACEHOLDER]",
  },
  {
    title: "5. Your Rights",
    body: "You may access, export, correct, or delete your data at any time. You can request account deletion by contacting us. [PLACEHOLDER — GDPR / regional rights to be finalised.]",
  },
  {
    title: "6. Cookies & Tracking",
    body: "We use essential cookies to keep you signed in and to operate the service. [PLACEHOLDER — analytics and cookie disclosures pending.]",
  },
  {
    title: "7. Changes to This Policy",
    body: "We may update this policy from time to time. We will notify you of material changes. [PLACEHOLDER]",
  },
  {
    title: "8. Contact",
    body: "Privacy questions can be sent to hello@theclientbookapp.com. [PLACEHOLDER]",
  },
];

export default function Privacy() {
  return (
    <main className="w-full flex flex-col min-h-screen pt-28 pb-20 bg-[#F7F6F4]">
      <div className="max-w-3xl mx-auto px-6 w-full">
        <div className="mb-12">
          <h1 className="text-4xl md:text-5xl font-brand font-medium mb-4 text-foreground">
            Privacy Policy
          </h1>
          <p className="text-sm text-[#9a9a9a]">Last updated: {LAST_UPDATED}</p>
        </div>

        {/* Placeholder notice — visible so it's obvious this is not final copy */}
        <div className="mb-10 rounded-2xl border border-[#C2A3A3]/40 bg-[rgba(194,163,163,0.10)] px-5 py-4">
          <p className="text-sm text-[#4A4A4A] leading-relaxed">
            <span className="font-semibold text-[#C2A3A3]">Placeholder content.</span>{" "}
            This Privacy Policy page is a work in progress (Odoo #2425). The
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
