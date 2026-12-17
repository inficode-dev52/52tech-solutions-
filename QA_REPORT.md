# Quality Assurance Verification Checklist

Only tests actually executed in this environment are marked passed. Pending external/production checks are marked pending.

## Build & Static Verification
- [x] TypeScript typecheck (`npm run lint` / `tsc --noEmit`) — passed with 0 errors
- [x] Production Vite build (`npm run build`) — passed (`dist/index.html` and bundles built; dynamic `/sitemap.xml` & `/robots.txt` active via `functions/` and `server.ts` until `SITE_URL` is set)
- [x] Production `.zip` bundle creation (`npm run build:zip`) — passed (`dist/52-tech-solutions-production.zip`, ~7.5 MB)
- [x] Verified UI cleanup (`grep` in `src/`) — confirmed zero visible `sitemap.xml` or `robots.txt` links in Footer or navigation components

## Live Server & Endpoint Verification (Port 3000)
- [x] Public routes (`/`, `/services`, `/projects`, `/blog`, `/legal`, `/contact`) — returned HTTP `200`
- [x] Crawler endpoints (`/sitemap.xml`, `/robots.txt`) — returned HTTP `200` with valid XML and directives
- [x] Custom brand assets (`/favicon.svg`, `/apple-touch-icon.svg`, `/logo.svg`, `/og-brand-card.svg`) — returned HTTP `200`
- [x] Blocked/non-existent endpoints (`/admin`, `/.env`) — returned HTTP `404`
- [x] Contact enquiry API (`POST /api/contact`) — rejects invalid input (`400`) and accepts valid enquiries (`201`)

## Architecture & Security Checks
- [x] Zero `/admin` route in public `src/App.tsx`
- [x] Zero `firebase/storage` or `firebase/firestore` imports anywhere in public or admin apps
- [x] `.env.example` contains placeholders only with zero live secrets
- [x] `database.rules.json` restricts `private/` and public writes to verified UID `54QD47BayGVHyYf9Y2W5SMyJPeD3`
- [x] External PDF and image URLs validated strictly for `https://` scheme

## External & Production Checks (Run After Hosting Deployment)
- [ ] Live Google Search Console domain verification & sitemap submission
- [ ] Live Firebase RTDB rule simulation via Firebase Console Rules Playground
- [ ] Live Lighthouse & Core Web Vitals audit on deployed Cloudflare domain
- [ ] End-to-end email delivery verification with `RESEND_API_KEY` configured
