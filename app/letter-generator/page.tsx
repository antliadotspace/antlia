import type { Metadata } from "next";
import { Suspense } from "react";
import { CheckCircle2 } from "lucide-react";
import { PageHero } from "@/components/PageHero";
import { GeneratorForm } from "@/components/GeneratorForm";
import { RecentDrafts } from "@/components/RecentDrafts";

export const metadata: Metadata = {
  title: "Letter Generator",
  description:
    "Generate a clear, respectful, source-backed civic letter to an election official or public agency — plus a follow-up email and an optional X post.",
};

const RULES = [
  "Always respectful and neutral",
  "Requests clarification, records, or transparency",
  "No accusations or legal threats",
  "Editable — review before sending",
];

export default function LetterGeneratorPage() {
  return (
    <>
      <PageHero
        eyebrow="Letter Generator"
        title="Draft a respectful, source-backed civic letter"
        description="Fill in the details and Antlia builds a neutral letter, a short follow-up email, and an optional X post — each ready to copy, edit, and download."
      >
        <ul className="flex flex-wrap gap-x-6 gap-y-2">
          {RULES.map((r) => (
            <li
              key={r}
              className="flex items-center gap-2 text-sm text-parchment/85"
            >
              <CheckCircle2 className="size-4 text-gold-light" />
              {r}
            </li>
          ))}
        </ul>
      </PageHero>

      <section className="container py-14">
        <Suspense
          fallback={
            <div className="rounded-2xl border border-navy-800/10 bg-white p-10 text-center text-muted-foreground">
              Loading generator…
            </div>
          }
        >
          <GeneratorForm />
        </Suspense>
        <RecentDrafts />
      </section>
    </>
  );
}
