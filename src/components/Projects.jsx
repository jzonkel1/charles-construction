import { PROJECTS } from '../data'
import { Reveal, SectionHeading } from './ui'
import { Icon } from './Icons'

export default function Projects() {
  return (
    <section id="projects" className="relative py-24 lg:py-32 bg-ink-900">
      <div className="container-px mx-auto max-w-7xl">
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6">
          <SectionHeading
            eyebrow="Our Work"
            title="Featured Projects"
            sub="Real homes and commercial builds completed across Corpus Christi and the Coastal Bend."
          />
          <Reveal delay={0.1}>
            <a href="#contact" className="hidden md:inline-flex items-center gap-2 head uppercase tracking-[0.1em] text-sm font-semibold text-steel-200 hover:text-white transition-colors whitespace-nowrap">
              Start your project
              <Icon name="arrow" width={18} height={18} className="text-brand-red" />
            </a>
          </Reveal>
        </div>

        <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {PROJECTS.map((p, i) => (
            <Reveal key={p.title} delay={(i % 3) * 0.08}>
              <article className="group relative aspect-[4/5] rounded-2xl overflow-hidden border border-white/10 shadow-card cursor-pointer">
                <img
                  src={p.img}
                  alt={`${p.title} — Charles Construction project`}
                  loading="lazy"
                  className="absolute inset-0 h-full w-full object-cover transition-transform duration-[900ms] ease-out group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-ink-900 via-ink-900/30 to-transparent opacity-90 group-hover:opacity-100 transition-opacity" />
                <div className="absolute inset-0 ring-0 group-hover:ring-2 group-hover:ring-brand-red/60 ring-inset rounded-2xl transition-all" />

                {/* Tag */}
                <span className="absolute top-4 left-4 head text-[0.68rem] uppercase tracking-[0.14em] font-semibold text-white bg-brand-red/90 backdrop-blur-sm px-3 py-1.5 rounded-md">
                  {p.tag}
                </span>

                {/* Caption */}
                <div className="absolute inset-x-0 bottom-0 p-5">
                  <div className="translate-y-2 group-hover:translate-y-0 transition-transform duration-300">
                    <h3 className="head text-xl font-semibold uppercase tracking-wide text-white leading-tight">
                      {p.title}
                    </h3>
                    <p className="mt-1.5 text-sm text-steel-300 max-h-0 opacity-0 group-hover:max-h-20 group-hover:opacity-100 overflow-hidden transition-all duration-300">
                      {p.desc}
                    </p>
                  </div>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
