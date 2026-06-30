import { BUSINESS, asset } from '../data'
import { Reveal } from './ui'
import { Icon } from './Icons'

const STATS = [
  { k: 'Residential', v: '& Commercial' },
  { k: 'Local', v: 'Corpus Christi' },
  { k: 'Honest', v: 'Communication' },
]

export default function About() {
  return (
    <section id="about" className="relative py-24 lg:py-32 bg-ink-900">
      <div className="container-px mx-auto max-w-7xl">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Photo */}
          <Reveal y={36}>
            <div className="relative">
              <div className="relative aspect-[4/5] sm:aspect-[5/5] rounded-3xl overflow-hidden border border-white/10 shadow-cardhover">
                <img
                  src={asset('assets/about.webp')}
                  alt="The Charles Construction crew at work on a Corpus Christi renovation"
                  loading="lazy"
                  className="h-full w-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-ink-900/60 to-transparent" />
              </div>
              {/* floating badge */}
              <div className="absolute -bottom-6 -right-2 sm:right-6 bg-brand-red text-white rounded-2xl px-6 py-5 shadow-red max-w-[15rem]">
                <p className="display text-3xl leading-none">Juan Charles</p>
                <p className="head mt-1.5 text-xs uppercase tracking-[0.16em] text-white/85">Owner & Lead Builder</p>
              </div>
              {/* blue accent corner */}
              <div className="absolute -top-3 -left-3 w-20 h-20 border-t-2 border-l-2 border-brand-blue/60 rounded-tl-3xl" />
            </div>
          </Reveal>

          {/* Copy */}
          <div>
            <Reveal>
              <div className="flex items-center gap-3">
                <span className="red-rule" />
                <span className="eyebrow text-brand-red">About Charles Construction</span>
              </div>
            </Reveal>
            <Reveal delay={0.08}>
              <h2 className="display mt-5 text-4xl sm:text-5xl text-steel-100">
                We Build Projects That <span className="metal-text">Stand The Test Of Time</span>
              </h2>
            </Reveal>
            <Reveal delay={0.16}>
              <p className="mt-6 text-lg leading-relaxed text-steel-300">
                At Charles Construction, we believe every successful project starts with trust.
                Whether you're building a new home, renovating your existing property, or completing
                a commercial project, we're committed to delivering quality work with professionalism,
                honesty, and attention to detail.
              </p>
            </Reveal>
            <Reveal delay={0.24}>
              <p className="mt-4 text-base leading-relaxed text-steel-400">
                Our goal is to build lasting relationships while building projects that stand the test
                of time — for homeowners and businesses throughout Corpus Christi and the Coastal Bend.
              </p>
            </Reveal>

            <Reveal delay={0.3}>
              <div className="mt-9 grid grid-cols-3 gap-4 border-t border-white/10 pt-7">
                {STATS.map((s) => (
                  <div key={s.k}>
                    <p className="head text-base sm:text-lg font-semibold text-brand-blue uppercase tracking-wide leading-tight">{s.k}</p>
                    <p className="head text-sm text-steel-300 uppercase tracking-wide">{s.v}</p>
                  </div>
                ))}
              </div>
            </Reveal>

            <Reveal delay={0.36}>
              <div className="mt-9 flex flex-col sm:flex-row gap-4">
                <a href="#contact" className="inline-flex items-center justify-center gap-2.5 bg-brand-red hover:bg-brand-reddark text-white head uppercase tracking-[0.1em] font-semibold text-sm px-6 py-3.5 rounded-xl shadow-red transition-colors">
                  Get a Free Estimate
                  <Icon name="arrow" width={18} height={18} />
                </a>
                <a href={BUSINESS.phoneHref} className="inline-flex items-center justify-center gap-2.5 border border-white/20 hover:border-white/40 text-white head uppercase tracking-[0.1em] font-semibold text-sm px-6 py-3.5 rounded-xl transition-colors">
                  <Icon name="phone" width={17} height={17} className="text-brand-red" />
                  {BUSINESS.phone}
                </a>
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  )
}
