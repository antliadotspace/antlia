import { CheckCircle2, PenLine } from "lucide-react";

export function CTABackdropGraphic() {
  return (
    <>
      {/* Subtle stars */}
      <div className="pointer-events-none absolute inset-0 bg-stars opacity-40" />

      {/* Faint U.S. map lines (contour) */}
      <svg
        className="pointer-events-none absolute -left-20 bottom-0 h-64 w-auto opacity-[0.02]"
        viewBox="0 0 400 300"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
      >
        <path
          d="M50 150 C100 100 200 80 300 100 C400 120 450 200 400 250 C350 300 250 320 150 300 C50 280 0 200 50 150 Z"
          stroke="#0f2547"
          strokeWidth="4"
        />
      </svg>

      {/* Floating decorative elements */}
      <div className="pointer-events-none absolute right-12 top-12 hidden lg:block opacity-60">
        <div className="relative">
          {/* Document stack */}
          <div className="absolute right-2 top-2 h-20 w-16 rotate-6 rounded-lg border border-navy-800/10 bg-white shadow-sm" />
          <div className="absolute right-1 top-1 h-20 w-16 rotate-3 rounded-lg border border-navy-800/10 bg-white shadow-sm" />
          <div className="relative h-20 w-16 rounded-lg border border-navy-800/15 bg-white p-2 shadow-md">
            <div className="h-1 w-3/4 rounded-full bg-navy-800/10" />
            <div className="mt-2 h-1 w-full rounded-full bg-navy-800/5" />
            <div className="mt-1.5 h-1 w-5/6 rounded-full bg-navy-800/5" />
            
            {/* Source-backed checkmark */}
            <div className="absolute -bottom-2 -left-2 flex items-center justify-center rounded-full bg-emerald-50 p-1 ring-1 ring-emerald-600/20">
              <CheckCircle2 className="size-3 text-emerald-600" />
            </div>
          </div>
        </div>
      </div>
      
      {/* Pen line decorative swish */}
      <svg
        className="pointer-events-none absolute -bottom-10 left-1/4 h-32 w-64 opacity-20"
        viewBox="0 0 200 100"
        fill="none"
      >
        <path
          d="M0 80 C50 80 80 20 120 20 C160 20 180 60 200 60"
          stroke="url(#goldGradient)"
          strokeWidth="2"
          strokeLinecap="round"
        />
        <defs>
          <linearGradient id="goldGradient" x1="0" y1="0" x2="200" y2="0" gradientUnits="userSpaceOnUse">
            <stop stopColor="#b7902f" stopOpacity="0" />
            <stop offset="0.5" stopColor="#b7902f" />
            <stop offset="1" stopColor="#b7902f" stopOpacity="0" />
          </linearGradient>
        </defs>
      </svg>
    </>
  );
}
