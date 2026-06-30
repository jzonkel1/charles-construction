import { PROCESS } from '../data'
import { Reveal, SectionHeading } from './ui'

export default function Process() {
  return (
    <section className="relative py-24 lg:py-32 bg-ink-800 overflow-hidden">
      <div className="container-px mx-auto max-w-7xl">
        <SectionHeading
          eyebrow="How It Works"
          title="A Simple, Clear Process"
          sub="No surprises — just a straightforward path from first call to finished build."
          center
        />

        <div className="relative mt-16">
          {/* connecting line */}
          <div className="hidden lg:block absolute top-[34px] left-0 right-0 h-px bg-gradient-to-r from-transparent via-white/15 to-transparent" />

          <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
            {PROCESS.map((p, i) => (
              <Reveal key={p.num} delay={i * 0.1}>
                <div className="relative text-center lg:text-left">
                  <div className="flex justify-center lg:justify-start">
                    <span className="relative grid place-items-center w-[68px] h-[68px] rounded-2xl bg-ink-900 border border-white/10 display text-3xl text-brand-red shadow-card">
                      {p.num}
                      <span className="absolute inset-0 rounded-2xl ring-1 ring-brand-red/20" />
                    </span>
                  </div>
                  <h3 className="head mt-6 text-lg font-semibold uppercase tracking-wide text-steel-100 leading-tight">
                    {p.title}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-steel-400 max-w-xs mx-auto lg:mx-0">
                    {p.desc}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
