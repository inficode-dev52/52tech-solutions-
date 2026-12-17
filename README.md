# 52 Tech Solutions — Production Website, Admin Portal & Cloudflare Pages Kit

**Company**: 52 Tech Solutions  
**Tagline**: ENGINEERING TOMORROW.  
**Official Email**: `techdev52studio@gmail.com`  
**WhatsApp**: `+91 9699166759`

## Root Cause Repair Summary (Blank Page Fix)
1. **Cross-Origin Iframe Blocking (`Content-Security-Policy: frame-ancestors 'self'`)**: Removed restrictive `frame-ancestors 'self'` from `server.ts` and `public/_headers` so embedded preview frames render cleanly, and added `https://*.firebaseio.com` / `https://*.firebasedatabase.app` to `script-src` and `connect-src` for Firebase RTDB transport.
2. **Render Resilience & Error Recovery**: Added `ErrorBoundary` around the root React tree (`src/main.tsx`), stabilized `<Routes>` in `src/App.tsx`, and added safe visibility fallbacks in `MotionPrimitives.tsx` so sections never stall at `opacity: 0`.
3. **Cloudflare Pages Native Functions**: Added `/functions/api/contact.ts`, `/functions/sitemap.xml.ts`, and `/functions/robots.txt.ts` so deploying the repository directly to Cloudflare Pages serves `/api/contact`, `/sitemap.xml` (with absolute canonical URLs), and `/robots.txt` without manual Worker wiring.
4. **White, Silver, Charcoal & Orange Theme**: Migrated the complete public interface and interactive Three.js 3D hero to pure white (`#FFFFFF`), brushed silver (`#F8FAFC` / `#E2E8F0`), charcoal (`#18181B` / `#3F3F46`), and precision orange (`#EA580C` / `#C2410C`).

## Exact Build & Hosting Summary
- **Production Build Command**: `npm run build`
- **Build Output Directory**: `dist`
- **Node.js Version**: `20` or `22` (tested on Node `v22`)
- **Production ZIP Package Command**: `npm run build:zip` -> generates `dist/52-tech-solutions-production.zip`

See `DEPLOYMENT.md` for the full environment variable table, Firebase rules deployment, Cloudflare Pages setup, DNS configuration, and admin separation guide.
