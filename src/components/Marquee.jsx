const WORDS = [
  'New Home Construction', 'Remodeling', 'Commercial Build-Outs', 'Additions',
  'General Contracting', 'Renovations', 'Concrete & Flatwork', 'Interior & Exterior',
]

export default function Marquee() {
  const row = [...WORDS, ...WORDS]
  return (
    <div className="relative bg-ink-800 border-y border-white/10 py-4 overflow-hidden">
      <div className="absolute inset-y-0 left-0 w-24 bg-gradient-to-r from-ink-800 to-transparent z-10" />
      <div className="absolute inset-y-0 right-0 w-24 bg-gradient-to-l from-ink-800 to-transparent z-10" />
      <div className="flex whitespace-nowrap will-change-transform animate-[marquee_38s_linear_infinite]">
        {row.map((w, i) => (
          <span key={i} className="flex items-center head text-sm uppercase tracking-[0.2em] text-steel-400">
            <span className="mx-7">{w}</span>
            <span className="w-1.5 h-1.5 rounded-full bg-brand-red/70" />
          </span>
        ))}
      </div>
      <style>{`@keyframes marquee { from { transform: translateX(0); } to { transform: translateX(-50%); } }`}</style>
    </div>
  )
}
