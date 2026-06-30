import { TESTIMONIALS } from '../data'
import { Reveal, SectionHeading } from './ui'
import { Icon } from './Icons'

export default function Testimonials() {
  return (
    <section className="relative py-24 lg:py-32 bg-ink-800 bg-blueprint">
      <div className="container-px mx-auto max-w-7xl">
        <SectionHeading
          eyebrow="Client Reviews"
          title="Trusted By Homeowners & Businesses"
          sub="The reputation we've built is the foundation everything else stands on."
          center
        />

        <div className="mt-14 grid gap-6 lg:grid-cols-3">
          {TESTIMONIALS.map((t, i) => (
            <Reveal key={t.name} delay={i * 0.1}>
              <figure className="relative h-full rounded-2xl border border-white/10 bg-gradient-to-b from-ink-700 to-ink-900 p-7 lg:p-8 shadow-card flex flex-col">
                <Icon name="quote" width={34} height={34} className="text-brand-red/70" />
                <blockquote className="mt-5 text-[0.98rem] leading-relaxed text-steel-200 flex-1">
                  "{t.quote}"
                </blockquote>
                <figcaption className="mt-7 flex items-center gap-3.5 border-t border-white/10 pt-5">
                  <span className="grid place-items-center w-11 h-11 rounded-full bg-brand-red/15 text-brand-red head font-semibold text-base">
                    {t.name.charAt(0)}
                  </span>
                  <span>
                    <span className="block head text-sm font-semibold uppercase tracking-wide text-steel-100">{t.name}</span>
                    <span className="block text-xs text-steel-400">{t.role}</span>
                  </span>
                </figcaption>
              </figure>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
