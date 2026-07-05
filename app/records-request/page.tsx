import type { Metadata } from "next";
import { Scale } from "lucide-react";
import { PageHero } from "@/components/PageHero";
import { RecordsRequestForm } from "@/components/RecordsRequestForm";
import { RecentDrafts } from "@/components/RecentDrafts";

export const metadata: Metadata = {
  title: "Public Records Request Generator",
  description:
    "Draft a clear, well-scoped public-records request for a county, state, or local election office. Antlia provides a draft only and does not provide legal advice.",
};

export default function RecordsRequestPage() {
  return (
    <>
      <PageHero
        eyebrow="Public Records Request"
        title="Draft a clear public-records request"
        description="Identify the records, the date range, and your preferred delivery method. Antlia produces a respectful, well-scoped request you can review and send."
      >
        <div className="flex max-w-2xl items-start gap-3 rounded-xl border border-gold/30 bg-white/10 p-4">
          <Scale className="mt-0.5 size-5 shrink-0 text-gold-light" />
          <p className="text-sm text-parchment/85">
            Public-records laws vary by state. Antlia provides a draft only and
            does not provide legal advice.
          </p>
        </div>
      </PageHero>

      <section className="container py-14">
        <RecordsRequestForm />
        <RecentDrafts />
      </section>
    </>
  );
}
