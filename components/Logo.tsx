import Link from "next/link";
import { cn } from "@/lib/utils";

// Minimal compass-star mark — abstract, civic, and not a government seal.
export function AntliaMark({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 32 32"
      className={cn("size-7 text-navy-800", className)}
      fill="none"
      aria-hidden="true"
    >
      <circle
        cx="16"
        cy="16"
        r="14.5"
        stroke="currentColor"
        strokeWidth="1.5"
        opacity="0.9"
      />
      <circle
        cx="16"
        cy="16"
        r="14.5"
        stroke="currentColor"
        strokeWidth="0.5"
        strokeDasharray="1 3"
        opacity="0.4"
      />
      <path
        d="M16 4.5 L18.4 13.6 L27.5 16 L18.4 18.4 L16 27.5 L13.6 18.4 L4.5 16 L13.6 13.6 Z"
        className="fill-gold"
      />
      <circle cx="16" cy="16" r="2.1" className="fill-constitution-700" />
    </svg>
  );
}

export function Logo({
  className,
  withText = true,
}: {
  className?: string;
  withText?: boolean;
}) {
  return (
    <Link
      href="/"
      className={cn(
        "inline-flex items-center gap-2.5 transition-opacity hover:opacity-90",
        className
      )}
    >
      <AntliaMark />
      {withText && (
        <span className="font-serif text-2xl font-bold tracking-tight text-navy-800">
          Antlia
        </span>
      )}
    </Link>
  );
}
