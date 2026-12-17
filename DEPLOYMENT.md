# Direct Cloudflare Pages Deployment, Firebase & SEO Guide

## 1. Verified Build & Hosting Configuration

| Setting | Verified Value | Notes |
| --- | --- | --- |
| Framework Preset | Vite (React + TypeScript) | Root `package.json` |
| Build Command | `npm run build` | Runs `vite build && node scripts/generate-seo-assets.mjs` |
| Build Output Directory | `dist` | Contains `index.html`, `assets/`, `_headers` |
| Node.js Version | `22` (or `20` LTS) | Set `NODE_VERSION = 22` in Cloudflare Pages env vars |
| SPA Routing | Automatic via Cloudflare Pages | No `404.html` at root of `dist/`, so nested routes (`/services/*`, `/projects/*`, `/blog/*`) serve `index.html` cleanly on refresh |
| Server Functions | Native `/functions/` directory | Automatically deployed by Cloudflare Pages (`/api/contact`, `/sitemap.xml`, `/robots.txt`) |

> Note: `cloudflare-worker/worker.ts` and `wrangler.toml` are also included if you ever prefer deploying a standalone Cloudflare Worker route instead of Pages Functions.

---

## 2. Complete Environment Variable Table

| Variable Name | Required / Optional | Exact Purpose | Where to Obtain Value | Where to Configure | Public / Secret |
| --- | --- | --- | --- | --- | --- |
| `NODE_VERSION` | Recommended | Pins Node.js runtime during Cloudflare Pages build (`22`) | Standard LTS version `22` | Cloudflare Pages -> Settings -> Environment variables | Public |
| `SITE_URL` | Required for production SEO | Canonical `https://` domain used by `/sitemap.xml`, `/robots.txt`, and build-time XML generator | Your purchased custom domain (e.g. `https://example.com`) | Cloudflare Pages -> Environment variables (Production) | Public |
| `VITE_SITE_URL` | Optional (mirrors `SITE_URL`) | Canonical `https://` origin injected into client `<SeoHead />` canonical & `og:url` tags | Same as `SITE_URL` | Cloudflare Pages -> Environment variables (Production) | Public |
| `FIREBASE_DATABASE_AUTH_TOKEN` | Required for live `/api/contact` DB writes | Authorizes server-side `PUT` requests into restricted `private/enquiries/*` in Firebase RTDB | Firebase Console -> Project Settings -> Service accounts -> Database secrets (or short-lived OAuth2 token) | Cloudflare Pages -> Settings -> Environment variables (Encrypt / Secret) | **Secret** |
| `RESEND_API_KEY` | Optional (for email alerts) | Enables server-side email forwarding of contact enquiries via Resend API | https://resend.com/api-keys | Cloudflare Pages -> Settings -> Environment variables (Encrypt / Secret) | **Secret** |
| `CONTACT_NOTIFICATION_EMAIL` | Optional | Destination inbox for enquiry emails (defaults to `techdev52studio@gmail.com`) | Your company inbox | Cloudflare Pages -> Environment variables | Public |
| `ALLOWED_ORIGINS` | Optional | Comma-separated extra origins permitted by `/api/contact` CORS check | Custom domain & `*.pages.dev` preview URL | Cloudflare Pages -> Environment variables | Public |
| `RTDB_URL` | Optional | Overrides default Firebase RTDB base URL (`https://techsolutions-7a01b-default-rtdb.firebaseio.com`) | Firebase Console -> Realtime Database | Cloudflare Pages -> Environment variables | Public |
| `APP_URL` | Optional (Node server only) | Base URL when running `server.ts` on Node hosting | Your Node host URL | `.env` / host environment | Public |

---

## 3. Firebase Configuration & Realtime Database Security Rules

- **Project ID**: `techsolutions-7a01b`
- **Database URL**: `https://techsolutions-7a01b-default-rtdb.firebaseio.com`
- **Authorized Admin UID**: `54QD47BayGVHyYf9Y2W5SMyJPeD3`
- **Prohibited Services**: Firebase Storage, Cloudflare R2, and Firestore are **not** used. External HTTPS links only.

### Deploying Rules (`database.rules.json`)
1. Install Firebase CLI: `npm install -g firebase-tools`
2. Authenticate: `firebase login`
3. Select project: `firebase use techsolutions-7a01b`
4. Deploy rules: `firebase deploy --only database`

### Testing Rules in Firebase Console
1. Open Firebase Console -> Realtime Database -> Rules -> **Rules Playground**.
2. Test unauthenticated `get` on `/public` -> **Allowed**.
3. Test unauthenticated `get` on `/private/enquiries` -> **Denied**.
4. Test unauthenticated `set` on `/public/services` -> **Denied**.
5. Test authenticated `set` with UID `54QD47BayGVHyYf9Y2W5SMyJPeD3` on `/public/legalDocuments/doc1` with valid `https://` `pdfUrl` -> **Allowed**.

---

## 4. Direct Cloudflare Pages Deployment Steps

1. Push this repository to GitHub (`.gitignore` excludes `.env`, `node_modules`, and `dist`).
2. Log in to **Cloudflare Dashboard** -> **Workers & Pages** -> **Create** -> **Pages** -> **Connect to Git**.
3. Select your repository and configure:
   - **Production branch**: `main`
   - **Build command**: `npm run build`
   - **Build output directory**: `dist`
4. Add environment variables from Section 2 (`NODE_VERSION=22`, `SITE_URL`, `VITE_SITE_URL`, encrypted `FIREBASE_DATABASE_AUTH_TOKEN`, and optional `RESEND_API_KEY`).
5. Deploy. Cloudflare Pages automatically compiles `functions/` (`functions/api/contact.ts`, `functions/sitemap.xml.ts`, `functions/robots.txt.ts`) alongside `dist/`.

---

## 5. Custom Domain & DNS Configuration

1. In Cloudflare Pages -> **Custom domains** -> **Set up a custom domain**.
2. Enter your root domain (e.g., `yourdomain.com`) and `www.yourdomain.com`.
3. If your domain DNS is on Cloudflare, add/verify:
   - `CNAME` record `@` -> `<your-pages-project>.pages.dev` (Proxied)
   - `CNAME` record `www` -> `<your-pages-project>.pages.dev` (Proxied)
4. Under Cloudflare **SSL/TLS**:
   - Set Encryption Mode to **Full (strict)**.
   - Enable **Always Use HTTPS**.
   - Enable **Automatic HTTPS Rewrites**.
5. Add a Redirect Rule to redirect `www.yourdomain.com/*` -> `https://yourdomain.com/$1` (`301 Permanent`) so canonical URLs stay unified.

---

## 6. Separate Admin Portal Deployment (`admin-portal/`)

**Never host the admin portal on the public domain or `/admin` route.**

1. In Cloudflare Pages, create a **second, independent** Pages project connected to the same repository.
2. Configure build settings:
   - **Root directory**: `admin-portal`
   - **Build command**: `npm install && npm run build`
   - **Build output directory**: `dist`
3. Attach a dedicated subdomain such as `admin.yourdomain.com`.
4. In Firebase Console -> **Authentication** -> **Settings** -> **Authorized domains**, add `admin.yourdomain.com` (and your admin `.pages.dev` URL).
5. Ensure the admin user account exists in Firebase Authentication with UID `54QD47BayGVHyYf9Y2W5SMyJPeD3`.

---

## 7. Third-Party Service Requirements & Setup Links

- **GitHub** (Source control & CI trigger): https://github.com
- **Cloudflare Pages & Functions** (Static edge hosting, DNS, serverless contact/sitemap): https://dash.cloudflare.com
- **Firebase Console** (Authentication + Realtime Database): https://console.firebase.google.com/project/techsolutions-7a01b
- **Resend** (Optional transactional email notifications for contact form): https://resend.com
- **Google Search Console** (Domain verification & sitemap indexing): https://search.google.com/search-console

---

## 8. SEO & Google Search Console Checklist

1. Confirm `SITE_URL` and `VITE_SITE_URL` are set to your canonical `https://` origin.
2. Verify `https://<yourdomain>/sitemap.xml` returns HTTP `200` with `application/xml` and valid absolute `<loc>` URLs.
3. Verify `https://<yourdomain>/robots.txt` references `Sitemap: https://<yourdomain>/sitemap.xml`.
4. Verify domain ownership via **DNS TXT record** in Google Search Console.
5. Submit `sitemap.xml` under **Indexing -> Sitemaps**.
6. Inspect key URLs (`/`, `/services/custom-software-development`, `/projects`, `/blog`) with URL Inspection and validate JSON-LD via Google Rich Results Test.
