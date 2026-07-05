import { cn } from "@/lib/utils";

export function PatrioticBackgroundMotif({
  className,
}: {
  className?: string;
}) {
  return (
    <div className={cn("pointer-events-none absolute inset-0 overflow-hidden", className)}>
      {/* Soft parchment texture (base color comes from section) */}
      <div className="absolute inset-0 bg-[url('data:image/svg+xml,%3Csvg xmlns=%22http://www.w3.org/2000/svg%22 width=%22400%22 height=%22400%22 opacity=%220.02%22%3E%3Cfilter id=%22noise%22%3E%3CfeTurbulence type=%22fractalNoise%22 baseFrequency=%220.8%22 numOctaves=%223%22 stitchTiles=%22stitch%22/%3E%3C/filter%3E%3Crect width=%22100%25%22 height=%22100%25%22 filter=%22url(%23noise)%22/%3E%3C/svg%3E')] mix-blend-multiply" />
      
      {/* Tiny star grid */}
      <div className="absolute inset-0 bg-stars opacity-40" />

      {/* Faint diagonal flag-like lines */}
      <div className="absolute inset-0 bg-flaglines opacity-20 mask-radial-gradient" />

      {/* Abstract US Map Contour (Very Subtle) */}
      <svg
        className="absolute left-1/2 top-1/2 h-auto w-full max-w-[1200px] -translate-x-1/2 -translate-y-1/2 opacity-[0.03]"
        viewBox="0 0 1000 600"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
      >
        <path
          d="M100 250 C150 150 250 120 400 130 C550 140 650 100 800 120 C950 140 980 250 920 350 C860 450 750 500 650 550 C550 600 450 500 350 480 C250 460 150 480 100 400 C50 320 50 350 100 250 Z"
          fill="#0f2547"
        />
        <path
          d="M100 250 C150 150 250 120 400 130 C550 140 650 100 800 120 C950 140 980 250 920 350 C860 450 750 500 650 550 C550 600 450 500 350 480 C250 460 150 480 100 400 C50 320 50 350 100 250 Z"
          stroke="#0f2547"
          strokeWidth="4"
          strokeDasharray="10 10"
        />
      </svg>
      
      {/* Radial fade to edges so it doesn't cut off harshly */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_0%,rgba(247,243,234,1)_70%)]" />
    </div>
  );
}
