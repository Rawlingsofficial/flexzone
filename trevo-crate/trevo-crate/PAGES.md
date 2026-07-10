# Trevo Crate — Page Specifications

## Homepage (match the mockup)
Order, top to bottom:

1. **Header** — dark `#0D0D0D`. Logo lockup left; nav: HOME · SHOP · PALLETS · DEALS · ABOUT · CONTACT; yellow REQUEST A QUOTE button right. Sticky. Mobile: logo + hamburger.
2. **Hero** — full-width warehouse photo, dark overlay. H1 in Oswald uppercase, three stacked lines exactly as mockup: `LIQUIDATION PALLETS / WHOLESALE DEALS / UNBEATABLE VALUE.` Subline: "Top brands. Massive savings. Delivered to your business." Primary CTA: BROWSE INVENTORY (yellow). Secondary: Request a Quote (outline).
3. **Stats bar** — 4 items with line icons, values from `site_settings`: `1000+ Pallets Sold` · `50+ Categories` · `98% Customer Satisfaction` · `Fast Nationwide Shipping`.
4. **Search inventory** — search input (full-text) + quick filter chips (Pallets / Individual / Condition).
5. **Shop by category** — grid of category tiles (image + name + count). Mobile: 2-up cards as in mockup (Amazon Pallets, Walmart Pallets first).
6. **Featured pallets** — 4–8 product cards.
7. **Featured individual deals** — 4–8 cards.
8. **Why buy from Trevo Crate** — 4 value props with brand icons: Trusted & Reliable · Quality Inventory · Unbeatable Value · Dedicated Support.
9. **How liquidation works** — 4-step strip: Browse → Review Manifest → Request Quote → We Deliver.
10. **Testimonials** — from `testimonials` table.
11. **Recently added inventory** — latest 8, auto.
12. **CTA band** — dark, "Ready to source your next pallet?" + REQUEST A QUOTE.
13. **Footer** — dark. Logo + tagline, top category links, tools links, blog, contact (email / phone / WhatsApp), social icons (Facebook, Instagram, YouTube, TikTok, LinkedIn), business registration line, policies.

## Product card
Image (primary), condition badge, title (2-line clamp), category, price in bold + struck retail value, savings % pill in yellow, status ribbon (RESERVED / SOLD when applicable), CTA text per type: "Request This Pallet" / "Reserve This Item".

## Product detail `/p/[slug]`
- Breadcrumbs (Home → Pallets → Category → Product)
- Gallery (primary + thumbnails, lightbox), optional video embed
- Title, SKU, condition badge, brand
- Price block: Trevo Crate price, retail value struck, savings % (yellow), estimated profit
- Pallet spec table: item count, weight, dimensions, shipping notes, pickup availability
- **Download Manifest** button (PDF from Storage) — gate optionally behind name+email later; v1 open
- Inline **profit calculator** pre-filled with this pallet's numbers
- Action panel (sticky on desktop, bottom bar on mobile): Request This Pallet / Reserve This Item (primary), Request Freight Quote, Ask a Question — all open the lead form modal with product context attached
- Description (markdown)
- Related products (same category)
- Product + Breadcrumb JSON-LD

## Listing pages `/pallets`, `/products`, category pages
Filter sidebar (mobile: drawer): Category, Condition, Brand, Price range, Retail value range, Savings %, Availability, Pallet vs Individual. Sort: Newest, Price ↑↓, Savings ↑↓, Retail value. URL-synced filters (`searchParams`) so filtered views are shareable; canonical to the unfiltered page.

## Lead form (shared component)
Fields: name*, email*, phone, company, destination ZIP (freight quotes), message. Hidden: inquiry type, product id + snapshot, source page. Server action → zod validation → insert + email → success state with WhatsApp deep link ("Continue on WhatsApp") and expected response time. Honeypot + rate limit for spam.

## Tools pages
Each calculator: inputs left, live results right, explanation section below (what the formula means, worked example), CTA to inventory. Client components; no backend needed.
- Profit: (estimated resale − pallet price − freight) with resale rate slider
- Savings: retail vs price
- ROI: profit / total cost
- Margin: profit / revenue
- Freight estimator: weight + dims + ZIP → estimated range (static rate table in v1, editable in code constants; replace with carrier API later)
- MSRP comparison, Quantity calculator

## Static trust pages
- **How It Works** — the full customer journey
- **Grading Standards** — condition definitions table (matches `product_condition` enum)
- **About** — story, mission, warehouse photos, team, business registration
- **FAQ** — from `faqs` table, FAQPage schema
- **Shipping & Returns** — policies
- **Contact** — form + email, phone, WhatsApp, address, hours

## Admin `/admin`
Dark UI in brand colors. Left nav: Dashboard, Products, Categories, Inquiries, Blog, Testimonials, FAQs, Settings.
- Products table: search, filter by status/type/category; row actions edit / duplicate / archive; bulk status change
- Product editor: all fields, drag-drop image upload with alt text + reorder, manifest PDF upload, featured toggle, status, publish_at datetime, SEO overrides, live slug preview
- Inquiries: list + detail drawer, status pipeline, internal notes, one-click mailto/WhatsApp reply
- Settings: stats bar values, contact info
Every mutation calls the revalidation route so public pages update instantly.
