import React, { useState } from 'react';
import { ArrowRight, CheckCircle2, AlertCircle, Loader2, Mail, MessageSquare } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { useSiteData } from '../context/SiteDataContext';

interface ContactFormProps {
  defaultService?: string;
}

export function ContactFormSection({ defaultService = '' }: ContactFormProps) {
  const { t } = useLanguage();
  const { data } = useSiteData();

  const [service, setService] = useState(defaultService);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [budget, setBudget] = useState('');
  const [timeline, setTimeline] = useState('');
  const [description, setDescription] = useState('');
  const [honeypot, setHoneypot] = useState('');
  const [formLoadedAt] = useState(() => Date.now());

  const [status, setStatus] = useState<'idle' | 'submitting' | 'success' | 'error'>('idle');
  const [errorMsg, setErrorMsg] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg('');

    if (!service.trim()) {
      setStatus('error');
      setErrorMsg('Please select a required service.');
      return;
    }
    if (name.trim().length < 2) {
      setStatus('error');
      setErrorMsg('Please enter your full name.');
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setStatus('error');
      setErrorMsg('Please enter a valid email address.');
      return;
    }
    if (description.trim().length < 15) {
      setStatus('error');
      setErrorMsg('Please describe your project requirements (at least 15 characters).');
      return;
    }

    setStatus('submitting');

    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'X-Requested-With': 'XMLHttpRequest',
        },
        body: JSON.stringify({
          service: service.trim(),
          name: name.trim(),
          email: email.trim(),
          phone: phone.trim(),
          budget: budget.trim(),
          timeline: timeline.trim(),
          description: description.trim(),
          website_url_check: honeypot,
          elapsedMs: Date.now() - formLoadedAt,
        }),
      });

      const json = (await res.json()) as { ok?: boolean; error?: string };
      if (!res.ok || !json.ok) {
        setStatus('error');
        setErrorMsg(json.error || 'Unable to submit enquiry right now. Please email or message on WhatsApp.');
        return;
      }

      setStatus('success');
      setName('');
      setEmail('');
      setPhone('');
      setBudget('');
      setTimeline('');
      setDescription('');
    } catch {
      setStatus('error');
      setErrorMsg('Network connection error. Please retry or contact us directly via email/WhatsApp.');
    }
  };

  return (
    <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
      {/* Direct channels */}
      <div className="lg:col-span-5 space-y-6">
        <div className="space-y-3">
          <h2 className="font-display text-2xl font-semibold text-[#F4F6FA] sm:text-3xl">
            {t.contact.heading}
          </h2>
          <p className="text-sm leading-relaxed text-slate-300">
            {t.contact.subheading}
          </p>
        </div>

        <div className="space-y-4 border-t border-slate-800/80 pt-6">
          <a
            href={data.siteSettings.whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center justify-between rounded-xl border border-slate-800 bg-[#0D111A] p-4 transition-colors hover:border-[#3B82F6]"
          >
            <div className="flex items-center gap-3.5">
              <MessageSquare className="h-5 w-5 text-[#3B82F6]" aria-hidden="true" />
              <div>
                <div className="text-sm font-semibold text-[#F4F6FA]">{t.contact.whatsappCta}</div>
                <div className="text-xs font-mono text-slate-400">{data.siteSettings.whatsappNumber}</div>
              </div>
            </div>
            <ArrowRight className="h-4 w-4 text-slate-400" aria-hidden="true" />
          </a>

          <a
            href={`mailto:${data.siteSettings.email}`}
            className="flex items-center justify-between rounded-xl border border-slate-800 bg-[#0D111A] p-4 transition-colors hover:border-[#3B82F6]"
          >
            <div className="flex items-center gap-3.5">
              <Mail className="h-5 w-5 text-[#3B82F6]" aria-hidden="true" />
              <div>
                <div className="text-sm font-semibold text-[#F4F6FA]">{t.contact.emailCta}</div>
                <div className="text-xs text-slate-400">{data.siteSettings.email}</div>
              </div>
            </div>
            <ArrowRight className="h-4 w-4 text-slate-400" aria-hidden="true" />
          </a>
        </div>
      </div>

      {/* Enquiry Form */}
      <div className="lg:col-span-7">
        {status === 'success' ? (
          <div
            role="status"
            className="rounded-xl border border-emerald-800/60 bg-[#0D111A] p-8 space-y-3"
          >
            <div className="flex items-center gap-2.5 text-emerald-400">
              <CheckCircle2 className="h-5 w-5" aria-hidden="true" />
              <h3 className="font-display text-lg font-semibold text-[#F4F6FA]">
                {t.contact.successTitle}
              </h3>
            </div>
            <p className="text-sm text-slate-300 leading-relaxed">{t.contact.successBody}</p>
            <button
              type="button"
              onClick={() => setStatus('idle')}
              className="mt-2 inline-flex min-h-[40px] items-center rounded-lg border border-slate-700 px-4 py-2 text-xs font-semibold text-slate-200 hover:border-slate-500"
            >
              Submit Another Enquiry
            </button>
          </div>
        ) : (
          <form
            onSubmit={handleSubmit}
            noValidate
            className="rounded-xl border border-slate-800/90 bg-[#0D111A] p-6 sm:p-8 space-y-5"
          >
            {/* Hidden honeypot field for spam protection */}
            <div className="sr-only" aria-hidden="true">
              <label htmlFor="website_url_check">Leave this field empty</label>
              <input
                id="website_url_check"
                name="website_url_check"
                type="text"
                tabIndex={-1}
                autoComplete="off"
                value={honeypot}
                onChange={(e) => setHoneypot(e.target.value)}
              />
            </div>

            <div>
              <label htmlFor="contact-service" className="block text-xs font-medium text-slate-300 mb-2">
                {t.contact.serviceLabel} *
              </label>
              <select
                id="contact-service"
                required
                value={service}
                onChange={(e) => setService(e.target.value)}
                className="w-full min-h-[44px] rounded-lg border border-slate-700/80 bg-[#06080D] px-3.5 text-sm text-[#F4F6FA] focus:border-[#3B82F6] focus:outline-none"
              >
                <option value="">{t.contact.servicePlaceholder}</option>
                {data.services.map((svc) => (
                  <option key={svc.id} value={svc.title}>
                    {svc.title}
                  </option>
                ))}
                <option value="General Technical Consultation">General Technical Consultation</option>
              </select>
            </div>

            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
              <div>
                <label htmlFor="contact-name" className="block text-xs font-medium text-slate-300 mb-2">
                  {t.contact.nameLabel} *
                </label>
                <input
                  id="contact-name"
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Aarav Sharma"
                  className="w-full min-h-[44px] rounded-lg border border-slate-700/80 bg-[#06080D] px-3.5 text-sm text-[#F4F6FA] placeholder:text-slate-600 focus:border-[#3B82F6] focus:outline-none"
                />
              </div>
              <div>
                <label htmlFor="contact-email" className="block text-xs font-medium text-slate-300 mb-2">
                  {t.contact.emailLabel} *
                </label>
                <input
                  id="contact-email"
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="name@company.com"
                  className="w-full min-h-[44px] rounded-lg border border-slate-700/80 bg-[#06080D] px-3.5 text-sm text-[#F4F6FA] placeholder:text-slate-600 focus:border-[#3B82F6] focus:outline-none"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 gap-5 sm:grid-cols-3">
              <div>
                <label htmlFor="contact-phone" className="block text-xs font-medium text-slate-300 mb-2">
                  {t.contact.phoneLabel}
                </label>
                <input
                  id="contact-phone"
                  type="tel"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="+91 98XXXXXXXX"
                  className="w-full min-h-[44px] rounded-lg border border-slate-700/80 bg-[#06080D] px-3.5 text-sm text-[#F4F6FA] placeholder:text-slate-600 focus:border-[#3B82F6] focus:outline-none"
                />
              </div>
              <div>
                <label htmlFor="contact-budget" className="block text-xs font-medium text-slate-300 mb-2">
                  {t.contact.budgetLabel}
                </label>
                <select
                  id="contact-budget"
                  value={budget}
                  onChange={(e) => setBudget(e.target.value)}
                  className="w-full min-h-[44px] rounded-lg border border-slate-700/80 bg-[#06080D] px-3.5 text-sm text-[#F4F6FA] focus:border-[#3B82F6] focus:outline-none"
                >
                  <option value="">Prefer to discuss</option>
                  <option value="Under ₹50,000">Under ₹50,000</option>
                  <option value="₹50,000 – ₹1,50,000">₹50,000 – ₹1,50,000</option>
                  <option value="₹1,50,000 – ₹5,00,000">₹1,50,000 – ₹5,00,000</option>
                  <option value="₹5,00,000+">₹5,00,000+</option>
                </select>
              </div>
              <div>
                <label htmlFor="contact-timeline" className="block text-xs font-medium text-slate-300 mb-2">
                  {t.contact.timelineLabel}
                </label>
                <select
                  id="contact-timeline"
                  value={timeline}
                  onChange={(e) => setTimeline(e.target.value)}
                  className="w-full min-h-[44px] rounded-lg border border-slate-700/80 bg-[#06080D] px-3.5 text-sm text-[#F4F6FA] focus:border-[#3B82F6] focus:outline-none"
                >
                  <option value="">Flexible</option>
                  <option value="Immediate (2–4 weeks)">Immediate (2–4 weeks)</option>
                  <option value="1–2 months">1–2 months</option>
                  <option value="3+ months">3+ months</option>
                </select>
              </div>
            </div>

            <div>
              <label htmlFor="contact-desc" className="block text-xs font-medium text-slate-300 mb-2">
                {t.contact.descriptionLabel} *
              </label>
              <textarea
                id="contact-desc"
                required
                rows={4}
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                placeholder="Outline your goals, key workflows, users, or existing tools..."
                className="w-full rounded-lg border border-slate-700/80 bg-[#06080D] p-3.5 text-sm text-[#F4F6FA] placeholder:text-slate-600 focus:border-[#3B82F6] focus:outline-none"
              />
            </div>

            {status === 'error' && errorMsg && (
              <div
                role="alert"
                className="flex items-start gap-2.5 rounded-lg border border-red-800/70 bg-red-950/30 p-3.5 text-xs text-red-200"
              >
                <AlertCircle className="h-4 w-4 shrink-0 text-red-400 mt-0.5" aria-hidden="true" />
                <span>{errorMsg}</span>
              </div>
            )}

            <button
              type="submit"
              disabled={status === 'submitting'}
              className="inline-flex min-h-[46px] w-full items-center justify-center gap-2 rounded-lg bg-[#2563EB] px-6 py-3 text-sm font-semibold text-white transition-all duration-150 hover:bg-[#3B82F6] active:scale-[0.99] disabled:opacity-60 sm:w-auto"
            >
              {status === 'submitting' ? (
                <>
                  <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
                  <span>{t.contact.submitting}</span>
                </>
              ) : (
                <>
                  <span>{t.contact.submitButton}</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </>
              )}
            </button>
          </form>
        )}
      </div>
    </div>
  );
}
