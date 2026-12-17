import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import type { SupportedLang } from '../types/cms';

export function Navbar() {
  const { t, lang, setLang } = useLanguage();
  const location = useLocation();
  const [mobileOpen, setMobileOpen] = useState(false);

  const navLinks = [
    { to: '/services', label: t.nav.services },
    { to: '/projects', label: t.nav.projects },
    { to: '/process', label: t.nav.process },
    { to: '/blog', label: t.nav.insights },
    { to: '/contact', label: t.nav.contact },
  ];

  const isActive = (path: string) =>
    location.pathname === path || location.pathname.startsWith(`${path}/`);

  return (
    <header className="sticky top-0 z-40 border-b border-slate-800/80 bg-[#06080D]/90 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-8 px-4 sm:px-6 lg:px-8">
        {/* Zone 1: Single-element brand wordmark */}
        <Link
          to="/"
          onClick={() => setMobileOpen(false)}
          className="font-display text-lg font-semibold tracking-tight text-[#F4F6FA] whitespace-nowrap shrink-0"
        >
          52 Tech Solutions
        </Link>

        {/* Zone 2: 5 concise single-line navigation links */}
        <nav aria-label="Primary Navigation" className="hidden md:flex items-center gap-7">
          {navLinks.map((item) => (
            <Link
              key={item.to}
              to={item.to}
              className={`relative py-1 text-sm font-medium whitespace-nowrap shrink-0 transition-colors ${
                isActive(item.to)
                  ? 'text-[#F4F6FA]'
                  : 'text-slate-300 hover:text-[#F4F6FA]'
              }`}
            >
              {item.label}
              {isActive(item.to) && (
                <span
                  aria-hidden="true"
                  className="absolute inset-x-0 -bottom-[21px] h-[2px] bg-[#3B82F6]"
                />
              )}
            </Link>
          ))}
        </nav>

        {/* Zone 3: 1 primary action (plus mobile menu button on small screens) */}
        <div className="flex items-center gap-3 shrink-0">
          <Link
            to="/contact"
            className="hidden md:inline-flex items-center justify-center rounded-lg bg-[#2563EB] px-4 py-2 text-xs font-semibold text-white whitespace-nowrap shrink-0 transition-all duration-150 hover:bg-[#3B82F6] active:scale-[0.98]"
          >
            {t.nav.startProject}
          </Link>

          <button
            type="button"
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
            onClick={() => setMobileOpen((prev) => !prev)}
            className="inline-flex h-11 w-11 items-center justify-center rounded-lg border border-slate-800 text-slate-200 md:hidden hover:border-slate-700"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileOpen && (
        <div className="border-t border-slate-800 bg-[#06080D] px-4 pb-6 pt-4 md:hidden">
          <nav aria-label="Mobile Navigation" className="flex flex-col gap-1">
            {[
              { to: '/', label: 'Home' },
              { to: '/about', label: t.nav.about },
              { to: '/services', label: t.nav.services },
              { to: '/projects', label: t.nav.projects },
              { to: '/technologies', label: t.nav.technologies },
              { to: '/process', label: t.nav.process },
              { to: '/blog', label: t.nav.insights },
              { to: '/testimonials', label: t.nav.testimonials },
              { to: '/faq', label: t.nav.faq },
              { to: '/legal', label: t.nav.legal },
              { to: '/contact', label: t.nav.contact },
            ].map((link) => (
              <Link
                key={link.to}
                to={link.to}
                onClick={() => setMobileOpen(false)}
                className={`flex min-h-[44px] items-center rounded-lg px-3 text-sm font-medium ${
                  location.pathname === link.to
                    ? 'bg-[#0D111A] text-[#60A5FA]'
                    : 'text-slate-200 hover:bg-[#0D111A]'
                }`}
              >
                {link.label}
              </Link>
            ))}
          </nav>

          <div className="mt-4 border-t border-slate-800 pt-4 flex items-center justify-between gap-4">
            <div className="flex items-center gap-1 rounded-lg bg-[#0D111A] p-1 border border-slate-800">
              {(['en', 'hi', 'mr'] as SupportedLang[]).map((code) => (
                <button
                  key={code}
                  type="button"
                  onClick={() => setLang(code)}
                  className={`min-h-[36px] px-3 text-xs font-medium rounded-md transition-colors ${
                    lang === code ? 'bg-[#2563EB] text-white' : 'text-slate-300'
                  }`}
                >
                  {code === 'en' ? 'EN' : code === 'hi' ? 'हिन्दी' : 'मराठी'}
                </button>
              ))}
            </div>
            <Link
              to="/contact"
              onClick={() => setMobileOpen(false)}
              className="inline-flex min-h-[44px] items-center justify-center rounded-lg bg-[#2563EB] px-4 text-xs font-semibold text-white whitespace-nowrap"
            >
              {t.nav.startProject}
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}
