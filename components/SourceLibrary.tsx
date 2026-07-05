"use client";

import * as React from "react";
import { useSearchParams } from "next/navigation";
import { SourceCard } from "@/components/SourceCard";
import { SOURCES, SOURCE_CATEGORIES } from "@/lib/data";
import { cn } from "@/lib/utils";

export function SourceLibrary() {
  const params = useSearchParams();
  const initial = params.get("category") ?? "All";
  const [active, setActive] = React.useState<string>(initial);

  React.useEffect(() => {
    const c = params.get("category");
    if (c) setActive(c);
  }, [params]);

  const filters = ["All", ...SOURCE_CATEGORIES];
  const visible =
    active === "All"
      ? SOURCES
      : SOURCES.filter((s) => s.category === active);

  return (
    <div>
      <div className="flex flex-wrap gap-2">
        {filters.map((f) => (
          <button
            key={f}
            type="button"
            onClick={() => setActive(f)}
            className={cn(
              "rounded-full border px-4 py-1.5 text-sm font-medium transition-colors",
              active === f
                ? "border-navy-800 bg-navy-800 text-parchment"
                : "border-navy-800/15 bg-white text-slate-ink hover:border-navy-800/40 hover:bg-navy-50"
            )}
          >
            {f}
          </button>
        ))}
      </div>

      <div className="mt-8 grid gap-6 md:grid-cols-2 xl:grid-cols-3">
        {visible.map((source) => (
          <SourceCard key={source.title} source={source} />
        ))}
      </div>

      {visible.length === 0 && (
        <p className="mt-10 text-center text-muted-foreground">
          No sources in this category yet.
        </p>
      )}
    </div>
  );
}
