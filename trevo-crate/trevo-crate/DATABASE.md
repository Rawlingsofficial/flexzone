# Trevo Crate — Database (Supabase)

Run `schema.sql` in the Supabase SQL editor on a fresh project. It creates all tables, enums, indexes, triggers, RLS policies, and full-text search.

## Design decisions
- **One `products` table** for both pallets and individual items, split by `type`. Pallet-only fields (manifest, dimensions, item count) are nullable. This keeps filtering, search, and the admin simple.
- **`savings_pct` is a generated column** — computed from retail_value and price, never entered manually.
- **`product_snapshot` on inquiries** — leads keep the product title/SKU/price at inquiry time even if the product is later edited or deleted.
- **`publish_at`** enables scheduled publishing: public read policy hides rows until the timestamp passes.
- **RLS enforces everything**: anonymous users can read live content and insert inquiries, nothing else. Admins (via `profiles.role = 'admin'`) get full access. The service role key is only used server-side for revalidation hooks and email sending.
- **Full-text search** via generated `tsvector` on title + brand + SKU, GIN indexed. Use `.textSearch('fts', query)` from the Supabase JS client.

## Tables
| Table | Purpose |
|---|---|
| `categories` | Pallet + individual categories, each with its own SEO content (intro, buying guide) |
| `products` | All inventory |
| `product_images` | Ordered gallery, required alt text |
| `inquiries` | Lead pipeline (new → contacted → quoted → closed) |
| `blog_posts` | SEO content engine |
| `testimonials` | Homepage social proof |
| `faqs` | Global + per-category (feeds FAQPage schema) |
| `site_settings` | Stats bar numbers, contact details — editable without deploys |
| `profiles` | Admin role mapping onto Supabase Auth users |

## Category seed (from spec)
Pallet categories: Amazon, Walmart, Target, Costco, Home Depot, Lowe's, Electronics, Furniture, Appliances, Clothing, Mixed Merchandise, Shelf Pulls, Returns, Overstock.
Individual categories: Electronics, Furniture, Kitchen, Outdoor, Home, Office, Toys, Tools, Fitness.

Slug convention: `amazon-return-pallets`, `walmart-liquidation-pallets`, `electronics-liquidation-pallets`, etc. — slugs ARE keywords; write them for search intent, not brevity.

## Storage buckets
| Bucket | Access | Contents |
|---|---|---|
| `product-images` | public read, admin write | WebP images, max 1920px |
| `manifests` | public read, admin write | PDF manifests |
| `blog-images` | public read, admin write | cover + inline images |

## Environment variables
```
NEXT_PUBLIC_SUPABASE_URL=
NEXT_PUBLIC_SUPABASE_ANON_KEY=
SUPABASE_SERVICE_ROLE_KEY=        # server-only
RESEND_API_KEY=                   # lead notifications
SALES_NOTIFY_EMAIL=
NEXT_PUBLIC_SITE_URL=https://trevocrate.com
REVALIDATE_SECRET=
```

## Lead flow
1. Visitor submits any CTA form → server action validates (zod) → inserts into `inquiries` with `product_snapshot` + `source_page`.
2. Same action emails sales via Resend: subject `[Lead] {type} — {product title}`, body includes all fields + direct WhatsApp/mailto reply links.
3. Admin dashboard lists inquiries newest first, filterable by status.
