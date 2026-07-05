"use client";

import { History, Trash2, FileText, FileSearch } from "lucide-react";
import { useDraftHistory } from "@/lib/useDraftHistory";
import { Button } from "@/components/ui/button";
import { CivicBadge } from "@/components/CivicBadge";

function timeAgo(ts: number) {
  const s = Math.floor((Date.now() - ts) / 1000);
  if (s < 60) return "just now";
  const m = Math.floor(s / 60);
  if (m < 60) return `${m} min ago`;
  const h = Math.floor(m / 60);
  if (h < 24) return `${h} hr ago`;
  const d = Math.floor(h / 24);
  return `${d} day${d > 1 ? "s" : ""} ago`;
}

export function RecentDrafts() {
  const { history, clearHistory } = useDraftHistory();

  if (history.length === 0) return null;

  return (
    <div className="mt-12 rounded-2xl border border-navy-800/10 bg-white p-6 shadow-sm">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2.5">
          <span className="flex size-9 items-center justify-center rounded-lg bg-navy-50 text-navy-800">
            <History className="size-4.5" />
          </span>
          <div>
            <h3 className="font-serif text-lg font-semibold text-navy-800">
              Your recent drafts
            </h3>
            <p className="text-xs text-muted-foreground">
              Saved locally in your browser — never uploaded anywhere.
            </p>
          </div>
        </div>
        <Button variant="ghost" size="sm" onClick={clearHistory}>
          <Trash2 /> Clear
        </Button>
      </div>

      <ul className="mt-5 divide-y divide-navy-800/5">
        {history.map((item) => (
          <li
            key={item.id}
            className="flex items-center justify-between gap-4 py-3"
          >
            <div className="flex min-w-0 items-center gap-3">
              <span className="flex size-8 shrink-0 items-center justify-center rounded-md bg-parchment text-navy-800">
                {item.kind === "records" ? (
                  <FileSearch className="size-4" />
                ) : (
                  <FileText className="size-4" />
                )}
              </span>
              <div className="min-w-0">
                <p className="truncate text-sm font-medium text-navy-800">
                  {item.subject}
                </p>
                <p className="truncate text-xs text-muted-foreground">
                  {item.title}
                </p>
              </div>
            </div>
            <div className="flex shrink-0 items-center gap-3">
              <CivicBadge
                label={item.kind === "records" ? "Records Request" : "Civic Action"}
              />
              <span className="hidden text-xs text-muted-foreground sm:block">
                {timeAgo(item.createdAt)}
              </span>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}
