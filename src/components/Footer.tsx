import React from 'react';
import { Link } from 'react-router-dom';
import { Mail, MessageSquare } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { useSiteData } from '../context/SiteDataContext';
import { useCookieConsent } from '../context/CookieConsentContext';
import type { SupportedLang } from '../types/cms';

export function Footer() {
  const { t, lang, setLang } = useLanguage();
  const { data } = useSiteData();
  const { openManager } = useCookieConsent();
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-slate-800/80 bg-[#06080D] text-slate-300">
      <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
          {/* Brand & Direct Contact */}
          <div className="lg:col-span-4 space-y-5">
            <div>
              <div className="font-display text-xl font-semibold text-[#F4F6FA]">
                {data.siteSettings.companyName}
              </div>
              <p className="mt-1 font-mono text-xs tracking-wider text-slate-400">
                {data.siteSettings.tagline}
              </p>
            </div>
            <p className="text-sm leading-relaxed text-slate-400 max-w-sm">
              Software development and digital solutions engineered for operational speed, security, and long-term reliability.
            </p>
            <div className="flex flex-col gap-2.5 text-sm">
              <a
                href={`mailto:${data.siteSettings.email}`}
                className="inline-flex items-center gap-2.5 text-slate-200 hover:text-[#60A5FA] transition-colors w-fit"
              >
                <Mail className="h-4 w-4 text-slate-400" aria-hidden="true" />
                <span>{data.siteSettings.email}</span>
              </a>
              <a
                href={data.siteSettings.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2.5 text-slate-200 hover:text-[#60A5FA] transition-colors w-fit"
              >
                <MessageSquare className="h-4 w-4 text-slate-400" aria-hidden="true" />
                <span>WhatsApp: {data.siteSettings.whatsappNumber}</span>
              </a>
            </div>
          </div>

          {/* Services Column */}
          <div className="lg:col-span-3 space-y-4">
            <h2 className="text-sm font-semibold text-[#F4F6FA]">{t.footer.servicesCol}</h2>
            <ul className="space-y-2.5 text-sm">
              {data.services.map((svc) => (
                <li key={svc.id}>
                  <Link
                    to={svc.route}
                    className="text-slate-400 hover:text-[#F4F6FA] transition-colors"
                  >
                    {svc.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Company Column */}
          <div className="lg:col-span-2 space-y-4">
            <h2 className="text-sm font-semibold text-[#F4F6FA]">{t.footer.companyCol}</h2>
            <ul className="space-y-2.5 text-sm">
              <li><Link to="/about" className="text-slate-400 hover:text-[#F4F6FA] transition-colors">{t.nav.about}</Link></li>
              <li><Link to="/projects" className="text-slate-400 hover:text-[#F4F6FA] transition-colors">{t.nav.projects}</Link></li>
              <li><Link to="/technologies" className="text-slate-400 hover:text-[#F4F6FA] transition-colors">{t.nav.technologies}</Link></li>
              <li><Link to="/process" className="text-slate-400 hover:text-[#F4F6FA] transition-colors">{t.nav.process}</Link></li>
              <li><Link to="/blog" className="text-slate-400 hover:text-[#F4F6FA] transition-colors">{t.nav.insights}</Link></li>
              <li><Link to="/testimonials" className="text-slate-400 hover:text-[#F4F6FA] transition-colors">{t.nav.testimonials}</Link></li>
              <li><Link to="/faq" className="text-slate-400 hover:text-[#F4F6FA] transition-colors">{t.nav.faq}</Link></li>
              <li><Link to="/contact" className="text-slate-400 hover:text-[#F4F6FA] transition-colors">{t.nav.contact}</Link></li>
            </ul>
          </div>

          {/* Legal & Language Column */}
          <div className="lg:col-span-3 space-y-6">
            <div className="space-y-4">
              <h2 className="text-sm font-semibold text-[#F4F6FA]">{t.footer.legalCol}</h2>
              <ul className="space-y-2.5 text-sm">
                <li><Link to="/legal" className="text-slate-400 hover:text-[#F4F6FA] transition-colors">{t.footer.legalDocs}</Link></li>
                <li><Link to="/legal/privacy-policy" className="text-slate-400 hover:text-[#F4F6FA] transition-colors">{t.footer.privacy}</Link></li>
                <li><Link to="/legal/terms-and-conditions" className="text-slate-400 hover:text-[#F4F6FA] transition-colors">{t.footer.terms}</Link></li>
                <li><Link to="/legal/cookie-policy" className="text-slate-400 hover:text-[#F4F6FA] transition-colors">{t.footer.cookies}</Link></li>
                <li>
                  <button
                    type="button"
                    onClick={openManager}
                    className="text-slate-400 hover:text-[#60A5FA] transition-colors text-left"
                  >
                    {t.footer.manageCookies}
                  </button>
                </li>
              </ul>
            </div>

            <div className="space-y-2">
              <div className="text-xs font-medium text-slate-400">Language</div>
              <div className="inline-flex items-center gap-1 rounded-lg bg-[#0D111A] p-1 border border-slate-800">
                {(['en', 'hi', 'mr'] as SupportedLang[]).map((code) => (
                  <button
                    key={code}
                    type="button"
                    onClick={() => setLang(code)}
                    className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap ${
                      lang === code
                        ? 'bg-[#2563EB] text-white'
                        : 'text-slate-300 hover:text-white'
                    }`}
                  >
                    {code === 'en' ? 'English' : code === 'hi' ? 'हिन्दी' : 'मराठी'}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>

        <div className="mt-14 flex flex-col gap-4 border-t border-slate-800/80 pt-8 text-xs text-slate-500 sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {year} {data.siteSettings.companyName}. {t.footer.rights}
          </p>
          <div className="flex flex-wrap items-center gap-5">
            <a href="/sitemap.xml" className="hover:text-slate-300 transition-colors">
              sitemap.xml
            </a>
            <a href="/robots.txt" className="hover:text-slate-300 transition-colors">
              robots.txt
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
