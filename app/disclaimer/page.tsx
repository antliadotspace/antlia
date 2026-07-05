import type { Metadata } from "next";
import Link from "next/link";
import {
  Landmark,
  Scale,
  ShieldOff,
  UserCheck,
  FileSearch,
  ArrowRight,
} from "lucide-react";
import { PageHero } from "@/components/PageHero";
import { Button } from "@/components/ui/button";

export const metadata: Metadata = {
  title: "Disclaimer",
  description:
    "Antlia is an independent civic technology project. It is not a government website, does not provide legal advice, and does not endorse unsupported accusations.",
};

const ITEMS = [
  {
    icon: Landmark,
    title: "Not a government website",
    body: "Antlia is an independent civic technology project and is not affiliated with any government agency, election office, political committee, or public authority.",
  },
  {
    icon: Scale,
    title: "Not legal advice",
    body: "Antlia does not provide legal advice. Generated letters and public-records requests are drafts only and should be reviewed before use.",
  },
  {
    icon: ShieldOff,
    title: "No private voter data",
    body: "Antlia is designed for public-records and civic-action workflows. It must not be used to publish private voter information.",
  },
  {
    icon: UserCheck,
    title: "User responsibility",
    body: "Users are responsible for the accuracy, legality, tone, and use of any content they generate or send.",
  },
  {
    icon: FileSearch,
    title: "No allegations without sources",
    body: "Antlia encourages source-backed civic engagement and does not endorse unsupported accusations against individuals, agencies, or counties.",
  },
];

export default function DisclaimerPage() {
  return (
    <>
      <PageHero
        eyebrow="Disclaimer"
        title="Please read this before you use Antlia"
        description="Antlia is built for responsible, source-backed civic action. These points explain what Antlia is, what it is not, and your responsibilities as a user."
      />

      <section className="container py-16">
        <div className="mx-auto max-w-3xl space-y-5">
          {ITEMS.map((item, i) => (
            <div
              key={item.title}
              className="flex gap-5 rounded-2xl border border-navy-800/10 bg-white p-6 shadow-sm"
            >
              <div className="flex flex-col items-center">
                <span className="flex size-11 shrink-0 items-center justify-center rounded-xl bg-navy-800 text-parchment">
                  <item.icon className="size-5" />
                </span>
                {i < ITEMS.length - 1 && (
                  <span className="mt-2 w-px flex-1 bg-navy-800/10" />
                )}
              </div>
              <div>
                <div className="flex items-baseline gap-2">
                  <span className="font-serif text-sm font-bold text-constitution-700">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <h2 className="font-serif text-xl font-semibold text-navy-800">
                    {item.title}
                  </h2>
                </div>
                <p className="mt-2 leading-relaxed text-slate-ink">
                  {item.body}
                </p>
              </div>
            </div>
          ))}

          <div className="rounded-2xl border border-gold/30 bg-gold-soft/20 p-7 text-center">
            <p className="text-balance leading-relaxed text-slate-ink">
              Antlia is an independent civic technology project. It is not an
              official government website and is not affiliated with any federal,
              state, county, or election office.
            </p>
            <p className="mt-3 text-sm text-muted-foreground">
              An independent civic technology side project by Mr. Shiloh Marx.
            </p>
            <Button asChild className="mt-6">
              <Link href="/letter-generator">
                Start an Action <ArrowRight />
              </Link>
            </Button>
          </div>
        </div>
      </section>
    </>
  );
}
