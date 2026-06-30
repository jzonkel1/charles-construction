import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { NAV, BUSINESS, asset } from '../data'
import { Icon } from './Icons'

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : ''
  }, [open])

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
        scrolled
          ? 'bg-ink-900/85 backdrop-blur-md border-b border-white/10 shadow-[0_8px_30px_-12px_rgba(0,0,0,0.8)]'
          : 'bg-gradient-to-b from-black/60 to-transparent border-b border-transparent'
      }`}
    >
      <nav className="container-px mx-auto max-w-7xl flex items-center justify-between h-[72px] lg:h-[84px]">
        {/* Logo */}
        <a href="#home" className="flex items-center gap-3 shrink-0" aria-label="Charles Construction home">
          <img
            src={asset('assets/logo.png')}
            alt="Charles Construction"
            className="h-9 lg:h-11 w-auto drop-shadow-[0_2px_6px_rgba(0,0,0,0.6)]"
            width="200"
            height="84"
          />
        </a>

        {/* Desktop links */}
        <ul className="hidden lg:flex items-center gap-9">
          {NAV.map((n) => (
            <li key={n.href}>
              <a
                href={n.href}
                className="head text-[0.82rem] uppercase tracking-[0.14em] font-medium text-steel-200 hover:text-white transition-colors relative group"
              >
                {n.label}
                <span className="absolute -bottom-1.5 left-0 h-[2px] w-0 bg-brand-red transition-all duration-300 group-hover:w-full" />
              </a>
            </li>
          ))}
        </ul>

        {/* Desktop CTA */}
        <div className="hidden lg:flex items-center gap-4">
          <a href={BUSINESS.phoneHref} className="flex items-center gap-2 text-steel-200 hover:text-white transition-colors">
            <Icon name="phone" width={18} height={18} className="text-brand-red" />
            <span className="head text-sm font-semibold tracking-wide">{BUSINESS.phone}</span>
          </a>
          <a
            href="#contact"
            className="head uppercase tracking-[0.12em] text-sm font-semibold text-white bg-brand-red hover:bg-brand-reddark px-5 py-3 rounded-lg shadow-red transition-colors"
          >
            Free Estimate
          </a>
        </div>

        {/* Mobile toggle */}
        <button
          onClick={() => setOpen((v) => !v)}
          className="lg:hidden relative z-50 w-11 h-11 grid place-items-center rounded-lg border border-white/15 bg-white/5"
          aria-label={open ? 'Close menu' : 'Open menu'}
          aria-expanded={open}
        >
          <span className="sr-only">Menu</span>
          <div className="space-y-1.5">
            <span className={`block h-0.5 w-6 bg-white transition-transform ${open ? 'translate-y-2 rotate-45' : ''}`} />
            <span className={`block h-0.5 w-6 bg-white transition-opacity ${open ? 'opacity-0' : ''}`} />
            <span className={`block h-0.5 w-6 bg-white transition-transform ${open ? '-translate-y-2 -rotate-45' : ''}`} />
          </div>
        </button>
      </nav>

      {/* Mobile drawer */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="lg:hidden fixed inset-0 top-0 z-40 bg-ink-900/97 backdrop-blur-lg"
          >
            <div className="container-px pt-28 pb-10 h-full flex flex-col">
              <ul className="space-y-1">
                {NAV.map((n, i) => (
                  <motion.li
                    key={n.href}
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.06 * i + 0.05 }}
                  >
                    <a
                      href={n.href}
                      onClick={() => setOpen(false)}
                      className="display text-4xl text-steel-100 hover:text-brand-red transition-colors block py-3 border-b border-white/5"
                    >
                      {n.label}
                    </a>
                  </motion.li>
                ))}
              </ul>
              <div className="mt-auto space-y-3">
                <a
                  href={BUSINESS.phoneHref}
                  className="flex items-center justify-center gap-2 w-full text-white border border-white/15 rounded-lg py-4 head font-semibold tracking-wide"
                >
                  <Icon name="phone" width={18} height={18} className="text-brand-red" />
                  {BUSINESS.phone}
                </a>
                <a
                  href="#contact"
                  onClick={() => setOpen(false)}
                  className="flex items-center justify-center w-full bg-brand-red text-white rounded-lg py-4 head uppercase tracking-[0.12em] font-semibold"
                >
                  Request a Free Estimate
                </a>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  )
}
