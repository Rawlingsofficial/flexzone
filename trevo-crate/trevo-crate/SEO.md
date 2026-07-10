# Trevo Crate — SEO Specification

Goal: rank organically for liquidation buying intent. Zero ad spend. SEO is implemented in code, not bolted on.

## Target search intent
Head terms: amazon liquidation pallets, electronics liquidation, wholesale furniture, customer return pallets, overstock appliances, cheap tools, walmart return pallets, liquidation pallets near me.
Long-tail (blog): "are liquidation pallets profitable", "how to read a pallet manifest", "return pallets vs shelf pulls", "best liquidation pallets for beginners".

## Architecture
1. **Rendering**: every public page is SSG/ISR. No client-rendered content Google has to wait for. `revalidatePath` fires from admin on every product/category/blog change.
2. **URLs**: keyword slugs, no IDs. `/pallets/amazon-return-pallets`, `/p/amazon-electronics-return-pallet-tc-0042`, `/blog/how-to-read-a-pallet-manifest`. Lowercase, hyphenated, permanent (301 if a slug ever changes — keep a `redirects` map).
3. **Metadata**: `generateMetadata()` on every route. If `seo_title`/`seo_description` are null in DB, auto-generate:
   - Product: `{title} — {condition} | ${price} (MSRP ${retail_value}) | Trevo Crate`
   - Description: `{condition} {category} pallet. {estimated_item_count} items, ${retail_value} retail value for ${price}. Manifest available. Request a quote today.`
   - Category: `{name} for Sale — Wholesale & Liquidation | Trevo Crate`
4. **Open Graph**: dynamic OG images via `@vercel/og` — dark #0D0D0D card, Trevo Crate mark, product title in Oswald, price + savings % in #F5B000. Every product/category/blog page gets one automatically.

## Structured data (JSON-LD, rendered server-side)
| Page | Schema |
|---|---|
| All pages | `Organization` + `WebSite` (with SearchAction) |
| Product detail | `Product` (name, sku, image, description, brand, offers: price, priceCurrency USD, availability mapped from status) |
| Category | `CollectionPage` + `ItemList` + `FAQPage` (from category FAQs) |
| All inner pages | `BreadcrumbList` |
| Blog post | `Article` (headline, author Organization, datePublished, image) |
| FAQ page | `FAQPage` |
Validate everything with Google Rich Results Test before launch.

## Category pages = SEO landing pages
Each category renders, in order: H1 (exact keyword), intro_md (300–500 words explaining what it is, who it's for, how grading works, what to expect), product grid, buying_guide_md, category FAQs (accordion + FAQPage schema), internal links to related categories and relevant blog posts. This content is edited in the admin — no deploys needed.

## Blog
Markdown posts from Supabase, ISR. Launch set (write these):
1. Best Liquidation Pallets for Beginners
2. How to Calculate Pallet Profit (links to the profit calculator)
3. Return Pallets vs Shelf Pulls: What's the Difference?
4. How Freight Shipping Works for Liquidation Pallets
5. Is Buying Liquidation Pallets Profitable in 2026?
6. How to Inspect a Pallet Manifest Before You Buy
Each post: 1200+ words, H2/H3 structure, internal links to 2+ categories and 1+ tool, Article schema, cover image with descriptive alt.

## Tools = link magnets
`/tools/*` calculators (profit, savings, ROI, margin, freight estimator, MSRP comparison, quantity). Each gets its own indexed page with an explanation section (what the numbers mean, worked example) so the page ranks on its own, plus a CTA into inventory. These attract backlinks — the compounding organic asset.

## Technical checklist
- `app/sitemap.ts`: dynamic, includes all products, categories, blog posts, tools, static pages; `lastModified` from `updated_at`
- `app/robots.ts`: allow all, disallow `/admin`, point to sitemap
- Canonical URL on every page
- `next/image` everywhere: WebP/AVIF, explicit width/height, lazy below fold, priority on hero
- Descriptive alt text required on every product image (enforced by DB `not null`)
- Core Web Vitals: LCP < 2.5s, CLS < 0.1, INP < 200ms — fonts via `next/font` (no FOUT shift), hero image preloaded
- Semantic HTML: one H1 per page, landmark elements, breadcrumb nav
- Internal linking: product → its category, category → siblings + blog posts, blog → categories + tools, footer → top categories
- `noindex` on /admin, form success pages, and filtered/paginated duplicates (canonical to page 1 or use `rel` correctly)
- 404s return real 404 status; sold products stay live marked SOLD (keeps the URL equity, shows fresh inventory links)
- Submit sitemap to Google Search Console + Bing Webmaster Tools at launch

## Freshness signal
"Recently Added Inventory" on homepage + frequent product publishing = crawl frequency. The admin's scheduled publishing lets inventory drip daily instead of dumping in batches.
