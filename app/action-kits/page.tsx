import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { PageHero } from "@/components/PageHero";
import { ActionKitCard } from "@/components/ActionKitCard";
import { Button } from "@/components/ui/button";
import { ACTION_KITS } from "@/lib/data";

export const metadata: Metadata = {
  title: "Action Kits",
  description:
    "Ready-made civic action kits for election transparency, voter-roll maintenance, and public accountability — each with a recommended letter and source category.",
};

export default function ActionKitsPage() {
  return (
    <>
      <PageHero
        eyebrow="Action Kits"
        title="Start from a clear, source-backed civic goal"
        description="Each kit pairs a focused objective with a recommended letter type and a source category. Pick one, generate a draft, and review before sending."
      >
        <div className="flex flex-wrap gap-3">
          <Button asChild variant="gold">
            <Link href="/letter-generator">
              Open the Letter Generator <ArrowRight />
            </Link>
          </Button>
          <Button
            asChild
            variant="outline"
            className="border-parchment/30 bg-transparent text-parchment hover:bg-white/10"
          >
            <Link href="/records-request">Create a records request</Link>
          </Button>
        </div>
      </PageHero>

      <section className="container py-16">
        <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
          {ACTION_KITS.map((kit) => (
            <ActionKitCard key={kit.slug} kit={kit} detailed />
          ))}
        </div>

        <div className="mt-14 rounded-2xl border border-navy-800/10 bg-parchment/70 p-8 text-center">
          <h2 className="font-serif text-2xl font-semibold text-navy-800">
            Not sure which kit fits?
          </h2>
          <p className="mx-auto mt-2 max-w-xl text-sm text-muted-foreground">
            You can also start directly in the Letter Generator and choose any
            topic — including a custom one — with the tone that fits your intent.
          </p>
          <Button asChild className="mt-6">
            <Link href="/letter-generator">
              Start an Action <ArrowRight />
            </Link>
          </Button>
        </div>
      </section>
    </>
  );
}
