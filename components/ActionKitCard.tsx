import Link from "next/link";
import { ArrowRight, BookOpen } from "lucide-react";
import { type ActionKit } from "@/lib/data";
import { CivicBadge } from "@/components/CivicBadge";
import { Button } from "@/components/ui/button";

import { ActionKitIcon } from "@/components/graphics/ActionKitIcon";

export function ActionKitCard({
  kit,
  detailed = false,
}: {
  kit: ActionKit;
  detailed?: boolean;
}) {
  return (
    <div className="group relative flex h-full flex-col overflow-hidden rounded-xl border border-navy-800/10 bg-white p-6 shadow-soft-sm transition-all duration-300 hover:-translate-y-1.5 hover:border-navy-800/15 hover:shadow-soft-lg">
      <span className="absolute inset-x-0 top-0 h-1 origin-left scale-x-0 bg-gradient-to-r from-navy-800 via-constitution-700 to-gold transition-transform duration-500 group-hover:scale-x-100" />
      <div className="mb-4 flex items-start justify-between gap-3">
        <div className="flex size-11 items-center justify-center rounded-lg bg-navy-50 text-navy-800 ring-1 ring-navy-800/10 transition-all duration-300 group-hover:bg-gradient-to-br group-hover:from-navy-700 group-hover:to-navy-900 group-hover:ring-white/10">
          <ActionKitIcon type={kit.slug} className="size-6 transition-transform duration-300 group-hover:scale-110" />
        </div>
        <CivicBadge label={kit.status} />
      </div>

      <h3 className="font-serif text-xl font-semibold text-navy-800">
        {kit.title}
      </h3>
      <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
        {kit.short}
      </p>

      {detailed && (
        <dl className="mt-5 space-y-3 rounded-lg bg-parchment/70 p-4 text-sm">
          <div>
            <dt className="text-xs font-semibold uppercase tracking-wide text-navy-800/60">
              What this helps with
            </dt>
            <dd className="mt-0.5 text-slate-ink">{kit.helpsWith}</dd>
          </div>
          <div>
            <dt className="text-xs font-semibold uppercase tracking-wide text-navy-800/60">
              Recommended letter type
            </dt>
            <dd className="mt-0.5 text-slate-ink">{kit.recommendedLetter}</dd>
          </div>
          <div>
            <dt className="text-xs font-semibold uppercase tracking-wide text-navy-800/60">
              Source category
            </dt>
            <dd className="mt-0.5 text-slate-ink">{kit.sourceCategory}</dd>
          </div>
        </dl>
      )}

      <div className="mt-6 flex flex-wrap gap-2 pt-0">
        <Button asChild variant="default" size="sm">
          <Link href={`/letter-generator?topic=${encodeURIComponent(kit.topicValue)}&kit=${kit.slug}`}>
            Generate Letter <ArrowRight />
          </Link>
        </Button>
        <Button asChild variant="outline" size="sm">
          <Link href={`/sources?category=${encodeURIComponent(kit.sourceCategory)}`}>
            <BookOpen /> View Sources
          </Link>
        </Button>
      </div>
    </div>
  );
}
