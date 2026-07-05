"use client";

import * as React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X, ArrowRight } from "lucide-react";
import { Logo } from "@/components/Logo";
import { DisclaimerBanner } from "@/components/DisclaimerBanner";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

const NAV = [
  { href: "/action-kits", label: "Action Kits" },
  { href: "/letter-generator", label: "Letter Generator" },
  { href: "/records-request", label: "Records Request" },
  { href: "/sources", label: "Sources" },
  { href: "/about", label: "About" },
];

export function Header() {
  const pathname = usePathname();
  const [open, setOpen] = React.useState(false);
  const [scrolled, setScrolled] = React.useState(false);

  React.useEffect(() => {
    setOpen(false);
  }, [pathname]);

  React.useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header className="sticky top-0 z-50">
      <DisclaimerBanner />
      <div
        className={cn(
          "border-b transition-all duration-300 supports-[backdrop-filter]:bg-parchment/70",
          scrolled
            ? "border-navy-800/10 bg-parchment/90 shadow-soft-sm backdrop-blur-md"
            : "border-transparent bg-parchment/80 backdrop-blur"
        )}
      >
        <div
          className={cn(
            "container flex items-center justify-between gap-4 transition-all duration-300",
            scrolled ? "h-14" : "h-16"
          )}
        >
          <Logo />

          <nav className="hidden items-center gap-0.5 lg:flex">
            {NAV.map((item) => {
              const active =
                pathname === item.href || pathname.startsWith(item.href + "/");
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={cn(
                    "relative rounded-md px-3 py-2 text-sm font-medium transition-colors",
                    active
                      ? "text-navy-800"
                      : "text-slate-ink hover:text-navy-800"
                  )}
                >
                  {item.label}
                  <span
                    className={cn(
                      "absolute inset-x-3 -bottom-px h-0.5 rounded-full bg-gradient-to-r from-gold to-gold-light transition-all duration-300",
                      active
                        ? "opacity-100"
                        : "opacity-0 scale-x-50"
                    )}
                  />
                </Link>
              );
            })}
          </nav>

          <div className="flex items-center gap-2">
            <Button asChild variant="accent" size="sm" className="hidden sm:inline-flex">
              <Link href="/letter-generator">
                Start an Action <ArrowRight />
              </Link>
            </Button>
            <button
              type="button"
              aria-label="Toggle menu"
              onClick={() => setOpen((o) => !o)}
              className="inline-flex size-10 items-center justify-center rounded-md text-navy-800 hover:bg-navy-50 lg:hidden"
            >
              {open ? <X className="size-5" /> : <Menu className="size-5" />}
            </button>
          </div>
        </div>

        {open && (
          <div className="border-t border-navy-800/10 bg-parchment lg:hidden">
            <nav className="container flex flex-col gap-1 py-3">
              {NAV.map((item) => {
                const active =
                  pathname === item.href ||
                  pathname.startsWith(item.href + "/");
                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    className={cn(
                      "rounded-md px-3 py-2.5 text-sm font-medium text-slate-ink hover:bg-navy-50",
                      active && "bg-navy-50 text-navy-800"
                    )}
                  >
                    {item.label}
                  </Link>
                );
              })}
              <Button asChild variant="accent" className="mt-2 sm:hidden">
                <Link href="/letter-generator">
                  Start an Action <ArrowRight />
                </Link>
              </Button>
            </nav>
          </div>
        )}
      </div>
    </header>
  );
}
