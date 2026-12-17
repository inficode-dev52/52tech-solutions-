import React, { useEffect } from 'react';
import { BrowserRouter, Route, Routes, useLocation } from 'react-router-dom';
import { SiteDataProvider } from './context/SiteDataContext';
import { LanguageProvider } from './context/LanguageContext';
import { CookieConsentProvider } from './context/CookieConsentContext';
import { Preloader } from './components/Preloader';
import {
  BackToTopButton,
  DesktopCursorEffect,
  PageTransition,
  ScrollProgressBar,
} from './components/MotionPrimitives';
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';
import { CookieBanner } from './components/CookieBanner';

import { HomePage } from './pages/HomePage';
import { AboutPage } from './pages/AboutPage';
import { ServicesPage } from './pages/ServicesPage';
import { ServiceDetailPage } from './pages/ServiceDetailPage';
import { ProjectsPage } from './pages/ProjectsPage';
import { ProjectDetailPage } from './pages/ProjectDetailPage';
import { TechnologiesPage } from './pages/TechnologiesPage';
import { ProcessPage } from './pages/ProcessPage';
import { BlogPage } from './pages/BlogPage';
import { BlogDetailPage } from './pages/BlogDetailPage';
import { TestimonialsPage } from './pages/TestimonialsPage';
import { FaqPage } from './pages/FaqPage';
import { ContactPage } from './pages/ContactPage';
import { LegalDocumentsPage } from './pages/LegalDocumentsPage';
import { PrivacyPolicyPage } from './pages/PrivacyPolicyPage';
import { TermsPage } from './pages/TermsPage';
import { CookiePolicyPage } from './pages/CookiePolicyPage';
import { NotFoundPage } from './pages/NotFoundPage';

function ScrollToTopOnRoute() {
  const { pathname, hash } = useLocation();
  useEffect(() => {
    if (hash) return;
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, [pathname, hash]);
  return null;
}

function PublicRoutes() {
  const { pathname } = useLocation();

  return (
    <Routes location={pathname} key={pathname}>
      <Route path="/" element={<PageTransition variant="fade"><HomePage /></PageTransition>} />
      <Route path="/about" element={<PageTransition variant="slide"><AboutPage /></PageTransition>} />
      <Route path="/services" element={<PageTransition variant="scale"><ServicesPage /></PageTransition>} />
      <Route path="/services/:slug" element={<PageTransition variant="slide"><ServiceDetailPage /></PageTransition>} />
      <Route path="/projects" element={<PageTransition variant="scale"><ProjectsPage /></PageTransition>} />
      <Route path="/projects/:slug" element={<PageTransition variant="fade"><ProjectDetailPage /></PageTransition>} />
      <Route path="/technologies" element={<PageTransition variant="slide"><TechnologiesPage /></PageTransition>} />
      <Route path="/process" element={<PageTransition variant="fade"><ProcessPage /></PageTransition>} />
      <Route path="/blog" element={<PageTransition variant="scale"><BlogPage /></PageTransition>} />
      <Route path="/blog/:slug" element={<PageTransition variant="fade"><BlogDetailPage /></PageTransition>} />
      <Route path="/testimonials" element={<PageTransition variant="slide"><TestimonialsPage /></PageTransition>} />
      <Route path="/faq" element={<PageTransition variant="fade"><FaqPage /></PageTransition>} />
      <Route path="/contact" element={<PageTransition variant="scale"><ContactPage /></PageTransition>} />
      <Route path="/legal" element={<PageTransition variant="fade"><LegalDocumentsPage /></PageTransition>} />
      <Route path="/legal/privacy-policy" element={<PageTransition variant="slide"><PrivacyPolicyPage /></PageTransition>} />
      <Route path="/legal/terms-and-conditions" element={<PageTransition variant="slide"><TermsPage /></PageTransition>} />
      <Route path="/legal/cookie-policy" element={<PageTransition variant="slide"><CookiePolicyPage /></PageTransition>} />
      <Route path="*" element={<PageTransition variant="fade"><NotFoundPage /></PageTransition>} />
    </Routes>
  );
}

export default function App() {
  return (
    <SiteDataProvider>
      <LanguageProvider>
        <CookieConsentProvider>
          <BrowserRouter>
            <ScrollToTopOnRoute />
            <Preloader />
            <ScrollProgressBar />
            <DesktopCursorEffect />

            <a
              href="#main-content"
              className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:rounded-lg focus:bg-[#2563EB] focus:px-4 focus:py-2 focus:text-xs focus:font-semibold focus:text-white"
            >
              Skip to main content
            </a>

            <div className="flex min-h-screen flex-col bg-[#06080D] text-[#F4F6FA]">
              <Navbar />
              <main id="main-content" className="flex-1">
                <PublicRoutes />
              </main>
              <Footer />
            </div>

            <BackToTopButton />
            <CookieBanner />
          </BrowserRouter>
        </CookieConsentProvider>
      </LanguageProvider>
    </SiteDataProvider>
  );
}
