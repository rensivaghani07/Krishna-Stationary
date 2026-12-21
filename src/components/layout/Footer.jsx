import {
  Globe,
  Mail,
  MapPin,
  Phone,
  Share2,
} from 'lucide-react'
import { Link } from 'react-router-dom'
import { FOOTER_COLUMNS, SITE_INFO } from '../../data/siteData'

export function Footer() {
  const year = new Date().getFullYear()

  return (
    <footer className="bg-royal text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 lg:py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 lg:gap-8">
          {/* Brand summary */}
          <div className="lg:col-span-4 space-y-5">
            <Link to="/" className="inline-flex items-center gap-3">
            <div className='bg-amber-50 rounded-full'>
              <img src="images/logo.png" alt="logo" className="w-38 rounded-full"/>
            </div>
            </Link>

            <p className="text-sm text-white/75 leading-relaxed max-w-sm">
              Thoughtfully curated notebooks, smooth writing instruments, art supplies,
              and everyday school essentials made to spark curiosity on every page.
            </p>

            <div className="space-y-2.5 text-sm text-white/80">
              <p className="flex items-start gap-2.5">
                <MapPin className="h-4 w-4 text-orange mt-0.5 shrink-0" />
                <span>{SITE_INFO.address}</span>
              </p>
              <p className="flex items-center gap-2.5">
                <Phone className="h-4 w-4 text-orange shrink-0" />
                <a href={`tel:${SITE_INFO.phone.replace(/\s+/g, '')}`} className="hover:text-cream transition-colors">
                  {SITE_INFO.phone}
                </a>
              </p>
              <p className="flex items-center gap-2.5">
                <Mail className="h-4 w-4 text-orange shrink-0" />
                <a href={`mailto:${SITE_INFO.email}`} className="hover:text-cream transition-colors">
                  {SITE_INFO.email}
                </a>
              </p>
            </div>
          </div>

          {/* Link columns */}
          <div className="lg:col-span-8 grid grid-cols-2 sm:grid-cols-3 gap-8">
            {FOOTER_COLUMNS.map((col) => (
              <div key={col.title}>
                <h3 className="font-sans text-xs font-bold uppercase tracking-[0.14em] text-orange mb-4">
                  {col.title}
                </h3>
                <ul className="space-y-2.5">
                  {col.links.map((link) => (
                    <li key={link.label}>
                      <Link
                        to={link.path}
                        className="text-sm text-white/80 hover:text-cream transition-colors"
                      >
                        {link.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        {/* Bottom bar */}
        <div className="mt-12 pt-7 border-t border-white/15 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-white/70">
          <p>
            &copy; {year} {SITE_INFO.name}. All rights reserved. {SITE_INFO.hours}.
          </p>
          <div className="flex items-center gap-3">
            <a
              href="#newsletter"
              aria-label="Visit Krishna Stationery online"
              className="h-9 w-9 rounded-full bg-white/10 hover:bg-orange hover:text-ink flex items-center justify-center transition-colors"
            >
              <Globe className="h-4 w-4" />
            </a>
            <a
              href="#newsletter"
              aria-label="Share Krishna Stationery"
              className="h-9 w-9 rounded-full bg-white/10 hover:bg-orange hover:text-ink flex items-center justify-center transition-colors"
            >
              <Share2 className="h-4 w-4" />
            </a>
          </div>
        </div>
      </div>
    </footer>
  )
}
