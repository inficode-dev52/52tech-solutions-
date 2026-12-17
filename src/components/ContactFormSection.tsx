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
  const [description, setDescription] = useState('');
  const [honeypot, setHoneypot] = useState('');
  const [formLoadedAt] = useState(() => Date.now());

  const [status, setStatus] = useState<'idle' | 'submitting' | 'success' | 'error' | 'fallback'>('idle');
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
          budget: '',
          timeline: '',
          description: description.trim(),
          website_url_check: honeypot,
          elapsedMs: Date.now() - formLoadedAt,
        }),
      });

      let json: { ok?: boolean; error?: string; channels?: { rtdb?: boolean; email?: boolean } } = {};
      try {
        json = await res.json();
      } catch {
        json = {};
      }

      // Rejected for a user-fixable reason (spam trap, rate limit, bad input): show it inline.
      if (res.status === 400 || res.status === 429) {
        setStatus('error');
        setErrorMsg(json.error || 'Please check your details and try again.');
        return;
      }

      const delivered = res.ok && json.ok && (!json.channels || json.channels.rtdb || json.channels.email);
      if (!delivered) {
        // Server could not confirm delivery: hand the enquiry over via WhatsApp / email instead of losing it.
        setStatus('fallback');
        return;
      }

      setStatus('success');
      setName('');
      setEmail('');
      setPhone('');
      setDescription('');
    } catch {
      setStatus('fallback');
    }
  };

  const enquiryText = [
    `New enquiry for ${data.siteSettings.companyName}`,
    `Service: ${service}`,
    `Name: ${name}`,
    `Email: ${email}`,
    phone ? `Phone: ${phone}` : '',
    '',
    description,
  ]
    .filter((line, idx) => line !== '' || idx > 0)
    .join('\n');
  const waLink = `${data.siteSettings.whatsappUrl}${data.siteSettings.whatsappUrl.includes('?') ? '&' : '?'}text=${encodeURIComponent(enquiryText)}`;
  const mailLink = `mailto:${data.siteSettings.email}?subject=${encodeURIComponent(`Enquiry: ${service} — ${name}`)}&body=${encodeURIComponent(enquiryText)}`;

  return (
    <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
      {/* Direct channels */}
      <div className="lg:col-span-5 space-y-6">
        <div className="space-y-3">
          <h2 className="font-display text-2xl font-semibold text-ink sm:text-3xl">
            {t.contact.heading}
          </h2>
          <p className="text-sm leading-relaxed text-zinc-600">
            {t.contact.subheading}
          </p>
        </div>

        <div className="space-y-4 border-t border-slate-200 pt-6">
          <a
            href={data.siteSettings.whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="card-interactive group flex items-center justify-between rounded-xl border border-slate-200 bg-surface p-4 hover:border-accent"
          >
            <div className="flex items-center gap-3.5">
              <MessageSquare className="h-5 w-5 text-accent transition-transform duration-200 group-hover:scale-110" aria-hidden="true" />
              <div>
                <div className="text-sm font-semibold text-ink">{t.contact.whatsappCta}</div>
                <div className="text-xs font-mono text-zinc-600">{data.siteSettings.whatsappNumber}</div>
              </div>
            </div>
            <ArrowRight className="h-4 w-4 text-zinc-500 transition-transform duration-200 group-hover:translate-x-1 group-hover:text-brand" aria-hidden="true" />
          </a>

          <a
            href={`mailto:${data.siteSettings.email}`}
            className="card-interactive group flex items-center justify-between rounded-xl border border-slate-200 bg-surface p-4 hover:border-accent"
          >
            <div className="flex items-center gap-3.5">
              <Mail className="h-5 w-5 text-accent transition-transform duration-200 group-hover:scale-110" aria-hidden="true" />
              <div>
                <div className="text-sm font-semibold text-ink">{t.contact.emailCta}</div>
                <div className="text-xs text-zinc-600">{data.siteSettings.email}</div>
              </div>
            </div>
            <ArrowRight className="h-4 w-4 text-zinc-500 transition-transform duration-200 group-hover:translate-x-1 group-hover:text-brand" aria-hidden="true" />
          </a>
        </div>
      </div>

      {/* Enquiry Form */}
      <div className="lg:col-span-7">
        {status === 'success' ? (
          <div
            role="status"
            className="animate-modal-in rounded-xl border border-emerald-200 bg-emerald-50/60 p-8 space-y-3"
          >
            <div className="flex items-center gap-2.5 text-emerald-700">
              <CheckCircle2 className="h-5 w-5" aria-hidden="true" />
              <h3 className="font-display text-lg font-semibold text-ink">
                {t.contact.successTitle}
              </h3>
            </div>
            <p className="text-sm text-zinc-700 leading-relaxed">{t.contact.successBody}</p>
            <button
              type="button"
              onClick={() => setStatus('idle')}
              className="btn-premium mt-2 inline-flex min-h-[40px] items-center rounded-xl border border-slate-300 bg-canvas px-4 py-2 text-xs font-semibold text-ink hover:border-slate-400"
            >
              Submit Another Enquiry
            </button>
          </div>
        ) : status === 'fallback' ? (
          <div role="status" className="animate-modal-in glass rounded-2xl p-6 sm:p-8 space-y-5">
            <div className="flex items-start gap-3">
              <AlertCircle className="mt-0.5 h-5 w-5 shrink-0 text-accent" aria-hidden="true" />
              <div className="space-y-1.5">
                <h3 className="font-display text-lg font-semibold text-ink">One more tap to send it</h3>
                <p className="text-sm leading-relaxed text-zinc-600">
                  Our online inbox could not confirm your enquiry, so nothing has been lost. Your details are
                  already filled in: send them to us on WhatsApp or email and we will reply the same day.
                </p>
              </div>
            </div>
            <div className="flex flex-col gap-3 sm:flex-row">
              <a
                href={waLink}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-premium btn-copper inline-flex min-h-[48px] items-center justify-center gap-2 rounded-full px-6 text-sm font-semibold text-white"
              >
                <MessageSquare className="h-4 w-4" aria-hidden="true" />
                <span>Send on WhatsApp</span>
              </a>
              <a
                href={mailLink}
                className="btn-premium glass inline-flex min-h-[48px] items-center justify-center gap-2 rounded-full px-6 text-sm font-semibold text-ink"
              >
                <Mail className="h-4 w-4" aria-hidden="true" />
                <span>Send by email</span>
              </a>
            </div>
            <button
              type="button"
              onClick={() => setStatus('idle')}
              className="text-xs font-medium text-zinc-500 underline-offset-4 hover:text-ink hover:underline"
            >
              Edit my details
            </button>
          </div>
        ) : (
          <form
            onSubmit={handleSubmit}
            noValidate
            className="glass rounded-2xl p-6 sm:p-8 space-y-5"
          >
            {/* Hidden honeypot field */}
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
              <label htmlFor="contact-service" className="block text-xs font-semibold text-zinc-700 mb-2">
                {t.contact.serviceLabel} *
              </label>
              <select
                id="contact-service"
                required
                value={service}
                onChange={(e) => setService(e.target.value)}
                className="w-full min-h-[44px] rounded-xl border border-slate-300 bg-canvas px-3.5 text-sm text-ink focus:border-accent focus:outline-none"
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
                <label htmlFor="contact-name" className="block text-xs font-semibold text-zinc-700 mb-2">
                  {t.contact.nameLabel} *
                </label>
                <input
                  id="contact-name"
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Aarav Sharma"
                  className="w-full min-h-[44px] rounded-xl border border-slate-300 bg-canvas px-3.5 text-sm text-ink placeholder:text-zinc-400 focus:border-accent focus:outline-none"
                />
              </div>
              <div>
                <label htmlFor="contact-email" className="block text-xs font-semibold text-zinc-700 mb-2">
                  {t.contact.emailLabel} *
                </label>
                <input
                  id="contact-email"
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="name@company.com"
                  className="w-full min-h-[44px] rounded-xl border border-slate-300 bg-canvas px-3.5 text-sm text-ink placeholder:text-zinc-400 focus:border-accent focus:outline-none"
                />
              </div>
            </div>

            <div>
              <label htmlFor="contact-phone" className="block text-xs font-semibold text-zinc-700 mb-2">
                {t.contact.phoneLabel}
              </label>
              <input
                id="contact-phone"
                type="tel"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                placeholder="+91 98XXXXXXXX"
                className="w-full min-h-[48px] rounded-xl border border-slate-300 bg-canvas px-4 text-sm text-ink placeholder:text-zinc-400 focus:border-accent focus:outline-none"
              />
            </div>

            <div>
              <label htmlFor="contact-desc" className="block text-xs font-semibold text-zinc-700 mb-2">
                {t.contact.descriptionLabel} *
              </label>
              <textarea
                id="contact-desc"
                required
                rows={4}
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                placeholder="Outline your goals, key workflows, users, or existing tools..."
                className="w-full rounded-xl border border-slate-300 bg-canvas p-3.5 text-sm text-ink placeholder:text-zinc-400 focus:border-accent focus:outline-none"
              />
            </div>

            {status === 'error' && errorMsg && (
              <div
                role="alert"
                className="flex items-start gap-2.5 rounded-lg border border-red-200 bg-red-50 p-3.5 text-xs text-red-800"
              >
                <AlertCircle className="h-4 w-4 shrink-0 text-red-600 mt-0.5" aria-hidden="true" />
                <span>{errorMsg}</span>
              </div>
            )}

            <button
              type="submit"
              disabled={status === 'submitting'}
              className="btn-premium btn-copper group inline-flex min-h-[50px] w-full items-center justify-center gap-2 rounded-full px-8 py-3 text-sm font-semibold text-white disabled:cursor-not-allowed disabled:opacity-60 sm:w-auto"
            >
              {status === 'submitting' ? (
                <>
                  <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
                  <span>{t.contact.submitting}</span>
                </>
              ) : (
                <>
                  <span>{t.contact.submitButton}</span>
                  <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" aria-hidden="true" />
                </>
              )}
            </button>
          </form>
        )}
      </div>
    </div>
  );
}
