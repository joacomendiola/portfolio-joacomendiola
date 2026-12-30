export function WindowBar() {
  return (
    <header className="flex items-center justify-between gap-4 border-b border-white/10 bg-window px-4 py-3">
      <div className="flex items-center gap-2" aria-hidden="true">
        <span className="h-3 w-3 rounded-full bg-[#FF5F57]" />
        <span className="h-3 w-3 rounded-full bg-[#FEBC2E]" />
        <span className="h-3 w-3 rounded-full bg-[#28C840]" />
      </div>

      <div className="flex items-center gap-3">
        <span className="font-mono text-[11px] tracking-[0.18em] text-white/45">9410</span>
        <span className="h-2.5 w-2.5 rounded-full bg-electric/90" aria-hidden="true" />
      </div>
    </header>
  )
}
