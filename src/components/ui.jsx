import { motion } from 'framer-motion'

export const easeOut = [0.22, 1, 0.36, 1]

// Scroll-triggered reveal
export function Reveal({ children, delay = 0, y = 26, className = '', as = 'div' }) {
  const M = motion[as] || motion.div
  return (
    <M
      className={className}
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-80px' }}
      transition={{ duration: 0.7, ease: easeOut, delay }}
    >
      {children}
    </M>
  )
}

// Section eyebrow + heading block
export function SectionHeading({ eyebrow, title, sub, light = false, center = false }) {
  return (
    <div className={`max-w-2xl ${center ? 'mx-auto text-center' : ''}`}>
      <Reveal>
        <div className={`flex items-center gap-3 ${center ? 'justify-center' : ''}`}>
          <span className="red-rule" />
          <span className="eyebrow text-brand-red">{eyebrow}</span>
        </div>
      </Reveal>
      <Reveal delay={0.08}>
        <h2 className={`display mt-5 text-4xl sm:text-5xl lg:text-[3.4rem] ${light ? 'text-ink-900' : 'text-steel-100'}`}>
          {title}
        </h2>
      </Reveal>
      {sub && (
        <Reveal delay={0.16}>
          <p className={`mt-5 text-base sm:text-lg leading-relaxed ${light ? 'text-ink-600' : 'text-steel-400'}`}>
            {sub}
          </p>
        </Reveal>
      )}
    </div>
  )
}
