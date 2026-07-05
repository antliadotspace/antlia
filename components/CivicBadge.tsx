import { cn } from "@/lib/utils";

type BadgeTone = "navy" | "red" | "gold" | "slate" | "green";

const TONES: Record<BadgeTone, string> = {
  navy: "bg-navy-50 text-navy-800 border-navy-800/15 shadow-sm shadow-navy-800/5",
  red: "bg-constitution-50 text-constitution-700 border-constitution-700/20 shadow-sm shadow-constitution-700/5",
  gold: "bg-gold-soft/40 text-[#8a6d1f] border-gold/30 shadow-sm shadow-gold/10 ring-1 ring-inset ring-gold/20",
  slate: "bg-slate-100 text-slate-ink border-slate-300/60",
  green: "bg-emerald-50 text-emerald-700 border-emerald-600/20 shadow-sm shadow-emerald-600/5",
};

// Map known status labels to a tone so the whole app stays consistent.
const LABEL_TONE: Record<string, BadgeTone> = {
  "Civic Action": "navy",
  "Records Request": "red",
  Transparency: "gold",
  Reference: "navy",
  "Public Resource": "green",
  "Needs Review": "gold",
  "Source-backed": "gold",
  "Not Official": "slate",
  "Draft Only": "slate",
};

export function CivicBadge({
  label,
  tone,
  className,
}: {
  label: string;
  tone?: BadgeTone;
  className?: string;
}) {
  const resolved = tone ?? LABEL_TONE[label] ?? "slate";
  return (
    <span
      className={cn(
        "inline-flex items-center rounded-full border px-2.5 py-0.5 text-xs font-medium tracking-wide",
        TONES[resolved],
        className
      )}
    >
      {label}
    </span>
  );
}
