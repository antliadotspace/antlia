import Link from "next/link";
import { AntliaMark } from "@/components/Logo";

const COLUMNS = [
  {
    heading: "Tools",
    links: [
      { href: "/letter-generator", label: "Letter Generator" },
      { href: "/records-request", label: "Records Request" },
      { href: "/action-kits", label: "Action Kits" },
    ],
  },
  {
    heading: "Resources",
    links: [
      { href: "/sources", label: "Source Library" },
      { href: "/about", label: "About Antlia" },
      { href: "/about", label: "About Shiloh Marx" },
    ],
  },
  {
    heading: "Disclaimer",
    links: [
      { href: "/disclaimer", label: "Full Disclaimer" },
      { href: "/disclaimer", label: "Not a Government Site" },
      { href: "/disclaimer", label: "Not Legal Advice" },
    ],
  },
];

export function Footer() {
  return (
    <footer className="grain relative mt-24 overflow-hidden border-t border-white/10 bg-gradient-to-b from-navy-900 to-navy-950 text-parchment">
      <div className="absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-navy-800 via-constitution-700 to-gold" />
      <div className="pointer-events-none absolute inset-0 bg-stars-gold opacity-[0.08]" />
      
      {/* Subtle map line art */}
      <svg
        className="pointer-events-none absolute -bottom-24 left-1/2 h-[500px] w-auto max-w-none -translate-x-1/2 opacity-[0.03]"
        viewBox="0 0 1000 600"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
      >
        <path
          d="M100 250 C150 150 250 120 400 130 C550 140 650 100 800 120 C950 140 980 250 920 350 C860 450 750 500 650 550 C550 600 450 500 350 480 C250 460 150 480 100 400 C50 320 50 350 100 250 Z"
          stroke="#f7f3ea"
          strokeWidth="2"
          strokeDasharray="10 10"
        />
      </svg>

      <div className="container relative py-16">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-4">
          <div className="space-y-4">
            <Link href="/" className="inline-flex items-center gap-2.5">
              <AntliaMark className="size-7 text-parchment" />
              <span className="font-serif text-2xl font-bold tracking-tight text-parchment">
                Antlia
              </span>
            </Link>
            <p className="max-w-xs text-sm leading-relaxed text-parchment/70">
              The civic action layer for election integrity. Turn concern into
              source-backed action.
            </p>
            <p className="text-xs text-parchment/50">
              An independent civic technology side project by Mr. Shiloh Marx.
            </p>
          </div>

          {COLUMNS.map((col) => (
            <div key={col.heading}>
              <h4 className="mb-4 font-serif text-sm font-semibold uppercase tracking-widest text-gold-light">
                {col.heading}
              </h4>
              <ul className="space-y-2.5">
                {col.links.map((link, i) => (
                  <li key={`${col.heading}-${i}`}>
                    <Link
                      href={link.href}
                      className="text-sm text-parchment/70 transition-colors hover:text-parchment"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-12 h-px w-full gold-rule" />

        <div className="mt-8 space-y-3">
          <p className="text-xs leading-relaxed text-parchment/60">
            Antlia is an independent civic technology project. It is not an
            official government website and is not affiliated with any federal,
            state, county, or election office.
          </p>
          <p className="text-xs text-parchment/50">
            Independent civic technology project by Mr. Shiloh Marx. Not a
            government website. Not legal advice. © {new Date().getFullYear()}{" "}
            Antlia.
          </p>
        </div>
      </div>
    </footer>
  );
}
