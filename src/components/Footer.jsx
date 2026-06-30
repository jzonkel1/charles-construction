import { NAV, BUSINESS, SERVICES, asset } from '../data'
import { Icon } from './Icons'

export default function Footer() {
  const year = new Date().getFullYear()
  return (
    <footer className="relative bg-ink-900 border-t border-white/10">
      <div className="container-px mx-auto max-w-7xl py-16">
        <div className="grid gap-12 lg:grid-cols-12">
          {/* Brand */}
          <div className="lg:col-span-5">
            <img src={asset('assets/logo.png')} alt="Charles Construction" className="h-12 w-auto" width="220" height="92" />
            <p className="mt-5 max-w-sm text-sm leading-relaxed text-steel-400">
              Residential & commercial construction built with quality craftsmanship and honest
              communication — proudly serving Corpus Christi and the Coastal Bend.
            </p>
            <div className="mt-6 flex flex-wrap gap-2">
              {['Locally Owned', 'Free Estimates', 'Licensed Pro'].map((b) => (
                <span key={b} className="head text-[0.66rem] uppercase tracking-[0.12em] text-steel-300 border border-white/10 rounded-full px-3 py-1.5">
                  {b}
                </span>
              ))}
            </div>
          </div>

          {/* Quick links */}
          <div className="lg:col-span-3">
            <h3 className="head text-sm font-semibold uppercase tracking-[0.16em] text-steel-100">Quick Links</h3>
            <ul className="mt-5 space-y-3">
              {NAV.map((n) => (
                <li key={n.href}>
                  <a href={n.href} className="text-sm text-steel-400 hover:text-brand-red transition-colors">{n.label}</a>
                </li>
              ))}
            </ul>
          </div>

          {/* Services mini */}
          <div className="lg:col-span-2">
            <h3 className="head text-sm font-semibold uppercase tracking-[0.16em] text-steel-100">Services</h3>
            <ul className="mt-5 space-y-3">
              {SERVICES.slice(0, 5).map((s) => (
                <li key={s.title}>
                  <a href="#services" className="text-sm text-steel-400 hover:text-brand-red transition-colors">{s.title}</a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div className="lg:col-span-2">
            <h3 className="head text-sm font-semibold uppercase tracking-[0.16em] text-steel-100">Contact</h3>
            <ul className="mt-5 space-y-4 text-sm">
              <li>
                <a href={BUSINESS.phoneHref} className="flex items-start gap-2.5 text-steel-300 hover:text-white transition-colors">
                  <Icon name="phone" width={17} height={17} className="text-brand-red mt-0.5 shrink-0" />
                  {BUSINESS.phone}
                </a>
              </li>
              <li>
                <a href={BUSINESS.emailHref} className="flex items-start gap-2.5 text-steel-300 hover:text-white transition-colors break-all">
                  <Icon name="mail" width={17} height={17} className="text-brand-red mt-0.5 shrink-0" />
                  {BUSINESS.email}
                </a>
              </li>
              <li className="flex items-start gap-2.5 text-steel-300">
                <Icon name="pin" width={17} height={17} className="text-brand-red mt-0.5 shrink-0" />
                {BUSINESS.city}
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="mt-14 pt-7 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-xs text-steel-500">
            © {year} Charles Construction. All rights reserved.
          </p>
          <p className="text-xs text-steel-500">
            Owner: Juan Charles · Corpus Christi, Texas
          </p>
        </div>
      </div>
    </footer>
  )
}
