export function Logo({ className = '' }: { className?: string }) {
  return (
    <div className={`flex items-center gap-2 ${className}`} aria-label="Accrue Flow">
      <span className="relative inline-flex h-6 w-6 items-center justify-center">
        <span className="absolute inset-0 rounded-full bg-gradient-to-br from-sky-300/80 to-sky-500/40 blur-[2px]" />
        <span className="relative h-4 w-4 rounded-full bg-sky-300 shadow-inner shadow-black/50" />
      </span>
      <span className="text-sm tracking-[0.2em] uppercase text-base-200">ACCRUE FLOW</span>
    </div>
  );
}
