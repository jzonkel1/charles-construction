import { WHY, BUSINESS } from '../data'
import { Reveal, SectionHeading } from './ui'
import { Icon } from './Icons'

export default function WhyChoose() {
  return (
    <section className="relative py-24 lg:py-32 bg-ink-800 bg-blueprint overflow-hidden">
      {/* faint metallic sheen */}
      <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-white/15 to-transparent" />

      <div className="container-px mx-auto max-w-7xl">
        <div className="grid lg:grid-cols-12 gap-12 items-start">
          <div className="lg:col-span-5 lg:sticky lg:top-28">
            <SectionHeading
              eyebrow="Why Charles Construction"
              title="Built On Trust, Backed By Craft"
              sub="Every successful project starts with a contractor you can rely on. Here's what sets our work apart across the Coastal Bend."
            />
            <Reveal delay={0.2}>
              <a
                href="#contact"
                className="mt-8 inline-flex items-center gap-2.5 head uppercase tracking-[0.1em] text-sm font-semibold text-white bg-brand-red hover:bg-brand-reddark px-6 py-3.5 rounded-xl shadow-red transition-colors"
              >
                Start Your Project
                <Icon name="arrow" width={18} height={18} />
              </a>
            </Reveal>
          </div>

          <div className="lg:col-span-7 grid sm:grid-cols-2 gap-5">
            {WHY.map((w, i) => (
              <Reveal key={w.num} delay={i * 0.08}>
                <div className="group relative h-full rounded-2xl border border-white/10 bg-ink-900/70 backdrop-blur-sm p-7 transition-all duration-300 hover:border-brand-blue/40 hover:-translate-y-1">
                  <span className="display text-5xl text-white/5 group-hover:text-brand-red/20 transition-colors absolute top-5 right-6 select-none">
                    {w.num}
                  </span>
                  <span className="block h-1 w-10 bg-brand-red rounded-full" />
                  <h3 className="head mt-5 text-xl font-semibold uppercase tracking-wide text-steel-100 leading-tight max-w-[14ch]">
                    {w.title}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-steel-400">{w.desc}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
