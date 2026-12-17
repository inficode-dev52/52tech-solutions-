export type SupportedLang = 'en' | 'hi' | 'mr';

export interface SiteSettings {
  companyName: string;
  tagline: string;
  email: string;
  whatsappNumber: string;
  whatsappUrl: string;
  canonicalDomain?: string;
  defaultOgImage?: string;
}

export interface ServiceItem {
  id: string;
  slug: string;
  route: string;
  order: number;
  published: boolean;
  indexLabel: string;
  title: string;
  shortTitle: string;
  headline: string;
  summary: string;
  intro: string;
  problemsAddressed: string[];
  features: { title: string; detail: string }[];
  benefits: string[];
  useCases: string[];
  techStack: string[];
  workflow: { step: string; title: string; detail: string }[];
  relatedProjectSlugs: string[];
  faqs: { q: string; a: string }[];
  seoTitle: string;
  seoDescription: string;
  updatedAt: string;
}

export interface ProjectItem {
  id: string;
  slug: string;
  published: boolean;
  featured: boolean;
  order: number;
  category:
    | 'Custom Software'
    | 'Web Platform'
    | 'Android App'
    | 'AI & Automation'
    | 'Cloud Solutions'
    | 'Billing & Inventory';
  engagementType: 'Production Build' | 'Concept Architecture';
  title: string;
  subtitle: string;
  overview: string;
  challenge: string;
  architectureSolution: string;
  features: string[];
  technologies: string[];
  imageUrl: string;
  screenshots: string[];
  videoUrl?: string;
  liveDemoUrl?: string;
  year: string;
  seoTitle: string;
  seoDescription: string;
  updatedAt: string;
}

export interface BlogArticle {
  id: string;
  slug: string;
  published: boolean;
  category: string;
  tags: string[];
  title: string;
  excerpt: string;
  content: string[];
  featuredImageUrl: string;
  authorName: string;
  authorRole: string;
  publishedAt: string;
  updatedAt: string;
  readTimeMinutes: number;
  seoTitle: string;
  seoDescription: string;
}

export interface FaqItem {
  id: string;
  category: 'Engineering' | 'Billing & Delivery' | 'Security' | 'Support';
  order: number;
  published: boolean;
  question: string;
  answer: string;
}

export interface TestimonialItem {
  id: string;
  published: boolean;
  order: number;
  authorName: string;
  role: string;
  organization: string;
  projectContext: string;
  quote: string;
  verifiedType: 'Client Engagement' | 'Technical Advisory';
}

export interface TechnologyItem {
  id: string;
  category: 'Frontend & Web' | 'Mobile' | 'Backend & Edge' | 'AI & Automation' | 'Cloud & Databases';
  name: string;
  purpose: string;
  published: boolean;
  order: number;
}

export interface ProcessPhase {
  id: string;
  stepNumber: string;
  title: string;
  summary: string;
  deliverables: string[];
  durationNote: string;
}

export interface LegalDocumentRecord {
  id: string;
  title: string;
  description: string;
  category: 'Privacy' | 'Terms' | 'Service Agreement' | 'Compliance' | 'Technical Policy';
  language: SupportedLang;
  pdfUrl: string;
  displayOrder: number;
  published: boolean;
  showPreview: boolean;
  showDownload: boolean;
  updatedAt: string;
}

export interface CookiePreferences {
  necessary: true;
  analytics: boolean;
  marketing: boolean;
  updatedAt: string | null;
}

export interface PublicDatabaseSnapshot {
  siteSettings: SiteSettings;
  services: ServiceItem[];
  projects: ProjectItem[];
  blog: BlogArticle[];
  faqs: FaqItem[];
  testimonials: TestimonialItem[];
  technologies: TechnologyItem[];
  process: ProcessPhase[];
  legalDocuments: LegalDocumentRecord[];
}
