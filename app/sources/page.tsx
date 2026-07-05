import type { Metadata } from "next";
import { Suspense } from "react";
import { Info } from "lucide-react";
import { PageHero } from "@/components/PageHero";
import { SourceLibrary } from "@/components/SourceLibrary";

export const metadata: Metadata = {
  title: "Source Library",
  description:
    "A neutral library of reference categories for election transparency, public records, and voter-roll maintenance. Verify all sources before relying on them.",
};

export default function SourcesPage() {
  return (
    <>
      <PageHero
        eyebrow="Source Library"
        title="Reference categories for source-backed action"
        description="Antlia organizes the kinds of public references that support responsible civic inquiry. Confirm the current, official version of any source before citing it."
      />

      <section className="container py-14">
        <div className="mb-8 flex items-start gap-3 rounded-xl border border-navy-800/15 bg-navy-50 p-4">
          <Info className="mt-0.5 size-5 shrink-0 text-navy-800" />
          <p className="text-sm text-slate-ink">
            These entries describe categories and general references, not
            verified claims. Antlia does not publish fabricated statistics or
            fake official sources. Add the specific official links for your
            state and county when you localize a kit.
          </p>
        </div>

        <Suspense
          fallback={
            <div className="text-center text-muted-foreground">
              Loading sources…
            </div>
          }
        >
          <SourceLibrary />
        </Suspense>
      </section>
    </>
  );
}
