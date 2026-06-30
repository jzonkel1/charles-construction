import { SERVICES } from '../data'
import { Icon } from './Icons'
import { Reveal, SectionHeading } from './ui'

export default function Services() {
  return (
    <section id="services" className="relative py-24 lg:py-32 bg-ink-900">
      <div className="container-px mx-auto max-w-7xl">
        <SectionHeading
          eyebrow="What We Build"
          title="Construction Services"
          sub="From the first slab to the final finish, Charles Construction handles residential and commercial projects of every scale with the same standard of craftsmanship."
        />

        <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {SERVICES.map((s, i) => (
            <Reveal key={s.title} delay={(i % 4) * 0.07}>
              <article className="group relative h-full rounded-2xl border border-white/10 bg-gradient-to-b from-ink-700 to-ink-800 p-6 lg:p-7 shadow-card transition-all duration-300 hover:-translate-y-1.5 hover:border-brand-red/40 hover:shadow-cardhover overflow-hidden">
                {/* corner accent */}
                <span className="absolute -right-8 -top-8 h-20 w-20 rotate-45 bg-brand-red/0 group-hover:bg-brand-red/10 transition-colors" />
                <div className="relative flex items-center justify-center w-13 h-13 rounded-xl bg-ink-900 border border-white/10 text-brand-blue group-hover:text-brand-red group-hover:border-brand-red/30 transition-colors p-3">
                  <Icon name={s.icon} width={28} height={28} />
                </div>
                <h3 className="head mt-5 text-lg font-600 font-semibold uppercase tracking-wide text-steel-100 leading-tight">
                  {s.title}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-steel-400">{s.desc}</p>
                <div className="mt-5 h-[3px] w-8 bg-brand-red/40 rounded-full transition-all duration-300 group-hover:w-14 group-hover:bg-brand-red" />
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
