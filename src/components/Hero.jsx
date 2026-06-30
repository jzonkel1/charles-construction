import { motion } from 'framer-motion'
import { BUSINESS, TRUST, asset } from '../data'
import { Icon } from './Icons'
import { easeOut } from './ui'

const stagger = {
  hidden: {},
  show: { transition: { staggerChildren: 0.1, delayChildren: 0.15 } },
}
const item = {
  hidden: { opacity: 0, y: 28 },
  show: { opacity: 1, y: 0, transition: { duration: 0.8, ease: easeOut } },
}

export default function Hero() {
  return (
    <section id="home" className="relative min-h-[100svh] flex items-center overflow-hidden">
      {/* Background image */}
      <div className="absolute inset-0">
        <img
          src={asset('assets/hero.webp')}
          alt="Recently completed Charles Construction home in Corpus Christi"
          className="h-full w-full object-cover object-center"
          fetchpriority="high"
        />
        {/* Layered overlays for legibility + mood */}
        <div className="absolute inset-0 bg-gradient-to-r from-ink-900 via-ink-900/85 to-ink-900/30" />
        <div className="absolute inset-0 bg-gradient-to-t from-ink-900 via-transparent to-ink-900/60" />
        <div className="absolute inset-0 bg-blueprint opacity-60 animate-gridmove" />
      </div>

      {/* Red diagonal accent (card motif) */}
      <div className="absolute top-0 right-0 h-full w-[42%] hidden md:block pointer-events-none"
        style={{ clipPath: 'polygon(62% 0, 100% 0, 100% 100%, 38% 100%)' }}>
        <div className="absolute inset-y-0 left-[8%] w-[3px] bg-brand-red/70 skew-x-[-18deg]" />
        <div className="absolute inset-y-0 left-[11%] w-[1px] bg-brand-blue/40 skew-x-[-18deg]" />
      </div>

      <motion.div
        variants={stagger}
        initial="hidden"
        animate="show"
        className="container-px relative z-10 mx-auto max-w-7xl pt-28 pb-16"
      >
        {/* Eyebrow */}
        <motion.div variants={item} className="flex items-center gap-3">
          <span className="red-rule" />
          <span className="eyebrow text-steel-200">Corpus Christi · Residential & Commercial</span>
        </motion.div>

        {/* Headline */}
        <motion.h1 variants={item} className="display mt-6 text-[15vw] leading-[0.88] sm:text-7xl lg:text-[6.4rem] max-w-5xl">
          <span className="text-steel-100">Building Corpus Christi's</span>{' '}
          <span className="metal-text">Next Great Project</span>
        </motion.h1>

        {/* Subhead */}
        <motion.p variants={item} className="mt-7 max-w-xl text-lg leading-relaxed text-steel-300">
          Residential & commercial construction built with quality craftsmanship,
          dependable service, and honest communication from start to finish.
        </motion.p>

        {/* CTAs */}
        <motion.div variants={item} className="mt-9 flex flex-col sm:flex-row gap-4">
          <a
            href="#contact"
            className="group inline-flex items-center justify-center gap-2.5 bg-brand-red hover:bg-brand-reddark text-white head uppercase tracking-[0.1em] font-semibold text-[0.95rem] px-7 py-4 rounded-xl shadow-red transition-all hover:-translate-y-0.5"
          >
            Request a Free Estimate
            <Icon name="arrow" width={18} height={18} className="transition-transform group-hover:translate-x-1" />
          </a>
          <a
            href={BUSINESS.phoneHref}
            className="inline-flex items-center justify-center gap-2.5 border border-white/20 hover:border-white/40 bg-white/5 hover:bg-white/10 backdrop-blur-sm text-white head uppercase tracking-[0.1em] font-semibold text-[0.95rem] px-7 py-4 rounded-xl transition-all"
          >
            <Icon name="phone" width={18} height={18} className="text-brand-red" />
            Call {BUSINESS.phone}
          </a>
        </motion.div>

        {/* Trust badges */}
        <motion.ul variants={item} className="mt-12 flex flex-wrap gap-x-7 gap-y-3 max-w-2xl">
          {TRUST.map((t) => (
            <li key={t} className="flex items-center gap-2 text-steel-200">
              <span className="grid place-items-center w-5 h-5 rounded-full bg-brand-red/15 text-brand-red">
                <Icon name="check" width={13} height={13} strokeWidth={2.4} />
              </span>
              <span className="head text-sm font-medium tracking-wide uppercase">{t}</span>
            </li>
          ))}
        </motion.ul>
      </motion.div>

      {/* Scroll hint */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.2 }}
        className="absolute bottom-6 left-1/2 -translate-x-1/2 hidden lg:flex flex-col items-center gap-2"
      >
        <span className="eyebrow text-steel-400 text-[0.6rem]">Scroll</span>
        <div className="w-[1px] h-10 bg-gradient-to-b from-steel-400 to-transparent" />
      </motion.div>
    </section>
  )
}
