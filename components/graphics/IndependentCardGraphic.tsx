export function IndependentCardGraphic() {
  return (
    <>
      <div className="pointer-events-none absolute inset-0 bg-stars-gold opacity-20" />
      <div className="pointer-events-none absolute inset-0 bg-flaglines opacity-40 mix-blend-overlay" />
      
      {/* Soft radial glow */}
      <div className="pointer-events-none absolute -right-16 -top-16 size-64 rounded-full bg-gold/15 blur-[80px]" />
      <div className="pointer-events-none absolute -bottom-20 -left-16 size-64 rounded-full bg-constitution-700/20 blur-[80px]" />

      {/* Abstract shield outline behind content */}
      <svg
        className="pointer-events-none absolute left-1/2 top-1/2 h-full w-auto max-w-none -translate-x-1/2 -translate-y-1/2 opacity-[0.03]"
        viewBox="0 0 200 240"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
      >
        <path
          d="M100 10 L190 40 L190 120 C190 180 140 220 100 230 C60 220 10 180 10 120 L10 40 Z"
          stroke="#b7902f"
          strokeWidth="6"
        />
        <path
          d="M100 20 L170 45 L170 115 C170 165 130 200 100 210 C70 200 30 165 30 115 L30 45 Z"
          stroke="#b7902f"
          strokeWidth="2"
        />
      </svg>
      
      {/* Fine gold border glow effect on the container edges */}
      <div className="pointer-events-none absolute inset-0 rounded-3xl ring-1 ring-inset ring-gold/20 shadow-[inset_0_0_40px_rgba(183,144,47,0.05)]" />
    </>
  );
}
