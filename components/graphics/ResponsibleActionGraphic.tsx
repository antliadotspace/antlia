import { FileText, Search, ShieldCheck, Send, CheckCircle2, ArrowRight } from "lucide-react";

export function ResponsibleActionGraphic() {
  return (
    <div className="relative mx-auto w-full max-w-lg lg:max-w-none">
      {/* Background Decor */}
      <div className="absolute inset-0 rounded-[2rem] bg-gradient-to-tr from-navy-800/5 to-transparent" />
      <div className="absolute -inset-8 -z-10 rounded-full bg-constitution-700/5 blur-3xl" />
      <div className="absolute -right-12 top-12 -z-10 size-64 rounded-full bg-gold/10 blur-3xl" />

      <div className="relative p-6 md:p-8">
        <div className="flex flex-col items-center justify-center gap-6 md:flex-row md:items-stretch">
          
          {/* Step 1: Draft */}
          <div className="relative z-10 w-full flex-1 rounded-2xl border border-navy-800/10 bg-white p-5 shadow-soft-md transition-transform hover:-translate-y-1">
            <div className="mb-4 flex size-10 items-center justify-center rounded-xl bg-navy-50 text-navy-800 ring-1 ring-inset ring-navy-800/10">
              <FileText className="size-5" />
            </div>
            <h4 className="font-serif text-sm font-bold text-navy-800">Clear Draft</h4>
            <div className="mt-3 space-y-1.5">
              <div className="h-2 w-full rounded-full bg-slate-100" />
              <div className="h-2 w-4/5 rounded-full bg-slate-100" />
              <div className="h-2 w-2/3 rounded-full bg-slate-100" />
            </div>
          </div>

          {/* Connector */}
          <div className="hidden items-center justify-center text-navy-800/20 md:flex">
            <ArrowRight className="size-6" />
          </div>
          <div className="flex h-6 w-px bg-navy-800/20 md:hidden" />

          {/* Step 2: Source Review */}
          <div className="relative z-20 w-full flex-1 rounded-2xl border border-gold/30 bg-[#fbf9f6] p-5 shadow-soft-lg shadow-gold/10 ring-1 ring-white transition-transform hover:-translate-y-1">
            <div className="absolute -right-3 -top-3 flex items-center gap-1.5 rounded-full border border-emerald-600/20 bg-emerald-50 px-2 py-1 shadow-sm">
              <CheckCircle2 className="size-3.5 text-emerald-600" />
              <span className="text-[10px] font-bold uppercase tracking-wider text-emerald-700">Verified</span>
            </div>
            <div className="mb-4 flex size-10 items-center justify-center rounded-xl bg-gold-soft/30 text-[#8a6d1f] ring-1 ring-inset ring-gold/40">
              <Search className="size-5" />
            </div>
            <h4 className="font-serif text-sm font-bold text-navy-800">Source Backed</h4>
            <div className="mt-3 space-y-2">
              <div className="flex items-center gap-2">
                <div className="size-1.5 rounded-full bg-gold" />
                <div className="h-2 flex-1 rounded-full bg-slate-200" />
              </div>
              <div className="flex items-center gap-2">
                <div className="size-1.5 rounded-full bg-gold" />
                <div className="h-2 w-3/4 rounded-full bg-slate-200" />
              </div>
            </div>
          </div>

          {/* Connector */}
          <div className="hidden items-center justify-center text-navy-800/20 md:flex">
            <ArrowRight className="size-6" />
          </div>
          <div className="flex h-6 w-px bg-navy-800/20 md:hidden" />

          {/* Step 3: Send */}
          <div className="relative z-10 w-full flex-1 rounded-2xl border border-navy-800/10 bg-white p-5 shadow-soft-md transition-transform hover:-translate-y-1">
            <div className="mb-4 flex size-10 items-center justify-center rounded-xl bg-navy-800 text-parchment shadow-inner">
              <Send className="size-4 -ml-0.5" />
            </div>
            <h4 className="font-serif text-sm font-bold text-navy-800">Ready to Send</h4>
            <div className="mt-4 flex items-center justify-between rounded-lg bg-slate-50 px-2.5 py-1.5 border border-slate-100">
              <span className="text-[10px] font-medium text-slate-500">To: Local Office</span>
            </div>
          </div>

        </div>

        {/* Floating Trust Banner */}
        <div className="absolute -bottom-5 left-1/2 flex w-max -translate-x-1/2 items-center gap-2 rounded-full border border-navy-800/15 bg-white px-4 py-2 shadow-soft-lg">
          <ShieldCheck className="size-4 text-constitution-700" />
          <span className="text-xs font-semibold text-navy-800">Zero private voter data required</span>
        </div>
      </div>
    </div>
  );
}
