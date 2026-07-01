import type React from "react";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import type { LegalDoc } from "@/content/legal/types";
import { LegalDocument } from "./LegalDocument";

// An inline legal link that opens the document in a Radix Dialog instead of
// navigating away — used on the signup page so entered form data is preserved.
// The trigger is a real <button type="button"> so it can never submit the
// surrounding signup <form>.
export function LegalLinkModal({
  doc,
  children,
}: {
  doc: LegalDoc;
  children: React.ReactNode;
}) {
  return (
    <Dialog>
      <DialogTrigger asChild>
        <button
          type="button"
          className="text-[#4A4A4A] underline underline-offset-2 hover:text-[#C2A3A3] inline p-0 bg-transparent"
        >
          {children}
        </button>
      </DialogTrigger>
      <DialogContent className="max-w-2xl">
        <DialogHeader>
          {/* The visible title lives inside LegalDocument's <h1>; this
              DialogTitle is present only for the accessible name. */}
          <DialogTitle className="sr-only">{doc.title}</DialogTitle>
        </DialogHeader>
        <div className="max-h-[75vh] overflow-y-auto pr-2">
          <LegalDocument doc={doc} variant="modal" />
        </div>
      </DialogContent>
    </Dialog>
  );
}
