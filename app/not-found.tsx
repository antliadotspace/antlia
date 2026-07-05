import Link from "next/link";
import { Compass, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function NotFound() {
  return (
    <section className="container flex min-h-[60vh] flex-col items-center justify-center py-20 text-center">
      <div className="flex size-16 items-center justify-center rounded-2xl bg-navy-50 text-navy-800">
        <Compass className="size-8" />
      </div>
      <p className="mt-6 font-serif text-6xl font-bold text-navy-800">404</p>
      <h1 className="mt-2 font-serif text-2xl font-semibold text-navy-800">
        This page took a detour
      </h1>
      <p className="mt-2 max-w-md text-muted-foreground">
        The page you’re looking for isn’t here. Head back to Antlia and take
        your next source-backed civic action.
      </p>
      <div className="mt-8 flex flex-wrap justify-center gap-3">
        <Button asChild>
          <Link href="/">
            Return home <ArrowRight />
          </Link>
        </Button>
        <Button asChild variant="outline">
          <Link href="/action-kits">Browse Action Kits</Link>
        </Button>
      </div>
    </section>
  );
}
