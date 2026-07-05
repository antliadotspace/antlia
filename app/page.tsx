import Link from "next/link";
import {
  ArrowRight,
  PenLine,
  FileSearch,
  Share2,
  ShieldCheck,
  ScrollText,
  MessageSquareText,
  Ban,
  FileCheck2,
  UserCheck,
  Star,
  Clock,
  BadgeCheck,
  Pencil,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { ActionKitCard } from "@/components/ActionKitCard";
import { Reveal } from "@/components/Reveal";
import { ACTION_KITS } from "@/lib/data";
import { cn } from "@/lib/utils";

import { HeroCivicWorkspaceGraphic } from "@/components/graphics/HeroCivicWorkspaceGraphic";
import { PatrioticBackgroundMotif } from "@/components/graphics/PatrioticBackgroundMotif";
import { ResponsibleActionGraphic } from "@/components/graphics/ResponsibleActionGraphic";
import { IndependentCardGraphic } from "@/components/graphics/IndependentCardGraphic";
import { CTABackdropGraphic } from "@/components/graphics/CTABackdropGraphic";

const TRUST_STRIP = [
  { icon: Clock, label: "Ready in minutes" },
  { icon: BadgeCheck, label: "Source-backed" },
  { icon: Pencil, label: "Fully editable" },
  { icon: ShieldCheck, label: "No private voter data" },
];

const HELP_CARDS = [
  {
    icon: PenLine,
    title: "Generate civic letters",
    body: "Create clear, respectful letters to election officials and public agencies.",
  },
  {
    icon: FileSearch,
    title: "Request public records",
    body: "Draft public-records requests for election transparency and voter-roll maintenance records.",
  },
  {
    icon: Share2,
    title: "Share source-backed action",
    body: "Turn complex issues into simple, responsible civic action.",
  },
];

const RESPONSIBLE = [
  { icon: ScrollText, label: "Source-backed templates" },
  { icon: MessageSquareText, label: "Neutral and respectful language" },
  { icon: PenLine, label: "Editable drafts" },
  { icon: Ban, label: "No private voter data" },
  { icon: FileCheck2, label: "Clear disclaimers" },
  { icon: UserCheck, label: "Citizen-first workflow" },
];

export default function HomePage() {
  return (
    <>
      {/* HERO */}
      <section className="relative overflow-hidden bg-parchment">
        <PatrioticBackgroundMotif />
        <div className="pointer-events-none absolute -left-32 top-10 size-96 rounded-full bg-navy-800/5 blur-3xl" />
        <div className="pointer-events-none absolute -right-24 bottom-0 size-96 rounded-full bg-gold/10 blur-3xl" />
        {/* Top stripe accent */}
        <div className="h-1 w-full bg-gradient-to-r from-navy-800 via-constitution-700 to-gold relative z-10" />

        <div className="container relative grid items-center gap-12 py-16 lg:grid-cols-2 lg:py-24">
          <div className="animate-fade-up">
            <div className="inline-flex items-center gap-2 rounded-full border border-navy-800/12 bg-white/70 px-3.5 py-1.5 text-xs font-medium text-navy-800 shadow-soft-sm backdrop-blur">
              <Star className="size-3.5 fill-gold text-gold" />
              The civic action layer for election integrity
            </div>

            <h1 className="mt-6 text-balance font-serif text-4xl font-bold leading-[1.06] tracking-tight text-navy-800 md:text-6xl">
              The civic action layer for{" "}
              <span className="text-gold-gradient">election integrity.</span>
            </h1>

            <p className="mt-5 max-w-xl text-lg leading-relaxed text-slate-ink text-pretty">
              Antlia helps citizens turn election-integrity concerns into clear,
              source-backed letters, public-records requests, and official
              inquiry emails.
            </p>

            <p className="mt-5 inline-flex flex-wrap items-center gap-x-2 gap-y-1 rounded-lg border border-navy-800/10 bg-white/50 px-3 py-2 text-xs font-medium text-muted-foreground backdrop-blur">
              <span className="text-navy-800">Independent project by Mr. Shiloh Marx</span>
              <span className="text-gold">·</span> Not a government website
              <span className="text-gold">·</span> Not legal advice
            </p>

            <div className="mt-8 flex flex-wrap gap-3">
              <Button asChild size="lg" variant="accent">
                <Link href="/letter-generator">
                  Start an Action <ArrowRight />
                </Link>
              </Button>
              <Button asChild size="lg" variant="outline">
                <Link href="/action-kits">Browse Action Kits</Link>
              </Button>
            </div>

            <div className="mt-8 flex flex-wrap gap-x-6 gap-y-3 border-t border-navy-800/10 pt-6">
              {TRUST_STRIP.map((item) => (
                <div
                  key={item.label}
                  className="flex items-center gap-2 text-sm font-medium text-slate-ink"
                >
                  <item.icon className="size-4 text-constitution-700" />
                  {item.label}
                </div>
              ))}
            </div>
          </div>

          <div className="animate-fade-in lg:pl-6">
            <HeroCivicWorkspaceGraphic />
          </div>
        </div>
      </section>

      {/* SECTION 1: What Antlia helps you do */}
      <section className="container py-20">
        <Reveal>
          <SectionHeading
            eyebrow="Purpose-built tools"
            title="What Antlia helps you do"
            subtitle="Three focused tools for responsible, source-backed civic participation."
          />
        </Reveal>
        <div className="mt-12 grid gap-6 md:grid-cols-3">
          {HELP_CARDS.map((c, i) => (
            <Reveal key={c.title} delay={i * 120}>
              <div className="group relative h-full overflow-hidden rounded-2xl border border-navy-800/10 bg-white p-7 shadow-soft-sm transition-all duration-300 hover:-translate-y-1.5 hover:border-navy-800/15 hover:shadow-soft-lg">
                <span className="absolute inset-x-0 top-0 h-1 origin-left scale-x-0 bg-gradient-to-r from-constitution-700 via-gold to-navy-800 transition-transform duration-500 group-hover:scale-x-100" />
                <div className="flex size-12 items-center justify-center rounded-xl bg-gradient-to-br from-navy-700 to-navy-900 text-parchment shadow-soft-sm ring-1 ring-inset ring-white/10 transition-transform duration-300 group-hover:scale-105">
                  <c.icon className="size-6" />
                </div>
                <h3 className="mt-5 font-serif text-xl font-semibold text-navy-800">
                  {c.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                  {c.body}
                </p>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      {/* SECTION 2: Action Kits */}
      <section className="border-y border-navy-800/10 bg-parchment/60">
        <div className="container py-20">
          <div className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-end">
            <SectionHeading
              eyebrow="Ready-made starting points"
              title="Action Kits"
              subtitle="Each kit pairs a clear civic goal with a recommended letter and a source category."
              align="left"
            />
            <Button asChild variant="ghost" className="shrink-0">
              <Link href="/action-kits">
                View all kits <ArrowRight />
              </Link>
            </Button>
          </div>

          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {ACTION_KITS.map((kit, i) => (
              <Reveal key={kit.slug} delay={(i % 3) * 110}>
                <ActionKitCard kit={kit} />
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 3: Built for responsible civic action */}
      <section className="container py-20">
        <div className="grid gap-16 lg:grid-cols-2 lg:items-center">
          <div className="space-y-12">
            <Reveal>
              <SectionHeading
                eyebrow="Responsibility by design"
                title="Built for responsible civic action"
                subtitle="Antlia is intentionally calm, neutral, and accountable — so your voice is taken seriously."
                align="left"
              />
            </Reveal>
            <div className="grid gap-4 sm:grid-cols-2">
              {RESPONSIBLE.map((item, i) => (
                <Reveal key={item.label} delay={(i % 2) * 90}>
                  <div className="group flex items-center gap-3 rounded-xl border border-navy-800/10 bg-white p-4 shadow-soft-sm transition-all duration-300 hover:-translate-y-0.5 hover:border-gold/40 hover:shadow-soft-md">
                    <span className="flex size-9 shrink-0 items-center justify-center rounded-lg bg-navy-50 text-navy-800 transition-colors group-hover:bg-navy-800 group-hover:text-gold-light">
                      <item.icon className="size-4.5" />
                    </span>
                    <span className="text-sm font-medium text-slate-ink">
                      {item.label}
                    </span>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
          
          <Reveal className="lg:pl-8">
            <ResponsibleActionGraphic />
          </Reveal>
        </div>
      </section>

      {/* SECTION 4: Independent, not official */}
      <section className="container pb-20">
        <Reveal>
          <div className="grain relative overflow-hidden rounded-3xl border border-white/10 bg-gradient-to-br from-navy-800 via-navy-900 to-navy-950 px-8 py-16 text-center text-parchment shadow-soft-lg md:px-16">
            <IndependentCardGraphic />
            
            <div className="relative mx-auto max-w-3xl z-10">
              <div className="mx-auto flex size-14 items-center justify-center rounded-2xl border border-gold/40 bg-white/5 shadow-gold-glow backdrop-blur">
                <ShieldCheck className="size-7 text-gold-light" />
              </div>
              <p className="eyebrow mt-6 justify-center text-gold-light [&::before]:hidden">
                Independent, not official
              </p>
              <p className="mt-4 text-balance font-serif text-2xl font-medium leading-snug md:text-3xl">
                Antlia is an independent civic technology project by Mr. Shiloh
                Marx. It is not an official government website and is not
                affiliated with any election office, county, state, or federal
                agency.
              </p>
              <div className="mx-auto mt-8 h-px w-40 gold-rule" />
              <Button asChild variant="gold" className="mt-8">
                <Link href="/disclaimer">Read the full disclaimer</Link>
              </Button>
            </div>
          </div>
        </Reveal>
      </section>

      {/* SECTION 5: CTA */}
      <section className="container pb-24">
        <Reveal>
          <div className="relative overflow-hidden rounded-3xl border border-navy-800/10 bg-gradient-to-br from-parchment via-white to-parchment px-8 py-16 text-center shadow-soft-md md:px-16">
            <CTABackdropGraphic />
            <div className="relative z-10">
              <div className="mx-auto h-1 w-24 rounded-full bg-gradient-to-r from-navy-800 via-constitution-700 to-gold" />
              <h2 className="mt-6 text-balance font-serif text-3xl font-bold text-navy-800 md:text-4xl">
                Ready to take source-backed action?
              </h2>
              <p className="mx-auto mt-3 max-w-xl text-muted-foreground text-pretty">
                Draft a respectful letter or a public-records request in minutes
                — then review, edit, and send on your own terms.
              </p>
              <div className="mt-8 flex flex-wrap justify-center gap-3">
                <Button asChild size="lg">
                  <Link href="/letter-generator">
                    Generate a Letter <ArrowRight />
                  </Link>
                </Button>
                <Button asChild size="lg" variant="accent">
                  <Link href="/records-request">Create a Records Request</Link>
                </Button>
              </div>
            </div>
          </div>
        </Reveal>
      </section>
    </>
  );
}

function SectionHeading({
  eyebrow,
  title,
  subtitle,
  align = "center",
}: {
  eyebrow: string;
  title: string;
  subtitle?: string;
  align?: "center" | "left";
}) {
  return (
    <div
      className={
        align === "center" ? "mx-auto max-w-2xl text-center" : "max-w-2xl"
      }
    >
      <p
        className={cn(
          "eyebrow text-constitution-700",
          align === "center" && "justify-center [&::before]:hidden"
        )}
      >
        {eyebrow}
      </p>
      <h2 className="mt-3 font-serif text-3xl font-bold tracking-tight text-navy-800 md:text-[2.6rem] md:leading-[1.1]">
        {title}
      </h2>
      {subtitle && (
        <p className="mt-3 text-base leading-relaxed text-muted-foreground text-pretty">
          {subtitle}
        </p>
      )}
    </div>
  );
}
