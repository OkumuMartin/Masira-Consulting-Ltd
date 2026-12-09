# Masira & CO Consulting Ltd — website

Marketing site, insights blog, M-Pesa payments and admin dashboard for
[masiraconsultingltd.com](https://masiraconsultingltd.com).

**Stack:** React 18 · TypeScript · Vite 7 · Tailwind CSS · Radix UI · Vercel (static + serverless functions) · Supabase · Resend · Safaricom Daraja.

## Commands

| Command | What it does |
| --- | --- |
| `npm run dev` | Local dev server on http://localhost:8080 |
| `npm run build` | Production build **with prerendering** → `dist/` |
| `npm run preview` | Serve the production build locally |
| `npm test` | Unit tests (Vitest) |
| `npm run lint` / `npm run typecheck` | ESLint / TypeScript |
| `npm run images` | Regenerate optimised images from `src/assets/source/` |

## How it works

### Static prerendering (SSG)
`vite build` builds the client app, then a small plugin in `vite.config.ts`
builds `src/entry-server.tsx` and runs `scripts/prerender.mjs`, which renders
every route to real HTML (`dist/about.html`, `dist/blog/<slug>.html`, `404.html`, …)
with its own title, meta tags and JSON-LD, and regenerates `sitemap.xml`.
Visitors and search engines get complete HTML instantly; React then hydrates it.
Vercel serves `/about` from `about.html` via `cleanUrls`; unknown URLs get `404.html`
with a real 404 status.

The route list lives in `src/entry-server.tsx` (`prerenderPaths`). **When you add a
page, add it to `src/routes.tsx` and to `prerenderPaths`.** Blog articles are added
automatically.

### Performance budget
- Pages are code-split (`src/routes.tsx`); each page's JS is `modulepreload`ed in its HTML, and links prefetch the next page on hover/touch.
- Animations are CSS + a single `IntersectionObserver` (`components/Reveal.tsx`) — no animation library.
- Mobile menu, legal dialogs, toasts and the Google Map load only when needed.
- Fonts are self-hosted (Geist + Instrument Serif) and preloaded.
- Hero image ships as responsive AVIF/WebP (9–53 KB instead of 160 KB).
- Google Analytics loads on first interaction (or after 5 s).
- Glows use radial gradients, not `filter: blur()` (cheap on low-end phones).

### Content
| What | Where |
| --- | --- |
| Phone numbers, email, address, WhatsApp | `src/lib/site.ts` |
| Services (home, services page, footer, contact form) | `src/data/services.ts` |
| Article list (title, excerpt, date, image) | `src/data/articles.ts` |
| Article body text | `src/data/article-bodies.ts` |
| Testimonials / stats / team | `src/components/home/*`, `src/pages/About.tsx` |
| Privacy policy & terms | `src/components/legal/LegalContent.tsx` |

Article body format: blank-line separated paragraphs; lines starting with `• ` or `1. `
become lists; short lines ending in `:` become subheadings; `Lead — text` is bolded.

### Design system
Tokens are CSS variables in `src/index.css` (light + dark) mapped in
`tailwind.config.ts`. Brand constants: `ink` (navy), `brand` (logo teal),
`highlight` (bright teal for dark backgrounds). Display sizes: `text-display-xl/lg/md`.
Section helpers: `PageHero`, `SectionHeading`, `CTASection`.

## Serverless API (`/api`)

| Endpoint | Purpose |
| --- | --- |
| `POST /api/contact` | Saves enquiry to Supabase, emails client + admin |
| `POST /api/subscribe` | Newsletter signup |
| `POST /api/admin` | Password-protected dashboard data |
| `POST /api/mpesa-stkpush` | Starts an M-Pesa STK push |
| `POST /api/mpesa-callback` | Safaricom result callback |
| `GET /api/mpesa-status` | Payment status (polled by the payment page) |

All user input is validated and HTML-escaped before it goes into emails; forms
are rate-limited per IP; the contact form has a spam honeypot.

### Environment variables
See `.env.example`. Set them in Vercel → Project → Settings → Environment Variables.
`MPESA_CALLBACK_SECRET` is strongly recommended: without it, anyone could post a
fake "payment completed" callback.
