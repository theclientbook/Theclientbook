import { Footer } from "@/components/layout/Footer";

// Terms of Service — final legal copy (June 2026). To update the wording in a
// future release, edit the SECTIONS array below; the page layout is driven off
// it, so no UI changes are required. Each section's `body` is an ordered list of
// blocks: a plain string renders as a paragraph, an object with `bullets`
// renders an optional intro paragraph followed by a <ul>.

const LAST_UPDATED = "June 2026";

type Block = string | { intro?: string; bullets: string[] };

const SECTIONS: { title: string; body: Block[] }[] = [
  {
    title: "1. About Us",
    body: [
      "The Client Book (“the App”) is owned and operated by The Client Book Ltd, a company registered in England and Wales.",
      "Registered Office:",
      "Office 18591",
      "182–184 High Street North",
      "East Ham",
      "London",
      "E6 2JA",
      "United Kingdom",
      "Email: hello@theclientbookapp.com",
      "Throughout these Terms, “The Client Book”, “we”, “our” and “us” refer to The Client Book Ltd.",
    ],
  },
  {
    title: "2. Acceptance of These Terms",
    body: [
      "By creating an account, subscribing to, accessing or using The Client Book, you confirm that you have read, understood and agree to be bound by:",
      {
        bullets: [
          "These Terms of Service",
          "Our Privacy Policy",
          "Our Data Processing Agreement",
        ],
      },
      "If you do not agree to these documents, you must not use the App.",
    ],
  },
  {
    title: "3. Description of the Service",
    body: [
      "The Client Book is a cloud-based customer relationship management (CRM) platform designed for beauty, aesthetics, skincare, wellness and other service-based businesses.",
      {
        intro: "The App allows users to store, organise and manage:",
        bullets: [
          "Client information",
          "Consultation forms",
          "Treatment notes",
          "Client photographs",
          "Appointment reminders",
          "Treatment history",
          "Consent forms",
          "Personal notes",
          "Business records",
        ],
      },
      "The Client Book is not a medical device and does not provide medical advice, legal advice or regulatory compliance advice.",
      "Users remain solely responsible for ensuring that they comply with all laws applicable to their business.",
    ],
  },
  {
    title: "4. Eligibility",
    body: [
      "You must be at least 18 years old to create an account.",
      {
        intro: "You confirm that:",
        bullets: [
          "the information you provide is accurate;",
          "you have authority to create your account;",
          "you are legally permitted to use the App in your country.",
        ],
      },
    ],
  },
  {
    title: "5. User Accounts",
    body: [
      {
        intro: "You are responsible for:",
        bullets: [
          "maintaining the confidentiality of your password;",
          "all activity carried out under your account;",
          "ensuring your account information remains accurate.",
        ],
      },
      "You must immediately notify us if you believe your account has been accessed without authorisation.",
    ],
  },
  {
    title: "6. Subscription Plans",
    body: [
      {
        intro: "The Client Book currently offers:",
        bullets: [
          "Monthly Subscription — £12.99 per month",
          "Annual Subscription — £135 per year",
        ],
      },
      "Subscriptions automatically renew unless cancelled before the next billing date.",
      "Prices may change in the future.",
      "Where required by law, users will receive notice before any pricing changes affect an existing subscription.",
    ],
  },
  {
    title: "7. Payments",
    body: [
      "Payments are securely processed by Stripe.",
      "The Client Book does not store complete debit or credit card details.",
      "Failure to make payment may result in suspension or termination of access.",
    ],
  },
  {
    title: "8. Refund Policy",
    body: [
      {
        intro: "Unless required by applicable consumer law:",
        bullets: [
          "Subscription payments are non-refundable.",
          "Partial months are not refunded.",
          "Cancelling a subscription prevents future renewals but does not refund previous payments.",
        ],
      },
    ],
  },
  {
    title: "9. User Responsibilities",
    body: [
      {
        intro: "You agree that you are solely responsible for:",
        bullets: [
          "all client information uploaded;",
          "obtaining valid client consent;",
          "establishing a lawful basis for processing personal data;",
          "complying with GDPR and any applicable privacy legislation;",
          "ensuring uploaded information is accurate.",
        ],
      },
      "You must not upload information unless you have the legal right to do so.",
    ],
  },
  {
    title: "10. Health Information",
    body: [
      "The Client Book may store health information, consultation records and treatment history on behalf of users.",
      {
        intro: "You acknowledge that:",
        bullets: [
          "you act as the Data Controller for your client information;",
          "The Client Book acts only as a Data Processor;",
          "you remain legally responsible for obtaining all required consents.",
        ],
      },
    ],
  },
  {
    title: "11. Client Photographs",
    body: [
      {
        intro: "If you upload photographs of clients you confirm that:",
        bullets: [
          "appropriate consent has been obtained;",
          "the images may lawfully be stored;",
          "you have complied with applicable privacy laws.",
        ],
      },
    ],
  },
  {
    title: "12. Acceptable Use",
    body: [
      {
        intro: "You must not use the App to:",
        bullets: [
          "upload unlawful content;",
          "infringe copyright;",
          "store malicious software;",
          "harass or abuse others;",
          "upload fraudulent information;",
          "store data obtained unlawfully;",
          "interfere with the operation or security of the App;",
          "attempt to gain unauthorised access to other accounts or systems.",
        ],
      },
    ],
  },
  {
    title: "13. Intellectual Property",
    body: [
      "All software, branding, logos, graphics, text, code and intellectual property within The Client Book remain the exclusive property of The Client Book Ltd.",
      "No ownership rights are transferred to users.",
    ],
  },
  {
    title: "14. Availability of the Service",
    body: [
      "While we aim to provide uninterrupted access, we do not guarantee that the App will always be available.",
      "Maintenance, updates, technical issues or third-party service failures may temporarily affect availability.",
    ],
  },
  {
    title: "15. Data Backups",
    body: [
      "We use commercially reasonable measures to protect customer data.",
      "However, users remain responsible for maintaining their own copies of important business records where appropriate.",
    ],
  },
  {
    title: "16. Third-Party Services",
    body: [
      {
        intro:
          "The Client Book relies on trusted third-party providers including, but not limited to:",
        bullets: ["AWS", "Firebase", "Stripe"],
      },
      "We are not responsible for interruptions caused by third-party providers beyond our reasonable control.",
    ],
  },
  {
    title: "17. Suspension or Termination",
    body: [
      {
        intro: "We may suspend or terminate accounts where users:",
        bullets: [
          "breach these Terms;",
          "fail to pay subscription fees;",
          "engage in fraud;",
          "upload unlawful material;",
          "misuse the platform;",
          "compromise the security of the App.",
        ],
      },
    ],
  },
  {
    title: "18. Limitation of Liability",
    body: [
      "To the fullest extent permitted by law:",
      "The Client Book Ltd shall not be liable for:",
      {
        bullets: [
          "indirect losses;",
          "loss of profits;",
          "loss of business;",
          "loss of reputation;",
          "loss of data arising from circumstances outside our reasonable control.",
        ],
      },
      "Our total liability shall not exceed the subscription fees paid by the user during the previous twelve months.",
      "Nothing within these Terms excludes liability where exclusion is prohibited by law.",
    ],
  },
  {
    title: "19. Changes to the Service",
    body: [
      {
        intro: "We may update:",
        bullets: ["features;", "pricing;", "functionality;", "these Terms."],
      },
      "Material changes will be communicated within the App or by email where appropriate.",
    ],
  },
  {
    title: "20. Governing Law",
    body: [
      "These Terms are governed by the laws of England and Wales.",
      "Any disputes shall be subject to the exclusive jurisdiction of the courts of England and Wales unless mandatory local consumer laws require otherwise.",
    ],
  },
  {
    title: "21. Contact",
    body: ["The Client Book Ltd", "Email: hello@theclientbookapp.com"],
  },
  {
    title: "22. Entire Agreement",
    body: [
      "These Terms, together with our Privacy Policy and Data Processing Agreement, constitute the entire agreement between The Client Book Ltd and the user regarding use of the App.",
    ],
  },
];

function renderBlock(block: Block, index: number) {
  if (typeof block === "string") {
    return (
      <p key={index} className="text-muted-foreground leading-relaxed">
        {block}
      </p>
    );
  }
  return (
    <div key={index}>
      {block.intro && (
        <p className="text-muted-foreground leading-relaxed mb-2">
          {block.intro}
        </p>
      )}
      <ul className="list-disc pl-6 space-y-1 text-muted-foreground leading-relaxed">
        {block.bullets.map((item, i) => (
          <li key={i}>{item}</li>
        ))}
      </ul>
    </div>
  );
}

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

        <div className="bg-white p-8 md:p-10 rounded-3xl shadow-sm border border-border/40 space-y-8">
          {SECTIONS.map((s) => (
            <section key={s.title}>
              <h2 className="text-lg font-semibold text-foreground mb-2">
                {s.title}
              </h2>
              <div className="space-y-3">
                {s.body.map((block, i) => renderBlock(block, i))}
              </div>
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
