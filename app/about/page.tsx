import type { Metadata } from "next";
import Link from "next/link";
import {
  ShieldCheck,
  Eye,
  Scale,
  UserX,
  FileCheck2,
  Gavel,
  ArrowRight,
  Compass,
} from "lucide-react";
import { PageHero } from "@/components/PageHero";
import { Button } from "@/components/ui/button";
import { AntliaMark } from "@/components/Logo";

export const metadata: Metadata = {
  title: "About Antlia",
  description:
    "Antlia is an independent civic technology side project by Mr. Shiloh Marx, designed to help citizens turn election-integrity concerns into respectful, source-backed civic action.",
};

const RESPONSIBLE_USE = [
  { icon: FileCheck2, text: "Review all drafts before sending" },
  { icon: Eye, text: "Stay respectful" },
  { icon: UserX, text: "Do not harass officials" },
  { icon: ShieldCheck, text: "Do not share private voter data" },
  { icon: Scale, text: "Verify all claims before publishing" },
  { icon: Gavel, text: "Follow local law" },
];

export default function AboutPage() {
  return (
    <>
      <PageHero
        eyebrow="About"
        title="About Antlia"
        description="Antlia is an independent civic technology side project by Mr. Shiloh Marx. The project is designed to help citizens turn election-integrity concerns into clear, respectful, source-backed civic action."
      />

      <section className="container py-16">
        <div className="grid gap-12 lg:grid-cols-[minmax(0,1fr)_320px]">
          <div className="space-y-12">
            {/* Independence statement */}
            <div className="rounded-2xl border border-gold/30 bg-gold-soft/20 p-7">
              <div className="flex items-center gap-3">
                <ShieldCheck className="size-6 text-[#8a6d1f]" />
                <h2 className="font-serif text-xl font-semibold text-navy-800">
                  Independent, not official
                </h2>
              </div>
              <p className="mt-3 leading-relaxed text-slate-ink">
                Antlia is not an official government website. It is not
                affiliated with any federal, state, county, or election office.
                It does not imply government endorsement of any kind.
              </p>
            </div>

            {/* Why Antlia exists */}
            <div>
              <h2 className="font-serif text-2xl font-bold text-navy-800">
                Why Antlia exists
              </h2>
              <div className="mt-3 h-1 w-16 rounded-full bg-gradient-to-r from-navy-800 to-gold" />
              <p className="mt-5 text-lg leading-relaxed text-slate-ink">
                Election transparency should be easier to understand and easier
                to act on. Antlia gives citizens simple tools to draft letters,
                request public records, and organize civic action responsibly.
              </p>
              <p className="mt-4 leading-relaxed text-muted-foreground">
                The goal is not to make accusations. It is to make constructive,
                source-backed participation accessible — so a concerned citizen
                can ask a clear question, request a public record, or share a
                responsible message without guesswork.
              </p>
            </div>

            {/* Responsible use */}
            <div>
              <h2 className="font-serif text-2xl font-bold text-navy-800">
                Responsible use
              </h2>
              <div className="mt-3 h-1 w-16 rounded-full bg-gradient-to-r from-navy-800 to-gold" />
              <div className="mt-6 grid gap-4 sm:grid-cols-2">
                {RESPONSIBLE_USE.map((item) => (
                  <div
                    key={item.text}
                    className="flex items-center gap-3 rounded-xl border border-navy-800/10 bg-white p-4 shadow-sm"
                  >
                    <span className="flex size-9 shrink-0 items-center justify-center rounded-lg bg-navy-50 text-navy-800">
                      <item.icon className="size-4.5" />
                    </span>
                    <span className="text-sm font-medium text-slate-ink">
                      {item.text}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Sidebar */}
          <aside className="space-y-6 lg:sticky lg:top-28 lg:h-fit">
            <div className="rounded-2xl border border-navy-800/10 bg-navy-900 p-7 text-parchment">
              <div className="flex size-12 items-center justify-center rounded-xl bg-white/5 ring-1 ring-gold/30">
                <Compass className="size-6 text-gold-light" />
              </div>
              <h3 className="mt-4 font-serif text-lg font-semibold">
                About Shiloh Marx
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-parchment/75">
                Antlia is an independent civic technology side project created
                by Mr. Shiloh Marx. It reflects a belief that responsible,
                source-backed civic participation should be accessible to every
                citizen.
              </p>
              <a
                href="https://x.com/ShilohMarxfmnr"
                target="_blank"
                rel="noopener noreferrer"
                className="mt-4 inline-flex items-center gap-2 rounded-lg border border-white/15 bg-white/5 px-3.5 py-2 text-sm font-medium text-parchment transition-colors hover:border-gold/40 hover:bg-white/10"
              >
                <XIcon className="size-4 text-gold-light" />
                Follow Mr. Shiloh Marx on X
              </a>
              <p className="mt-3 text-xs text-parchment/50">
                An independent civic technology side project by Mr. Shiloh Marx.
              </p>
            </div>

            <div className="rounded-2xl border border-navy-800/10 bg-white p-6 shadow-sm">
              <div className="mb-3 flex items-center gap-2">
                <AntliaMark className="size-6" />
                <span className="font-serif text-lg font-semibold text-navy-800">
                  Antlia
                </span>
              </div>
              <p className="text-sm text-muted-foreground">
                “The civic action layer for election integrity.” Turn concern
                into source-backed action.
              </p>
              <div className="mt-5 flex flex-col gap-2">
                <Button asChild size="sm">
                  <Link href="/letter-generator">
                    Start an Action <ArrowRight />
                  </Link>
                </Button>
                <Button asChild size="sm" variant="outline">
                  <Link href="/disclaimer">Read the disclaimer</Link>
                </Button>
              </div>
            </div>
          </aside>
        </div>
      </section>
    </>
  );
}

function XIcon({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      className={className}
      fill="currentColor"
      aria-hidden="true"
    >
      <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231 5.45-6.231Zm-1.161 17.52h1.833L7.084 4.126H5.117L17.083 19.77Z" />
    </svg>
  );
}
