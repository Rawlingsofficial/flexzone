# Trevo Crate — Project Instructions

## What this is
The digital headquarters of Trevo Crate, a liquidation and wholesale company. Not a marketplace, not Amazon, not a checkout store. A high-converting B2B/B2C catalog whose job is to showcase inventory, build trust, generate qualified leads, and close sales off-site (email, WhatsApp, phone). No online payments in v1 — architecture must allow adding them later without redesign.

## Stack (fixed — do not substitute)
- Next.js 14+ (App Router, TypeScript)
- React 18+
- Tailwind CSS (tokens from BRAND.md)
- Supabase: Postgres, Auth, Storage (see DATABASE.md — run `schema.sql` as the source of truth)
- Hosted on Vercel
- No CMS. Products live in Supabase, managed via the internal admin dashboard.

## Core rules
1. No hardcoded products. Everything reads from Supabase.
2. Every public product/category page is statically generated with ISR (revalidate on demand via Supabase webhook or `revalidatePath` after admin edits).
3. SEO is the growth engine — organic only, no ads. Implement SEO.md fully. Treat it as a feature, not an afterthought.
4. Branding must match BRAND.md exactly (colors, fonts, tagline). No improvised styles.
5. All CTAs are lead actions, never "Buy Now": Request This Pallet, Reserve This Item, Request Freight Quote, Ask a Question, Download Manifest, Contact Sales.
6. Every lead form submission stores the inquiry in `inquiries` and emails the sales team (Resend or SMTP via a server action) with full product context attached.
7. Mobile-first. The mockup shows desktop + mobile; both must be pixel-consistent with the brand.
8. Accessibility: semantic HTML, alt text on all images, focus states, WCAG AA contrast (yellow #F5B000 on black passes; yellow on white does not — use black text on yellow).

## Site map
Public:
- `/` Homepage (structure in PAGES.md — follow the mockup)
- `/pallets` — all pallets, filterable
- `/pallets/[category]` — e.g. /pallets/amazon-return-pallets (SEO landing pages)
- `/products` — individual products, filterable
- `/products/[category]`
- `/p/[slug]` — product detail (pallet or individual item)
- `/deals` — featured/discounted
- `/tools` — hub for calculators
- `/tools/profit-calculator`, `/tools/freight-estimator`, `/tools/roi-calculator`, `/tools/savings-calculator`, `/tools/margin-calculator`
- `/blog`, `/blog/[slug]`
- `/about`, `/contact`, `/faq`, `/how-it-works`, `/grading-standards`, `/shipping-returns`
- `/request-quote`

Admin (Supabase Auth, role = admin, route group `/admin`, no indexing):
- Dashboard: inventory stats, new inquiries
- Products: add / edit / delete / duplicate, upload images, upload manifest PDF, set condition, quantity, featured flag, status (available / reserved / sold / archived), schedule publishing
- Categories: manage, edit SEO intro / buying guide / FAQ content
- Inquiries: list, status (new / contacted / closed), notes
- Blog: create/edit posts (markdown editor)
- Testimonials & FAQs: CRUD

## Header / nav (from mockup)
Logo left → HOME · SHOP · PALLETS · DEALS · ABOUT · CONTACT → yellow "REQUEST A QUOTE" button right. Dark (#0D0D0D) header. Mobile: hamburger.

## Build order
1. Scaffold Next.js + Tailwind + Supabase client, load brand tokens and fonts
2. Run schema.sql, seed sample data (3 categories, 6 pallets, 6 individual products)
3. Layout: header, footer, mobile nav
4. Homepage per PAGES.md
5. Product listing + filters + product detail
6. Lead forms + inquiries pipeline + email notify
7. Admin dashboard
8. Calculators
9. Blog
10. SEO layer (metadata, JSON-LD, sitemap, OG images) — verify with Rich Results Test
11. Lighthouse pass: ≥90 Performance, ≥95 SEO, ≥95 Accessibility

Work step by step. Confirm each phase before moving to the next.
