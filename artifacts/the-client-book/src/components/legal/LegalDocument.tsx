import type { LegalBlock, LegalDoc } from "@/content/legal/types";

// Presentational renderer shared by the standalone legal pages
// (Terms / Privacy / DPA) and the in-place modal preview on the signup page.
//
// The standalone pages render the heading block OUTSIDE a white card and the
// section body INSIDE it, so this module exposes those two pieces separately
// (`LegalHeading` + `LegalBody`) as well as a combined `LegalDocument` used by
// the modal, where everything shares one surface.
//
// variant on the heading:
//  - "page" (default): heading sizes match the standalone legal pages exactly.
//  - "modal": slightly smaller title for the dialog. Section body is unchanged.

// Turn any email address inside legal copy (e.g. hello@theclientbookapp.com)
// into a clickable mailto link. Applied to every rendered string, so contact
// addresses are tappable on all three routes AND the signup modal.
const EMAIL_SPLIT = /([A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,})/g;
const EMAIL_TEST = /^[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}$/;

function linkifyEmails(text: string) {
  return text.split(EMAIL_SPLIT).map((part, i) =>
    EMAIL_TEST.test(part) ? (
      <a
        key={i}
        href={`mailto:${part}`}
        className="text-[#4A4A4A] underline underline-offset-2 hover:text-[#C2A3A3]"
      >
        {part}
      </a>
    ) : (
      part
    ),
  );
}

function renderBlock(block: LegalBlock, index: number) {
  if (typeof block === "string") {
    return (
      <p key={index} className="text-muted-foreground leading-relaxed">
        {linkifyEmails(block)}
      </p>
    );
  }
  return (
    <div key={index}>
      {block.intro && (
        <p className="text-muted-foreground leading-relaxed mb-2">
          {linkifyEmails(block.intro)}
        </p>
      )}
      <ul className="list-disc pl-6 space-y-1 text-muted-foreground leading-relaxed">
        {block.bullets.map((item, i) => (
          <li key={i}>{linkifyEmails(item)}</li>
        ))}
      </ul>
    </div>
  );
}

export function LegalHeading({
  doc,
  variant = "page",
}: {
  doc: LegalDoc;
  variant?: "page" | "modal";
}) {
  const isModal = variant === "modal";
  return (
    <div className="mb-12">
      <h1
        className={
          isModal
            ? "text-2xl md:text-3xl font-brand font-medium mb-4 text-foreground"
            : "text-4xl md:text-5xl font-brand font-medium mb-4 text-foreground"
        }
      >
        {doc.title}
      </h1>
      {doc.subtitle && (
        <p className="text-sm text-muted-foreground mb-2">{doc.subtitle}</p>
      )}
      <p className="text-sm text-[#9a9a9a]">Last updated: {doc.lastUpdated}</p>
    </div>
  );
}

export function LegalBody({ doc }: { doc: LegalDoc }) {
  return (
    <div className="space-y-8">
      {doc.preamble && (
        <section>
          <div className="space-y-3">
            {doc.preamble.map((block, i) => renderBlock(block, i))}
          </div>
        </section>
      )}

      {doc.sections.map((s) => (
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
  );
}

// Combined renderer for the modal: heading + body on one surface.
export function LegalDocument({
  doc,
  variant = "page",
}: {
  doc: LegalDoc;
  variant?: "page" | "modal";
}) {
  return (
    <>
      <LegalHeading doc={doc} variant={variant} />
      <LegalBody doc={doc} />
    </>
  );
}
