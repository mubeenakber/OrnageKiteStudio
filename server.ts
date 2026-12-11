import 'dotenv/config';
import express, { Request, Response } from 'express';
import fs from 'fs';
import path from 'path';
import multer from 'multer';
import { fileURLToPath } from 'url';
import {
  AuthRequest,
  hasStudioAccess,
  issueAdminSessionToken,
  optionalAuth,
  requireAuth,
  requireStudioAccess,
  verifyAdminCredentials,
} from './src/middleware/auth.ts';
import {
  getMailerConfigSummary,
  sendStudioNotificationEmail,
  STUDIO_CONTACT_EMAIL,
} from './src/lib/mailer.ts';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const PORT = process.env.PORT ? parseInt(process.env.PORT, 10) : 3000;

// Ensure directories exist
const dataDir = path.resolve(__dirname, 'data');
const uploadsDir = path.resolve(__dirname, 'public', 'uploads');
if (!fs.existsSync(dataDir)) fs.mkdirSync(dataDir, { recursive: true });
if (!fs.existsSync(uploadsDir)) fs.mkdirSync(uploadsDir, { recursive: true });

const dbFilePath = path.join(dataDir, 'db.json');

// Multer storage setup
const storage = multer.diskStorage({
  destination: (_req, _file, cb) => {
    cb(null, uploadsDir);
  },
  filename: (_req, file, cb) => {
    const ext = path.extname(file.originalname);
    const base = path.basename(file.originalname, ext).replace(/[^a-zA-Z0-9_-]/g, '_');
    cb(null, `${base}_${Date.now()}${ext}`);
  },
});

const upload = multer({
  storage,
  limits: { fileSize: 25 * 1024 * 1024 }, // 25 MB max
});

// Middleware
app.use(express.json({ limit: '50mb' }));
app.use(express.urlencoded({ extended: true, limit: '50mb' }));
app.use('/uploads', express.static(uploadsDir));

// Initial Database Seeding
function initializeDatabase() {
  if (!fs.existsSync(dbFilePath)) {
    const defaultData = {
      insights: [
        {
          id: 'stoic-agency-model',
          slug: 'stoic-agency-model',
          category: 'Market Perspectives',
          title: 'The Stoic Agency: Why Composed Execution Trumps Loud Marketing',
          metaTitle: 'The Stoic Agency Model | Orange Kite Studio Blog',
          metaDescription: 'Why market leaders choose creative partners with calm mechanics, clear scopes, and deliberate commercial positioning over frantic agency noise.',
          excerpt: 'In a landscape deafened by frantic agency promises and buzzwords, real market leaders choose partners who prioritize calm mechanics and defined scopes.',
          coverImage: '/src/assets/images/blog_stoic_agency_1797017945649.jpg',
          tags: ['Brand Positioning', 'Agency Operations', 'Market Leadership'],
          status: 'published',
          featured: true,
          content: [
            'The traditional agency model thrives on manufactured urgency. Panic-fueled sprints, late-night revisions born of poor briefing, and endless Slack channels produce motion without direction.',
            '## Clarity Before Motion',
            'At Orange Kite Studio, we approach brand architecture from a stoic foundation: we think before we create. We eliminate reflexive design in favor of rigorous commercial positioning.',
            '- Define the single commercial objective before opening any design canvas.',
            '- Consolidate stakeholder feedback through one clear review loop.',
            '- Measure every visual and technical decision against customer conversion and recall.',
            '## Long-Term Leverage',
            'When your operational protocol removes the noise, creative energy is concentrated on one singular outcome: giving your enterprise an uncontested, enduring market edge.'
          ],
          author: {
            name: 'Mati Baloch',
            role: 'Founder & Strategy Lead',
            avatar: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAJqzupRZ0sq5U-u2rGXAfGfJ8L5j2koHji05J1h-YgsJs40MUJziXtjsuonPuuWCPrDI4m7BNHV3hJwg5dEtSEuxyt88BqLHEzjeljUWv5usQk3lj6lPenq9swZt3t5skANGUEf20EmP5TygZ1OhNj091QwnZu5telXjEtmh23nK5W6E9u5EhF0T0MWeHWYjxBXNe9D9GS93cfOk90DVyMw6ObGojZh-mXqg0w-sdhLWl6fssQGMSe'
          },
          date: 'June 2026',
          readTime: '4',
          pullQuote: 'The goal is not to shout the loudest. It is to communicate with such surgical clarity that the market has no choice but to listen.'
        },
        {
          id: 'ai-operations-for-brands',
          slug: 'ai-operations-for-brands',
          category: 'AI & Automation',
          title: 'Beyond the Toy Phase: Engineering Practical AI Virtual Assistants',
          metaTitle: 'Engineering Practical AI Virtual Assistants | Orange Kite Studio',
          metaDescription: 'How leading enterprises deploy custom-trained AI agents for lead qualification and WhatsApp workflows without compromising brand voice.',
          excerpt: 'How leading enterprises are integrating custom-trained AI agents into customer qualification and workflow automation without compromising brand voice.',
          coverImage: '/src/assets/images/blog_ai_automation_1797017945731.jpg',
          tags: ['AI Workflows', 'Customer Qualification', 'CRM Integration'],
          status: 'published',
          featured: false,
          content: [
            'Deploying generic chatbots has degraded user trust across digital storefronts. What modern brands require is domain-specific AI virtual assistance that mirrors the exact tone, policies, and knowledge of executive staff.',
            '## Guarded Voice & Real Integrations',
            'When configured properly, an AI agent does not replace human ingenuity—it handles high-frequency qualification, booking coordination, and FAQ resolution, freeing teams to focus on commercial strategy.',
            'Our approach integrates guarded prompt optimization, CRM hooks, and multi-channel synchronization across Web and WhatsApp.'
          ],
          author: {
            name: 'Mubeen Akbar',
            role: 'Growth & AI Automation Manager',
            avatar: 'https://lh3.googleusercontent.com/aida-public/AB6AXuA8wnRq-9jln6jtvPXvYCjZm9sbZxp9nNh1-xPYDfHiVoaZgWUXl5L13viGWCQM68RkBGe5OSk1T_c9cMjL89kkU0YoK3FAOnPVxX9NbK4EzqOHfiV7fMncbR-EK1uskLdL-SRO4uycwqafGJUDWeFAUsW5T0WRlpUoVGjB6O6lHHyWWkAK5prHOJ6rzY5uirK2-064cZlIRDoF9-bMrf_XLMuYopMO1bbmEcadoO3enWfSVKOhb6dS'
          },
          date: 'May 2026',
          readTime: '5',
          pullQuote: 'Automate repetitive cognitive friction so your human talent can operate at the strategic apex.'
        },
        {
          id: 'brand-identity-precision',
          slug: 'brand-identity-precision',
          category: 'Brand Strategy',
          title: 'A Kite With an Edge: The Architecture of Deliberate Visual Systems',
          metaTitle: 'Architecture of Deliberate Visual Systems | Orange Kite Studio',
          metaDescription: 'Why generic minimalism fails to build pricing power, and how intentional geometry anchors category authority across every touchpoint.',
          excerpt: 'Why generic minimalism fails to build lasting pricing power, and how intentional geometry anchors category dominance.',
          coverImage: '/src/assets/images/blog_brand_systems_1797017945447.jpg',
          tags: ['Visual Identity', 'Design Systems', 'Category Authority'],
          status: 'published',
          featured: false,
          content: [
            'Minimalism stripped of intention produces hollow, interchangeable brands. True refinement does not mean removing character; it means ensuring every angle, serif, and whitespace margin has a documented purpose.',
            '## Geometry Rooted in Heritage',
            'When we designed the identity system for Orange Kite Studio, the intersection of Sargodha citrus orchards and ascendant flight inspired an aerodynamic, faceted mark.',
            'The lesson for our clients is uniform: do not design for personal taste. Design for category authority and undeniable recognition at small scales.'
          ],
          author: {
            name: 'Nadeem Khawar',
            role: 'Head of Brand & Digital Systems',
            avatar: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDFp87DpjQHBSLXC6-YMNtAwt0YNQms9XhN4agzsk7t5Dm6NL3r_ZiWvyC1JYO6_tGTAD5QNFfjUMEN5kuNAL0CBbUSWrETFg3Fv2bYGe5dC1ybo41EzcmmuuNfZlxZ_6Kl6OBeiHeON7Thqw0VuK1EvelsfU5AtcRIwd7H0oIcIGqA6W4FsEBCRV7_2XbxtJ9BAjxErQ_Z0zWngc7wWYD4XnSM7iM8DPYLqksiugSZaBRKi5a6vM4K'
          },
          date: 'April 2026',
          readTime: '6',
          pullQuote: 'Do not design for personal taste. Design for category authority and unmistakable recognition.'
        },
        {
          id: 'ecommerce-conversion-editorial',
          slug: 'ecommerce-conversion-editorial',
          category: 'E-Commerce Growth',
          title: 'High-Ticket E-Commerce: Where Editorial Storytelling Meets Checkout Speed',
          metaTitle: 'High-Ticket E-Commerce Storytelling & Speed | Orange Kite Studio',
          metaDescription: 'How premium lifestyle brands achieve 3%+ conversion rates by combining editorial typography, craft storytelling, and rapid checkout speed.',
          excerpt: 'How premium lifestyle brands are achieving 3%+ conversion rates by ditching template clutter for crisp typography and rapid load times.',
          coverImage: '/src/assets/images/blog_ecommerce_craft_1797017945105.jpg',
          tags: ['E-Commerce', 'Conversion UX', 'Editorial Design'],
          status: 'published',
          featured: false,
          content: [
            'In luxury e-commerce, the fastest way to destroy perceived value is slow site architecture and aggressive pop-ups. Serious buyers seek reassurance, texture, and clarity.',
            '## Tactile Digital Storefronts',
            'By pairing generous Sand Beige canvases with Playfair Display editorial headings and lightning-fast checkout integrations, conversion friction vanishes.',
            'Case in point: Zaytoun Living increased conversion rates from 1.4% to 3.8% simply by elevating craft storytelling and streamlining the payment flow.'
          ],
          author: {
            name: 'Mati Baloch',
            role: 'Founder & Strategy Lead',
            avatar: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAJqzupRZ0sq5U-u2rGXAfGfJ8L5j2koHji05J1h-YgsJs40MUJziXtjsuonPuuWCPrDI4m7BNHV3hJwg5dEtSEuxyt88BqLHEzjeljUWv5usQk3lj6lPenq9swZt3t5skANGUEf20EmP5TygZ1OhNj091QwnZu5telXjEtmh23nK5W6E9u5EhF0T0MWeHWYjxBXNe9D9GS93cfOk90DVyMw6ObGojZh-mXqg0w-sdhLWl6fssQGMSe'
          },
          date: 'April 2026',
          readTime: '5'
        }
      ],
      caseStudies: [
        {
          id: 'apex-industrial',
          number: '01',
          client: 'Apex Industrial',
          industry: 'Industrial & Manufacturing',
          tagline: 'Global market repositioning for a heavy precision titan',
          description: 'Repositioning a regional manufacturing titan for global export markets through an uncompromising visual identity system and digital flagship.',
          challenge: 'Apex had state-of-the-art engineering capabilities but was perceived as a low-cost subcontractor with outdated marketing collateral and fragmented branding across divisions.',
          solution: 'Engineered a unified brand hierarchy, precision-crafted stationery, an architectural digital flagship, and an authoritative B2B proposition focused on tolerance accuracy.',
          results: [
            '+180% increase in international export inquiries within 6 months',
            'Secured enterprise OEM contracts across Germany and the UAE',
            'Shortlisted for Industrial Design Excellence 2025'
          ],
          tags: ['Brand Identity', 'Positioning', 'Digital Flagship'],
          imageUrl: 'https://lh3.googleusercontent.com/aida-public/AB6AXuC3Ak1h4acxvNRN5f2mRpwW5t5g7uNC_12h53E-ySH7kNK1F-Z8AoHcEmvrTZrNgPARQAS7ejTU46x5RmWbtjaLNVxZazxgt_ZZgA609U5Hy1wf373bmdU9ElZ0GieAg5azFsPXp8D9OVe8CAI-eVouZ4dBK7q-N6hyS8nV2QSOR99mgJSiBOd_tC_z7aiP2XrxkHXxiCRNdmYSEJXdICF2sBau8E6x7X7BwW_jTWM',
          metrics: [
            { label: 'Export Pipeline', value: '+180%' },
            { label: 'Contract Value', value: '$3.4M' },
            { label: 'Brand Audit Score', value: '98/100' }
          ]
        },
        {
          id: 'zaytoun-living',
          number: '02',
          client: 'Zaytoun Living',
          industry: 'Luxury Retail & E-Commerce',
          tagline: 'Conversion-first storefront and Mediterranean editorial aesthetic',
          description: 'Crafting a high-converting digital boutique celebrating bespoke ceramics and Mediterranean living, marrying earthy tranquility with commercial checkout velocity.',
          challenge: 'High bounce rate on mobile devices and a generic e-commerce template that failed to convey the tactile craftsmanship of handmade earthenware.',
          solution: 'Redesigned the entire shopping experience with warm Sand Beige backdrops, editorial serif titles, seamless instant cart drawer, and high-resolution video reels on product pages.',
          results: [
            'Conversion rate rose from 1.4% to 3.8% in the first quarter',
            'Average order value grew by 34% with curated bundle upsells',
            'Zero cart abandonment bottlenecks identified post-launch'
          ],
          tags: ['E-Commerce', 'Art Direction', 'UX Strategy'],
          imageUrl: 'https://lh3.googleusercontent.com/aida-public/AB6AXuC6yshXC-W-nnRUkSLRJK4b5gR3R7wC6szEVfF9-pNJCDprRHy9y706lzJmmuDeJGWK5f6wqz-lZD9DKz9Oa2NLHdOtXvID0nd4376vlh9v_dnDsEoaJDvQqZv7cNDzSrRbRB0Q-CVUOPu7QgtMTR5K_9tfrKDWsHQm9lfwJQLWLQLT3Qu6cH8nQxgm6iJBTImZt1qwYOGd7dB7yDOMOUHwQ0ROxirPYZ4UTuxlf-Y',
          metrics: [
            { label: 'Conversion Rate', value: '3.8%' },
            { label: 'Average Order Value', value: '+34%' },
            { label: 'Mobile Bounce Rate', value: '-42%' }
          ]
        },
        {
          id: 'khyber-artisans',
          number: '03',
          client: 'Khyber Artisans',
          industry: 'Cultural Heritage & Export',
          tagline: 'Bridging ancient craft traditions with modern global commerce',
          description: 'Developing a cinematic brand film series and authentic digital presence that elevated local hand-woven textiles to international luxury collectors.',
          challenge: 'Generations of master craftsmanship were being undersold through commoditized local bazaar sales without direct access to premium international collectors.',
          solution: 'Produced a documentary mini-series on location in northern Pakistan, paired with a multi-currency digital gallery and authenticated provenance certificates.',
          results: [
            'Featured in International Architectural Digest and Vogue Living',
            'Sold out inaugural curated textile collection in under 48 hours',
            'Established direct-to-collector export channels in London & New York'
          ],
          tags: ['Video Production', 'Brand Storytelling', 'Global Export'],
          imageUrl: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAcwk7Rhf1CYUh2Y1O-81UmQhXFPso8MWZGvYHm5zOtAapX7eBAaj5uYotPVYjqPfIXLdUCXx91Y30sGnMKCfQwZYGiwvV2dUSKlzeurY82ZwmKaCIiGP1BJbdqBmixwI6cjCnzuYiwBdJgg1R7_pVDW1DbaGoRBRd6fWkiiQi-9pG3kPtytkmKuFk-uYXOeu_gYzifodQ2-d74_0jUP298lpRh-hpyuQvy5Jv2iJ4',
          metrics: [
            { label: 'Inaugural Sellout', value: '48 Hours' },
            { label: 'Global Reach', value: '18 Countries' },
            { label: 'Average Item Price', value: '4.2x' }
          ]
        }
      ],
      submissions: [
        {
          id: 'sub-sample-1',
          type: 'package-finder',
          stage: 'launch',
          disciplines: ['Brand Strategy & Identity', 'Website Design & Development', 'AI-Powered Virtual Assistance'],
          timeline: 'Standard (Within 4-8 weeks)',
          budgetRange: 'Path 2: Monthly Retainer Squad',
          name: 'Kashif Mehmood',
          email: 'kashif@sargodha-citrus.com',
          company: 'Sargodha Citrus Export Co.',
          brief: 'We need to reposition our export packaging and build a modern digital flagship with automated customer support via WhatsApp for Gulf buyers.',
          recommendedPackage: 'Brand Identity & Digital Flagship + AI Virtual Assistance',
          status: 'scoped',
          notes: 'Partner proposal sent. High priority lead.',
          files: [],
          createdAt: new Date(Date.now() - 86400000 * 2).toISOString(),
        }
      ]
    };
    fs.writeFileSync(dbFilePath, JSON.stringify(defaultData, null, 2), 'utf8');
  }
}

initializeDatabase();

function readDb() {
  try {
    const raw = fs.readFileSync(dbFilePath, 'utf8');
    return JSON.parse(raw);
  } catch {
    return { insights: [], caseStudies: [], submissions: [] };
  }
}

function writeDb(data: any) {
  fs.writeFileSync(dbFilePath, JSON.stringify(data, null, 2), 'utf8');
}

// ======================== API ROUTES ======================== //

// 1. INSIGHTS / BLOG CMS
function slugifyPost(value: string): string {
  return String(value || '')
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/(^-|-$)/g, '');
}

function normalizeContentArray(content: unknown): string[] {
  if (Array.isArray(content)) {
    return content.map((p) => String(p).trim()).filter(Boolean);
  }
  if (typeof content === 'string') {
    return content
      .split(/\n{2,}/)
      .map((p) => p.trim())
      .filter(Boolean);
  }
  return [];
}

function computeReadTime(paragraphs: string[], provided?: unknown): string {
  const cleanProvided = String(provided || '').trim();
  if (cleanProvided) return cleanProvided;
  const wordCount = paragraphs.join(' ').split(/\s+/).filter(Boolean).length;
  return String(Math.max(1, Math.ceil(wordCount / 200)));
}

app.get('/api/insights', async (req: AuthRequest, res: Response) => {
  const db = readDb();
  let items = db.insights || [];
  const { category, search, includeDrafts } = req.query;

  const allowDrafts = includeDrafts === 'true' && (await hasStudioAccess(req));
  if (!allowDrafts) {
    items = items.filter((a: any) => a.status !== 'draft');
  }

  if (category && category !== 'All' && category !== 'all') {
    items = items.filter((a: any) => a.category.toLowerCase() === String(category).toLowerCase());
  }
  if (search) {
    const q = String(search).toLowerCase();
    items = items.filter(
      (a: any) =>
        a.title?.toLowerCase().includes(q) ||
        a.excerpt?.toLowerCase().includes(q) ||
        a.category?.toLowerCase().includes(q) ||
        a.metaTitle?.toLowerCase().includes(q) ||
        (Array.isArray(a.tags) && a.tags.some((t: string) => t.toLowerCase().includes(q)))
    );
  }
  res.json({ success: true, count: items.length, data: items });
});

app.get('/api/insights/:id', async (req: AuthRequest, res: Response) => {
  const db = readDb();
  const item = (db.insights || []).find(
    (a: any) => a.id === req.params.id || a.slug === req.params.id
  );
  if (!item) {
    return res.status(404).json({ success: false, error: 'Article not found' });
  }
  if (item.status === 'draft' && !(await hasStudioAccess(req))) {
    return res.status(404).json({ success: false, error: 'Article not found' });
  }
  res.json({ success: true, data: item });
});

app.post('/api/insights', requireStudioAccess, (req: Request, res: Response) => {
  const db = readDb();
  const {
    title,
    slug,
    metaTitle,
    metaDescription,
    category,
    excerpt,
    content,
    coverImage,
    tags,
    status,
    featured,
    author,
    date,
    readTime,
    pullQuote,
  } = req.body || {};

  if (!title || !category || !excerpt) {
    return res.status(400).json({ success: false, error: 'Title, category, and excerpt are required' });
  }

  const baseSlug = slugifyPost(slug || title) || `post-${Date.now()}`;
  let uniqueSlug = baseSlug;
  let counter = 2;
  while ((db.insights || []).some((a: any) => a.id === uniqueSlug || a.slug === uniqueSlug)) {
    uniqueSlug = `${baseSlug}-${counter++}`;
  }

  const normalizedContent = normalizeContentArray(content);
  if (normalizedContent.length === 0) {
    return res.status(400).json({ success: false, error: 'Complete blog post body content is required' });
  }

  const normalizedTags = Array.isArray(tags)
    ? tags.map((t) => String(t).trim()).filter(Boolean)
    : typeof tags === 'string'
    ? tags.split(',').map((t) => t.trim()).filter(Boolean)
    : [];

  if (featured) {
    db.insights = (db.insights || []).map((a: any) => ({ ...a, featured: false }));
  }

  const now = new Date().toISOString();
  const newArticle = {
    id: uniqueSlug,
    slug: uniqueSlug,
    title: String(title).trim(),
    metaTitle: metaTitle ? String(metaTitle).trim() : `${String(title).trim()} | Orange Kite Studio`,
    metaDescription: metaDescription ? String(metaDescription).trim() : String(excerpt).trim().slice(0, 160),
    category: String(category).trim(),
    excerpt: String(excerpt).trim(),
    content: normalizedContent,
    coverImage: coverImage ? String(coverImage).trim() : '/src/assets/images/blog_stoic_agency_1797017945649.jpg',
    tags: normalizedTags,
    status: status === 'draft' ? 'draft' : 'published',
    featured: Boolean(featured),
    author: author || {
      name: 'Mati Baloch',
      role: 'Founder & Strategy Lead',
      avatar: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAJqzupRZ0sq5U-u2rGXAfGfJ8L5j2koHji05J1h-YgsJs40MUJziXtjsuonPuuWCPrDI4m7BNHV3hJwg5dEtSEuxyt88BqLHEzjeljUWv5usQk3lj6lPenq9swZt3t5skANGUEf20EmP5TygZ1OhNj091QwnZu5telXjEtmh23nK5W6E9u5EhF0T0MWeHWYjxBXNe9D9GS93cfOk90DVyMw6ObGojZh-mXqg0w-sdhLWl6fssQGMSe',
    },
    date: date || new Date().toLocaleDateString('en-US', { month: 'long', year: 'numeric' }),
    readTime: computeReadTime(normalizedContent, readTime),
    pullQuote: pullQuote ? String(pullQuote).trim() : undefined,
    createdAt: now,
    updatedAt: now,
  };

  db.insights.unshift(newArticle);
  writeDb(db);
  res.status(201).json({ success: true, data: newArticle });
});

app.put('/api/insights/:id', requireStudioAccess, (req: Request, res: Response) => {
  const db = readDb();
  const idx = (db.insights || []).findIndex(
    (a: any) => a.id === req.params.id || a.slug === req.params.id
  );
  if (idx === -1) {
    return res.status(404).json({ success: false, error: 'Article not found' });
  }

  const existing = db.insights[idx];
  const body = req.body || {};

  const normalizedContent =
    body.content !== undefined ? normalizeContentArray(body.content) : existing.content;
  const normalizedTags =
    body.tags !== undefined
      ? Array.isArray(body.tags)
        ? body.tags.map((t: any) => String(t).trim()).filter(Boolean)
        : typeof body.tags === 'string'
        ? body.tags.split(',').map((t: string) => t.trim()).filter(Boolean)
        : []
      : existing.tags || [];

  let nextSlug = existing.slug || existing.id;
  if (body.slug && slugifyPost(body.slug)) {
    const candidate = slugifyPost(body.slug);
    const conflict = (db.insights || []).some(
      (a: any, i: number) => i !== idx && (a.id === candidate || a.slug === candidate)
    );
    if (!conflict) {
      nextSlug = candidate;
    }
  }

  if (body.featured === true) {
    db.insights = db.insights.map((a: any, i: number) =>
      i === idx ? a : { ...a, featured: false }
    );
  }

  const updated = {
    ...existing,
    ...body,
    id: existing.id,
    slug: nextSlug,
    title: body.title !== undefined ? String(body.title).trim() : existing.title,
    metaTitle: body.metaTitle !== undefined ? String(body.metaTitle).trim() : existing.metaTitle,
    metaDescription:
      body.metaDescription !== undefined ? String(body.metaDescription).trim() : existing.metaDescription,
    excerpt: body.excerpt !== undefined ? String(body.excerpt).trim() : existing.excerpt,
    content: normalizedContent,
    tags: normalizedTags,
    status: body.status === 'draft' ? 'draft' : body.status === 'published' ? 'published' : existing.status || 'published',
    featured: body.featured !== undefined ? Boolean(body.featured) : Boolean(existing.featured),
    readTime: computeReadTime(normalizedContent, body.readTime ?? existing.readTime),
    updatedAt: new Date().toISOString(),
  };

  db.insights[idx] = updated;
  writeDb(db);
  res.json({ success: true, data: updated });
});

app.delete('/api/insights/:id', requireStudioAccess, (req: Request, res: Response) => {
  const db = readDb();
  const beforeCount = (db.insights || []).length;
  db.insights = (db.insights || []).filter(
    (a: any) => a.id !== req.params.id && a.slug !== req.params.id
  );
  if (db.insights.length === beforeCount) {
    return res.status(404).json({ success: false, error: 'Article not found' });
  }
  writeDb(db);
  res.json({ success: true, message: 'Article deleted successfully' });
});

// 2. CASE STUDIES (CMS)
app.get('/api/case-studies', (_req: Request, res: Response) => {
  const db = readDb();
  res.json({ success: true, data: db.caseStudies || [] });
});

app.post('/api/case-studies', requireStudioAccess, (req: Request, res: Response) => {
  const db = readDb();
  const newStudy = {
    id: req.body.id || 'cs-' + Date.now(),
    number: req.body.number || String((db.caseStudies.length + 1)).padStart(2, '0'),
    ...req.body,
  };
  db.caseStudies.push(newStudy);
  writeDb(db);
  res.status(201).json({ success: true, data: newStudy });
});

app.put('/api/case-studies/:id', requireStudioAccess, (req: Request, res: Response) => {
  const db = readDb();
  const idx = (db.caseStudies || []).findIndex((c: any) => c.id === req.params.id);
  if (idx === -1) {
    return res.status(404).json({ success: false, error: 'Case study not found' });
  }
  db.caseStudies[idx] = { ...db.caseStudies[idx], ...req.body, id: req.params.id };
  writeDb(db);
  res.json({ success: true, data: db.caseStudies[idx] });
});

app.delete('/api/case-studies/:id', requireStudioAccess, (req: Request, res: Response) => {
  const db = readDb();
  const beforeCount = (db.caseStudies || []).length;
  db.caseStudies = (db.caseStudies || []).filter((c: any) => c.id !== req.params.id);
  if (db.caseStudies.length === beforeCount) {
    return res.status(404).json({ success: false, error: 'Case study not found' });
  }
  writeDb(db);
  res.json({ success: true, message: 'Case study deleted' });
});

// 2b. ADMIN AUTH & EMAIL STATUS
app.post('/api/admin/login', (req: Request, res: Response) => {
  const { email, password } = req.body || {};
  if (!verifyAdminCredentials(String(email || ''), String(password || ''))) {
    return res.status(401).json({
      success: false,
      error: 'Invalid email or password.',
    });
  }
  const normalizedEmail = String(email).trim().toLowerCase();
  const token = issueAdminSessionToken(normalizedEmail);
  res.json({
    success: true,
    token,
    email: normalizedEmail,
  });
});

app.get('/api/admin/mailer-status', requireStudioAccess, (_req: Request, res: Response) => {
  res.json({
    success: true,
    data: getMailerConfigSummary(),
  });
});

app.post('/api/admin/test-email', requireStudioAccess, async (_req: Request, res: Response) => {
  const result = await sendStudioNotificationEmail({
    id: `test_${Date.now()}`,
    type: 'package-finder',
    stage: 'launch',
    name: 'Studio Admin Diagnostic',
    email: STUDIO_CONTACT_EMAIL,
    company: 'Orange Kite Studio',
    brief: `Test notification verifying automatic lead routing to ${STUDIO_CONTACT_EMAIL}.`,
    disciplines: ['Brand Strategy & Identity'],
    recommendedPackage: 'Brand Architecture & Digital Flagship',
    estimatedBudget: 'Diagnostic Check',
    turnaround: 'Immediate',
    createdAt: new Date().toISOString(),
  });
  res.json({ success: true, data: result });
});

// 3. SUBMISSIONS & LEAD TRACKING (Package Finder & Client Onboarding)
app.get('/api/me/submissions', requireAuth, (req: AuthRequest, res: Response) => {
  const db = readDb();
  const uid = req.user?.uid;
  const email = req.user?.email;
  const mine = (db.submissions || []).filter(
    (s: any) => (uid && s.uid === uid) || (email && s.email === email)
  );
  res.json({ success: true, data: mine });
});

app.get('/api/submissions', requireStudioAccess, (_req: Request, res: Response) => {
  const db = readDb();
  res.json({ success: true, data: db.submissions || [] });
});

app.post('/api/submissions', optionalAuth, async (req: AuthRequest, res: Response) => {
  const db = readDb();
  const { stage, disciplines, timeline, budgetRange, name, email, company, brief, files, type, recommendedPackage: clientRecPkg } = req.body;

  // Calculate recommendation dynamically
  let recommendedPackage = 'Brand Identity & Digital Flagship';
  let estimatedBudget = 'PKR 250,000 - 450,000';
  let turnaround = '4 - 6 Weeks';

  const discList: string[] = disciplines || [];
  const hasAI = discList.some(d => d.toLowerCase().includes('ai'));
  const hasEcom = discList.some(d => d.toLowerCase().includes('commerce'));

  if (clientRecPkg) {
    recommendedPackage = String(clientRecPkg);
  } else if (stage === 'launch') {
    recommendedPackage = hasEcom 
      ? 'E-Commerce Launch & Foundations Sprint' 
      : 'Brand Architecture & Digital Flagship';
    turnaround = '4 - 6 Weeks';
  } else if (stage === 'grow') {
    recommendedPackage = hasAI 
      ? 'Growth Retainer + Custom AI Virtual Assistance' 
      : 'Repositioning & Conversion Acceleration';
    turnaround = 'Rolling Monthly Sprints';
    estimatedBudget = 'PKR 180,000 / mo';
  } else if (stage === 'outsource') {
    recommendedPackage = 'Skyward Dedicated Partner (Full-Stack Outsourced CMO Squad)';
    turnaround = 'Quarterly Dedicated Retainer';
    estimatedBudget = 'PKR 450,000 / mo';
  } else if (stage === 'audit') {
    recommendedPackage = '90-Day Independent Brand Growth Diagnostic';
    turnaround = '10 Business Days';
    estimatedBudget = 'PKR 125,000';
  }

  const createdAt = new Date().toISOString();
  const submissionId = 'sub-' + Date.now();

  const emailNotification = await sendStudioNotificationEmail({
    id: submissionId,
    type: type || 'package-finder',
    stage: stage || 'launch',
    name: name || req.user?.name || 'Website Visitor',
    email: email || req.user?.email || '',
    company: company || '',
    brief: brief || '',
    disciplines: discList,
    timeline: timeline || 'Standard (Within 4-8 weeks)',
    budgetRange: budgetRange || 'Tier 2 (Growth / Scale)',
    recommendedPackage,
    estimatedBudget,
    turnaround,
    files: files || [],
    createdAt,
  });

  const newSubmission = {
    id: submissionId,
    uid: req.user?.uid || null,
    type: type || 'package-finder',
    stage: stage || 'launch',
    disciplines: discList,
    timeline: timeline || 'Standard (Within 4-8 weeks)',
    budgetRange: budgetRange || 'Tier 2 (Growth / Scale)',
    name: name || req.user?.name || 'Website Visitor',
    email: email || req.user?.email || '',
    company: company || '',
    brief: brief || '',
    files: files || [],
    recommendedPackage,
    estimatedBudget,
    turnaround,
    status: 'new', // 'new' | 'contacted' | 'scoped' | 'in_progress'
    notes: '',
    emailNotification,
    createdAt,
  };

  db.submissions.unshift(newSubmission);
  writeDb(db);
  res.status(201).json({ success: true, data: newSubmission });
});

app.patch('/api/submissions/:id', requireStudioAccess, (req: Request, res: Response) => {
  const db = readDb();
  const sub = db.submissions.find((s: any) => s.id === req.params.id);
  if (!sub) {
    return res.status(404).json({ success: false, error: 'Submission not found' });
  }
  if (req.body.status !== undefined) sub.status = req.body.status;
  if (req.body.notes !== undefined) sub.notes = req.body.notes;
  if (req.body.recommendedPackage !== undefined) sub.recommendedPackage = req.body.recommendedPackage;
  if (req.body.estimatedBudget !== undefined) sub.estimatedBudget = req.body.estimatedBudget;
  if (req.body.turnaround !== undefined) sub.turnaround = req.body.turnaround;
  if (req.body.company !== undefined) sub.company = req.body.company;
  if (req.body.brief !== undefined) sub.brief = req.body.brief;
  sub.updatedAt = new Date().toISOString();
  writeDb(db);
  res.json({ success: true, data: sub });
});

app.delete('/api/submissions/:id', requireStudioAccess, (req: Request, res: Response) => {
  const db = readDb();
  const before = (db.submissions || []).length;
  db.submissions = (db.submissions || []).filter((s: any) => s.id !== req.params.id);
  if (db.submissions.length === before) {
    return res.status(404).json({ success: false, error: 'Submission not found' });
  }
  writeDb(db);
  res.json({ success: true, message: 'Submission deleted' });
});

// 4. SECURE FILE UPLOADS
app.post('/api/upload', upload.single('file'), (req: Request, res: Response) => {
  if (!req.file) {
    return res.status(400).json({ success: false, error: 'No file uploaded' });
  }
  const fileUrl = `/uploads/${req.file.filename}`;
  res.status(201).json({
    success: true,
    data: {
      url: fileUrl,
      originalName: req.file.originalname,
      filename: req.file.filename,
      size: req.file.size,
      mimetype: req.file.mimetype,
    },
  });
});

// 5. STUDIO STATS (FOR ADMIN)
app.get('/api/stats', requireStudioAccess, (_req: Request, res: Response) => {
  const db = readDb();
  res.json({
    success: true,
    data: {
      totalSubmissions: (db.submissions || []).length,
      newSubmissions: (db.submissions || []).filter((s: any) => s.status === 'new').length,
      insightsCount: (db.insights || []).length,
      caseStudiesCount: (db.caseStudies || []).length,
    },
  });
});

// ======================== SEO STATIC FILES & INDEXING HEADERS ======================== //
app.use('/api', (_req, res, next) => {
  res.setHeader('X-Robots-Tag', 'noindex, nofollow');
  next();
});

app.use('/admin', (_req, res, next) => {
  res.setHeader('X-Robots-Tag', 'noindex, nofollow');
  next();
});

app.get('/robots.txt', (_req: Request, res: Response) => {
  const candidates = [
    path.resolve(__dirname, 'dist', 'robots.txt'),
    path.resolve(__dirname, 'public', 'robots.txt'),
  ];
  const file = candidates.find((p) => fs.existsSync(p));
  if (!file) {
    return res.status(404).type('text/plain').send('User-agent: *\nAllow: /\n');
  }
  res.type('text/plain; charset=utf-8').sendFile(file);
});

app.get('/sitemap.xml', (_req: Request, res: Response) => {
  const candidates = [
    path.resolve(__dirname, 'dist', 'sitemap.xml'),
    path.resolve(__dirname, 'public', 'sitemap.xml'),
  ];
  const file = candidates.find((p) => fs.existsSync(p));
  if (!file) {
    return res.status(404).type('text/plain').send('Sitemap not found');
  }
  res.type('application/xml; charset=utf-8').sendFile(file);
});

// ======================== VITE & STATIC HANDLING ======================== //
async function startServer() {
  if (process.env.NODE_ENV === 'production') {
    app.use(express.static(path.resolve(__dirname, 'dist')));
    app.get('*', (_req, res) => {
      res.sendFile(path.resolve(__dirname, 'dist', 'index.html'));
    });
  } else {
    const { createServer } = await import('vite');
    const vite = await createServer({
      server: { middlewareMode: true, port: PORT, host: '0.0.0.0' },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Orange Kite Studio full-stack server running on http://0.0.0.0:${PORT}`);
  });
}

startServer();
