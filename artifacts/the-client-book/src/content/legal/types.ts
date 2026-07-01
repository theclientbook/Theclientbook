// Shared types for legal documents (Terms, Privacy, DPA). A `body` block is
// either a plain string (renders as a paragraph) or an object with an optional
// intro paragraph followed by a bulleted list.
export type LegalBlock = string | { intro?: string; bullets: string[] };

export interface LegalDoc {
  title: string;
  subtitle?: string; // Terms & Privacy: "The Client Book Ltd"; DPA: "Article 28 UK GDPR & EU GDPR"
  lastUpdated: string; // "June 2026"
  preamble?: LegalBlock[]; // DPA only
  sections: { title: string; body: LegalBlock[] }[];
}
