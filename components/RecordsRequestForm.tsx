"use client";

import * as React from "react";
import {
  Mail,
  FileText,
  Send,
  Sparkles,
  RotateCcw,
  Scale,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Select } from "@/components/ui/select";
import { GeneratedDraftCard } from "@/components/GeneratedDraftCard";
import {
  generateRecordsRequest,
  type GeneratedDraft,
} from "@/lib/generators";
import { DELIVERY_PREFERENCES } from "@/lib/data";
import { US_STATES } from "@/lib/utils";
import { useDraftHistory } from "@/lib/useDraftHistory";

const EMPTY = {
  requesterName: "",
  requesterEmail: "",
  state: "",
  county: "",
  agencyName: "",
  recordsRequested: "",
  dateRange: "",
  deliveryPreference: "Electronic copy by email",
  notes: "",
};

export function RecordsRequestForm() {
  const [form, setForm] = React.useState(EMPTY);
  const [draft, setDraft] = React.useState<GeneratedDraft | null>(null);
  const outputRef = React.useRef<HTMLDivElement>(null);
  const { addDraft } = useDraftHistory();

  function update<K extends keyof typeof form>(key: K, value: string) {
    setForm((f) => ({ ...f, [key]: value }));
  }

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    const result = generateRecordsRequest(form);
    setDraft(result);
    addDraft({
      kind: "records",
      title: form.agencyName || "Public records request",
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

  return (
    <div className="grid gap-8 lg:grid-cols-[minmax(0,420px)_minmax(0,1fr)]">
      <form
        onSubmit={handleSubmit}
        className="h-fit space-y-5 rounded-2xl border border-navy-800/10 bg-white p-6 shadow-sm lg:sticky lg:top-28"
      >
        <div>
          <h2 className="font-serif text-xl font-semibold text-navy-800">
            Request details
          </h2>
          <p className="mt-1 text-sm text-muted-foreground">
            Describe the public records you are requesting. Be specific and
            reasonable in scope.
          </p>
        </div>

        <div className="grid gap-4 sm:grid-cols-2">
          <Field label="Requester name">
            <Input
              value={form.requesterName}
              onChange={(e) => update("requesterName", e.target.value)}
              placeholder="Jane Q. Citizen"
            />
          </Field>
          <Field label="Requester email">
            <Input
              type="email"
              value={form.requesterEmail}
              onChange={(e) => update("requesterEmail", e.target.value)}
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

        <Field label="Agency name">
          <Input
            value={form.agencyName}
            onChange={(e) => update("agencyName", e.target.value)}
            placeholder="e.g., County Recorder / Election Office"
          />
        </Field>

        <Field
          label="Records requested"
          hint="Be specific"
        >
          <Textarea
            value={form.recordsRequested}
            onChange={(e) => update("recordsRequested", e.target.value)}
            placeholder="Describe the specific public records, e.g., published list-maintenance procedures and reports for the stated period."
          />
        </Field>

        <div className="grid gap-4 sm:grid-cols-2">
          <Field label="Date range">
            <Input
              value={form.dateRange}
              onChange={(e) => update("dateRange", e.target.value)}
              placeholder="e.g., Jan 1 – Dec 31, 2024"
            />
          </Field>
          <Field label="Delivery preference">
            <Select
              value={form.deliveryPreference}
              onChange={(e) => update("deliveryPreference", e.target.value)}
            >
              {DELIVERY_PREFERENCES.map((d) => (
                <option key={d} value={d}>
                  {d}
                </option>
              ))}
            </Select>
          </Field>
        </div>

        <Field label="Additional notes" hint="Optional">
          <Textarea
            value={form.notes}
            onChange={(e) => update("notes", e.target.value)}
            placeholder="Any clarifying context for the records custodian."
          />
        </Field>

        <div className="flex flex-wrap gap-3 pt-2">
          <Button type="submit" size="lg" variant="accent" className="flex-1">
            <Sparkles /> Generate Request
          </Button>
          <Button type="button" variant="outline" size="lg" onClick={handleReset}>
            <RotateCcw /> Reset
          </Button>
        </div>
      </form>

      <div ref={outputRef} className="space-y-5">
        {draft ? (
          <>
            <div className="flex items-start gap-2.5 rounded-xl border border-navy-800/15 bg-navy-50 px-5 py-4">
              <Scale className="mt-0.5 size-5 shrink-0 text-navy-800" />
              <p className="text-sm text-slate-ink">
                Public-records laws vary by state. Antlia provides a draft only
                and does not provide legal advice. Confirm the correct custodian,
                statute, and timelines for your jurisdiction before sending.
              </p>
            </div>

            <GeneratedDraftCard
              title="Email subject"
              icon={Mail}
              content={draft.subject}
              downloadFilename="antlia-records-subject.txt"
            />
            <GeneratedDraftCard
              title="Public records request"
              description="Well-scoped and respectful"
              icon={FileText}
              content={draft.letter}
              downloadFilename="antlia-records-request.txt"
            />
            <GeneratedDraftCard
              title="Follow-up reminder"
              icon={Send}
              content={draft.followUp}
              downloadFilename="antlia-records-followup.txt"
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
      <div className="flex size-14 items-center justify-center rounded-full bg-constitution-50 text-constitution-700">
        <FileText className="size-6" />
      </div>
      <h3 className="mt-4 font-serif text-xl font-semibold text-navy-800">
        Your records request will appear here
      </h3>
      <p className="mt-2 max-w-sm text-sm text-muted-foreground">
        Complete the form and select{" "}
        <span className="font-medium text-navy-800">Generate Request</span> to
        create a public-records request, a subject line, and a polite follow-up
        reminder.
      </p>
    </div>
  );
}
