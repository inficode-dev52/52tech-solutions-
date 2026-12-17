# 52 Tech Solutions — Production Website & Architecture

**52 Tech Solutions — ENGINEERING TOMORROW.**  
Contact Email: `techdev52studio@gmail.com`  
WhatsApp: `+91 9699166759`

## Architecture Overview

This workspace implements two strictly isolated applications communicating via secured **Firebase Realtime Database** rules and serverless API endpoints—with **zero object storage** (no Firebase Storage, no Cloudflare R2, no Firestore).

1. **Public Website (`/src`, `/server.ts`, `/cloudflare-worker`)**
   - 23 complete public routes (Home, About, Services hub + 6 dedicated service pages, Projects + case studies, Technologies, Process, Blog + articles, Testimonials, FAQ, Contact, Legal PDF Center, Privacy, Terms, Cookie Policy, 404).
   - Interactive Three.js 3D hero scene + compositor-only custom motion system (`prefers-reduced-motion` compliant).
   - Multilingual support: English (`en`), Hindi (`hi`), Marathi (`mr`).
   - Dynamic `/sitemap.xml` and `/robots.txt`, canonical tags, OpenGraph, Twitter Cards, and Schema.org JSON-LD.
   - Zero `/admin` routes, zero admin UI, and zero private credentials in public bundles.

2. **Independent Admin Portal (`/admin-portal`)**
   - Standalone Vite + React application intended for deployment on a separate origin/subdomain (e.g., `admin.yourdomain.com`).
   - Uses Firebase Authentication ID token verification matched against UID `54QD47BayGVHyYf9Y2W5SMyJPeD3`.
   - Implements **Link-Based PDF Management** (externally hosted HTTPS URLs + metadata only; no file upload).

## Running Locally

```bash
npm install
npm run dev
```

For production build + SEO sitemap/robots generation + production `.zip` archive:

```bash
npm run build:zip
```

The production archive is generated at `dist/52-tech-solutions-production.zip`.
