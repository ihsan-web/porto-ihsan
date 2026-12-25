const ACCENT_DOTS = {
  amber: 'bg-[#F5C842]',
  cobalt: 'bg-[#2956CC]',
  emerald: 'bg-[#1E824C]',
  rose: 'bg-[#C82E6B]',
  charcoal: 'bg-[#171717]',
}

export function SectionDivider({ number, label, accent = 'amber' }) {
  const dotColor = ACCENT_DOTS[accent] || ACCENT_DOTS.amber

  return (
    <div
      aria-hidden="true"
      className="relative py-2"
    >
      <div className="mx-auto flex max-w-5xl items-center gap-3 px-4 sm:px-6">
        <div className="h-px flex-1 border-t-2 border-dashed border-[#171717]/18" />
        <div className="inline-flex shrink-0 items-center gap-2 rounded-full border border-[#171717]/20 bg-white px-3.5 py-1 font-mono text-[10px] font-semibold uppercase tracking-widest text-[#262626] shadow-[0_2px_8px_rgba(23,23,23,0.06)]">
          <span className={`h-2 w-2 rounded-full ${dotColor}`} />
          <span className="text-[#525252]">{number}</span>
          <span className="opacity-35">/</span>
          <span className="text-[#171717]">{label}</span>
        </div>
        <div className="h-px flex-1 border-t-2 border-dashed border-[#171717]/18" />
      </div>
    </div>
  )
}
