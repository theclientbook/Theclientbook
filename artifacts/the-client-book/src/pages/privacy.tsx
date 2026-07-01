import { Footer } from "@/components/layout/Footer";
import { LegalHeading, LegalBody } from "@/components/legal/LegalDocument";
import { privacyDoc } from "@/content/legal/privacy";

// Privacy Policy page. Legal copy lives in `src/content/legal/privacy.ts` and
// is shared with the in-place modal on the signup page — edit the wording there.

export default function Privacy() {
  return (
    <main className="w-full flex flex-col min-h-screen pt-28 pb-20 bg-[#F7F6F4]">
      <div className="max-w-3xl mx-auto px-6 w-full">
        <LegalHeading doc={privacyDoc} />

        <div className="bg-white p-8 md:p-10 rounded-3xl shadow-sm border border-border/40">
          <LegalBody doc={privacyDoc} />
        </div>
      </div>

      <div className="mt-20">
        <Footer />
      </div>
    </main>
  );
}
