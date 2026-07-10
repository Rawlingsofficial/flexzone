-- Trevo Crate — Supabase schema
-- Run in Supabase SQL editor. Idempotent-ish: drops nothing; run once on a fresh project.

-- ============ ENUMS ============
create type product_type as enum ('pallet', 'individual');
create type product_status as enum ('draft', 'available', 'reserved', 'sold', 'archived');
create type product_condition as enum ('new', 'like_new', 'open_box', 'customer_returns', 'shelf_pulls', 'overstock', 'salvage', 'mixed');
create type inquiry_type as enum ('request_pallet', 'reserve_item', 'freight_quote', 'question', 'contact_sales', 'general');
create type inquiry_status as enum ('new', 'contacted', 'quoted', 'closed_won', 'closed_lost');

-- ============ CATEGORIES ============
create table categories (
  id uuid primary key default gen_random_uuid(),
  slug text unique not null,                 -- 'amazon-return-pallets'
  name text not null,                        -- 'Amazon Return Pallets'
  type product_type not null,                -- pallet category or individual-product category
  parent_id uuid references categories(id),  -- optional nesting
  -- SEO content block (every category is a landing page)
  seo_title text,
  seo_description text,
  intro_md text,                             -- keyword-focused introduction (markdown)
  buying_guide_md text,                      -- buying guide (markdown)
  hero_image_url text,
  sort_order int default 0,
  is_active boolean default true,
  created_at timestamptz default now(),
  updated_at timestamptz default now()
);

-- ============ PRODUCTS (pallets + individual items in one table) ============
create table products (
  id uuid primary key default gen_random_uuid(),
  slug text unique not null,
  type product_type not null,
  category_id uuid not null references categories(id),
  title text not null,
  sku text unique not null,
  description_md text,
  condition product_condition not null,
  brand text,                                -- source brand: Amazon, Walmart, Target, etc.
  status product_status not null default 'draft',
  -- pricing
  retail_value numeric(12,2),                -- MSRP total
  price numeric(12,2) not null,              -- Trevo Crate price
  savings_pct numeric(5,2) generated always as (
    case when retail_value > 0 then round((1 - price / retail_value) * 100, 2) else null end
  ) stored,
  estimated_profit numeric(12,2),
  -- pallet-specific (null for individual)
  estimated_item_count int,
  weight_lbs numeric(10,2),
  length_in numeric(8,2),
  width_in numeric(8,2),
  height_in numeric(8,2),
  shipping_notes text,
  pickup_available boolean default false,
  manifest_url text,                         -- Storage path to manifest PDF
  -- individual-specific
  quantity_available int default 1,
  -- merchandising
  is_featured boolean default false,
  video_url text,
  publish_at timestamptz,                    -- scheduled publishing
  -- SEO overrides (auto-generated if null)
  seo_title text,
  seo_description text,
  created_at timestamptz default now(),
  updated_at timestamptz default now()
);

create index idx_products_status on products(status);
create index idx_products_category on products(category_id);
create index idx_products_type on products(type);
create index idx_products_featured on products(is_featured) where is_featured = true;
create index idx_products_brand on products(brand);
create index idx_products_price on products(price);

-- Full-text search
alter table products add column fts tsvector
  generated always as (to_tsvector('english', coalesce(title,'') || ' ' || coalesce(brand,'') || ' ' || coalesce(sku,''))) stored;
create index idx_products_fts on products using gin(fts);

-- ============ PRODUCT IMAGES ============
create table product_images (
  id uuid primary key default gen_random_uuid(),
  product_id uuid not null references products(id) on delete cascade,
  url text not null,
  alt text not null,                         -- required: SEO + accessibility
  sort_order int default 0,
  is_primary boolean default false,
  created_at timestamptz default now()
);
create index idx_images_product on product_images(product_id);

-- ============ INQUIRIES (leads) ============
create table inquiries (
  id uuid primary key default gen_random_uuid(),
  type inquiry_type not null,
  status inquiry_status not null default 'new',
  product_id uuid references products(id) on delete set null,
  product_snapshot jsonb,                    -- title, sku, price at time of inquiry
  name text not null,
  email text not null,
  phone text,
  company text,
  message text,
  destination_zip text,                      -- for freight quotes
  source_page text,                          -- URL the lead came from
  internal_notes text,
  created_at timestamptz default now(),
  updated_at timestamptz default now()
);
create index idx_inquiries_status on inquiries(status);
create index idx_inquiries_created on inquiries(created_at desc);

-- ============ BLOG ============
create table blog_posts (
  id uuid primary key default gen_random_uuid(),
  slug text unique not null,
  title text not null,
  excerpt text,
  content_md text not null,
  cover_image_url text,
  seo_title text,
  seo_description text,
  is_published boolean default false,
  published_at timestamptz,
  created_at timestamptz default now(),
  updated_at timestamptz default now()
);
create index idx_blog_published on blog_posts(is_published, published_at desc);

-- ============ TESTIMONIALS ============
create table testimonials (
  id uuid primary key default gen_random_uuid(),
  author_name text not null,
  author_company text,
  quote text not null,
  rating int check (rating between 1 and 5),
  is_active boolean default true,
  sort_order int default 0,
  created_at timestamptz default now()
);

-- ============ FAQS ============
create table faqs (
  id uuid primary key default gen_random_uuid(),
  question text not null,
  answer_md text not null,
  category_id uuid references categories(id), -- null = global FAQ page
  sort_order int default 0,
  is_active boolean default true
);

-- ============ SITE SETTINGS (stats bar, contact info) ============
create table site_settings (
  key text primary key,                      -- 'pallets_sold', 'categories_count', 'satisfaction_pct', 'phone', 'whatsapp', 'email', 'address'
  value text not null,
  updated_at timestamptz default now()
);

-- ============ ADMIN PROFILES ============
create table profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  role text not null default 'viewer',       -- 'admin' | 'viewer'
  full_name text,
  created_at timestamptz default now()
);

-- ============ updated_at trigger ============
create or replace function set_updated_at() returns trigger as $$
begin new.updated_at = now(); return new; end;
$$ language plpgsql;

create trigger t_products_updated before update on products for each row execute function set_updated_at();
create trigger t_categories_updated before update on categories for each row execute function set_updated_at();
create trigger t_inquiries_updated before update on inquiries for each row execute function set_updated_at();
create trigger t_blog_updated before update on blog_posts for each row execute function set_updated_at();

-- ============ ROW LEVEL SECURITY ============
alter table categories enable row level security;
alter table products enable row level security;
alter table product_images enable row level security;
alter table inquiries enable row level security;
alter table blog_posts enable row level security;
alter table testimonials enable row level security;
alter table faqs enable row level security;
alter table site_settings enable row level security;
alter table profiles enable row level security;

-- helper
create or replace function is_admin() returns boolean as $$
  select exists (select 1 from profiles where id = auth.uid() and role = 'admin');
$$ language sql security definer;

-- Public read: only live content
create policy "public read categories" on categories for select using (is_active = true);
create policy "public read products" on products for select using (
  status in ('available','reserved','sold') and (publish_at is null or publish_at <= now())
);
create policy "public read images" on product_images for select using (true);
create policy "public read blog" on blog_posts for select using (is_published = true);
create policy "public read testimonials" on testimonials for select using (is_active = true);
create policy "public read faqs" on faqs for select using (is_active = true);
create policy "public read settings" on site_settings for select using (true);

-- Public insert leads only
create policy "public create inquiry" on inquiries for insert with check (true);

-- Admin full access
create policy "admin all categories" on categories for all using (is_admin());
create policy "admin all products" on products for all using (is_admin());
create policy "admin all images" on product_images for all using (is_admin());
create policy "admin all inquiries" on inquiries for all using (is_admin());
create policy "admin all blog" on blog_posts for all using (is_admin());
create policy "admin all testimonials" on testimonials for all using (is_admin());
create policy "admin all faqs" on faqs for all using (is_admin());
create policy "admin all settings" on site_settings for all using (is_admin());
create policy "own profile" on profiles for select using (id = auth.uid());

-- ============ STORAGE BUCKETS ============
-- Create via dashboard or API:
--   product-images  (public)
--   manifests       (public read — buyers download manifests pre-sale)
--   blog-images     (public)
-- Restrict uploads to admins with storage policies.
