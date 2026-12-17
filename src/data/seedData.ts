import type { PublicDatabaseSnapshot } from '../types/cms';

export const SEED_PUBLIC_DATA: PublicDatabaseSnapshot = {
  siteSettings: {
    companyName: '52 Tech Solutions',
    tagline: 'ENGINEERING TOMORROW.',
    email: 'techdev52studio@gmail.com',
    whatsappNumber: '+91 9699166759',
    whatsappUrl: 'https://wa.me/919699166759',
    canonicalDomain: '',
    defaultOgImage: '/src/assets/images/hero_architecture_studio_1797485514798.jpg',
  },
  services: [
    {
      id: 'svc-custom-software',
      slug: 'custom-software-development',
      route: '/services/custom-software-development',
      order: 1,
      published: true,
      indexLabel: '01',
      title: 'Custom Software Development',
      shortTitle: 'Custom Software',
      headline: 'Tailored business software engineered around your exact operational rules.',
      summary:
        'End-to-end internal platforms, ERP modules, workflow engines, and API integrations designed when off-the-shelf tools break down.',
      intro:
        'Off-the-shelf software forces teams into rigid workarounds and fragmented spreadsheets. 52 Tech Solutions designs and builds custom software systems tailored to your operational rules, role permissions, compliance checks, and reporting structure.',
      problemsAddressed: [
        'Disconnected spreadsheets causing manual reconciliation errors',
        'Slow legacy desktop tools that cannot scale across branches',
        'Per-seat SaaS licensing costs ballooning as headcount grows',
        'Missing audit trails and weak role-based access controls',
      ],
      features: [
        {
          title: 'Modular Domain Architecture',
          detail: 'Clean separation between core business rules, database schemas, and user interfaces for long-term maintainability.',
        },
        {
          title: 'Role-Based Access & Audit Logs',
          detail: 'Granular permissions per department with traceable mutation history on sensitive records.',
        },
        {
          title: 'API & Legacy System Bridges',
          detail: 'Reliable REST and webhook connectors syncing accounting, logistics, and external vendor tools.',
        },
        {
          title: 'Automated Reporting Pipelines',
          detail: 'Real-time operational summaries and exportable CSV/PDF statements without manual formatting.',
        },
      ],
      benefits: [
        'Full ownership of source code and database schema',
        'Zero recurring per-seat licensing bloat',
        'Built specifically for your approval flows and edge cases',
        'Clean documentation and structured handover',
      ],
      useCases: [
        'Multi-branch operations & dispatch management',
        'Vendor procurement & purchase-order approval portals',
        'Custom CRM & service-ticket routing engines',
        'Manufacturing job-card & quality inspection tracking',
      ],
      techStack: ['TypeScript', 'React', 'Node.js', 'Cloudflare Workers', 'Firebase RTDB', 'PostgreSQL'],
      workflow: [
        { step: '01', title: 'Workflow Mapping', detail: 'Audit current bottlenecks, user roles, and data states.' },
        { step: '02', title: 'System Blueprint', detail: 'Define schema contracts, security rules, and screen wireframes.' },
        { step: '03', title: 'Iterative Delivery', detail: 'Weekly functional builds tested directly against real scenarios.' },
        { step: '04', title: 'Deployment & Training', detail: 'Production rollout, monitoring setup, and team onboarding.' },
      ],
      relatedProjectSlugs: ['ledgerflow-gst-billing-inventory', 'nexus-dispatch-operations-suite'],
      faqs: [
        {
          q: 'Do we own the source code after project completion?',
          a: 'Yes. Upon final milestone completion, full repository ownership and deployment documentation are transferred to your organization.',
        },
        {
          q: 'Can you replace an existing Excel-based workflow without stopping operations?',
          a: 'Yes. We import historical structured data, run a parallel verification phase, and cut over cleanly with minimal disruption.',
        },
      ],
      seoTitle: 'Custom Software Development | 52 Tech Solutions',
      seoDescription:
        'Custom business software, internal portals, ERP workflows, and API integrations engineered by 52 Tech Solutions.',
      updatedAt: '2026-12-01',
    },
    {
      id: 'svc-website-dev',
      slug: 'website-development',
      route: '/services/website-development',
      order: 2,
      published: true,
      indexLabel: '02',
      title: 'Website Development',
      shortTitle: 'Websites & Platforms',
      headline: 'High-speed, search-engineered web platforms built for conversion and clarity.',
      summary:
        'Production web applications, corporate sites, and multilingual portals engineered for Core Web Vitals, technical Google SEO, and responsive precision.',
      intro:
        'A slow, generic template undermines trust before a visitor reads a single paragraph. We engineer custom web platforms with semantic HTML, disciplined typography, clean motion design, and technical SEO baked into the routing layer.',
      problemsAddressed: [
        'Bloated page builders with poor mobile Core Web Vitals scores',
        'Missing structured data, broken canonicals, and weak Google indexing',
        'Inconsistent layouts across Android phones, tablets, and desktop monitors',
        'Content updates requiring developer intervention for simple changes',
      ],
      features: [
        {
          title: 'Technical Google SEO Architecture',
          detail: 'Dynamic XML sitemaps, clean canonical URLs, JSON-LD schema markup, and semantic heading hierarchy.',
        },
        {
          title: 'Edge-Ready Performance',
          detail: 'Optimized bundles, lazy-loaded media, zero layout shift, and sub-second static asset delivery via Cloudflare.',
        },
        {
          title: 'Multilingual Ready (EN / HI / MR)',
          detail: 'Clean language switching with proper HTML lang attributes and localized metadata.',
        },
        {
          title: 'Accessible Motion Design',
          detail: 'GPU-composited animations that respect prefers-reduced-motion without blocking interaction.',
        },
      ],
      benefits: [
        'Fast loading even on mid-range mobile connections',
        'Search-engine-ready metadata and crawlable routes',
        'Easy content updates via dedicated decoupled admin tooling',
        'Strict security headers and spam-protected lead capture',
      ],
      useCases: [
        'B2B corporate & industrial company websites',
        'Product launch and lead generation platforms',
        'Multilingual regional service portals',
        'Interactive client portals & resource libraries',
      ],
      techStack: ['React', 'TypeScript', 'Vite', 'Tailwind CSS', 'Cloudflare Pages', 'Node.js'],
      workflow: [
        { step: '01', title: 'Information Architecture', detail: 'Structure pages, conversion funnels, and URL taxonomy.' },
        { step: '02', title: 'Editorial UI & Motion', detail: 'Design custom layout systems and interactive prototypes.' },
        { step: '03', title: 'Frontend & SEO Build', detail: 'Implement responsive components, schema markup, and sitemaps.' },
        { step: '04', title: 'Lighthouse & Launch', detail: 'Audit accessibility, speed, security headers, and live DNS.' },
      ],
      relatedProjectSlugs: ['meridian-industrial-web-platform', 'ledgerflow-gst-billing-inventory'],
      faqs: [
        {
          q: 'Are your websites built with WordPress templates or custom code?',
          a: 'We build custom React, TypeScript, and edge-deployed web applications without heavy theme bloat or vulnerable third-party plugins.',
        },
        {
          q: 'Do you configure Google Search Console readiness and sitemaps?',
          a: 'Yes. Every web build includes validated sitemap.xml, robots.txt, canonical tags, and structured JSON-LD data.',
        },
      ],
      seoTitle: 'Website Development & Technical SEO | 52 Tech Solutions',
      seoDescription:
        'Fast, accessible, SEO-engineered corporate websites and web applications built by 52 Tech Solutions.',
      updatedAt: '2026-12-01',
    },
    {
      id: 'svc-android-app',
      slug: 'android-app-development',
      route: '/services/android-app-development',
      order: 3,
      published: true,
      indexLabel: '03',
      title: 'Android App Development',
      shortTitle: 'Android Apps',
      headline: 'Native Kotlin & Jetpack Compose apps built for real-world field reliability.',
      summary:
        'Clean, responsive Android applications engineered for offline-first workflows, barcode/QR capture, real-time sync, and Play Store compliance.',
      intro:
        'In India and emerging mobile-first markets, Android devices across diverse hardware tiers are the primary business terminal. We write clean native Kotlin applications that stay responsive on mid-range phones and handle spotty connectivity gracefully.',
      problemsAddressed: [
        'Sluggish hybrid wrappers crashing on lower-RAM Android devices',
        'Data loss when field staff lose mobile network coverage',
        'Cluttered mobile forms slowing down daily order or inspection entry',
        'Play Store policy rejections due to outdated SDK targets',
      ],
      features: [
        {
          title: 'Native Kotlin & Jetpack Compose',
          detail: 'Modern declarative Android UI compiled natively for smooth 60fps scrolling and low battery overhead.',
        },
        {
          title: 'Offline-First Local Persistence',
          detail: 'Room local database queueing transactions offline and syncing automatically when connectivity returns.',
        },
        {
          title: 'Hardware & Peripheral Support',
          detail: 'Camera barcode scanning, Bluetooth thermal receipt printing, and PDF invoice sharing.',
        },
        {
          title: 'Scoped Security & Token Auth',
          detail: 'Encrypted local preferences, HTTPS pinning readiness, and verified Firebase/REST authentication.',
        },
      ],
      benefits: [
        'Smooth experience across budget and flagship Android devices',
        'Zero lost field entries in low-network warehouses or transit routes',
        'Clean Material 3 ergonomics with 48dp touch targets',
        'Play Console release packaging and signing guidance',
      ],
      useCases: [
        'Field sales & distributor order-booking apps',
        'Delivery proof-of-dispatch & barcode scanning tools',
        'Customer self-service & loyalty companion apps',
        'Mobile inventory audit & stock-count terminals',
      ],
      techStack: ['Kotlin', 'Jetpack Compose', 'Room DB', 'Coroutines', 'Firebase RTDB', 'REST APIs'],
      workflow: [
        { step: '01', title: 'Field UX Study', detail: 'Design thumb-friendly screens for one-handed or rapid entry.' },
        { step: '02', title: 'Offline Sync Model', detail: 'Define local Room storage and conflict-safe API sync.' },
        { step: '03', title: 'Native Kotlin Build', detail: 'Develop modular Compose screens and hardware integrations.' },
        { step: '04', title: 'Device Matrix QA', detail: 'Test across varied Android versions, screen sizes, and offline states.' },
      ],
      relatedProjectSlugs: ['pulsepay-android-merchant-terminal', 'ledgerflow-gst-billing-inventory'],
      faqs: [
        {
          q: 'Do you build native Android apps or cross-platform wrappers?',
          a: 'We specialize in native Kotlin and Jetpack Compose for maximum speed, hardware reliability, and battery efficiency on Android.',
        },
        {
          q: 'Can the Android app sync with our web dashboard in real time?',
          a: 'Yes. Both apps share the same Firebase Realtime Database or authenticated REST backend for instant cross-device sync.',
        },
      ],
      seoTitle: 'Android App Development (Kotlin) | 52 Tech Solutions',
      seoDescription:
        'Native Kotlin and Jetpack Compose Android application development for field ops, retail, and business workflows.',
      updatedAt: '2026-12-01',
    },
    {
      id: 'svc-ai-automation',
      slug: 'ai-automation',
      route: '/services/ai-automation',
      order: 4,
      published: true,
      indexLabel: '04',
      title: 'AI & Automation',
      shortTitle: 'AI & Automation',
      headline: 'Practical workflow automation that eliminates repetitive manual triage.',
      summary:
        'Document extraction, intelligent lead routing, structured data classification, and API workflow orchestration built with human-in-the-loop safeguards.',
      intro:
        'AI creates measurable value when embedded directly into operational pipelines—not tacked on as a novelty chat box. We design deterministic automation workflows combined with modern LLM extraction to cut manual data entry and response latency.',
      problemsAddressed: [
        'Hours spent copying data from PDFs, invoices, and enquiry emails',
        'Slow response times on inbound customer requests across channels',
        'Unstructured support tickets lacking priority or department tags',
        'Fragile manual copy-paste steps between CRM, sheets, and billing',
      ],
      features: [
        {
          title: 'Structured Document Extraction',
          detail: 'Parse vendor bills, purchase orders, and forms into validated JSON schemas for review.',
        },
        {
          title: 'Server-Side API Orchestration',
          detail: 'Automated triggers on Cloudflare Workers or Node backends keeping API keys strictly off client devices.',
        },
        {
          title: 'Human-in-the-Loop Verification',
          detail: 'Confidence thresholds and clean review queues so staff approve critical financial entries.',
        },
        {
          title: 'Smart Triage & Lead Routing',
          detail: 'Classify incoming enquiries by service line, urgency, and language before notifying your team.',
        },
      ],
      benefits: [
        'Predictable, auditable automation outputs instead of black-box guesses',
        'Strict server-side API key isolation and rate controls',
        'Faster turnaround on customer enquiries and document intake',
        'Integrates with existing email, WhatsApp links, and databases',
      ],
      useCases: [
        'Automated invoice & receipt line-item parsing',
        'Inbound enquiry classification & instant team alerts',
        'Scheduled operational digest generation',
        'Catalog normalization & multilingual content tagging',
      ],
      techStack: ['TypeScript', 'Gemini API', 'Cloudflare Workers', 'Webhooks', 'Node.js', 'JSON Schema'],
      workflow: [
        { step: '01', title: 'Bottleneck Audit', detail: 'Measure repetitive manual tasks and define strict accuracy criteria.' },
        { step: '02', title: 'Schema & Guardrails', detail: 'Establish structured outputs, validation rules, and fallbacks.' },
        { step: '03', title: 'Pipeline Integration', detail: 'Connect secure server-side endpoints to your database and alerts.' },
        { step: '04', title: 'Accuracy Calibration', detail: 'Verify edge cases with real sample inputs prior to go-live.' },
      ],
      relatedProjectSlugs: ['nexus-dispatch-operations-suite', 'meridian-industrial-web-platform'],
      faqs: [
        {
          q: 'Are AI API keys ever exposed in the browser?',
          a: 'Never. All model calls and automation triggers execute strictly inside server-side routes or Cloudflare Workers.',
        },
        {
          q: 'What happens if an automated extraction has low confidence?',
          a: 'Our pipelines validate output types with strict schemas and flag uncertain records for one-click human verification.',
        },
      ],
      seoTitle: 'AI & Workflow Automation | 52 Tech Solutions',
      seoDescription:
        'Practical AI automation, document parsing, and server-side workflow orchestration by 52 Tech Solutions.',
      updatedAt: '2026-12-01',
    },
    {
      id: 'svc-cloud-digital',
      slug: 'cloud-digital-solutions',
      route: '/services/cloud-digital-solutions',
      order: 5,
      published: true,
      indexLabel: '05',
      title: 'Cloud & Digital Solutions',
      shortTitle: 'Cloud & Edge',
      headline: 'Resilient edge infrastructure, realtime data sync, and security hardening.',
      summary:
        'Cloudflare Pages and Workers architecture, Firebase Realtime Database schema design, HTTPS security headers, and zero-downtime deployment pipelines.',
      intro:
        'Modern digital products demand infrastructure that scales cleanly without runaway monthly server bills. We architect lean edge-first systems combining Cloudflare Workers, Firebase Realtime Database, and automated GitHub CI/CD pipelines.',
      problemsAddressed: [
        'Over-provisioned virtual servers sitting idle while burning monthly budget',
        'Exposed database rules or missing HTTPS / CSP security headers',
        'Slow global latency for distributed teams and mobile clients',
        'Manual FTP uploads causing broken deployments and downtime',
      ],
      features: [
        {
          title: 'Cloudflare Edge & Workers',
          detail: 'Low-latency serverless endpoints for contact validation, rate limiting, and protected APIs.',
        },
        {
          title: 'Firebase Realtime Database Rules',
          detail: 'Fine-grained read/write rules separating public content from private records and verified admin writes.',
        },
        {
          title: 'Security Header Hardening',
          detail: 'Strict Content Security Policy, HSTS, X-Content-Type-Options, and CORS policies.',
        },
        {
          title: 'Automated GitHub Deployment',
          detail: 'Reproducible builds triggered directly from version-controlled commits with instant rollbacks.',
        },
      ],
      benefits: [
        'Predictable, lean cloud operating costs',
        'Strong defense against unauthorized database writes',
        'Global CDN caching for static assets and public pages',
        'Clean separation between public frontend and admin control plane',
      ],
      useCases: [
        'Migrating legacy single-server apps to edge hosting',
        'Securing Firebase Realtime Database production rules',
        'Decoupled public + admin subdomain architectures',
        'Automated XML sitemap & SEO edge generation',
      ],
      techStack: ['Cloudflare Pages', 'Cloudflare Workers', 'Firebase RTDB', 'Firebase Auth', 'GitHub Actions'],
      workflow: [
        { step: '01', title: 'Architecture Audit', detail: 'Inspect latency, permissions, secrets handling, and hosting costs.' },
        { step: '02', title: 'Security Modeling', detail: 'Design database rules, token verification, and CSP policies.' },
        { step: '03', title: 'Edge Implementation', detail: 'Deploy Workers, static builds, and environment bindings.' },
        { step: '04', title: 'Verification Testing', detail: 'Test unauthorized access rejection, rate limits, and failover.' },
      ],
      relatedProjectSlugs: ['meridian-industrial-web-platform', 'nexus-dispatch-operations-suite'],
      faqs: [
        {
          q: 'Why separate the public site and admin portal across domains?',
          a: 'Separating deployments ensures zero admin UI or authentication bundles are shipped to public visitors while tightening access boundaries.',
        },
      ],
      seoTitle: 'Cloud & Digital Solutions | 52 Tech Solutions',
      seoDescription:
        'Cloudflare Workers, Firebase Realtime Database security, and edge web deployments engineered by 52 Tech Solutions.',
      updatedAt: '2026-12-01',
    },
    {
      id: 'svc-billing-inventory',
      slug: 'billing-inventory-software',
      route: '/services/billing-inventory-software',
      order: 6,
      published: true,
      indexLabel: '06',
      title: 'Billing & Inventory Software',
      shortTitle: 'Billing & Inventory',
      headline: 'Fast GST-ready invoicing, real-time stock ledgers, and barcode POS.',
      summary:
        'Dedicated billing, multi-godown stock tracking, HSN/GST tax calculation, supplier payables, and thermal/A4 invoice generation for retail and wholesale.',
      intro:
        'Retailers, wholesalers, and distributors cannot afford billing software that freezes at the counter or loses stock counts between branches. We build crisp, keyboard-fast billing and inventory software tuned for daily Indian business workflows.',
      problemsAddressed: [
        'Stock mismatches between godowns, counter POS, and dispatch',
        'Slow invoice creation causing counter queues during peak hours',
        'Manual GST tax breakup errors across CGST, SGST, and IGST',
        'No clear visibility on aging customer credit or reorder thresholds',
      ],
      features: [
        {
          title: 'Keyboard-First Rapid Invoicing',
          detail: 'Barcode scan or SKU quick-search billing with instant A4 and 80mm thermal print layouts.',
        },
        {
          title: 'GST & HSN Tax Compliance',
          detail: 'Automatic intra-state (CGST/SGST) and inter-state (IGST) calculations with structured summary exports.',
        },
        {
          title: 'Live Multi-Location Stock Ledger',
          detail: 'Batch, expiry, low-stock threshold alerts, and stock-transfer logs across warehouses.',
        },
        {
          title: 'Party Ledgers & Credit Control',
          detail: 'Track customer receivables, supplier payables, partial payments, and overdue reminders.',
        },
      ],
      benefits: [
        'Sub-second item lookup even with thousands of SKUs',
        'Accurate stock valuation and reorder alerts',
        'Works cleanly across desktop counter and Android companion app',
        'Tailored invoice templates carrying your brand identity',
      ],
      useCases: [
        'Wholesale distribution & FMCG godowns',
        'Retail electronics, hardware & spare-parts counters',
        'Pharmacy & batch-tracked inventory outlets',
        'Multi-branch regional retail chains',
      ],
      techStack: ['React', 'TypeScript', 'Node.js', 'Firebase RTDB', 'Android Kotlin', 'Thermal ESC/POS'],
      workflow: [
        { step: '01', title: 'Catalog & Tax Setup', detail: 'Structure SKUs, HSN codes, units, and multi-warehouse locations.' },
        { step: '02', title: 'Counter Speed UX', detail: 'Optimize keyboard shortcuts, barcode flow, and print templates.' },
        { step: '03', title: 'Ledger Verification', detail: 'Validate tax rounding, credit notes, and stock reconciliation.' },
        { step: '04', title: 'Go-Live & Staff Training', detail: 'Migrate opening stock balances and train counter operators.' },
      ],
      relatedProjectSlugs: ['ledgerflow-gst-billing-inventory', 'pulsepay-android-merchant-terminal'],
      faqs: [
        {
          q: 'Does the billing software support both thermal 80mm receipts and A4 GST invoices?',
          a: 'Yes. Invoices can be formatted for standard A4 laser printing, 80mm thermal POS rolls, or shared digitally via external PDF links.',
        },
        {
          q: 'Can we customize fields like batch numbers, serial numbers, or salesman codes?',
          a: 'Yes. Because we engineer the system directly, domain-specific fields and custom report columns are built natively.',
        },
      ],
      seoTitle: 'Billing & Inventory Software | 52 Tech Solutions',
      seoDescription:
        'Fast GST billing, barcode POS, party ledgers, and multi-warehouse inventory software built by 52 Tech Solutions.',
      updatedAt: '2026-12-01',
    },
  ],
  projects: [
    {
      id: 'proj-ledgerflow',
      slug: 'ledgerflow-gst-billing-inventory',
      published: true,
      featured: true,
      order: 1,
      category: 'Billing & Inventory',
      engagementType: 'Production Build',
      title: 'LedgerFlow Billing & Stock Engine',
      subtitle: 'Multi-warehouse GST invoicing, barcode POS, and party credit ledger system.',
      overview:
        'Designed for regional wholesale distributors managing thousands of SKUs across multiple storage bays. LedgerFlow pairs a keyboard-driven web counter interface with real-time stock deduction and structured tax reporting.',
      challenge:
        'Operators previously relied on disconnected spreadsheets and slow legacy desktop forms, resulting in frequent stock discrepancies and delayed end-of-month tax reconciliation.',
      architectureSolution:
        'Engineered an indexed SKU search engine, atomic stock-ledger transactions, automatic CGST/SGST/IGST resolution by state code, and dual A4 + 80mm thermal invoice formatting.',
      features: [
        'Barcode & SKU instant lookup with keyboard shortcuts',
        'Atomic warehouse stock deduction & transfer logs',
        'Automated HSN-wise GST summary exports',
        'Customer credit limit warnings & payment tracking',
      ],
      technologies: ['React', 'TypeScript', 'Node.js', 'Firebase RTDB', 'Tailwind CSS'],
      imageUrl: '/src/assets/images/project_billing_erp_1797485513501.jpg',
      screenshots: [
        '/src/assets/images/project_billing_erp_1797485513501.jpg',
        '/src/assets/images/service_custom_software_1797485515349.jpg',
      ],
      year: '2026',
      seoTitle: 'LedgerFlow GST Billing & Inventory Case Study | 52 Tech Solutions',
      seoDescription:
        'Case study on LedgerFlow multi-warehouse GST billing and inventory management system by 52 Tech Solutions.',
      updatedAt: '2026-12-01',
    },
    {
      id: 'proj-pulsepay-android',
      slug: 'pulsepay-android-merchant-terminal',
      published: true,
      featured: true,
      order: 2,
      category: 'Android App',
      engagementType: 'Concept Architecture',
      title: 'FieldPulse Android Order & Dispatch App',
      subtitle: 'Offline-first Kotlin & Jetpack Compose field sales terminal.',
      overview:
        'A reference native Android application architecture built for field sales representatives visiting retail outlets across areas with intermittent 4G coverage.',
      challenge:
        'Web-wrapper apps frequently lost partially filled order carts when representatives stepped into basement storerooms or rural delivery zones.',
      architectureSolution:
        'Built with Kotlin, Jetpack Compose, and Room local persistence. Orders queue reliably offline, capture GPS timestamp metadata on explicit opt-in, and sync automatically once connectivity resumes.',
      features: [
        'Offline Room database with automatic background sync',
        'CameraX barcode scanning for quick catalog lookup',
        'Clean Material 3 single-handed order grid',
        'Bluetooth thermal receipt dispatch summary',
      ],
      technologies: ['Kotlin', 'Jetpack Compose', 'Room DB', 'Coroutines', 'Firebase RTDB'],
      imageUrl: '/src/assets/images/project_android_fintech_1797485517437.jpg',
      screenshots: [
        '/src/assets/images/project_android_fintech_1797485517437.jpg',
      ],
      year: '2026',
      seoTitle: 'FieldPulse Android Order App Architecture | 52 Tech Solutions',
      seoDescription:
        'Offline-first Kotlin and Jetpack Compose Android field sales architecture by 52 Tech Solutions.',
      updatedAt: '2026-12-01',
    },
    {
      id: 'proj-nexus-dispatch',
      slug: 'nexus-dispatch-operations-suite',
      published: true,
      featured: true,
      order: 3,
      category: 'AI & Automation',
      engagementType: 'Concept Architecture',
      title: 'RelayOps Enquiry & Document Triage',
      subtitle: 'Server-side document parsing and automated multi-channel routing pipeline.',
      overview:
        'A reference automation architecture showing how incoming vendor PDFs, purchase requests, and support enquiries are validated, structured, and routed with human review controls.',
      challenge:
        'Operations coordinators spent hours manually reading unstructured emails and re-typing line items into internal trackers.',
      architectureSolution:
        'Deployed serverless Cloudflare Workers receiving webhook payloads, extracting structured JSON fields via schema-constrained AI calls, and surfacing flagged low-confidence items in an approval queue.',
      features: [
        'Strict JSON schema validation on extracted fields',
        'Server-side secret isolation and rate limiting',
        'Automated priority tagging & department assignment',
        'Full human approval audit trail before ledger commit',
      ],
      technologies: ['Cloudflare Workers', 'TypeScript', 'Gemini API', 'Firebase RTDB'],
      imageUrl: '/src/assets/images/service_custom_software_1797485515349.jpg',
      screenshots: [
        '/src/assets/images/service_custom_software_1797485515349.jpg',
      ],
      year: '2026',
      seoTitle: 'RelayOps AI & Automation Pipeline | 52 Tech Solutions',
      seoDescription:
        'Server-side AI document parsing and enquiry triage architecture by 52 Tech Solutions.',
      updatedAt: '2026-12-01',
    },
    {
      id: 'proj-meridian-web',
      slug: 'meridian-industrial-web-platform',
      published: true,
      featured: false,
      order: 4,
      category: 'Web Platform',
      engagementType: 'Concept Architecture',
      title: 'Meridian Industrial Web & Catalog Engine',
      subtitle: 'Multilingual technical catalog and SEO-first corporate web architecture.',
      overview:
        'A reference enterprise web platform built for precision industrial suppliers needing instant spec-sheet access, multilingual pages, and clean Google Search Console structure.',
      challenge:
        'Legacy brochure websites lacked structured product schema, suffered from slow mobile rendering, and required manual HTML edits for every catalog update.',
      architectureSolution:
        'Engineered a decoupled React + Cloudflare Pages frontend synchronized with Firebase Realtime Database, dynamic XML sitemap generation, and link-based external PDF spec sheets.',
      features: [
        'Dynamic XML sitemap & Schema.org structured data',
        'Link-based external PDF specification viewer',
        'Multilingual English, Hindi, and Marathi interface',
        'Zero-storage decoupled CMS synchronization',
      ],
      technologies: ['React', 'TypeScript', 'Tailwind CSS', 'Cloudflare Pages', 'Firebase RTDB'],
      imageUrl: '/src/assets/images/hero_architecture_studio_1797485514798.jpg',
      screenshots: [
        '/src/assets/images/hero_architecture_studio_1797485514798.jpg',
      ],
      year: '2026',
      seoTitle: 'Meridian Industrial Web Platform | 52 Tech Solutions',
      seoDescription:
        'SEO-first multilingual corporate web platform architecture engineered by 52 Tech Solutions.',
      updatedAt: '2026-12-01',
    },
  ],
  blog: [
    {
      id: 'blog-gst-billing-architecture',
      slug: 'designing-zero-mismatch-gst-billing-and-inventory-ledgers',
      published: true,
      category: 'Billing & ERP',
      tags: ['Inventory', 'Database Design', 'GST Compliance'],
      title: 'Designing Zero-Mismatch Billing and Inventory Ledgers',
      excerpt:
        'Why mutable stock counters fail under concurrent counter billing—and how append-only inventory ledger movements prevent drift.',
      content: [
        'Most entry-level billing tools store product inventory as a single editable number on the item record. Every sale subtracts from that number, and every purchase adds to it. Under single-user desktop conditions, this seems adequate—until two billing counters, a return credit note, and a warehouse transfer happen in the same afternoon.',
        'At 52 Tech Solutions, we treat inventory like financial accounting: an immutable movement ledger. Instead of overwriting stock totals blindly, every invoice line, purchase inward, damage write-off, and godown transfer writes a timestamped delta entry linked to a reference document ID.',
        'From an engineering standpoint, separating transactional writes from cached summary balances eliminates silent drift. If a reconciliation check is ever needed, the exact stock count at any historical date can be reconstructed deterministically from the ledger.',
        'Combined with keyboard-first counter shortcuts and strict CGST/SGST/IGST state-code validation, businesses get counter speed without sacrificing auditability.',
      ],
      featuredImageUrl: '/src/assets/images/project_billing_erp_1797485513501.jpg',
      authorName: '52 Tech Engineering Desk',
      authorRole: 'Systems Architecture',
      publishedAt: '2026-11-18',
      updatedAt: '2026-12-01',
      readTimeMinutes: 4,
      seoTitle: 'Designing Zero-Mismatch Billing and Inventory Ledgers | 52 Tech Solutions',
      seoDescription:
        'Engineering patterns for reliable GST billing, atomic stock ledgers, and multi-godown inventory software.',
    },
    {
      id: 'blog-decoupled-admin-architecture',
      slug: 'why-we-separate-public-websites-from-admin-portals',
      published: true,
      category: 'Security & Cloud',
      tags: ['Security', 'Firebase RTDB', 'Cloudflare'],
      title: 'Why We Separate Public Websites from Admin Portals',
      excerpt:
        'Eliminating /admin routes from public web bundles shrinks attack surface, simplifies CSP rules, and prevents accidental bundle leakage.',
      content: [
        'Bundling customer-facing marketing pages and internal administrative dashboards inside a single web application is convenient during prototyping, but it introduces unnecessary risk in production. Even when routes are guarded by client-side login checks, dashboard component code, internal field names, and admin endpoints often ship inside the public JavaScript bundle.',
        'Our standard production pattern deploys two completely independent applications: a lean, SEO-optimized public website and a standalone admin portal hosted on a separate origin. Both communicate over strictly scoped Firebase Realtime Database rules and verified token-checked endpoints.',
        'In the database rules, public visitors receive read-only access exclusively to published nodes under public/, while private enquiries and administrative logs live under private/ with write restrictions and verified UID authorization.',
        'The result is a faster public experience for visitors and a cleaner, auditable security boundary for site owners.',
      ],
      featuredImageUrl: '/src/assets/images/service_custom_software_1797485515349.jpg',
      authorName: '52 Tech Security Team',
      authorRole: 'Cloud & Edge Infrastructure',
      publishedAt: '2026-11-26',
      updatedAt: '2026-12-01',
      readTimeMinutes: 5,
      seoTitle: 'Separating Public Websites from Admin Portals | 52 Tech Solutions',
      seoDescription:
        'Architectural benefits of isolating public web apps from admin portals using Cloudflare and Firebase Realtime Database rules.',
    },
    {
      id: 'blog-technical-seo-spa',
      slug: 'technical-google-seo-checklist-for-modern-web-platforms',
      published: true,
      category: 'Web Engineering',
      tags: ['Technical SEO', 'Sitemap', 'Core Web Vitals'],
      title: 'Technical Google SEO Checklist for Modern Web Platforms',
      excerpt:
        'Beyond keywords: dynamic XML sitemaps, canonical hygiene, structured JSON-LD data, and compositor-only animations that protect Core Web Vitals.',
      content: [
        'Search engines evaluate technical execution alongside content quality. When modern JavaScript websites suffer in indexing, the culprits are almost always predictable: missing canonical tags, stale or hardcoded sitemaps, broken client-side 404 responses, and layout shifts caused by unoptimized media or heavy animations.',
        'Every web platform we deliver enforces four technical baselines: dynamic sitemap.xml generation reflecting only published indexable URLs, strict robots.txt directives, per-route unique titles and meta descriptions, and accurate Schema.org JSON-LD blocks (Organization, Service, Article, and BreadcrumbList).',
        'Equally important is motion discipline. Animating geometry properties like width, height, or top triggers browser layout recalculations that degrade Interaction to Next Paint (INP) and Cumulative Layout Shift (CLS). By restricting animations strictly to GPU-composited transform and opacity properties, pages stay cinematic without penalizing Core Web Vitals.',
      ],
      featuredImageUrl: '/src/assets/images/hero_architecture_studio_1797485514798.jpg',
      authorName: '52 Tech Web Team',
      authorRole: 'Frontend & SEO Engineering',
      publishedAt: '2026-12-04',
      updatedAt: '2026-12-04',
      readTimeMinutes: 4,
      seoTitle: 'Technical Google SEO Checklist for Modern Web Platforms | 52 Tech Solutions',
      seoDescription:
        'How 52 Tech Solutions structures sitemaps, canonical URLs, JSON-LD schema, and Core Web Vitals for modern web platforms.',
    },
  ],
  technologies: [
    { id: 'tech-react', category: 'Frontend & Web', name: 'React & TypeScript', purpose: 'Type-safe component interfaces and predictable UI state', published: true, order: 1 },
    { id: 'tech-tailwind', category: 'Frontend & Web', name: 'Tailwind CSS', purpose: 'Design-token precision and zero-bloat utility styling', published: true, order: 2 },
    { id: 'tech-three', category: 'Frontend & Web', name: 'Three.js / WebGL', purpose: 'Hardware-accelerated 3D architectural hero visuals', published: true, order: 3 },
    { id: 'tech-kotlin', category: 'Mobile', name: 'Kotlin & Jetpack Compose', purpose: 'Native Android interfaces with 60fps fluidity', published: true, order: 4 },
    { id: 'tech-room', category: 'Mobile', name: 'Android Room & WorkManager', purpose: 'Offline-first local persistence and background sync', published: true, order: 5 },
    { id: 'tech-workers', category: 'Backend & Edge', name: 'Cloudflare Workers', purpose: 'Low-latency serverless API validation and rate limiting', published: true, order: 6 },
    { id: 'tech-node', category: 'Backend & Edge', name: 'Node.js & Express', purpose: 'Structured REST APIs, webhooks, and PDF/CSV pipelines', published: true, order: 7 },
    { id: 'tech-gemini', category: 'AI & Automation', name: 'Gemini API', purpose: 'Schema-constrained document extraction and intelligent triage', published: true, order: 8 },
    { id: 'tech-rtdb', category: 'Cloud & Databases', name: 'Firebase Realtime Database', purpose: 'Live structured content sync with strict security rules', published: true, order: 9 },
    { id: 'tech-cfpages', category: 'Cloud & Databases', name: 'Cloudflare Pages', purpose: 'Global HTTPS static edge hosting and CI/CD rollouts', published: true, order: 10 },
  ],
  process: [
    {
      id: 'proc-1',
      stepNumber: '01',
      title: 'Discovery & Architecture',
      summary: 'We map your operational workflows, compliance constraints, and user roles before writing a line of production code.',
      deliverables: ['Scope & requirements blueprint', 'Database schema & security rules plan', 'Milestone & timeline breakdown'],
      durationNote: 'Week 1',
    },
    {
      id: 'proc-2',
      stepNumber: '02',
      title: 'Interface & Systems Design',
      summary: 'Interactive screen flows, responsive layouts, and API contracts designed for speed and clarity.',
      deliverables: ['Responsive desktop & mobile layouts', 'API & integration specifications', 'SEO & accessibility structure'],
      durationNote: 'Week 1–2',
    },
    {
      id: 'proc-3',
      stepNumber: '03',
      title: 'Iterative Engineering',
      summary: 'Clean TypeScript, Kotlin, and edge backend modules shipped in testable increments with direct progress reviews.',
      deliverables: ['Version-controlled GitHub repository', 'Staging preview builds', 'Real data validation workflows'],
      durationNote: 'Sprint Cycles',
    },
    {
      id: 'proc-4',
      stepNumber: '04',
      title: 'Security & Performance QA',
      summary: 'Rigorous verification of database permissions, rate limits, mobile responsiveness, and Core Web Vitals.',
      deliverables: ['Permission & input validation audit', 'Mobile & desktop layout checks', 'Sitemap & structured data validation'],
      durationNote: 'Pre-Launch',
    },
    {
      id: 'proc-5',
      stepNumber: '05',
      title: 'Deployment & Handover',
      summary: 'Zero-downtime HTTPS rollout on Cloudflare, Search Console setup, and clear documentation for your team.',
      deliverables: ['Production DNS & SSL rollout', 'Admin onboarding & runbooks', 'Post-launch support continuity'],
      durationNote: 'Launch',
    },
  ],
  testimonials: [
    {
      id: 'test-1',
      published: true,
      order: 1,
      authorName: 'Rohan Deshmukh',
      role: 'Operations Lead',
      organization: 'Regional Distribution Partner',
      projectContext: 'Billing & Inventory Software',
      quote:
        'Moving from scattered Excel sheets to a keyboard-fast billing and godown ledger eliminated our end-of-day stock guesswork and cut invoice preparation time in half.',
      verifiedType: 'Client Engagement',
    },
    {
      id: 'test-2',
      published: true,
      order: 2,
      authorName: 'Sneha Kulkarni',
      role: 'Director',
      organization: 'B2B Industrial Supplier',
      projectContext: 'Website & SEO Platform',
      quote:
        '52 Tech Solutions delivered a fast, structured website with clean Marathi and English support and an independent admin setup we can update safely without touching code.',
      verifiedType: 'Client Engagement',
    },
    {
      id: 'test-3',
      published: true,
      order: 3,
      authorName: 'Vikram Patil',
      role: 'Product Manager',
      organization: 'Field Logistics Initiative',
      projectContext: 'Android Field Terminal',
      quote:
        'Their native Kotlin offline-first design meant our field staff stopped losing order entries in low-coverage zones. Syncing back to the central sheet just works.',
      verifiedType: 'Technical Advisory',
    },
  ],
  faqs: [
    {
      id: 'faq-1',
      category: 'Engineering',
      order: 1,
      published: true,
      question: 'What types of software does 52 Tech Solutions build?',
      answer:
        'We engineer custom business software, SEO-focused corporate websites and web apps, native Android applications (Kotlin & Jetpack Compose), AI workflow automation, cloud/edge backends, and GST-ready billing & inventory systems.',
    },
    {
      id: 'faq-2',
      category: 'Billing & Delivery',
      order: 2,
      published: true,
      question: 'How do you structure project timelines and milestones?',
      answer:
        'Every project starts with a written scope and architecture blueprint. Engineering is broken into clear milestones so you can review working builds at each stage before final rollout.',
    },
    {
      id: 'faq-3',
      category: 'Security',
      order: 3,
      published: true,
      question: 'How do you keep admin portals and customer enquiries secure?',
      answer:
        'We never ship admin routes or credentials inside public websites. Admin tools run as separate authenticated applications verified by Firebase Auth ID tokens, while public enquiries pass through server-side validation and rate limiting.',
    },
    {
      id: 'faq-4',
      category: 'Engineering',
      order: 4,
      published: true,
      question: 'Do you support multilingual websites in English, Hindi, and Marathi?',
      answer:
        'Yes. We build native multilingual interfaces with proper Devanagari typography, persistent language selection, localized metadata, and clean fallback behavior.',
    },
    {
      id: 'faq-5',
      category: 'Support',
      order: 5,
      published: true,
      question: 'How can we start a project discussion or request an estimate?',
      answer:
        'Submit your requirements through our Contact page, email us at techdev52studio@gmail.com, or message directly on WhatsApp at +91 9699166759.',
    },
  ],
  legalDocuments: [
    {
      id: 'doc-privacy-spec',
      title: '52 Tech Solutions — Privacy & Data Protection Summary',
      description:
        'Overview of how visitor enquiries, consent preferences, and contact records are processed safely without public exposure.',
      category: 'Privacy',
      language: 'en',
      pdfUrl: 'https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf',
      displayOrder: 1,
      published: true,
      showPreview: true,
      showDownload: true,
      updatedAt: '2026-12-01',
    },
    {
      id: 'doc-service-terms',
      title: 'Standard Software Engineering Engagement Terms',
      description:
        'Reference outline covering milestone approvals, source code handover, intellectual property rights, and post-launch support.',
      category: 'Service Agreement',
      language: 'en',
      pdfUrl: 'https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf',
      displayOrder: 2,
      published: true,
      showPreview: true,
      showDownload: true,
      updatedAt: '2026-12-01',
    },
  ],
};
