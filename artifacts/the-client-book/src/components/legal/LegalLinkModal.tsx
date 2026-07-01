import type React from "react";
import * as DialogPrimitive from "@radix-ui/react-dialog";
import { X } from "lucide-react";
import {
  Dialog,
  DialogClose,
  DialogDescription,
  DialogOverlay,
  DialogPortal,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { cn } from "@/lib/utils";
import type { LegalBlock, LegalDoc } from "@/content/legal/types";

// An inline legal link that opens the document in a Radix Dialog instead of
// navigating away — used on the signup + subscription pages so entered form
// data is preserved. The trigger is a real <button type="button"> so it can
// never submit the surrounding <form>.
//
// The modal renders its own tuned typography (below) rather than reusing the
// standalone page's <LegalDocument>, so the reading experience is
// independently polished — but it SOURCES the same LegalDoc data, so no legal
// text is duplicated. The standalone /terms /privacy /dpa pages are untouched.

const ACCENT = "#C2A3A3";

// Turn any email address inside legal copy into a clickable mailto link.
const EMAIL_SPLIT = /([A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,})/g;
const EMAIL_TEST = /^[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}$/;

function linkifyEmails(text: string) {
  return text.split(EMAIL_SPLIT).map((part, i) =>
    EMAIL_TEST.test(part) ? (
      <a
        key={i}
        href={`mailto:${part}`}
        className="font-medium text-foreground underline decoration-[#C2A3A3] decoration-1 underline-offset-2 transition-colors hover:text-[#C2A3A3]"
      >
        {part}
      </a>
    ) : (
      part
    ),
  );
}

// Split a leading section number (e.g. "1." / "12.") off the heading so it can
// be rendered in the brand accent. Falls back gracefully if there's no number.
function splitLeadingNumber(title: string): [string | null, string] {
  const match = title.match(/^(\d+\.)\s*(.*)$/);
  return match ? [match[1], match[2]] : [null, title];
}

function ModalBlock({ block }: { block: LegalBlock }) {
  if (typeof block === "string") {
    return (
      <p className="text-[13px] leading-7 text-muted-foreground md:text-sm">
        {linkifyEmails(block)}
      </p>
    );
  }
  return (
    <div>
      {block.intro && (
        <p className="mb-2 text-[13px] leading-7 text-muted-foreground md:text-sm">
          {linkifyEmails(block.intro)}
        </p>
      )}
      <ul className="list-disc space-y-1.5 pl-5 text-[13px] leading-7 text-muted-foreground marker:text-[#C2A3A3]/60 md:text-sm">
        {block.bullets.map((item, i) => (
          <li key={i} className="pl-1">
            {linkifyEmails(item)}
          </li>
        ))}
      </ul>
    </div>
  );
}

function ModalSection({
  title,
  body,
  first,
}: {
  title: string;
  body: LegalBlock[];
  first: boolean;
}) {
  const [num, rest] = splitLeadingNumber(title);
  return (
    <section className={first ? "mt-0" : "mt-7"}>
      <h3 className="mb-2 text-sm font-semibold text-foreground">
        {num && (
          <span className="mr-1.5 tabular-nums text-[#C2A3A3]">{num}</span>
        )}
        {rest}
      </h3>
      <div className="space-y-3">
        {body.map((block, i) => (
          <ModalBlock key={i} block={block} />
        ))}
      </div>
    </section>
  );
}

export function LegalLinkModal({
  doc,
  children,
}: {
  doc: LegalDoc;
  children: React.ReactNode;
}) {
  const hasPreamble = Boolean(doc.preamble && doc.preamble.length > 0);
  return (
    <Dialog>
      <DialogTrigger asChild>
        <button
          type="button"
          className="inline bg-transparent p-0 text-[#4A4A4A] underline underline-offset-2 hover:text-[#C2A3A3]"
        >
          {children}
        </button>
      </DialogTrigger>

      <DialogPortal>
        <DialogOverlay className="bg-black/50 backdrop-blur-sm" />
        <DialogPrimitive.Content
          className={cn(
            "fixed left-[50%] top-[50%] z-50 flex max-h-[85vh] w-[92vw] max-w-[600px] translate-x-[-50%] translate-y-[-50%] flex-col overflow-hidden rounded-2xl bg-white p-0 shadow-[0_24px_60px_-12px_rgba(74,74,74,0.28)] duration-200 data-[state=open]:animate-in data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0 data-[state=closed]:zoom-out-95 data-[state=open]:zoom-in-95 data-[state=closed]:slide-out-to-left-1/2 data-[state=closed]:slide-out-to-top-[48%] data-[state=open]:slide-in-from-left-1/2 data-[state=open]:slide-in-from-top-[48%]",
          )}
        >
          {/* Sticky header — does not scroll */}
          <div className="flex shrink-0 items-start justify-between gap-4 border-b border-border/60 px-6 py-5">
            <div className="min-w-0">
              <DialogTitle className="font-brand text-xl font-medium leading-tight text-foreground">
                {doc.title}
              </DialogTitle>
              <div className="mt-1.5 flex flex-wrap items-center gap-x-2 gap-y-1">
                {doc.subtitle && (
                  <DialogDescription className="text-[13px] text-muted-foreground">
                    {doc.subtitle}
                  </DialogDescription>
                )}
                {doc.subtitle && (
                  <span className="text-muted-foreground/40" aria-hidden>
                    ·
                  </span>
                )}
                <span className="inline-flex items-center rounded-full bg-[#C2A3A3]/12 px-2 py-0.5 text-[11px] font-medium tracking-wide text-[#a98686]">
                  Updated {doc.lastUpdated}
                </span>
              </div>
              {/* Ensure Radix always has a description even when no subtitle */}
              {!doc.subtitle && (
                <DialogDescription className="sr-only">
                  {doc.title} — updated {doc.lastUpdated}
                </DialogDescription>
              )}
            </div>
            <DialogClose
              className="-mr-1.5 -mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-full text-muted-foreground transition-colors hover:bg-black/5 hover:text-foreground focus:outline-none focus-visible:ring-2 focus-visible:ring-[#C2A3A3]/50"
              aria-label="Close"
            >
              <X className="h-[18px] w-[18px]" />
            </DialogClose>
          </div>

          {/* Scroll body — fills remaining height, thin custom scrollbar */}
          <div className="flex-1 overflow-y-auto px-6 py-6 [&::-webkit-scrollbar]:w-1.5 [&::-webkit-scrollbar-thumb]:rounded-full [&::-webkit-scrollbar-thumb]:bg-black/10 [&::-webkit-scrollbar-track]:bg-transparent">
            {hasPreamble && (
              <div className="mb-2 space-y-3">
                {doc.preamble?.map((block, i) => (
                  <ModalBlock key={i} block={block} />
                ))}
              </div>
            )}
            {doc.sections.map((s, i) => (
              <ModalSection
                key={s.title}
                title={s.title}
                body={s.body}
                first={i === 0 && !hasPreamble}
              />
            ))}
          </div>

          {/* Sticky footer — single brand-colored close action */}
          <div className="flex shrink-0 justify-end border-t border-border/60 px-6 py-4">
            <DialogClose className="rounded-full bg-[#C2A3A3] px-5 py-2 text-sm font-medium text-white transition-opacity hover:opacity-90 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#C2A3A3]/50">
              Close
            </DialogClose>
          </div>
        </DialogPrimitive.Content>
      </DialogPortal>
    </Dialog>
  );
}
