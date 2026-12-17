# Deployment, Firebase Rules & Google Search Console Guide

## 1. Deploy Firebase Realtime Database Security Rules

Install Firebase CLI and deploy `database.rules.json`:

```bash
npm install -g firebase-tools
firebase login
firebase use techsolutions-7a01b
firebase deploy --only database
```

### Verifying Rules
1. Unauthenticated `GET https://techsolutions-7a01b-default-rtdb.firebaseio.com/public.json` -> Allowed (`200`).
2. Unauthenticated `GET https://techsolutions-7a01b-default-rtdb.firebaseio.com/private/enquiries.json` -> Denied (`401 Permission denied`).
3. Unauthenticated `PUT` to `public/` or `private/` -> Denied (`401 Permission denied`).
4. Authenticated Admin UID `54QD47BayGVHyYf9Y2W5SMyJPeD3` writing valid `https://` PDF record to `public/legalDocuments/` -> Allowed.

## 2. Deploy Public Website to Cloudflare Pages + Workers

1. Push repository to GitHub (excluding `.env`, `node_modules`, and `dist`).
2. Create a Cloudflare Pages project pointing to the repository root:
   - Build command: `npm run build`
   - Build output directory: `dist`
3. Deploy the Cloudflare Worker (`wrangler.toml`):
   ```bash
   npx wrangler secret put SITE_URL
   npx wrangler secret put FIREBASE_DATABASE_AUTH_TOKEN
   npx wrangler secret put RESEND_API_KEY
   npx wrangler deploy
   ```
4. Route `/api/*`, `/sitemap.xml`, and `/robots.txt` on your custom domain to the Worker.

## 3. Deploy Separate Admin Portal (`admin-portal/`)

1. Create a **separate** Cloudflare Pages project pointing to root directory `admin-portal`:
   - Build command: `npm install && npm run build`
   - Output directory: `dist`
2. Attach a separate subdomain (e.g., `admin.yourdomain.com`) and add it to Firebase Authentication Authorized Domains.

## 4. Google Search Console Readiness Checklist

1. Set `SITE_URL` / `VITE_SITE_URL` to your canonical `https://` production domain.
2. Verify domain ownership via DNS TXT record in Google Search Console (recommended) or HTML verification file.
3. Submit `https://<your-domain>/sitemap.xml` in Search Console -> Sitemaps.
4. Run URL Inspection on `/`, `/services/custom-software-development`, `/projects`, and `/blog`.
5. Validate JSON-LD with Google Rich Results Test (`Organization`, `WebSite`, `Service`, `Article`, `FAQPage`).
6. Monitor Core Web Vitals (LCP, INP, CLS) in PageSpeed Insights and Search Console after traffic accumulates.
