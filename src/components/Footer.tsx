import React from 'react';
import { Link } from 'react-router-dom';
import { Mail, MessageSquare } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { useSiteData } from '../context/SiteDataContext';
import { useCookieConsent } from '../context/CookieConsentContext';
import { BrandMark } from './BrandLogo';
import { Reveal } from './MotionPrimitives';

export function Footer() {
  const { t } = useLanguage();
  const { data } = useSiteData();
  const { openManager } = useCookieConsent();
  const year = new Date().getFullYear();

  return (
    <footer className="relative overflow-hidden border-t border-slate-200 bg-surface text-zinc-700">
      <div className="hairline-copper absolute inset-x-0 top-0" aria-hidden="true" />
      <div className="aura-copper pointer-events-none absolute inset-0 opacity-40" aria-hidden="true" />
      <div className="relative mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <Reveal variant="up" className="grid grid-cols-1 gap-12 lg:grid-cols-12">
          {/* Brand & Direct Contact */}
          <div className="lg:col-span-4 space-y-5">
            <Link to="/" className="inline-flex items-center gap-3 group">
              <BrandMark
                size={36}
                className="transition-transform duration-200 group-hover:scale-105"
              />
              <div>
                <div className="font-display text-lg font-bold leading-tight text-ink">
                  {data.siteSettings.companyName}
                </div>
                <p className="font-mono text-[11px] tracking-wider text-zinc-500">
                  {data.siteSettings.tagline}
                </p>
              </div>
            </Link>

            <p className="text-sm leading-relaxed text-zinc-600 max-w-sm">
              Software development and digital solutions engineered for operational speed, security, and long-term reliability.
            </p>
            <div className="flex flex-col gap-2.5 text-sm">
              <a
                href={`mailto:${data.siteSettings.email}`}
                className="inline-flex items-center gap-2.5 text-ink hover:text-brand transition-colors w-fit"
              >
                <Mail className="h-4 w-4 text-accent" aria-hidden="true" />
                <span>{data.siteSettings.email}</span>
              </a>
              <a
                href={data.siteSettings.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2.5 text-ink hover:text-brand transition-colors w-fit"
              >
                <MessageSquare className="h-4 w-4 text-accent" aria-hidden="true" />
                <span>WhatsApp: {data.siteSettings.whatsappNumber}</span>
              </a>
            </div>
          </div>

          {/* Services Column */}
          <div className="lg:col-span-3 space-y-4">
            <h2 className="text-sm font-semibold text-ink">{t.footer.servicesCol}</h2>
            <ul className="space-y-2.5 text-sm">
              {data.services.map((svc) => (
                <li key={svc.id}>
                  <Link
                    to={svc.route}
                    className="text-zinc-600 hover:text-brand transition-colors"
                  >
                    {svc.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Company Column */}
          <div className="lg:col-span-2 space-y-4">
            <h2 className="text-sm font-semibold text-ink">{t.footer.companyCol}</h2>
            <ul className="space-y-2.5 text-sm">
              <li><Link to="/about" className="text-zinc-600 hover:text-brand transition-colors">{t.nav.about}</Link></li>
              <li><Link to="/projects" className="text-zinc-600 hover:text-brand transition-colors">{t.nav.projects}</Link></li>
              <li><Link to="/blog" className="text-zinc-600 hover:text-brand transition-colors">{t.nav.insights}</Link></li>
              <li><Link to="/faq" className="text-zinc-600 hover:text-brand transition-colors">{t.nav.faq}</Link></li>
              {data.testimonials.length > 0 && (
                <li><Link to="/testimonials" className="text-zinc-600 hover:text-brand transition-colors">{t.nav.testimonials}</Link></li>
              )}
              <li><Link to="/contact" className="text-zinc-600 hover:text-brand transition-colors">{t.nav.contact}</Link></li>
            </ul>
          </div>

          {/* Legal & Language Column */}
          <div className="lg:col-span-3 space-y-6">
            <div className="space-y-4">
              <h2 className="text-sm font-semibold text-ink">{t.footer.legalCol}</h2>
              <ul className="space-y-2.5 text-sm">
                <li><Link to="/legal/privacy-policy" className="text-zinc-600 hover:text-brand transition-colors">{t.footer.privacy}</Link></li>
                <li><Link to="/legal/terms-and-conditions" className="text-zinc-600 hover:text-brand transition-colors">{t.footer.terms}</Link></li>
                <li><Link to="/legal/cookie-policy" className="text-zinc-600 hover:text-brand transition-colors">{t.footer.cookies}</Link></li>
                <li>
                  <button
                    type="button"
                    onClick={openManager}
                    className="text-zinc-600 hover:text-brand transition-colors text-left"
                  >
                    {t.footer.manageCookies}
                  </button>
                </li>
              </ul>
            </div>

          </div>
        </Reveal>

        <Reveal
          variant="line"
          className="mt-14 h-[1px] w-full bg-slate-200"
        />

        <div className="pt-8 flex flex-col gap-3 text-xs text-zinc-500 sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {year} {data.siteSettings.companyName}. {t.footer.rights}
          </p>
          <p className="font-mono text-[11px] tracking-wider text-zinc-500">
            {data.siteSettings.tagline}
          </p>
        </div>
      </div>
    </footer>
  );
}
