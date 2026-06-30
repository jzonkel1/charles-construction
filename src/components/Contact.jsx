import { useState } from 'react'
import { BUSINESS } from '../data'
import { Icon } from './Icons'
import { Reveal, SectionHeading } from './ui'

const HOURS = [
  { d: 'Monday – Friday', h: '7:00 AM – 6:00 PM' },
  { d: 'Saturday', h: '8:00 AM – 2:00 PM' },
  { d: 'Sunday', h: 'By Appointment' },
]

const SERVICE_OPTIONS = [
  'New Home Construction',
  'Home Renovation',
  'Commercial Construction',
  'Commercial Build-Out',
  'Remodeling',
  'Addition',
  'General Contracting',
  'Other / Not Sure',
]

export default function Contact() {
  const [sent, setSent] = useState(false)

  const onSubmit = (e) => {
    e.preventDefault()
    // Placeholder handler — wire to email service / GHL / Netlify Forms before launch.
    setSent(true)
  }

  return (
    <section id="contact" className="relative py-24 lg:py-32 bg-ink-900">
      <div className="container-px mx-auto max-w-7xl">
        <SectionHeading
          eyebrow="Get In Touch"
          title="Request Your Free Estimate"
          sub="Tell us about your project and we'll get back to you quickly. Prefer to talk? Call or email anytime."
        />

        <div className="mt-14 grid lg:grid-cols-12 gap-6">
          {/* Form */}
          <Reveal className="lg:col-span-7">
            <div className="rounded-3xl border border-white/10 bg-gradient-to-b from-ink-700 to-ink-800 p-6 sm:p-9 shadow-card">
              {sent ? (
                <div className="py-16 text-center">
                  <span className="grid place-items-center mx-auto w-16 h-16 rounded-full bg-brand-red/15 text-brand-red">
                    <Icon name="check" width={30} height={30} strokeWidth={2.4} />
                  </span>
                  <h3 className="display mt-6 text-3xl text-steel-100">Request Received</h3>
                  <p className="mt-3 text-steel-400 max-w-md mx-auto">
                    Thanks for reaching out to Charles Construction. We'll be in touch shortly. For
                    anything urgent, call <a href={BUSINESS.phoneHref} className="text-brand-blue hover:underline">{BUSINESS.phone}</a>.
                  </p>
                </div>
              ) : (
                <form onSubmit={onSubmit} className="grid sm:grid-cols-2 gap-5">
                  <Field label="Full Name" name="name" type="text" placeholder="John Smith" required />
                  <Field label="Phone" name="phone" type="tel" placeholder="(361) 000-0000" required />
                  <Field label="Email" name="email" type="email" placeholder="you@email.com" className="sm:col-span-2" required />
                  <div className="sm:col-span-2">
                    <label htmlFor="service" className="head text-xs uppercase tracking-[0.14em] text-steel-300 font-medium">
                      Project Type
                    </label>
                    <select
                      id="service"
                      name="service"
                      className="mt-2 w-full rounded-xl bg-ink-900 border border-white/10 px-4 py-3.5 text-steel-100 focus:border-brand-red focus:ring-2 focus:ring-brand-red/30 outline-none transition"
                    >
                      {SERVICE_OPTIONS.map((o) => (
                        <option key={o}>{o}</option>
                      ))}
                    </select>
                  </div>
                  <div className="sm:col-span-2">
                    <label htmlFor="message" className="head text-xs uppercase tracking-[0.14em] text-steel-300 font-medium">
                      Project Details
                    </label>
                    <textarea
                      id="message"
                      name="message"
                      rows={4}
                      placeholder="Tell us a little about what you're planning…"
                      className="mt-2 w-full rounded-xl bg-ink-900 border border-white/10 px-4 py-3.5 text-steel-100 placeholder:text-steel-500 focus:border-brand-red focus:ring-2 focus:ring-brand-red/30 outline-none transition resize-none"
                    />
                  </div>
                  <button
                    type="submit"
                    className="sm:col-span-2 inline-flex items-center justify-center gap-2.5 bg-brand-red hover:bg-brand-reddark text-white head uppercase tracking-[0.1em] font-semibold text-base px-7 py-4 rounded-xl shadow-red transition-colors"
                  >
                    Send My Request
                    <Icon name="arrow" width={18} height={18} />
                  </button>
                  <p className="sm:col-span-2 text-xs text-steel-500 text-center">
                    Free estimates · No obligation · We respect your privacy
                  </p>
                </form>
              )}
            </div>
          </Reveal>

          {/* Info column */}
          <div className="lg:col-span-5 space-y-6">
            <Reveal delay={0.1}>
              <div className="rounded-3xl border border-white/10 bg-ink-800 p-7 shadow-card">
                <h3 className="head text-lg font-semibold uppercase tracking-wide text-steel-100">Charles Construction</h3>
                <ul className="mt-5 space-y-4">
                  <ContactRow icon="pin" label={BUSINESS.city} sub="Serving the Coastal Bend" />
                  <ContactRow icon="phone" label={BUSINESS.phone} href={BUSINESS.phoneHref} sub="Call or text" />
                  <ContactRow icon="mail" label={BUSINESS.email} href={BUSINESS.emailHref} sub="Email us anytime" breakAll />
                </ul>
              </div>
            </Reveal>

            <Reveal delay={0.18}>
              <div className="rounded-3xl border border-white/10 bg-ink-800 p-7 shadow-card">
                <div className="flex items-center gap-2.5">
                  <Icon name="clock" width={20} height={20} className="text-brand-blue" />
                  <h3 className="head text-base font-semibold uppercase tracking-wide text-steel-100">Business Hours</h3>
                </div>
                <ul className="mt-4 space-y-2.5">
                  {HOURS.map((h) => (
                    <li key={h.d} className="flex items-center justify-between text-sm border-b border-white/5 pb-2.5 last:border-0">
                      <span className="text-steel-300">{h.d}</span>
                      <span className="head text-steel-100 font-medium">{h.h}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>

            {/* Map placeholder */}
            <Reveal delay={0.24}>
              <div className="relative rounded-3xl border border-white/10 overflow-hidden h-52 bg-ink-700 bg-blueprint shadow-card">
                <div className="absolute inset-0 grid place-items-center text-center">
                  <div>
                    <Icon name="pin" width={34} height={34} className="text-brand-red mx-auto" />
                    <p className="head mt-2 text-sm uppercase tracking-[0.14em] text-steel-200">Corpus Christi, TX</p>
                    <p className="text-xs text-steel-500 mt-1">Service-area map</p>
                  </div>
                </div>
                <div className="absolute inset-x-0 bottom-0 h-px bg-gradient-to-r from-transparent via-brand-blue/40 to-transparent" />
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  )
}

function Field({ label, name, type, placeholder, required, className = '' }) {
  return (
    <div className={className}>
      <label htmlFor={name} className="head text-xs uppercase tracking-[0.14em] text-steel-300 font-medium">
        {label} {required && <span className="text-brand-red">*</span>}
      </label>
      <input
        id={name}
        name={name}
        type={type}
        required={required}
        placeholder={placeholder}
        className="mt-2 w-full rounded-xl bg-ink-900 border border-white/10 px-4 py-3.5 text-steel-100 placeholder:text-steel-500 focus:border-brand-red focus:ring-2 focus:ring-brand-red/30 outline-none transition"
      />
    </div>
  )
}

function ContactRow({ icon, label, sub, href, breakAll }) {
  const content = (
    <>
      <span className="grid place-items-center w-11 h-11 rounded-xl bg-ink-900 border border-white/10 text-brand-red shrink-0">
        <Icon name={icon} width={20} height={20} />
      </span>
      <span className="min-w-0">
        <span className={`block head font-medium text-steel-100 ${breakAll ? 'break-all' : ''}`}>{label}</span>
        <span className="block text-xs text-steel-400">{sub}</span>
      </span>
    </>
  )
  return (
    <li>
      {href ? (
        <a href={href} className="flex items-center gap-3.5 group hover:text-white transition-colors">{content}</a>
      ) : (
        <div className="flex items-center gap-3.5">{content}</div>
      )}
    </li>
  )
}
