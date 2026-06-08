import { useEffect, useMemo, useState } from "react";
import { useLocation } from "wouter";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Checkbox } from "@/components/ui/checkbox";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Label } from "@/components/ui/label";

type QuestionType = "text" | "number" | "checkbox" | "yes_no";

interface FormQuestion {
  id: string;
  label: string;
  type: QuestionType;
  required: boolean;
  options?: string[];
  showIf?: { questionId: string; equals: unknown };
}

interface FormSchema {
  questions: FormQuestion[];
  disclaimer?: string;
}

interface FillContext {
  form: { id: string; title: string; schema: FormSchema };
  client: { id: string; fullName: string };
}

// #1695: the 5 main required questions every emailed/public consultation form
// must collect, regardless of the practitioner's custom schema. Labels mirror
// the mobile app's DEFAULT_QUESTIONS exactly. Answers ride along in the existing
// `answers` payload keyed by their human-readable label (same convention as the
// in-person flow), so they appear in the practitioner's PDF export without any
// schema or DB change.
const DEFAULT_QUESTIONS: FormQuestion[] = [
  { id: "Full Name", label: "Full Name", type: "text", required: true },
  // #1688 — address split into two questions (street address + postcode), kept
  // in sync with the mobile app's DEFAULT_QUESTIONS.
  { id: "Address", label: "Address", type: "text", required: true },
  { id: "Postcode", label: "Postcode", type: "text", required: true },
  { id: "Date of Birth", label: "Date of Birth", type: "text", required: true },
  { id: "Contact Number", label: "Contact Number", type: "text", required: true },
  { id: "Email Address", label: "Email Address", type: "text", required: true },
];

// #1879 — these short client-detail fields (name, address, postcode, DOB,
// contact, email) are single-line answers, so they render as a one-line
// <Input> rather than a tall <Textarea>. Practitioner-authored free-text
// questions keep the multi-line textarea (they can need longer answers).
const SINGLE_LINE_QUESTION_IDS = new Set(DEFAULT_QUESTIONS.map((q) => q.id));

type LoadState =
  | { kind: "loading" }
  | { kind: "error"; message: string }
  | { kind: "ready"; data: FillContext };

function readParams() {
  const sp = new URLSearchParams(window.location.search);
  return {
    formId: sp.get("formId") ?? "",
    clientId: sp.get("clientId") ?? "",
    token: sp.get("token") ?? "",
  };
}

function evaluateShowIf(
  question: FormQuestion,
  answers: Record<string, unknown>,
): boolean {
  if (!question.showIf) return true;
  const { questionId, equals } = question.showIf;
  const actual = answers[questionId];
  if (Array.isArray(actual)) return actual.includes(equals as never);
  // Loose-equality compare (string vs string), case-insensitive for yes/no.
  if (typeof actual === "string" && typeof equals === "string") {
    return actual.toLowerCase() === equals.toLowerCase();
  }
  return actual === equals;
}

export default function FormFillPage() {
  const [, navigate] = useLocation();
  const params = useMemo(readParams, []);
  const [state, setState] = useState<LoadState>({ kind: "loading" });
  const [answers, setAnswers] = useState<Record<string, unknown>>({});
  const [submitting, setSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState("");

  useEffect(() => {
    const { formId, clientId, token } = params;
    if (!formId || !clientId || !token) {
      setState({
        kind: "error",
        message: "This link is missing required information. Please use the link from your email.",
      });
      return;
    }

    const url = `${import.meta.env.VITE_API_URL}/forms/${encodeURIComponent(
      formId,
    )}/fill-context?clientId=${encodeURIComponent(clientId)}&token=${encodeURIComponent(token)}`;

    fetch(url)
      .then(async (res) => {
        const json = await res.json().catch(() => ({}));
        if (!res.ok) {
          const msg =
            res.status === 401
              ? "This form link is no longer valid. It may have been used already or revoked."
              : (json?.message ?? "Could not load the form. Please try again later.");
          setState({ kind: "error", message: msg });
          return;
        }
        setState({ kind: "ready", data: json.data });
      })
      .catch(() => {
        setState({
          kind: "error",
          message: "Network error. Please check your connection and try again.",
        });
      });
  }, [params]);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (state.kind !== "ready") return;

    // Required-field validation against current visible questions.
    // The 5 default questions (#1695) are always prepended and required.
    const allQuestions = [
      ...DEFAULT_QUESTIONS,
      ...state.data.form.schema.questions,
    ];
    const visible = allQuestions.filter((q) => evaluateShowIf(q, answers));
    for (const q of visible) {
      if (!q.required) continue;
      const v = answers[q.id];
      const isEmpty =
        v == null ||
        v === "" ||
        (Array.isArray(v) && v.length === 0);
      if (isEmpty) {
        setSubmitError(`Please answer: ${q.label}`);
        return;
      }
    }

    setSubmitError("");
    setSubmitting(true);
    try {
      const res = await fetch(
        `${import.meta.env.VITE_API_URL}/forms/${encodeURIComponent(state.data.form.id)}/submit`,
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            clientId: params.clientId,
            token: params.token,
            answers,
          }),
        },
      );
      const json = await res.json().catch(() => ({}));
      if (!res.ok) {
        setSubmitError(json?.message ?? "Could not submit the form. Please try again.");
        return;
      }
      navigate("/forms/fill/success");
    } catch {
      setSubmitError("Network error. Please check your connection and try again.");
    } finally {
      setSubmitting(false);
    }
  }

  function setAnswer(qid: string, value: unknown) {
    setAnswers((prev) => ({ ...prev, [qid]: value }));
  }

  function toggleCheckbox(qid: string, option: string) {
    setAnswers((prev) => {
      const current = Array.isArray(prev[qid]) ? (prev[qid] as string[]) : [];
      const next = current.includes(option)
        ? current.filter((o) => o !== option)
        : [...current, option];
      return { ...prev, [qid]: next };
    });
  }

  return (
    <main className="min-h-screen bg-[#F7F6F4] flex items-start justify-center py-10 px-4">
      <div className="bg-white rounded-3xl shadow-xl p-8 sm:p-10 max-w-2xl w-full">
        <div className="mb-6">
          <span className="font-brand text-sm font-medium text-[#C2A3A3] select-none">
            The Client Book
          </span>
        </div>

        {state.kind === "loading" && (
          <p className="text-center text-[#9a9a9a] py-12">Loading your form…</p>
        )}

        {state.kind === "error" && (
          <div className="text-center py-8">
            <h1 className="font-brand text-2xl font-medium text-[#4A4A4A] mb-3">
              Link not available
            </h1>
            <p className="text-[#9a9a9a] text-sm">{state.message}</p>
          </div>
        )}

        {state.kind === "ready" && (
          <>
            <h1 className="font-brand text-2xl font-medium text-[#4A4A4A]">
              {state.data.form.title}
            </h1>
            <p className="text-[#9a9a9a] text-sm mt-1 mb-6">
              Hi {state.data.client.fullName}, please complete the form below before your appointment.
            </p>

            <form onSubmit={handleSubmit} className="flex flex-col gap-5">
              {[
                ...DEFAULT_QUESTIONS,
                ...state.data.form.schema.questions,
              ].map((q) => {
                if (!evaluateShowIf(q, answers)) return null;
                const value = answers[q.id];
                return (
                  <div key={q.id} className="flex flex-col gap-2">
                    <Label className="text-sm text-[#4A4A4A]">
                      {q.label}
                      {q.required && <span className="text-[#C2A3A3] ml-1">*</span>}
                    </Label>

                    {q.type === "text" &&
                      (SINGLE_LINE_QUESTION_IDS.has(q.id) ? (
                        // #1879 — single-line input for short client-detail fields.
                        <Input
                          type={
                            q.id === "Email Address"
                              ? "email"
                              : q.id === "Contact Number"
                                ? "tel"
                                : "text"
                          }
                          value={(value as string) ?? ""}
                          onChange={(e) => setAnswer(q.id, e.target.value)}
                          className="h-12 rounded-xl"
                        />
                      ) : (
                        <Textarea
                          value={(value as string) ?? ""}
                          onChange={(e) => setAnswer(q.id, e.target.value)}
                          className="rounded-xl min-h-[80px]"
                        />
                      ))}

                    {q.type === "number" && (
                      <Input
                        type="number"
                        inputMode="numeric"
                        value={(value as string | number | undefined) ?? ""}
                        onChange={(e) => setAnswer(q.id, e.target.value)}
                        className="h-12 rounded-xl"
                      />
                    )}

                    {q.type === "checkbox" && (
                      <div className="flex flex-col gap-2">
                        {(q.options ?? []).map((opt) => {
                          const selected = Array.isArray(value) && value.includes(opt);
                          return (
                            <label
                              key={opt}
                              className="flex items-center gap-2 cursor-pointer"
                            >
                              <Checkbox
                                checked={selected}
                                onCheckedChange={() => toggleCheckbox(q.id, opt)}
                              />
                              <span className="text-sm text-[#4A4A4A]">{opt}</span>
                            </label>
                          );
                        })}
                      </div>
                    )}

                    {q.type === "yes_no" && (
                      <RadioGroup
                        value={(value as string) ?? ""}
                        onValueChange={(v) => setAnswer(q.id, v)}
                        className="flex gap-4"
                      >
                        <label className="flex items-center gap-2 cursor-pointer">
                          <RadioGroupItem value="Yes" id={`${q.id}-yes`} />
                          <span className="text-sm text-[#4A4A4A]">Yes</span>
                        </label>
                        <label className="flex items-center gap-2 cursor-pointer">
                          <RadioGroupItem value="No" id={`${q.id}-no`} />
                          <span className="text-sm text-[#4A4A4A]">No</span>
                        </label>
                      </RadioGroup>
                    )}
                  </div>
                );
              })}

              {state.data.form.schema.disclaimer && (
                <p className="text-xs text-[#9a9a9a] leading-relaxed mt-2">
                  {state.data.form.schema.disclaimer}
                </p>
              )}

              {submitError && (
                <p className="text-red-500 text-sm">{submitError}</p>
              )}

              <Button
                type="submit"
                disabled={submitting}
                className="bg-[#C2A3A3] text-white hover:bg-[#b09191] rounded-full h-12 w-full mt-2"
              >
                {submitting ? "Submitting…" : "Submit"}
              </Button>
            </form>
          </>
        )}
      </div>
    </main>
  );
}
