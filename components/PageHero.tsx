import { cn } from "@/lib/utils";

export function PageHero({
  eyebrow,
  title,
  description,
  children,
  className,
}: {
  eyebrow?: string;
  title: string;
  description?: string;
  children?: React.ReactNode;
  className?: string;
}) {
  return (
    <section
      className={cn(
        "grain relative overflow-hidden border-b border-white/10 bg-gradient-to-br from-navy-800 via-navy-900 to-navy-950 text-parchment",
        className
      )}
    >
      <div className="pointer-events-none absolute inset-0 bg-stars-gold opacity-25" />
      <div className="pointer-events-none absolute inset-0 bg-flaglines opacity-40" />
      <div className="pointer-events-none absolute -right-24 -top-24 size-72 rounded-full bg-gold/10 blur-3xl" />
      <div className="pointer-events-none absolute -bottom-32 left-1/4 size-72 rounded-full bg-constitution-700/10 blur-3xl" />
      {/* Top tri-color hairline */}
      <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-gold/60 to-transparent" />

      <div className="container relative py-16 md:py-20">
        {eyebrow && (
          <p className="eyebrow mb-4 animate-fade-up text-gold-light">
            {eyebrow}
          </p>
        )}
        <h1 className="max-w-3xl animate-fade-up text-balance text-3xl font-bold leading-[1.08] md:text-5xl">
          {title}
        </h1>
        {description && (
          <p className="mt-4 max-w-2xl animate-fade-up text-base leading-relaxed text-parchment/75 text-pretty md:text-lg">
            {description}
          </p>
        )}
        {children && <div className="mt-8 animate-fade-up">{children}</div>}
      </div>
    </section>
  );
}
