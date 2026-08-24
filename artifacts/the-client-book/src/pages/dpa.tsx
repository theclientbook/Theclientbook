import { Footer } from "@/components/layout/Footer";
import { LegalHeading, LegalBody } from "@/components/legal/LegalDocument";
import { dpaDoc } from "@/content/legal/dpa";

// Data Processing Agreement page. Legal copy lives in `src/content/legal/dpa.ts`
// and is shared with the in-place modal on the signup page — edit the wording
// there. The preamble renders above the numbered sections (handled by LegalBody).

export default function Dpa() {
  return (
    <main className="w-full flex flex-col min-h-screen pt-28 pb-20 bg-[#F7F6F4]">
      <div className="max-w-3xl mx-auto px-6 w-full">
        <LegalHeading doc={dpaDoc} />

        <div className="bg-white p-8 md:p-10 rounded-3xl shadow-sm border border-border/40">
          <LegalBody doc={dpaDoc} />
        </div>
      </div>

      <div className="mt-20">
        <Footer />
      </div>
    </main>
  );
}
