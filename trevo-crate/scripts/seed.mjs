// Seeds 3 categories, 6 pallets, 6 individual products (+ gallery images)
// into Supabase, per CLAUDE.md Phase 2. Uses the secret key — bypasses RLS.
//
// Usage: node --env-file=.env.local scripts/seed.mjs
//
// Product/category photos are real, generated from ASSETS_PROMPTS.md and
// stored locally at public/photos/webp/ (not Supabase Storage — simpler,
// no bucket policy needed for these launch assets). Only images matching
// currently-seeded categories are wired here; public/photos/webp/ has the
// full 23-category set ready for when the catalog expands.

import { createClient } from "@supabase/supabase-js";

const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
const key = process.env.SUPABASE_SECRET_KEY;

if (!url || !key) {
  console.error("Missing NEXT_PUBLIC_SUPABASE_URL or SUPABASE_SECRET_KEY");
  process.exit(1);
}

const supabase = createClient(url, key, {
  auth: { autoRefreshToken: false, persistSession: false },
});

const productImage = (sku, variant) => `/photos/webp/products/${sku}_${variant}.webp`;

// Full 23-category seed (14 pallet + 9 individual) per DATABASE.md's
// category list — matches the full generated image set in
// public/photos/webp/category_pallets/ and category_individual/, so the
// catalog can expand into any of these without a content gap. Only
// amazon-return-pallets, electronics-liquidation-pallets, and electronics
// (individual) have seeded products so far (Phase 2); the rest are ready
// to receive products via the admin dashboard.
const categories = [
  {
    slug: "amazon-return-pallets",
    name: "Amazon Return Pallets",
    type: "pallet",
    seo_title: "Amazon Return Pallets for Sale — Wholesale & Liquidation | Trevo Crate",
    seo_description:
      "Customer-returned Amazon merchandise pallets. Mixed and single-category lots, manifests available, nationwide shipping.",
    intro_md:
      "Amazon return pallets are customer-returned merchandise pulled directly from Amazon's reverse-logistics stream. Items range from unopened to lightly used, and every pallet ships with a manifest so you know what you're buying before it arrives.",
    buying_guide_md:
      "Check the manifest for item count and category mix before buying. Customer-returns condition means most items are functional but may be missing original packaging. Budget for some non-resalable units — that's priced into the per-pallet value.",
    hero_image_url: "/photos/webp/category_pallets/amazon_return_pallets.webp",
    is_active: true,
    sort_order: 1,
  },
  {
    slug: "walmart-liquidation-pallets",
    name: "Walmart Liquidation Pallets",
    type: "pallet",
    seo_title: "Walmart Liquidation Pallets for Sale — Wholesale & Liquidation | Trevo Crate",
    seo_description:
      "Walmart liquidation pallets — customer returns, overstock, and shelf pulls across general merchandise. Manifests available, nationwide shipping.",
    intro_md:
      "Walmart liquidation pallets bundle general merchandise pulled from Walmart's returns and overstock streams — a broad mix spanning home goods, electronics, toys, and more in a single lot.",
    buying_guide_md:
      "Expect a wide mix of categories on a general-merchandise pallet. Check the manifest for concentration versus spread before buying if you want a more predictable resale mix.",
    hero_image_url: "/photos/webp/category_pallets/walmart_liquidation_pallets.webp",
    is_active: true,
    sort_order: 2,
  },
  {
    slug: "target-liquidation-pallets",
    name: "Target Liquidation Pallets",
    type: "pallet",
    seo_title: "Target Liquidation Pallets for Sale — Wholesale & Liquidation | Trevo Crate",
    seo_description:
      "Target liquidation pallets — customer returns and overstock general merchandise. Manifests available, nationwide shipping.",
    intro_md:
      "Target liquidation pallets consist of returned and excess general merchandise pulled from Target's retail and fulfillment operations.",
    buying_guide_md:
      "Target pallets often skew toward home, apparel, and seasonal goods. Review the manifest to confirm category mix matches your resale channel.",
    hero_image_url: "/photos/webp/category_pallets/target_liquidation_pallets.webp",
    is_active: true,
    sort_order: 3,
  },
  {
    slug: "costco-liquidation-pallets",
    name: "Costco Liquidation Pallets",
    type: "pallet",
    seo_title: "Costco Liquidation Pallets for Sale — Wholesale & Liquidation | Trevo Crate",
    seo_description:
      "Costco liquidation pallets — bulk-pack general merchandise and overstock. Manifests available, nationwide shipping.",
    intro_md:
      "Costco liquidation pallets feature bulk-pack merchandise and overstock inventory, often larger unit counts per SKU than standard retail liquidation.",
    buying_guide_md:
      "Bulk-pack sizing means fewer distinct SKUs but higher unit counts — plan resale accordingly, especially for seasonal goods.",
    hero_image_url: "/photos/webp/category_pallets/costco_liquidation_pallets.webp",
    is_active: true,
    sort_order: 4,
  },
  {
    slug: "home-depot-liquidation-pallets",
    name: "Home Depot Liquidation Pallets",
    type: "pallet",
    seo_title: "Home Depot Liquidation Pallets for Sale — Wholesale & Liquidation | Trevo Crate",
    seo_description:
      "Home Depot liquidation pallets — tools, hardware, and home improvement returns and overstock. Manifests available, nationwide shipping.",
    intro_md:
      "Home Depot liquidation pallets cover tools, hardware, and home improvement merchandise pulled from returns and overstock.",
    buying_guide_md:
      "Test powered tools on arrival when possible. Hardware and fixtures typically carry lower functional risk than powered equipment.",
    hero_image_url: "/photos/webp/category_pallets/home_depot_liquidation_pallets.webp",
    is_active: true,
    sort_order: 5,
  },
  {
    slug: "lowes-liquidation-pallets",
    name: "Lowe's Liquidation Pallets",
    type: "pallet",
    seo_title: "Lowe's Liquidation Pallets for Sale — Wholesale & Liquidation | Trevo Crate",
    seo_description:
      "Lowe's liquidation pallets — home improvement and garden merchandise, returns and overstock. Manifests available, nationwide shipping.",
    intro_md:
      "Lowe's liquidation pallets bundle home improvement and garden merchandise from returns and overstock inventory.",
    buying_guide_md:
      "Seasonal garden and outdoor items move fastest around seasonal transitions — factor timing into your resale plan.",
    hero_image_url: "/photos/webp/category_pallets/lowes_liquidation_pallets.webp",
    is_active: true,
    sort_order: 6,
  },
  {
    slug: "electronics-liquidation-pallets",
    name: "Electronics Liquidation Pallets",
    type: "pallet",
    seo_title: "Electronics Liquidation Pallets for Sale — Wholesale & Liquidation | Trevo Crate",
    seo_description:
      "Bulk electronics liquidation pallets — shelf pulls, open box, and customer returns. TVs, audio, smart home, and more.",
    intro_md:
      "Electronics liquidation pallets bundle shelf-pull, open-box, and returned electronics into a single wholesale lot. High retail-value-to-price ratio makes this category a favorite for resellers.",
    buying_guide_md:
      "Test electronics on arrival — most carry no manufacturer warranty at this price point. Shelf-pull condition is the safest bet if you need consistently working units.",
    hero_image_url: "/photos/webp/category_pallets/electronics_liquidation_pallets.webp",
    is_active: true,
    sort_order: 7,
  },
  {
    slug: "furniture-liquidation-pallets",
    name: "Furniture Liquidation Pallets",
    type: "pallet",
    seo_title: "Furniture Liquidation Pallets for Sale — Wholesale & Liquidation | Trevo Crate",
    seo_description:
      "Furniture liquidation pallets — flat-packed and assembled furniture, returns and overstock. Manifests available, nationwide shipping.",
    intro_md:
      "Furniture liquidation pallets and truckloads feature flat-packed and assembled furniture from returns, overstock, and shelf pulls.",
    buying_guide_md:
      "Check dimensions and freight class carefully — furniture pallets often run heavier and bulkier than standard general-merchandise lots, which affects freight cost more than price alone suggests.",
    hero_image_url: "/photos/webp/category_pallets/furniture_liquidation_pallets.webp",
    is_active: true,
    sort_order: 8,
  },
  {
    slug: "appliances-liquidation-pallets",
    name: "Appliances Liquidation Pallets",
    type: "pallet",
    seo_title: "Appliances Liquidation Pallets for Sale — Wholesale & Liquidation | Trevo Crate",
    seo_description:
      "Appliances liquidation pallets — small and major appliance returns and overstock. Manifests available, nationwide shipping.",
    intro_md:
      "Appliance liquidation pallets bundle small and major appliances from customer returns, overstock, and shelf pulls.",
    buying_guide_md:
      "Functional testing matters most here — budget for some non-working units on customer-returns grade, and check power requirements before reselling major appliances.",
    hero_image_url: "/photos/webp/category_pallets/appliances_liquidation_pallets.webp",
    is_active: true,
    sort_order: 9,
  },
  {
    slug: "clothing-liquidation-pallets",
    name: "Clothing Liquidation Pallets",
    type: "pallet",
    seo_title: "Clothing Liquidation Pallets for Sale — Wholesale & Liquidation | Trevo Crate",
    seo_description:
      "Clothing liquidation pallets — apparel returns and overstock by the pallet or truckload. Manifests available, nationwide shipping.",
    intro_md:
      "Clothing liquidation pallets bundle apparel from returns, overstock, and shelf pulls — sized and styled mixes vary by lot.",
    buying_guide_md:
      "Check size and season mix on the manifest where available — clothing resale performs best matched to your local market's seasonal demand.",
    hero_image_url: "/photos/webp/category_pallets/clothing_liquidation_pallets.webp",
    is_active: true,
    sort_order: 10,
  },
  {
    slug: "mixed-merchandise-pallets",
    name: "Mixed Merchandise Pallets",
    type: "pallet",
    seo_title: "Mixed Merchandise Pallets for Sale — Wholesale & Liquidation | Trevo Crate",
    seo_description:
      "Mixed merchandise liquidation pallets spanning multiple categories. Manifests available, nationwide shipping.",
    intro_md:
      "Mixed merchandise pallets span multiple categories in a single lot — the most variable, and often most deeply discounted, liquidation category.",
    buying_guide_md:
      "Manifest review matters most here, since category spread is the defining feature. Best suited to buyers comfortable pricing and reselling a broad mix of goods.",
    hero_image_url: "/photos/webp/category_pallets/mixed_merchandise_pallets.webp",
    is_active: true,
    sort_order: 11,
  },
  {
    slug: "shelf-pulls-pallets",
    name: "Shelf Pulls Pallets",
    type: "pallet",
    seo_title: "Shelf Pull Pallets for Sale — Wholesale & Liquidation | Trevo Crate",
    seo_description:
      "Shelf pull liquidation pallets — never sold, pulled from retail shelves. Manifests available, nationwide shipping.",
    intro_md:
      "Shelf pull pallets contain merchandise pulled directly from retail shelves — never sold, never returned — typically the lowest functional-risk liquidation condition grade.",
    buying_guide_md:
      "Shelf pulls support a higher resale rate assumption than customer returns, since functional risk is low. See our guide on [return pallets vs. shelf pulls](/blog/return-pallets-vs-shelf-pulls) for more detail.",
    hero_image_url: "/photos/webp/category_pallets/shelf_pulls_pallets.webp",
    is_active: true,
    sort_order: 12,
  },
  {
    slug: "returns-pallets",
    name: "Returns Pallets",
    type: "pallet",
    seo_title: "Customer Return Pallets for Sale — Wholesale & Liquidation | Trevo Crate",
    seo_description:
      "Customer return liquidation pallets across categories. Manifests available, nationwide shipping.",
    intro_md:
      "Returns pallets bundle customer-returned merchandise across categories — functional-but-used condition, priced to reflect that variability.",
    buying_guide_md:
      "Budget conservatively on resale rate for returns-grade pallets, and check the manifest for condition notes where available.",
    hero_image_url: "/photos/webp/category_pallets/returns_pallets.webp",
    is_active: true,
    sort_order: 13,
  },
  {
    slug: "overstock-pallets",
    name: "Overstock Pallets",
    type: "pallet",
    seo_title: "Overstock Liquidation Pallets for Sale — Wholesale & Liquidation | Trevo Crate",
    seo_description:
      "Overstock liquidation pallets — excess retail inventory, never sold. Manifests available, nationwide shipping.",
    intro_md:
      "Overstock pallets contain excess inventory that never sold at retail — a similar low-risk condition profile to shelf pulls, liquidated for inventory management rather than a shelf reset.",
    buying_guide_md:
      "Overstock condition typically supports a similar resale rate assumption to shelf pulls — check the manifest to confirm category and brand mix.",
    hero_image_url: "/photos/webp/category_pallets/overstock_pallets.webp",
    is_active: true,
    sort_order: 14,
  },
  {
    slug: "electronics",
    name: "Electronics",
    type: "individual",
    seo_title: "Discount Electronics for Sale — Open Box & Refurbished | Trevo Crate",
    seo_description:
      "Individual electronics at wholesale prices — open box, like-new, and customer-return units with savings up to 60% off retail.",
    intro_md:
      "Individually inspected electronics — open box, like-new, and returns — sold one unit at a time instead of by the pallet. Ideal if you want fewer, higher-confidence items.",
    buying_guide_md:
      "Open box and like-new items are functionally tested. Check the condition badge on each listing before requesting a reservation.",
    hero_image_url: "/photos/webp/category_individual/electronics.webp",
    is_active: true,
    sort_order: 1,
  },
  {
    slug: "furniture",
    name: "Furniture",
    type: "individual",
    seo_title: "Discount Furniture for Sale — Open Box & Liquidation | Trevo Crate",
    seo_description:
      "Individual furniture pieces at wholesale liquidation prices — open box, like-new, and returns.",
    intro_md:
      "Individually inspected furniture pieces — open box, like-new, and returns — sold one item at a time.",
    buying_guide_md:
      "Check dimensions before buying — freight cost on individual furniture pieces can be significant relative to item price.",
    hero_image_url: "/photos/webp/category_individual/furniture.webp",
    is_active: true,
    sort_order: 2,
  },
  {
    slug: "kitchen",
    name: "Kitchen",
    type: "individual",
    seo_title: "Discount Kitchen Appliances & Goods — Open Box & Liquidation | Trevo Crate",
    seo_description:
      "Individual kitchen items at wholesale liquidation prices — open box, like-new, and returns.",
    intro_md:
      "Individually inspected kitchen appliances and goods — open box, like-new, and returns — sold one unit at a time.",
    buying_guide_md:
      "Open box and like-new kitchen appliances are functionally tested before listing. Check the condition badge before requesting a reservation.",
    hero_image_url: "/photos/webp/category_individual/kitchen.webp",
    is_active: true,
    sort_order: 3,
  },
  {
    slug: "outdoor",
    name: "Outdoor",
    type: "individual",
    seo_title: "Discount Outdoor & Patio Goods — Open Box & Liquidation | Trevo Crate",
    seo_description:
      "Individual outdoor and patio items at wholesale liquidation prices — open box, like-new, and returns.",
    intro_md:
      "Individually inspected outdoor and patio goods — open box, like-new, and returns — sold one item at a time.",
    buying_guide_md:
      "Seasonal demand affects resale timing — outdoor goods move fastest heading into spring and summer.",
    hero_image_url: "/photos/webp/category_individual/outdoor.webp",
    is_active: true,
    sort_order: 4,
  },
  {
    slug: "home",
    name: "Home",
    type: "individual",
    seo_title: "Discount Home Goods for Sale — Open Box & Liquidation | Trevo Crate",
    seo_description:
      "Individual home goods at wholesale liquidation prices — open box, like-new, and returns.",
    intro_md:
      "Individually inspected home goods and decor — open box, like-new, and returns — sold one item at a time.",
    buying_guide_md:
      "Check the condition badge on each listing — home decor and small goods are typically lower functional risk than electronics or appliances.",
    hero_image_url: "/photos/webp/category_individual/home.webp",
    is_active: true,
    sort_order: 5,
  },
  {
    slug: "office",
    name: "Office",
    type: "individual",
    seo_title: "Discount Office Furniture & Equipment — Open Box & Liquidation | Trevo Crate",
    seo_description:
      "Individual office furniture and equipment at wholesale liquidation prices — open box, like-new, and returns.",
    intro_md:
      "Individually inspected office furniture and equipment — open box, like-new, and returns — sold one item at a time.",
    buying_guide_md:
      "Check dimensions on furniture pieces before buying, and confirm power requirements on electronics and equipment.",
    hero_image_url: "/photos/webp/category_individual/office.webp",
    is_active: true,
    sort_order: 6,
  },
  {
    slug: "toys",
    name: "Toys",
    type: "individual",
    seo_title: "Discount Toys for Sale — Open Box & Liquidation | Trevo Crate",
    seo_description:
      "Individual toys at wholesale liquidation prices — open box, like-new, and returns.",
    intro_md:
      "Individually inspected toys — open box, like-new, and returns — sold one item at a time.",
    buying_guide_md:
      "Seasonal demand peaks around the holidays — factor timing into your resale plan for toy inventory.",
    hero_image_url: "/photos/webp/category_individual/toys.webp",
    is_active: true,
    sort_order: 7,
  },
  {
    slug: "tools",
    name: "Tools",
    type: "individual",
    seo_title: "Discount Tools for Sale — Open Box & Liquidation | Trevo Crate",
    seo_description:
      "Individual tools at wholesale liquidation prices — open box, like-new, and returns.",
    intro_md:
      "Individually inspected tools — open box, like-new, and returns — sold one item at a time.",
    buying_guide_md:
      "Test powered tools on arrival where possible. Hand tools carry lower functional risk than powered equipment.",
    hero_image_url: "/photos/webp/category_individual/tools.webp",
    is_active: true,
    sort_order: 8,
  },
  {
    slug: "fitness",
    name: "Fitness",
    type: "individual",
    seo_title: "Discount Fitness Equipment — Open Box & Liquidation | Trevo Crate",
    seo_description:
      "Individual fitness equipment at wholesale liquidation prices — open box, like-new, and returns.",
    intro_md:
      "Individually inspected fitness equipment — open box, like-new, and returns — sold one item at a time.",
    buying_guide_md:
      "Check dimensions and weight on larger fitness equipment before buying — freight cost can be a significant factor.",
    hero_image_url: "/photos/webp/category_individual/fitness.webp",
    is_active: true,
    sort_order: 9,
  },
];

const pallets = [
  {
    categorySlug: "amazon-return-pallets",
    slug: "amazon-general-merchandise-return-pallet-tc-amz-0001",
    sku: "TC-AMZ-0001",
    title: "Amazon General Merchandise Return Pallet",
    condition: "customer_returns",
    brand: "Amazon",
    retail_value: 5000,
    price: 1200,
    estimated_profit: 1800,
    estimated_item_count: 85,
    weight_lbs: 950,
    length_in: 48,
    width_in: 40,
    height_in: 60,
    shipping_notes: "Freight only, liftgate required.",
    pickup_available: true,
    is_featured: true,
    description_md:
      "Mixed general merchandise returned by Amazon customers — home goods, toys, apparel, and small electronics. Manifest available before purchase.",
  },
  {
    categorySlug: "amazon-return-pallets",
    slug: "amazon-electronics-return-pallet-tc-amz-0002",
    sku: "TC-AMZ-0002",
    title: "Amazon Electronics Return Pallet",
    condition: "customer_returns",
    brand: "Amazon",
    retail_value: 8000,
    price: 2100,
    estimated_profit: 2600,
    estimated_item_count: 40,
    weight_lbs: 700,
    length_in: 48,
    width_in: 40,
    height_in: 55,
    shipping_notes: "Freight only, liftgate required.",
    pickup_available: true,
    is_featured: false,
    description_md:
      "Customer-returned consumer electronics from Amazon — audio, accessories, smart home, and small appliances.",
  },
  {
    categorySlug: "amazon-return-pallets",
    slug: "amazon-home-kitchen-return-pallet-tc-amz-0003",
    sku: "TC-AMZ-0003",
    title: "Amazon Home & Kitchen Return Pallet",
    condition: "mixed",
    brand: "Amazon",
    retail_value: 4200,
    price: 950,
    estimated_profit: 1400,
    estimated_item_count: 110,
    weight_lbs: 1100,
    length_in: 48,
    width_in: 40,
    height_in: 62,
    shipping_notes: "Freight only, liftgate required.",
    pickup_available: true,
    is_featured: false,
    description_md:
      "High item-count pallet of home and kitchen returns — cookware, small appliances, storage, and decor.",
  },
  {
    categorySlug: "electronics-liquidation-pallets",
    slug: "assorted-electronics-liquidation-pallet-tc-ele-0001",
    sku: "TC-ELE-0001",
    title: "Assorted Electronics Liquidation Pallet",
    condition: "shelf_pulls",
    brand: null,
    retail_value: 10000,
    price: 2800,
    estimated_profit: 4200,
    estimated_item_count: 60,
    weight_lbs: 800,
    length_in: 48,
    width_in: 40,
    height_in: 58,
    shipping_notes: "Freight only, liftgate required.",
    pickup_available: true,
    is_featured: true,
    description_md:
      "Shelf-pull electronics pulled ahead of planogram resets — TVs, audio, and accessories, largely untested but never sold.",
  },
  {
    categorySlug: "electronics-liquidation-pallets",
    slug: "smart-home-devices-liquidation-pallet-tc-ele-0002",
    sku: "TC-ELE-0002",
    title: "Smart Home Devices Liquidation Pallet",
    condition: "open_box",
    brand: null,
    retail_value: 6000,
    price: 1500,
    estimated_profit: 2100,
    estimated_item_count: 45,
    weight_lbs: 500,
    length_in: 40,
    width_in: 32,
    height_in: 48,
    shipping_notes: "Freight or large parcel.",
    pickup_available: true,
    is_featured: false,
    description_md:
      "Open-box smart home devices — speakers, cameras, plugs, and hubs from major brands.",
  },
  {
    categorySlug: "electronics-liquidation-pallets",
    slug: "audio-headphones-liquidation-pallet-tc-ele-0003",
    sku: "TC-ELE-0003",
    title: "Audio & Headphones Liquidation Pallet",
    condition: "customer_returns",
    brand: null,
    retail_value: 5500,
    price: 1350,
    estimated_profit: 1900,
    estimated_item_count: 90,
    weight_lbs: 400,
    length_in: 40,
    width_in: 32,
    height_in: 44,
    shipping_notes: "Freight or large parcel.",
    pickup_available: true,
    is_featured: false,
    description_md:
      "Customer-returned headphones, earbuds, and portable speakers across major audio brands.",
  },
];

const individuals = [
  {
    categorySlug: "electronics",
    slug: "refurbished-55-inch-4k-smart-tv-tc-ind-0001",
    sku: "TC-IND-0001",
    title: 'Refurbished 55" 4K Smart TV',
    condition: "open_box",
    brand: "Samsung",
    retail_value: 599,
    price: 349,
    estimated_profit: 150,
    quantity_available: 8,
    is_featured: true,
    description_md: "Open-box 55-inch 4K smart TV, functionally tested, minor cosmetic wear possible.",
  },
  {
    categorySlug: "electronics",
    slug: "wireless-noise-cancelling-headphones-tc-ind-0002",
    sku: "TC-IND-0002",
    title: "Wireless Noise-Cancelling Headphones",
    condition: "like_new",
    brand: "Sony",
    retail_value: 349,
    price: 179,
    estimated_profit: 90,
    quantity_available: 15,
    is_featured: false,
    description_md: "Like-new over-ear noise-cancelling headphones, original accessories included.",
  },
  {
    categorySlug: "electronics",
    slug: "robot-vacuum-cleaner-tc-ind-0003",
    sku: "TC-IND-0003",
    title: "Robot Vacuum Cleaner",
    condition: "open_box",
    brand: "iRobot",
    retail_value: 499,
    price: 249,
    estimated_profit: 120,
    quantity_available: 10,
    is_featured: false,
    description_md: "Open-box robot vacuum, tested and working, charging dock included.",
  },
  {
    categorySlug: "electronics",
    slug: "portable-bluetooth-speaker-tc-ind-0004",
    sku: "TC-IND-0004",
    title: "Portable Bluetooth Speaker",
    condition: "customer_returns",
    brand: "JBL",
    retail_value: 129,
    price: 59,
    estimated_profit: 30,
    quantity_available: 25,
    is_featured: false,
    description_md: "Customer-returned portable Bluetooth speaker, tested for power and audio output.",
  },
  {
    categorySlug: "electronics",
    slug: 'gaming-laptop-15-inch-tc-ind-0005',
    sku: "TC-IND-0005",
    title: 'Gaming Laptop 15"',
    condition: "like_new",
    brand: "Dell",
    retail_value: 1299,
    price: 749,
    estimated_profit: 350,
    quantity_available: 5,
    is_featured: true,
    description_md: "Like-new 15-inch gaming laptop, dedicated GPU, minor signs of use.",
  },
  {
    categorySlug: "electronics",
    slug: "smartwatch-fitness-tracker-tc-ind-0006",
    sku: "TC-IND-0006",
    title: "Smartwatch Fitness Tracker",
    condition: "open_box",
    brand: "Apple",
    retail_value: 399,
    price: 219,
    estimated_profit: 110,
    quantity_available: 12,
    is_featured: false,
    description_md: "Open-box smartwatch with fitness tracking, band included, tested and paired.",
  },
];

// Placeholder values — replace via the admin dashboard (Phase 7) or
// directly in the DB once real business info is available.
const siteSettings = [
  { key: "pallets_sold", value: "1000+" },
  { key: "categories_count", value: "50+" },
  { key: "satisfaction_pct", value: "98%" },
  { key: "phone", value: "+1 (555) 010-0100" },
  { key: "whatsapp", value: "15550100100" },
  { key: "email", value: "sales@trevocrate.com" },
  { key: "address", value: "1234 Distribution Way, Dallas, TX 75201" },
];

// Placeholder quotes — replace with real customer testimonials once
// available (testimonials table has no natural unique key, so this only
// inserts when the table is empty; re-running the seed won't duplicate).
const testimonials = [
  {
    author_name: "Marcus T.",
    author_company: "Reseller",
    quote:
      "Ordered three pallets in our first month and resold 90% within two weeks. Manifest matched exactly what showed up.",
    rating: 5,
    is_active: true,
    sort_order: 1,
  },
  {
    author_name: "Dana K.",
    author_company: "DK Wholesale",
    quote:
      "Freight quote came back same day. Pallet arrived exactly as described, no surprises.",
    rating: 5,
    is_active: true,
    sort_order: 2,
  },
  {
    author_name: "Andre P.",
    author_company: "Discount Outlet Co.",
    quote:
      "Support answered every question before we committed to buying. No pressure, just facts.",
    rating: 5,
    is_active: true,
    sort_order: 3,
  },
  {
    author_name: "Priya S.",
    author_company: "Reseller",
    quote:
      "The savings percentage on the electronics pallet paid for itself after the first sale.",
    rating: 4,
    is_active: true,
    sort_order: 4,
  },
];

async function main() {
  console.log("Seeding site settings...");
  const { error: settingsError } = await supabase
    .from("site_settings")
    .upsert(siteSettings, { onConflict: "key" });
  if (settingsError) throw settingsError;
  console.log(`  ✓ ${siteSettings.length} site settings`);

  console.log("Seeding categories...");
  const { data: catRows, error: catError } = await supabase
    .from("categories")
    .upsert(categories, { onConflict: "slug" })
    .select("id, slug");
  if (catError) throw catError;
  const catBySlug = Object.fromEntries(catRows.map((c) => [c.slug, c.id]));
  console.log(`  ✓ ${catRows.length} categories`);

  const allProducts = [
    ...pallets.map((p) => ({ ...p, type: "pallet" })),
    ...individuals.map((p) => ({ ...p, type: "individual" })),
  ];

  console.log("Seeding products...");
  const productRows = allProducts.map(({ categorySlug, ...p }) => ({
    ...p,
    category_id: catBySlug[categorySlug],
    status: "available",
  }));

  const { data: insertedProducts, error: prodError } = await supabase
    .from("products")
    .upsert(productRows, { onConflict: "slug" })
    .select("id, slug, title, type, sku");
  if (prodError) throw prodError;
  console.log(`  ✓ ${insertedProducts.length} products`);

  console.log("Seeding product images...");
  const images = insertedProducts.flatMap((p) => [
    {
      product_id: p.id,
      url: productImage(p.sku, "primary"),
      alt: `${p.title} — primary photo, Trevo Crate`,
      sort_order: 0,
      is_primary: true,
    },
    {
      product_id: p.id,
      url: productImage(p.sku, "detail"),
      alt: `${p.title} — detail photo, Trevo Crate`,
      sort_order: 1,
      is_primary: false,
    },
  ]);

  // Clear any previously seeded images for these products before re-inserting
  // (product_images has no natural unique key to upsert on).
  await supabase.from("product_images").delete().in(
    "product_id",
    insertedProducts.map((p) => p.id),
  );
  const { error: imgError } = await supabase.from("product_images").insert(images);
  if (imgError) throw imgError;
  console.log(`  ✓ ${images.length} images`);

  console.log("Seeding testimonials...");
  const { count: existingTestimonials } = await supabase
    .from("testimonials")
    .select("*", { count: "exact", head: true });
  if (existingTestimonials && existingTestimonials > 0) {
    console.log(`  – skipped, ${existingTestimonials} already present`);
  } else {
    const { error: testimonialError } = await supabase.from("testimonials").insert(testimonials);
    if (testimonialError) throw testimonialError;
    console.log(`  ✓ ${testimonials.length} testimonials`);
  }

  console.log("\nDone.");
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
