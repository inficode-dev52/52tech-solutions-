import React, { useEffect, useState } from 'react';
import {
  onAuthStateChanged,
  signInWithEmailAndPassword,
  signInWithPopup,
  signOut,
  type User,
} from 'firebase/auth';
import { ref, onValue, set, remove, push } from 'firebase/database';
import {
  AUTHORIZED_ADMIN_UID,
  auth,
  googleProvider,
  isValidHttpsPdfUrl,
  rtdb,
} from './firebase';

interface LegalDoc {
  id: string;
  title: string;
  description: string;
  category: 'Privacy' | 'Terms' | 'Service Agreement' | 'Compliance' | 'Technical Policy';
  language: 'en' | 'hi' | 'mr';
  pdfUrl: string;
  displayOrder: number;
  published: boolean;
  showPreview: boolean;
  showDownload: boolean;
  updatedAt: string;
}

interface EnquiryItem {
  id: string;
  service: string;
  name: string;
  email: string;
  phone?: string;
  budget?: string;
  timeline?: string;
  description: string;
  status: string;
  createdAt: string;
}

export default function AdminApp() {
  const [user, setUser] = useState<User | null>(null);
  const [authReady, setAuthReady] = useState(false);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [authError, setAuthError] = useState('');

  const [tab, setTab] = useState<'pdfs' | 'enquiries' | 'settings'>('pdfs');
  const [docs, setDocs] = useState<LegalDoc[]>([]);
  const [enquiries, setEnquiries] = useState<EnquiryItem[]>([]);
  const [canonicalDomain, setCanonicalDomain] = useState('');
  const [statusMessage, setStatusMessage] = useState('');

  // Link-based PDF editor state (NO file upload)
  const [editingId, setEditingId] = useState<string | null>(null);
  const [docTitle, setDocTitle] = useState('');
  const [docDesc, setDocDesc] = useState('');
  const [docCategory, setDocCategory] = useState<LegalDoc['category']>('Privacy');
  const [docLang, setDocLang] = useState<LegalDoc['language']>('en');
  const [docOrder, setDocOrder] = useState(1);
  const [docUrl, setDocUrl] = useState('');
  const [docPublished, setDocPublished] = useState(true);
  const [docPreview, setDocPreview] = useState(true);
  const [docDownload, setDocDownload] = useState(true);

  useEffect(() => {
    return onAuthStateChanged(auth, async (u) => {
      if (u) {
        await u.getIdToken(true);
        if (u.uid !== AUTHORIZED_ADMIN_UID) {
          setAuthError('Signed-in account is not authorized for 52 Tech Solutions administration.');
          await signOut(auth);
          setUser(null);
        } else {
          setUser(u);
          setAuthError('');
        }
      } else {
        setUser(null);
      }
      setAuthReady(true);
    });
  }, []);

  useEffect(() => {
    if (!user || user.uid !== AUTHORIZED_ADMIN_UID) return;

    const unsubDocs = onValue(ref(rtdb, 'public/legalDocuments'), (snap) => {
      if (!snap.exists()) {
        setDocs([]);
        return;
      }
      const list = Object.values(snap.val() as Record<string, LegalDoc>).sort(
        (a, b) => a.displayOrder - b.displayOrder
      );
      setDocs(list);
    });

    const unsubEnquiries = onValue(ref(rtdb, 'private/enquiries'), (snap) => {
      if (!snap.exists()) {
        setEnquiries([]);
        return;
      }
      const list = Object.values(snap.val() as Record<string, EnquiryItem>).sort((a, b) =>
        b.createdAt.localeCompare(a.createdAt)
      );
      setEnquiries(list);
    });

    const unsubDomain = onValue(ref(rtdb, 'public/siteSettings/canonicalDomain'), (snap) => {
      setCanonicalDomain(snap.exists() ? String(snap.val()) : '');
    });

    return () => {
      unsubDocs();
      unsubEnquiries();
      unsubDomain();
    };
  }, [user]);

  const handleEmailLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setAuthError('');
    try {
      await signInWithEmailAndPassword(auth, email, password);
    } catch {
      setAuthError('Invalid credentials or authentication failed.');
    }
  };

  const handleGoogleLogin = async () => {
    setAuthError('');
    try {
      await signInWithPopup(auth, googleProvider);
    } catch {
      setAuthError('Google sign-in was cancelled or rejected.');
    }
  };

  const resetForm = () => {
    setEditingId(null);
    setDocTitle('');
    setDocDesc('');
    setDocCategory('Privacy');
    setDocLang('en');
    setDocOrder(docs.length + 1);
    setDocUrl('');
    setDocPublished(true);
    setDocPreview(true);
    setDocDownload(true);
  };

  const handleSavePdfLink = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatusMessage('');
    if (!isValidHttpsPdfUrl(docUrl)) {
      setStatusMessage('Error: PDF URL must be a valid external HTTPS link (https://...).');
      return;
    }
    if (!docTitle.trim()) {
      setStatusMessage('Error: Document title is required.');
      return;
    }

    const id = editingId || push(ref(rtdb, 'public/legalDocuments')).key || `doc_${Date.now()}`;
    const payload: LegalDoc = {
      id,
      title: docTitle.trim(),
      description: docDesc.trim(),
      category: docCategory,
      language: docLang,
      pdfUrl: docUrl.trim(),
      displayOrder: Number(docOrder) || 1,
      published: docPublished,
      showPreview: docPreview,
      showDownload: docDownload,
      updatedAt: new Date().toISOString().slice(0, 10),
    };

    try {
      await set(ref(rtdb, `public/legalDocuments/${id}`), payload);
      setStatusMessage(`Saved external PDF record "${payload.title}".`);
      resetForm();
    } catch {
      setStatusMessage('Error: Database write denied. Check Firebase RTDB rules and authentication.');
    }
  };

  const togglePublish = async (doc: LegalDoc) => {
    await set(ref(rtdb, `public/legalDocuments/${doc.id}`), {
      ...doc,
      published: !doc.published,
      updatedAt: new Date().toISOString().slice(0, 10),
    });
  };

  const deleteDoc = async (id: string) => {
    await remove(ref(rtdb, `public/legalDocuments/${id}`));
  };

  const saveCanonicalDomain = async (e: React.FormEvent) => {
    e.preventDefault();
    const cleaned = canonicalDomain.trim().replace(/\/+$/, '');
    if (cleaned && !cleaned.startsWith('https://')) {
      setStatusMessage('Error: Canonical domain must start with https://');
      return;
    }
    await set(ref(rtdb, 'public/siteSettings/canonicalDomain'), cleaned);
    setStatusMessage('Updated canonical domain setting in Firebase RTDB.');
  };

  if (!authReady) {
    return <div className="min-h-screen bg-white p-10 text-sm text-zinc-600">Verifying session...</div>;
  }

  if (!user) {
    return (
      <main className="mx-auto flex min-h-screen max-w-md flex-col justify-center bg-white px-6 text-[#18181B]">
        <div className="rounded-xl border border-slate-200 bg-[#F8FAFC] p-8 space-y-6">
          <div>
            <h1 className="text-xl font-semibold text-[#18181B]">52 Tech Solutions — Admin Portal</h1>
            <p className="mt-1 text-xs text-zinc-600">
              Independent administration control plane. Authorized Firebase Auth required.
            </p>
          </div>

          <form onSubmit={handleEmailLogin} className="space-y-4">
            <input
              type="email"
              required
              placeholder="Admin email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-[#18181B]"
            />
            <input
              type="password"
              required
              placeholder="Password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-[#18181B]"
            />
            <button
              type="submit"
              className="w-full rounded-lg bg-[#C2410C] py-2.5 text-sm font-semibold text-white hover:bg-[#9A3412]"
            >
              Sign In
            </button>
          </form>

          <button
            type="button"
            onClick={handleGoogleLogin}
            className="w-full rounded-lg border border-slate-300 bg-white py-2.5 text-xs font-semibold text-[#18181B] hover:border-slate-400"
          >
            Sign In with Google
          </button>

          {authError && <p className="text-xs text-red-700">{authError}</p>}
        </div>
      </main>
    );
  }

  return (
    <div className="min-h-screen bg-white text-[#18181B]">
      <header className="border-b border-slate-200 bg-[#F8FAFC] px-6 py-4 flex items-center justify-between">
        <div>
          <h1 className="text-lg font-semibold text-[#18181B]">52 Tech Solutions Admin</h1>
          <p className="text-xs text-zinc-500">Link-based CMS · Firebase RTDB · Zero Storage</p>
        </div>
        <button
          type="button"
          onClick={() => signOut(auth)}
          className="rounded-lg border border-slate-300 bg-white px-3 py-1.5 text-xs font-medium text-[#18181B] hover:border-slate-400"
        >
          Sign Out
        </button>
      </header>

      <main className="mx-auto max-w-6xl px-6 py-8 space-y-8">
        <div className="flex gap-2 border-b border-slate-200 pb-4">
          {(['pdfs', 'enquiries', 'settings'] as const).map((t) => (
            <button
              key={t}
              type="button"
              onClick={() => setTab(t)}
              className={`rounded-lg px-4 py-2 text-xs font-semibold ${
                tab === t ? 'bg-[#C2410C] text-white' : 'bg-slate-100 text-zinc-700'
              }`}
            >
              {t === 'pdfs' ? 'Link-Based PDF Manager' : t === 'enquiries' ? 'Private Enquiries' : 'Site & SEO Settings'}
            </button>
          ))}
        </div>

        {statusMessage && (
          <div className="rounded-lg border border-slate-200 bg-[#F8FAFC] px-4 py-3 text-xs text-[#18181B]">
            {statusMessage}
          </div>
        )}

        {tab === 'pdfs' && (
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
            <form
              onSubmit={handleSavePdfLink}
              className="lg:col-span-5 rounded-xl border border-slate-200 bg-[#F8FAFC] p-6 space-y-4"
            >
              <h2 className="text-base font-semibold">
                {editingId ? 'Edit External PDF Record' : 'Add External HTTPS PDF Link'}
              </h2>
              <p className="text-xs text-zinc-600">
                Manages externally hosted HTTPS PDF URLs and metadata only (no binary file upload).
              </p>

              <input
                type="url"
                required
                placeholder="https://example.com/document.pdf"
                value={docUrl}
                onChange={(e) => setDocUrl(e.target.value)}
                className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-xs text-[#18181B]"
              />
              <input
                type="text"
                required
                placeholder="Document title"
                value={docTitle}
                onChange={(e) => setDocTitle(e.target.value)}
                className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-xs text-[#18181B]"
              />
              <textarea
                rows={3}
                placeholder="Description"
                value={docDesc}
                onChange={(e) => setDocDesc(e.target.value)}
                className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-xs text-[#18181B]"
              />

              <div className="grid grid-cols-3 gap-3">
                <select
                  value={docCategory}
                  onChange={(e) => setDocCategory(e.target.value as LegalDoc['category'])}
                  className="rounded-lg border border-slate-300 bg-white px-2 py-2 text-xs text-[#18181B]"
                >
                  <option value="Privacy">Privacy</option>
                  <option value="Terms">Terms</option>
                  <option value="Service Agreement">Service Agreement</option>
                  <option value="Compliance">Compliance</option>
                  <option value="Technical Policy">Technical Policy</option>
                </select>
                <select
                  value={docLang}
                  onChange={(e) => setDocLang(e.target.value as LegalDoc['language'])}
                  className="rounded-lg border border-slate-300 bg-white px-2 py-2 text-xs text-[#18181B]"
                >
                  <option value="en">EN</option>
                  <option value="hi">HI</option>
                  <option value="mr">MR</option>
                </select>
                <input
                  type="number"
                  min={1}
                  value={docOrder}
                  onChange={(e) => setDocOrder(Number(e.target.value))}
                  className="rounded-lg border border-slate-300 bg-white px-2 py-2 text-xs text-[#18181B]"
                />
              </div>

              <div className="space-y-2 text-xs text-zinc-700">
                <label className="flex items-center gap-2">
                  <input type="checkbox" checked={docPublished} onChange={(e) => setDocPublished(e.target.checked)} />
                  <span>Published (visible on public Legal Center)</span>
                </label>
                <label className="flex items-center gap-2">
                  <input type="checkbox" checked={docPreview} onChange={(e) => setDocPreview(e.target.checked)} />
                  <span>Display Preview PDF button</span>
                </label>
                <label className="flex items-center gap-2">
                  <input type="checkbox" checked={docDownload} onChange={(e) => setDocDownload(e.target.checked)} />
                  <span>Display Download PDF link</span>
                </label>
              </div>

              <div className="flex gap-2">
                <button
                  type="submit"
                  className="rounded-lg bg-[#C2410C] px-4 py-2 text-xs font-semibold text-white hover:bg-[#9A3412]"
                >
                  Save Document Record
                </button>
                {editingId && (
                  <button
                    type="button"
                    onClick={resetForm}
                    className="rounded-lg border border-slate-300 bg-white px-4 py-2 text-xs"
                  >
                    Cancel
                  </button>
                )}
              </div>
            </form>

            <div className="lg:col-span-7 space-y-4">
              {docs.length === 0 ? (
                <div className="rounded-xl border border-slate-200 bg-[#F8FAFC] p-6 text-xs text-zinc-500">
                  No PDF records stored in RTDB yet. Add one using the form.
                </div>
              ) : (
                docs.map((doc) => (
                  <div
                    key={doc.id}
                    className="rounded-xl border border-slate-200 bg-[#F8FAFC] p-5 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between"
                  >
                    <div className="space-y-1">
                      <div className="text-xs text-zinc-500">
                        {doc.category} · {doc.language.toUpperCase()} · Order #{doc.displayOrder} ·{' '}
                        {doc.published ? 'Published' : 'Draft'}
                      </div>
                      <div className="text-sm font-semibold">{doc.title}</div>
                      <div className="text-xs text-zinc-500 break-all">{doc.pdfUrl}</div>
                    </div>
                    <div className="flex flex-wrap gap-2 shrink-0">
                      <button
                        type="button"
                        onClick={() => {
                          setEditingId(doc.id);
                          setDocTitle(doc.title);
                          setDocDesc(doc.description);
                          setDocCategory(doc.category);
                          setDocLang(doc.language);
                          setDocOrder(doc.displayOrder);
                          setDocUrl(doc.pdfUrl);
                          setDocPublished(doc.published);
                          setDocPreview(doc.showPreview);
                          setDocDownload(doc.showDownload);
                        }}
                        className="rounded border border-slate-300 bg-white px-3 py-1 text-xs"
                      >
                        Edit
                      </button>
                      <button
                        type="button"
                        onClick={() => togglePublish(doc)}
                        className="rounded border border-slate-300 bg-white px-3 py-1 text-xs"
                      >
                        {doc.published ? 'Unpublish' : 'Publish'}
                      </button>
                      <button
                        type="button"
                        onClick={() => deleteDoc(doc.id)}
                        className="rounded border border-red-300 bg-white px-3 py-1 text-xs text-red-700"
                      >
                        Delete
                      </button>
                    </div>
                  </div>
                ))
              )}
            </div>
          </div>
        )}

        {tab === 'enquiries' && (
          <div className="space-y-4">
            {enquiries.length === 0 ? (
              <div className="rounded-xl border border-slate-200 bg-[#F8FAFC] p-6 text-xs text-zinc-500">
                No enquiries recorded in private/enquiries yet.
              </div>
            ) : (
              enquiries.map((enq) => (
                <div key={enq.id} className="rounded-xl border border-slate-200 bg-[#F8FAFC] p-5 space-y-2">
                  <div className="flex flex-wrap justify-between text-xs text-zinc-500">
                    <span>{enq.service}</span>
                    <span>{enq.createdAt}</span>
                  </div>
                  <div className="text-sm font-semibold">
                    {enq.name} · {enq.email} {enq.phone ? `· ${enq.phone}` : ''}
                  </div>
                  <p className="text-xs text-zinc-700">{enq.description}</p>
                </div>
              ))
            )}
          </div>
        )}

        {tab === 'settings' && (
          <form onSubmit={saveCanonicalDomain} className="max-w-lg rounded-xl border border-slate-200 bg-[#F8FAFC] p-6 space-y-4">
            <h2 className="text-base font-semibold">Canonical Production Domain</h2>
            <p className="text-xs text-zinc-600">
              Single configurable canonical domain used across SEO metadata and sitemap generation once your custom domain is live.
            </p>
            <input
              type="url"
              placeholder="https://yourdomain.com"
              value={canonicalDomain}
              onChange={(e) => setCanonicalDomain(e.target.value)}
              className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-xs text-[#18181B]"
            />
            <button
              type="submit"
              className="rounded-lg bg-[#C2410C] px-4 py-2 text-xs font-semibold text-white"
            >
              Save Canonical Domain
            </button>
          </form>
        )}
      </main>
    </div>
  );
}
