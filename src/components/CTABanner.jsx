import { motion } from 'framer-motion'
import { BUSINESS } from '../data'
import { Icon } from './Icons'
import { Reveal } from './ui'

export default function CTABanner() {
  return (
    <section className="relative py-20 lg:py-28 overflow-hidden bg-ink-900">
      {/* Red wash with diagonal cut */}
      <div className="absolute inset-0">
        <div className="absolute inset-0 bg-gradient-to-br from-brand-reddark via-brand-red to-brand-reddark" />
        <div className="absolute inset-0 bg-blueprint opacity-30 animate-gridmove" />
        <div className="absolute inset-0 bg-gradient-to-t from-black/30 to-transparent" />
        {/* metallic top hairline */}
        <div className="absolute inset-x-0 top-0 h-px bg-white/25" />
      </div>

      <div className="container-px relative z-10 mx-auto max-w-5xl text-center">
        <Reveal>
          <span className="eyebrow text-white/80">Let's Get Started</span>
        </Reveal>
        <Reveal delay={0.08}>
          <h2 className="display mt-4 text-5xl sm:text-6xl lg:text-[4.8rem] text-white">
            Ready To Start Your Project?
          </h2>
        </Reveal>
        <Reveal delay={0.16}>
          <p className="mt-5 text-lg sm:text-xl text-white/85 max-w-xl mx-auto">
            Let's build something that lasts. Get a free, no-obligation estimate today.
          </p>
        </Reveal>
        <Reveal delay={0.24}>
          <div className="mt-10 flex flex-col sm:flex-row gap-4 justify-center">
            <motion.a
              whileHover={{ y: -3 }}
              href="#contact"
              className="inline-flex items-center justify-center gap-2.5 bg-ink-900 hover:bg-black text-white head uppercase tracking-[0.1em] font-semibold text-base px-8 py-4.5 py-4 rounded-xl shadow-[0_18px_40px_-12px_rgba(0,0,0,0.6)] transition-colors"
            >
              Request Your Free Estimate
              <Icon name="arrow" width={19} height={19} />
            </motion.a>
            <motion.a
              whileHover={{ y: -3 }}
              href={BUSINESS.phoneHref}
              className="inline-flex items-center justify-center gap-2.5 bg-white/10 hover:bg-white/20 border border-white/40 backdrop-blur-sm text-white head uppercase tracking-[0.1em] font-semibold text-base px-8 py-4 rounded-xl transition-colors"
            >
              <Icon name="phone" width={18} height={18} />
              Call {BUSINESS.phone}
            </motion.a>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
