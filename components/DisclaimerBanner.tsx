import { Info } from "lucide-react";
import { cn } from "@/lib/utils";

// Small persistent top banner: makes the independent, non-government
// status unmistakable on every page — elegant, low-key, always present.
export function DisclaimerBanner({ className }: { className?: string }) {
  return (
    <div
      className={cn(
        "w-full border-b border-white/5 bg-navy-950 text-parchment/90",
        className
      )}
    >
      <div className="container flex items-center justify-center gap-2 py-2 text-center text-[11px] font-medium tracking-wide sm:text-xs">
        <Info className="hidden size-3.5 shrink-0 text-gold-light sm:block" />
        <span className="tracking-[0.02em]">
          Independent civic technology project.
        </span>
        <span className="hidden text-gold-light/60 sm:inline">·</span>
        <span className="hidden text-parchment/60 sm:inline">
          Not a government website.
        </span>
        <span className="text-parchment/60 sm:hidden">Not a government site.</span>
      </div>
    </div>
  );
}
