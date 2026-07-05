import { ExternalLink } from "lucide-react";
import { type SourceItem } from "@/lib/data";
import { CivicBadge } from "@/components/CivicBadge";
import { Button } from "@/components/ui/button";

export function SourceCard({ source }: { source: SourceItem }) {
  return (
    <div className="flex h-full flex-col rounded-xl border border-navy-800/10 bg-white p-6 shadow-sm transition-all duration-300 hover:border-navy-800/20 hover:shadow-md">
      <div className="mb-3 flex items-start justify-between gap-3">
        <span className="text-xs font-semibold uppercase tracking-wide text-constitution-700/80">
          {source.category}
        </span>
        <CivicBadge label={source.status} />
      </div>

      <h3 className="font-serif text-lg font-semibold leading-snug text-navy-800">
        {source.title}
      </h3>
      <p className="mt-2 flex-1 text-sm leading-relaxed text-muted-foreground">
        {source.description}
      </p>

      <div className="mt-5">
        {source.link ? (
          <Button asChild variant="outline" size="sm">
            <a href={source.link} target="_blank" rel="noopener noreferrer">
              Open resource <ExternalLink />
            </a>
          </Button>
        ) : (
          <Button
            variant="outline"
            size="sm"
            disabled
            title="Link to be added when localized"
          >
            Link coming soon <ExternalLink />
          </Button>
        )}
      </div>
    </div>
  );
}
