import { Footer } from "@/components/layout/Footer";

// Privacy Policy — final legal copy (June 2026). To update the wording in a
// future release, edit the SECTIONS array below; the page layout is driven off
// it, so no UI changes are required. Each section's `body` is an ordered list of
// blocks: a plain string renders as a paragraph, an object with `bullets`
// renders an optional intro paragraph followed by a <ul>.

const LAST_UPDATED = "June 2026";

type Block = string | { intro?: string; bullets: string[] };

const SECTIONS: { title: string; body: Block[] }[] = [
  {
    title: "1. Who We Are",
    body: [
      "This Privacy Policy explains how The Client Book Ltd (“The Client Book”, “we”, “our” or “us”) collects, uses, stores and protects personal information when you use our application.",
      "The Client Book Ltd",
      "Office 18591",
      "182–184 High Street North",
      "East Ham",
      "London",
      "E6 2JA",
      "United Kingdom",
      "Email: hello@theclientbookapp.com",
    ],
  },
  {
    title: "2. Scope",
    body: [
      {
        intro: "This Privacy Policy applies to:",
        bullets: [
          "our mobile applications;",
          "our website;",
          "customer support;",
          "subscription services;",
          "all services provided by The Client Book Ltd.",
        ],
      },
    ],
  },
  {
    title: "3. Data Controller & Data Processor",
    body: [
      "For your own account information (such as your email address and subscription details), The Client Book Ltd acts as the Data Controller.",
      "For any client information you upload into the App (including consultation forms, photographs and treatment records), you are the Data Controller and The Client Book Ltd acts solely as your Data Processor.",
    ],
  },
  {
    title: "4. Information We Collect",
    body: [
      "Information You Provide",
      {
        intro: "We may collect:",
        bullets: [
          "Full name",
          "Business name",
          "Email address",
          "Telephone number",
          "Billing address",
          "Country",
          "Profile information",
          "Login credentials",
        ],
      },
      "Subscription Information",
      {
        intro: "We collect:",
        bullets: [
          "Subscription type",
          "Renewal dates",
          "Payment status",
          "Transaction references",
        ],
      },
      "We do not store your full payment card details.",
      "Payments are securely processed by Stripe.",
      "Client Data You Upload",
      {
        intro: "Depending on how you use the App, you may upload:",
        bullets: [
          "Client names",
          "Contact information",
          "Dates of birth",
          "Consultation forms",
          "Medical history",
          "Allergy information",
          "Treatment records",
          "Skin assessments",
          "Consent forms",
          "Before & after photographs",
          "Personal notes",
          "Appointment history",
          "Uploaded documents",
        ],
      },
      "This information belongs to you and your business.",
      "Automatically Collected Information",
      {
        intro: "When you use the App we may automatically collect:",
        bullets: [
          "IP address",
          "Device model",
          "Device operating system",
          "App version",
          "Crash reports",
          "Login activity",
          "Time zone",
          "Browser information (website)",
          "Usage statistics",
          "Diagnostic information",
        ],
      },
    ],
  },
  {
    title: "5. Special Category Data",
    body: [
      "The Client Book allows users to store health-related information concerning their own clients.",
      "This information may constitute Special Category Personal Data under UK GDPR and EU GDPR.",
      "The Client Book processes this information only on behalf of users acting as Data Controllers.",
      "Users remain solely responsible for ensuring that they have a lawful basis and any required consent before uploading such information.",
    ],
  },
  {
    title: "6. How We Use Your Information",
    body: [
      {
        intro: "We use your information to:",
        bullets: [
          "provide the App;",
          "create and manage your account;",
          "authenticate logins;",
          "process subscriptions;",
          "provide customer support;",
          "improve our services;",
          "monitor performance;",
          "detect fraud;",
          "maintain security;",
          "comply with legal obligations;",
          "communicate important service updates.",
        ],
      },
      "We do not sell personal information.",
    ],
  },
  {
    title: "7. Legal Bases for Processing",
    body: [
      {
        intro:
          "Where we act as Data Controller, we rely upon one or more of the following legal bases:",
        bullets: [
          "Performance of a contract",
          "Compliance with legal obligations",
          "Legitimate interests",
          "Consent (where required)",
        ],
      },
      "Where users upload client information, users themselves determine the lawful basis for processing.",
    ],
  },
  {
    title: "8. Data Sharing",
    body: [
      {
        intro: "We may share information with trusted service providers including:",
        bullets: [
          "Amazon Web Services (AWS)",
          "Firebase Authentication",
          "Stripe",
          "Customer support providers",
          "Professional advisers where required by law",
        ],
      },
      "We never sell personal information.",
    ],
  },
  {
    title: "9. International Transfers",
    body: [
      "Some service providers may process information outside the United Kingdom or European Economic Area.",
      "Where international transfers occur, appropriate safeguards will be implemented, including Standard Contractual Clauses or other lawful transfer mechanisms where required.",
    ],
  },
  {
    title: "10. Data Security",
    body: [
      {
        intro:
          "We implement commercially reasonable technical and organisational measures designed to protect information, including:",
        bullets: [
          "encrypted connections (HTTPS/TLS);",
          "authentication controls;",
          "password protection;",
          "secure cloud infrastructure;",
          "restricted employee access;",
          "regular software updates;",
          "monitoring of security events.",
        ],
      },
      "No internet-based system can be guaranteed to be completely secure.",
    ],
  },
  {
    title: "11. Data Retention",
    body: [
      {
        intro: "We retain information only for as long as necessary to:",
        bullets: [
          "provide our services;",
          "comply with legal obligations;",
          "resolve disputes;",
          "enforce our agreements.",
        ],
      },
      "Following account closure, information may be retained where required by law before being securely deleted.",
    ],
  },
  {
    title: "12. Your Rights",
    body: [
      {
        intro:
          "Where applicable under UK GDPR or EU GDPR, you have the right to:",
        bullets: [
          "access your personal information;",
          "request correction of inaccurate information;",
          "request deletion;",
          "restrict processing;",
          "object to processing;",
          "receive a portable copy of your information;",
          "withdraw consent where processing relies on consent;",
          "lodge a complaint with your local data protection authority.",
        ],
      },
      "Requests may be submitted by emailing:",
      "hello@theclientbookapp.com",
    ],
  },
  {
    title: "13. Cookies & Analytics",
    body: [
      {
        intro: "Our website may use cookies and similar technologies to:",
        bullets: [
          "remember preferences;",
          "improve website functionality;",
          "analyse website traffic;",
          "maintain security.",
        ],
      },
      "Where required by law, consent will be requested before non-essential cookies are used.",
    ],
  },
  {
    title: "14. Children’s Privacy",
    body: [
      "The Client Book is intended for use by businesses and professionals aged 18 years or older.",
      "It is not intended for use by children.",
    ],
  },
  {
    title: "15. Data Breaches",
    body: [
      "If we become aware of a personal data breach affecting information under our control, we will investigate promptly and notify affected users where required by applicable law.",
      "Where we act only as Data Processor, we will notify the relevant Data Controller without undue delay.",
    ],
  },
  {
    title: "16. Third-Party Links",
    body: [
      "The App may contain links to third-party websites or services.",
      "We are not responsible for the privacy practices of those third parties.",
    ],
  },
  {
    title: "17. Changes to This Privacy Policy",
    body: [
      "We may update this Privacy Policy from time to time.",
      "Material changes will be communicated within the App or by email where appropriate.",
      "The “Last Updated” date will always indicate the latest revision.",
    ],
  },
  {
    title: "18. Contact Us",
    body: [
      "If you have questions about this Privacy Policy or your personal information, please contact:",
      "The Client Book Ltd",
      "Email: hello@theclientbookapp.com",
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
