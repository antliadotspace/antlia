import {
  FileText,
  CheckCircle2,
  ShieldCheck,
  Send,
  ListChecks,
  Sparkles,
  Search,
  BookOpen,
} from "lucide-react";

export function HeroCivicWorkspaceGraphic() {
  return (
    <div className="relative w-full max-w-lg mx-auto lg:max-w-none">
      {/* Glow Behind */}
      <div className="absolute -inset-4 rounded-[2rem] bg-gradient-to-tr from-navy-800/5 via-transparent to-gold/10 blur-3xl" />

      {/* Floating mini-cards (Animated) */}
      <div className="absolute -left-6 top-16 z-20 animate-float-slow rounded-xl border border-emerald-600/20 bg-white/95 px-3 py-2 shadow-soft-lg backdrop-blur">
        <div className="flex items-center gap-2">
          <CheckCircle2 className="size-4 text-emerald-600" />
          <span className="text-xs font-semibold text-emerald-800">Letter generated</span>
        </div>
      </div>
      
      <div className="absolute -right-4 top-1/4 z-20 animate-float rounded-xl border border-gold/30 bg-white/95 px-3 py-2 shadow-soft-lg backdrop-blur" style={{ animationDelay: "1s" }}>
        <div className="flex items-center gap-2">
          <BookOpen className="size-4 text-gold" />
          <span className="text-xs font-semibold text-navy-800">Sources attached</span>
        </div>
      </div>

      <div className="absolute -left-2 bottom-1/3 z-20 animate-float-slow rounded-xl border border-constitution-700/20 bg-white/95 px-3 py-2 shadow-soft-lg backdrop-blur" style={{ animationDelay: "2.5s" }}>
        <div className="flex items-center gap-2">
          <Search className="size-4 text-constitution-700" />
          <span className="text-xs font-semibold text-constitution-800">Public records request</span>
        </div>
      </div>

      <div className="absolute -right-8 bottom-16 z-20 animate-float rounded-xl border border-navy-800/15 bg-navy-800 px-4 py-2 shadow-soft-lg backdrop-blur" style={{ animationDelay: "1.5s" }}>
        <div className="flex items-center gap-2">
          <Send className="size-4 text-white" />
          <span className="text-xs font-semibold text-white">Ready to send</span>
        </div>
      </div>

      {/* Main Workspace Card */}
      <div className="relative z-10 overflow-hidden rounded-2xl border border-navy-800/15 bg-[#fbf9f6] shadow-2xl ring-1 ring-black/5">
        {/* Background Map & Stars inside the card */}
        <div className="pointer-events-none absolute inset-0 bg-stars opacity-40" />
        <svg
          className="pointer-events-none absolute -right-16 -top-16 h-64 w-96 opacity-[0.03]"
          viewBox="0 0 240 140"
          fill="none"
          aria-hidden="true"
        >
          <path
            d="M12 60 C30 40 60 44 78 54 C96 40 120 44 138 40 C160 36 190 44 212 34 C226 46 224 70 210 82 C196 96 170 88 150 96 C130 104 110 96 90 100 C66 106 40 100 24 88 C10 78 6 70 12 60 Z"
            className="fill-navy-800"
          />
        </svg>

        {/* Browser Chrome */}
        <div className="relative flex items-center justify-between border-b border-navy-800/10 bg-white/50 px-4 py-3 backdrop-blur-md">
          <div className="flex items-center gap-2">
            <span className="size-2.5 rounded-full bg-constitution-700/80" />
            <span className="size-2.5 rounded-full bg-gold/80" />
            <span className="size-2.5 rounded-full bg-navy-800/40" />
          </div>
          <div className="flex items-center gap-1.5 text-xs font-semibold text-navy-800/70">
            <ShieldCheck className="size-3.5 text-navy-800" />
            Antlia Action Workspace
          </div>
          <div className="w-8" /> {/* Spacer for balance */}
        </div>

        <div className="relative grid gap-4 p-5 md:p-6">
          {/* Header Action Card */}
          <div className="flex items-center justify-between rounded-xl border border-navy-800/10 bg-white p-4 shadow-sm">
            <div className="flex items-center gap-3">
              <div className="flex size-10 items-center justify-center rounded-lg bg-navy-800 text-parchment shadow-inner">
                <ListChecks className="size-5" />
              </div>
              <div>
                <h3 className="font-serif text-sm font-bold text-navy-800">Clean Voter Rolls</h3>
                <p className="text-xs text-muted-foreground">Civic Inquiry Draft</p>
              </div>
            </div>
            <div className="inline-flex items-center gap-1.5 rounded-full border border-gold/30 bg-gold-soft/20 px-2.5 py-1 text-[11px] font-semibold text-[#8a6d1f]">
              <Sparkles className="size-3" />
              Source-backed
            </div>
          </div>

          {/* Editor Area */}
          <div className="flex flex-col gap-4 md:flex-row">
            {/* Letter Preview */}
            <div className="flex-1 rounded-xl border border-navy-800/10 bg-white p-5 shadow-sm">
              <div className="mb-4 flex items-center gap-2 border-b border-navy-800/5 pb-3">
                <FileText className="size-4 text-navy-800/60" />
                <span className="text-xs font-semibold uppercase tracking-wider text-navy-800/50">Draft Preview</span>
              </div>
              <div className="space-y-3">
                <div className="h-2.5 w-1/3 rounded-full bg-navy-800/10" />
                <div className="h-2.5 w-1/4 rounded-full bg-navy-800/10" />
                <div className="mt-6 h-2 w-full rounded-full bg-navy-800/5" />
                <div className="h-2 w-[95%] rounded-full bg-navy-800/5" />
                <div className="h-2 w-[90%] rounded-full bg-navy-800/5" />
                <div className="h-2 w-full rounded-full bg-navy-800/5" />
                <div className="h-2 w-3/4 rounded-full bg-navy-800/5" />
                
                <div className="mt-6 flex gap-2">
                  <div className="h-2 w-16 rounded-full bg-navy-800/10" />
                  <div className="h-2 w-24 rounded-full bg-navy-800/10" />
                </div>
              </div>
            </div>

            {/* Sidebar Cards */}
            <div className="flex w-full flex-col gap-4 md:w-48">
              {/* Route Line Element */}
              <div className="relative rounded-xl border border-navy-800/10 bg-white p-4 shadow-sm">
                <div className="absolute -left-1.5 top-5 size-3 rounded-full border-2 border-white bg-constitution-700 shadow-sm" />
                <p className="text-[11px] font-semibold uppercase tracking-wider text-constitution-700">Next Step</p>
                <p className="mt-1 text-sm font-medium text-navy-800">Public Records</p>
                <div className="mt-2 h-1.5 w-full rounded-full bg-constitution-50" />
              </div>

              {/* Verified Sources */}
              <div className="flex-1 rounded-xl border border-navy-800/10 bg-white p-4 shadow-sm">
                <p className="text-[11px] font-semibold uppercase tracking-wider text-navy-800/60">Verified Sources</p>
                <div className="mt-3 space-y-2">
                  <div className="flex items-center gap-2 rounded border border-slate-100 bg-slate-50 p-1.5">
                    <div className="size-5 rounded bg-white shadow-sm ring-1 ring-black/5" />
                    <div className="h-1.5 flex-1 rounded-full bg-slate-200" />
                  </div>
                  <div className="flex items-center gap-2 rounded border border-slate-100 bg-slate-50 p-1.5">
                    <div className="size-5 rounded bg-white shadow-sm ring-1 ring-black/5" />
                    <div className="h-1.5 w-1/2 rounded-full bg-slate-200" />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
