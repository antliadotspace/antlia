"use client";

import * as React from "react";
import { useSearchParams } from "next/navigation";
import {
  Mail,
  FileText,
  Send,
  Hash,
  Sparkles,
  RotateCcw,
  AlertTriangle,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Select } from "@/components/ui/select";
import { GeneratedDraftCard } from "@/components/GeneratedDraftCard";
import { generateLetter, type GeneratedDraft } from "@/lib/generators";
import { TOPICS, TONES } from "@/lib/data";
import { US_STATES } from "@/lib/utils";
import { useDraftHistory } from "@/lib/useDraftHistory";

const EMPTY = {
  fullName: "",
  email: "",
  state: "",
  county: "",
  officialName: "",
  recipientTitle: "",
  topic: "Clean voter rolls",
  customTopic: "",
  tone: "Polite",
  notes: "",
  sourceLink: "",
};

export function GeneratorForm() {
  const params = useSearchParams();
  const [form, setForm] = React.useState(EMPTY);
  const [draft, setDraft] = React.useState<GeneratedDraft | null>(null);
  const outputRef = React.useRef<HTMLDivElement>(null);
  const { addDraft } = useDraftHistory();

  // Prefill topic from ?topic= (e.g. from an Action Kit link)
  React.useEffect(() => {
    const topic = params.get("topic");
    if (topic && (TOPICS as readonly string[]).includes(topic)) {
      setForm((f) => ({ ...f, topic }));
    }
  }, [params]);

  function update<K extends keyof typeof form>(key: K, value: string) {
    setForm((f) => ({ ...f, [key]: value }));
  }

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    const result = generateLetter(form);
    setDraft(result);
    addDraft({
      kind: "letter",
      title: form.topic === "Custom topic" ? form.customTopic || "Custom topic" : form.topic,
      subject: result.subject,
    });
    window.setTimeout(() => {
      outputRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
    }, 80);
  }

  function handleReset() {
    setForm(EMPTY);
    setDraft(null);
  }

  const fullBundle = draft
    ? `SUBJECT:\n${draft.subject}\n\n${"=".repeat(48)}\nLETTER\n${"=".repeat(48)}\n${draft.letter}\n\n${"=".repeat(48)}\nFOLLOW-UP EMAIL\n${"=".repeat(48)}\n${draft.followUp}\n\n${"=".repeat(48)}\nX POST DRAFT\n${"=".repeat(48)}\n${draft.xPost}\n`
    : "";

  return (
    <div className="grid gap-8 lg:grid-cols-[minmax(0,420px)_minmax(0,1fr)]">
      {/* Form */}
      <form
        onSubmit={handleSubmit}
        className="h-fit space-y-5 rounded-2xl border border-navy-800/10 bg-white p-6 shadow-sm lg:sticky lg:top-28"
      >
        <div>
          <h2 className="font-serif text-xl font-semibold text-navy-800">
            Letter details
          </h2>
          <p className="mt-1 text-sm text-muted-foreground">
            Fill in what you can. Anything left blank becomes a clearly marked
            placeholder.
          </p>
        </div>

        <div className="grid gap-4 sm:grid-cols-2">
          <Field label="Full name">
            <Input
              value={form.fullName}
              onChange={(e) => update("fullName", e.target.value)}
              placeholder="Jane Q. Citizen"
            />
          </Field>
          <Field label="Email address">
            <Input
              type="email"
              value={form.email}
              onChange={(e) => update("email", e.target.value)}
              placeholder="jane@example.com"
            />
          </Field>
        </div>

        <div className="grid gap-4 sm:grid-cols-2">
          <Field label="State">
            <Select
              value={form.state}
              onChange={(e) => update("state", e.target.value)}
            >
              <option value="">Select a state</option>
              {US_STATES.map((s) => (
                <option key={s} value={s}>
                  {s}
                </option>
              ))}
            </Select>
          </Field>
          <Field label="County">
            <Input
              value={form.county}
              onChange={(e) => update("county", e.target.value)}
              placeholder="e.g., Maricopa"
            />
          </Field>
        </div>

        <Field label="Official or agency name">
          <Input
            value={form.officialName}
            onChange={(e) => update("officialName", e.target.value)}
            placeholder="e.g., County Election Office"
          />
        </Field>

        <Field label="Recipient title">
          <Input
            value={form.recipientTitle}
            onChange={(e) => update("recipientTitle", e.target.value)}
            placeholder="e.g., County Clerk, Election Director"
          />
        </Field>

        <div className="grid gap-4 sm:grid-cols-2">
          <Field label="Topic">
            <Select
              value={form.topic}
              onChange={(e) => update("topic", e.target.value)}
            >
              {TOPICS.map((t) => (
                <option key={t} value={t}>
                  {t}
                </option>
              ))}
            </Select>
          </Field>
          <Field label="Tone">
            <Select
              value={form.tone}
              onChange={(e) => update("tone", e.target.value)}
            >
              {TONES.map((t) => (
                <option key={t} value={t}>
                  {t}
                </option>
              ))}
            </Select>
          </Field>
        </div>

        {form.topic === "Custom topic" && (
          <Field label="Custom topic">
            <Input
              value={form.customTopic}
              onChange={(e) => update("customTopic", e.target.value)}
              placeholder="Describe your civic topic"
            />
          </Field>
        )}

        <Field label="Custom notes" hint="Optional context to weave in">
          <Textarea
            value={form.notes}
            onChange={(e) => update("notes", e.target.value)}
            placeholder="Any specific, factual context you'd like to include respectfully."
          />
        </Field>

        <Field label="Source link" hint="Optional — a public reference URL">
          <Input
            value={form.sourceLink}
            onChange={(e) => update("sourceLink", e.target.value)}
            placeholder="https://example.gov/public-records"
          />
        </Field>

        <div className="flex flex-wrap gap-3 pt-2">
          <Button type="submit" size="lg" className="flex-1">
            <Sparkles /> Generate Drafts
          </Button>
          <Button type="button" variant="outline" size="lg" onClick={handleReset}>
            <RotateCcw /> Reset
          </Button>
        </div>
      </form>

      {/* Output */}
      <div ref={outputRef} className="space-y-5">
        {draft ? (
          <>
            <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-gold/30 bg-gold-soft/25 px-5 py-4">
              <div className="flex items-start gap-2.5">
                <AlertTriangle className="mt-0.5 size-5 shrink-0 text-[#8a6d1f]" />
                <p className="text-sm text-[#6f5717]">
                  These are editable drafts. Please review every detail — names,
                  facts, and tone — before sending. Antlia does not provide legal
                  advice.
                </p>
              </div>
              <Button asChild variant="gold" size="sm">
                <a
                  href={`data:text/plain;charset=utf-8,${encodeURIComponent(
                    fullBundle
                  )}`}
                  download="antlia-letter-bundle.txt"
                >
                  Download all
                </a>
              </Button>
            </div>

            <GeneratedDraftCard
              title="Email subject"
              icon={Mail}
              content={draft.subject}
              downloadFilename="antlia-subject.txt"
            />
            <GeneratedDraftCard
              title="Full letter"
              description="Respectful, neutral, source-backed"
              icon={FileText}
              content={draft.letter}
              downloadFilename="antlia-letter.txt"
            />
            <GeneratedDraftCard
              title="Short follow-up email"
              icon={Send}
              content={draft.followUp}
              downloadFilename="antlia-followup.txt"
            />
            <GeneratedDraftCard
              title="X post draft"
              description="Optional — share your civic action responsibly"
              icon={Hash}
              content={draft.xPost}
              downloadFilename="antlia-post.txt"
            />
          </>
        ) : (
          <EmptyState />
        )}
      </div>
    </div>
  );
}

function Field({
  label,
  hint,
  children,
}: {
  label: string;
  hint?: string;
  children: React.ReactNode;
}) {
  return (
    <div className="space-y-1.5">
      <div className="flex items-baseline justify-between">
        <Label>{label}</Label>
        {hint && <span className="text-xs text-muted-foreground">{hint}</span>}
      </div>
      {children}
    </div>
  );
}

function EmptyState() {
  return (
    <div className="flex h-full min-h-[420px] flex-col items-center justify-center rounded-2xl border border-dashed border-navy-800/20 bg-white/60 p-10 text-center">
      <div className="flex size-14 items-center justify-center rounded-full bg-navy-50 text-navy-800">
        <FileText className="size-6" />
      </div>
      <h3 className="mt-4 font-serif text-xl font-semibold text-navy-800">
        Your drafts will appear here
      </h3>
      <p className="mt-2 max-w-sm text-sm text-muted-foreground">
        Complete the form and select{" "}
        <span className="font-medium text-navy-800">Generate Drafts</span> to
        create a letter, a follow-up email, and an optional X post — each with
        copy and download.
      </p>
    </div>
  );
}
