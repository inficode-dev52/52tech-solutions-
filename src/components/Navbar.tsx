import React, { useEffect, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { ArrowRight, Menu, X } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { BrandMark } from './BrandLogo';
import type { SupportedLang } from '../types/cms';

export function Navbar() {
  const { t, lang, setLang } = useLanguage();
  const location = useLocation();
  const [mobileOpen, setMobileOpen] = useState(false);

  const navLinks = [
    { to: '/services', label: t.nav.services },
    { to: '/projects', label: t.nav.projects },
    { to: '/about', label: t.nav.about },
    { to: '/contact', label: t.nav.contact },
  ];

  const isActive = (path: string) =>
    location.pathname === path || location.pathname.startsWith(`${path}/`);

  useEffect(() => {
    setMobileOpen(false);
  }, [location.pathname]);

  useEffect(() => {
    if (!mobileOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMobileOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [mobileOpen]);

  return (
    <header className="sticky top-0 z-40 border-b border-white/[0.07] bg-canvas/70 backdrop-blur-xl backdrop-saturate-150">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-8 px-4 sm:px-6 lg:px-8">
        {/* Zone 1: Custom geometric logo + single-line brand wordmark */}
        <Link
          to="/"
          onClick={() => setMobileOpen(false)}
          className="group inline-flex items-center gap-2.5 font-display text-lg font-bold tracking-tight text-ink whitespace-nowrap shrink-0"
        >
          <BrandMark
            size={30}
            className="transition-transform duration-200 group-hover:scale-105"
          />
          <span>52 Tech Solutions</span>
        </Link>

        {/* Zone 2: Clean 5-link minimal navigation */}
        <nav aria-label="Primary Navigation" className="hidden md:flex items-center gap-7">
          {navLinks.map((item) => {
            const active = isActive(item.to);
            return (
              <Link
                key={item.to}
                to={item.to}
                className={`group relative py-1 text-sm font-medium whitespace-nowrap shrink-0 transition-colors duration-150 ${
                  active ? 'text-ink' : 'text-zinc-600 hover:text-ink'
                }`}
              >
                <span>{item.label}</span>
                <span
                  aria-hidden="true"
                  className={`absolute inset-x-0 -bottom-[21px] h-[2px] origin-left bg-accent transition-transform duration-200 ${
                    active ? 'scale-x-100' : 'scale-x-0 group-hover:scale-x-100'
                  }`}
                />
              </Link>
            );
          })}
        </nav>

        {/* Zone 3: Single primary action + mobile drawer trigger */}
        <div className="flex items-center gap-3 shrink-0">
          <div className="hidden items-center gap-0.5 md:flex" role="group" aria-label="Language">
            {(['en', 'hi', 'mr'] as SupportedLang[]).map((code) => (
              <button
                key={code}
                type="button"
                onClick={() => setLang(code)}
                className={`rounded-full px-2.5 py-1 text-xs font-medium transition-colors ${
                  lang === code ? 'text-ink bg-white/10' : 'text-zinc-500 hover:text-ink'
                }`}
              >
                {code === 'en' ? 'EN' : code === 'hi' ? 'हि' : 'मरा'}
              </button>
            ))}
          </div>
          <Link
            to="/contact"
            className="btn-premium btn-copper group hidden md:inline-flex items-center justify-center gap-1.5 rounded-full px-5 py-2.5 text-xs font-semibold text-white whitespace-nowrap shrink-0"
          >
            <span>{t.nav.startProject}</span>
            <ArrowRight
              className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-0.5"
              aria-hidden="true"
            />
          </Link>

          <button
            type="button"
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
            onClick={() => setMobileOpen((prev) => !prev)}
            className="glass inline-flex h-11 w-11 items-center justify-center rounded-full text-ink md:hidden transition-colors active:scale-95"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Compact Animated Mobile Navigation Drawer */}
      {mobileOpen && (
        <div className="animate-drawer-down border-t border-white/[0.07] bg-canvas/95 px-4 pb-5 pt-3 backdrop-blur-xl md:hidden shadow-2xl shadow-black/60">
          <nav aria-label="Mobile Navigation" className="grid grid-cols-2 gap-1">
            {[
              { to: '/', label: 'Home' },
              { to: '/about', label: t.nav.about },
              { to: '/services', label: t.nav.services },
              { to: '/projects', label: t.nav.projects },
              { to: '/blog', label: t.nav.insights },
              { to: '/contact', label: t.nav.contact },
            ].map((link) => (
              <Link
                key={link.to}
                to={link.to}
                onClick={() => setMobileOpen(false)}
                className={`flex min-h-[44px] items-center rounded-lg px-3 text-sm font-medium transition-colors ${
                  location.pathname === link.to
                    ? 'bg-orange-50 text-brand'
                    : 'text-zinc-700 hover:bg-slate-50'
                }`}
              >
                {link.label}
              </Link>
            ))}
          </nav>

          <div className="mt-4 border-t border-slate-200 pt-4 flex items-center justify-between gap-3">
            <div className="flex items-center gap-1 rounded-lg bg-slate-100 p-1 border border-slate-200">
              {(['en', 'hi', 'mr'] as SupportedLang[]).map((code) => (
                <button
                  key={code}
                  type="button"
                  onClick={() => setLang(code)}
                  className={`min-h-[36px] px-2.5 text-xs font-medium rounded-md transition-colors ${
                    lang === code ? 'bg-cta text-white' : 'text-zinc-700'
                  }`}
                >
                  {code === 'en' ? 'EN' : code === 'hi' ? 'हिन्दी' : 'मराठी'}
                </button>
              ))}
            </div>
            <Link
              to="/contact"
              onClick={() => setMobileOpen(false)}
              className="btn-premium btn-copper inline-flex min-h-[44px] items-center justify-center gap-1.5 rounded-full px-5 text-xs font-semibold text-white whitespace-nowrap"
            >
              <span>{t.nav.startProject}</span>
              <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}
