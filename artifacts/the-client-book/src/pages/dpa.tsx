import { Footer } from "@/components/layout/Footer";

// Data Processing Agreement — final legal copy (June 2026). To update the
// wording in a future release, edit the SECTIONS array below; the page layout is
// driven off it, so no UI changes are required. Each section's `body` is an
// ordered list of blocks: a plain string renders as a paragraph, an object with
// `bullets` renders an optional intro paragraph followed by a <ul>.

const LAST_UPDATED = "June 2026";

type Block = string | { intro?: string; bullets: string[] };

// Preamble shown above the numbered sections (part of the source doc but not one
// of the 19 numbered clauses).
const PREAMBLE: Block[] = [
  "This Data Processing Agreement (“Agreement”) forms part of the Terms of Service between:",
  "The Client Book Ltd (“Processor”)",
  "and",
  "The User (“Controller”)",
  "By creating an account or using The Client Book, the Controller agrees to the terms of this Data Processing Agreement.",
];

const SECTIONS: { title: string; body: Block[] }[] = [
  {
    title: "1. Purpose",
    body: [
      "The Controller uses The Client Book to store, organise and manage personal information relating to their own clients.",
      "The Processor provides the software platform only and processes personal data solely on behalf of the Controller.",
    ],
  },
  {
    title: "2. Definitions",
    body: [
      "For the purposes of this Agreement:",
      "Controller means the user who determines the purposes and means of processing personal data.",
      "Processor means The Client Book Ltd.",
      "Data Subject means the Controller’s clients.",
      "Personal Data has the meaning given under UK GDPR and EU GDPR.",
      "Special Category Data includes health information and any other special category personal data as defined by applicable data protection legislation.",
    ],
  },
  {
    title: "3. Subject Matter",
    body: [
      "This Agreement applies to all personal information uploaded into The Client Book by users.",
    ],
  },
  {
    title: "4. Duration",
    body: [
      "This Agreement remains in force for as long as the Controller uses The Client Book and until all personal data has been returned or deleted in accordance with this Agreement.",
    ],
  },
  {
    title: "5. Categories of Personal Data",
    body: [
      {
        intro:
          "Depending upon how the Controller uses the App, personal data may include:",
        bullets: [
          "Client names",
          "Addresses",
          "Email addresses",
          "Telephone numbers",
          "Dates of birth",
          "Consultation forms",
          "Treatment records",
          "Skin assessments",
          "Appointment history",
          "Consent forms",
          "Before & after photographs",
          "Clinical notes",
          "Medical history",
          "Allergy information",
          "Medication information",
          "Lifestyle information",
          "Uploaded documents",
          "Payment records (where entered by the Controller)",
        ],
      },
    ],
  },
  {
    title: "6. Special Category Data",
    body: [
      "The Controller acknowledges that information uploaded into The Client Book may include Special Category Personal Data, including health information.",
      "The Controller confirms they have established an appropriate lawful basis and any required consent before processing such information.",
    ],
  },
  {
    title: "7. Controller Responsibilities",
    body: [
      {
        intro: "The Controller is solely responsible for:",
        bullets: [
          "determining the purposes of processing;",
          "ensuring processing is lawful;",
          "obtaining all required client consents where applicable;",
          "providing privacy notices to their clients;",
          "responding to requests from Data Subjects;",
          "ensuring uploaded information is accurate;",
          "complying with applicable privacy legislation.",
        ],
      },
    ],
  },
  {
    title: "8. Processor Responsibilities",
    body: [
      {
        intro: "The Client Book Ltd agrees to:",
        bullets: [
          "process personal data only on documented instructions from the Controller through normal use of the App;",
          "process data only for the purpose of providing the services;",
          "maintain appropriate technical and organisational security measures;",
          "ensure authorised personnel are subject to confidentiality obligations;",
          "assist the Controller where reasonably possible in meeting GDPR obligations;",
          "notify the Controller without undue delay after becoming aware of a personal data breach affecting the Controller’s data;",
          "delete or return personal data upon termination of the services where applicable and subject to legal retention requirements.",
        ],
      },
    ],
  },
  {
    title: "9. Security Measures",
    body: [
      {
        intro:
          "The Processor implements appropriate security measures designed to protect personal information, including:",
        bullets: [
          "encrypted data transmission using TLS/HTTPS;",
          "secure authentication;",
          "role-based access controls where applicable;",
          "cloud hosting with trusted providers;",
          "regular software updates;",
          "monitoring for security incidents;",
          "restricted access to production systems.",
        ],
      },
      "No online service can guarantee absolute security.",
    ],
  },
  {
    title: "10. Sub-processors",
    body: [
      "The Controller authorises The Client Book Ltd to use trusted third-party sub-processors where necessary to provide the service.",
      {
        intro: "These may include:",
        bullets: [
          "Amazon Web Services (AWS)",
          "Firebase Authentication",
          "Stripe",
          "Cloud infrastructure providers",
          "Email delivery providers",
          "Customer support providers",
        ],
      },
      "The Processor will ensure that sub-processors are subject to appropriate contractual obligations regarding the protection of personal data.",
    ],
  },
  {
    title: "11. International Transfers",
    body: [
      "Where personal data is transferred outside the United Kingdom or European Economic Area, the Processor shall ensure appropriate safeguards are implemented in accordance with applicable data protection legislation.",
    ],
  },
  {
    title: "12. Data Subject Requests",
    body: [
      "If the Processor receives a request directly from a Data Subject relating to information controlled by the Controller, the Processor will, where appropriate, refer the request to the Controller.",
      "The Controller remains responsible for responding to such requests.",
    ],
  },
  {
    title: "13. Personal Data Breaches",
    body: [
      "If the Processor becomes aware of a personal data breach affecting Controller data, the Processor shall notify the Controller without undue delay after becoming aware of the breach and provide available information reasonably necessary to assist the Controller in meeting its legal obligations.",
    ],
  },
  {
    title: "14. Confidentiality",
    body: [
      "The Processor shall ensure that any persons authorised to process personal data are bound by appropriate confidentiality obligations.",
    ],
  },
  {
    title: "15. Audits",
    body: [
      "Where reasonably required to demonstrate compliance with applicable data protection law, the Processor shall make available information reasonably necessary to demonstrate compliance, subject to protecting confidential business information and the security of other users.",
    ],
  },
  {
    title: "16. Deletion or Return of Data",
    body: [
      "Upon termination of the services, and subject to applicable legal obligations, the Processor will delete or return personal data in accordance with its data retention policies and the Controller’s instructions where technically feasible.",
    ],
  },
  {
    title: "17. Liability",
    body: [
      "Each party shall remain responsible for its own obligations under applicable data protection legislation.",
      "Nothing within this Agreement limits liability where such limitation is prohibited by law.",
    ],
  },
  {
    title: "18. Governing Law",
    body: [
      "This Agreement shall be governed by the laws of England and Wales.",
    ],
  },
  {
    title: "19. Contact",
    body: [
      "The Client Book Ltd",
      "Office 18591",
      "182–184 High Street North",
      "East Ham",
      "London",
      "E6 2JA",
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

export default function Dpa() {
  return (
    <main className="w-full flex flex-col min-h-screen pt-28 pb-20 bg-[#F7F6F4]">
      <div className="max-w-3xl mx-auto px-6 w-full">
        <div className="mb-12">
          <h1 className="text-4xl md:text-5xl font-brand font-medium mb-4 text-foreground">
            Data Processing Agreement
          </h1>
          <p className="text-sm text-muted-foreground mb-2">
            Article 28 UK GDPR & EU GDPR
          </p>
          <p className="text-sm text-[#9a9a9a]">Last updated: {LAST_UPDATED}</p>
        </div>

        <div className="bg-white p-8 md:p-10 rounded-3xl shadow-sm border border-border/40 space-y-8">
          <section>
            <div className="space-y-3">
              {PREAMBLE.map((block, i) => renderBlock(block, i))}
            </div>
          </section>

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
