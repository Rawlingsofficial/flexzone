# Trevo Crate — Image Generation Prompts

This file contains AI image-generation prompts only. No other instructions.
Feed these into your image generator of choice (Midjourney, DALL·E, Ideogram,
etc.), then upload the results to the matching Supabase Storage bucket
(`product-images`, `blog-images`) or `public/` for static site chrome.

Shared style, append to every prompt below:
`professional editorial photography, warehouse liquidation aesthetic, dramatic directional lighting, dark charcoal (#0D0D0D/#2B2B2B) tones with warm amber-yellow (#F5B000) accent lighting or props, sharp focus, no text, no logos, no watermark, 4k`

---

## Blog cover images (6 launch posts)
**Size:** 1200x675 (16:9), landscape. The 6 launch posts currently reuse existing
about/category photography as cover images (real photos, not placeholders —
see each post's `cover_image_url`), which works fine but isn't purpose-built.
Generate these when there's time for a more tailored set:

1. Best Liquidation Pallets for Beginners → `wide shot of a first-time buyer's small stack of 2-3 pallets in a modest home garage or small storage unit, organized and labeled, contrast against the scale of a full warehouse`
2. How to Calculate Pallet Profit → `close-up of hands using a calculator or tablet next to an open pallet manifest clipboard, warm desk lighting, numbers/spreadsheet feel`
3. Return Pallets vs Shelf Pulls → `split composition — one side a neatly shrink-wrapped shelf-pull pallet, other side a customer-returns pallet with visible shipping labels, dividing line down the middle`
4. How Freight Shipping Works → `LTL freight truck at a loading dock, pallet being moved by pallet jack, golden-hour lighting` (currently reusing `about_loading_dock.webp`, already a strong match)
5. Is Buying Liquidation Pallets Profitable in 2026? → `wide shot of a warehouse aisle with an upward-trending abstract line or chart motif subtly integrated into the lighting/composition, business-analysis mood`
6. How to Inspect a Pallet Manifest Before You Buy → `close-up of hands checking off items on a printed manifest against an open pallet, clipboard and pen visible` (currently reusing `about_hands_clipboard.webp`, already a strong match)

---

## Hero (homepage, full-width banner)

**Size:** 1920x1080, landscape

> Wide-angle shot inside a large logistics warehouse, tall metal shelving racks stretching into the background, dozens of wrapped pallets stacked on the floor and on racks, a forklift mid-motion carrying a pallet, dust particles visible in dramatic side-lighting beams, dark and moody with a single warm amber light source, cinematic depth of field, no people's faces visible or fully anonymous silhouette of a worker in hi-vis vest

## About page — warehouse & team

**Size:** 1600x1200, landscape (need 3-4 variations)

1. > Wide shot of a clean, organized liquidation warehouse interior, labeled pallet rows, natural light from high windows mixed with warm interior lighting, sense of scale and professionalism
2. > Close-up of hands (only hands/forearms visible, no face) inspecting and checking off items on a pallet manifest clipboard, cardboard boxes and wrapped pallet in soft background blur
3. > Small team of 3-4 warehouse workers in dark polos and hi-vis vests reviewing a tablet together next to a pallet, backs partially turned or candid angle, professional but approachable mood
4. > Loading dock exterior, semi-truck backed up to warehouse bay doors, pallets being loaded, golden-hour lighting

---

## Category tile images
**Size:** 800x800, square. One per category — write the retailer/category name naturally into the visual concept (do NOT render any text/logo in the image itself).

**Pallet categories:**
- Amazon Return Pallets: `stack of brown cardboard boxes wrapped in clear industrial stretch film on a wooden pallet, mixed box sizes, warehouse floor`
- Walmart Liquidation Pallets: `large mixed-merchandise pallet wrapped in stretch film, retail shelf-pull boxes and loose packaged goods visible, warehouse setting`
- Target Liquidation Pallets: `wrapped pallet of general merchandise retail boxes, tidy stacking, warehouse aisle background`
- Costco Liquidation Pallets: `oversized bulk retail pallet, large multi-pack boxes wrapped in stretch film, warehouse racking behind`
- Home Depot Liquidation Pallets: `pallet of home improvement tools and hardware boxes, some power tool boxes visible, warehouse setting`
- Lowe's Liquidation Pallets: `pallet stacked with home improvement and garden merchandise boxes, wrapped in stretch film`
- Electronics Liquidation Pallets: `pallet of electronics boxes — TV boxes, small appliance boxes, cables visible through wrap, cool blue-ish accent light mixed with warm key light`
- Furniture Liquidation Pallets: `flat-packed furniture boxes stacked and strapped on a pallet, warehouse floor, large scale`
- Appliances Liquidation Pallets: `stacked small and mid-size appliance boxes on a pallet, warehouse racking background`
- Clothing Liquidation Pallets: `large clear poly bags stuffed with folded apparel stacked on a pallet, warehouse floor`
- Mixed Merchandise Pallets: `assorted mixed-size boxes of varying retail products wrapped on one pallet, eclectic mix, warehouse`
- Shelf Pulls Pallets: `neatly boxed retail shelf-pull merchandise on a pallet, boxes look new and unopened, tidy warehouse aisle`
- Returns Pallets: `pallet of resealed customer-return boxes with visible shipping labels partially removed, warehouse floor`
- Overstock Pallets: `tall pallet stacked high with excess retail inventory boxes, warehouse racking in deep background`

**Individual categories:**
- Electronics: `single open-box electronics item (TV or laptop) on a dark charcoal studio pedestal, dramatic amber rim light, warehouse blurred in background`
- Furniture: `single furniture piece (armchair or side table) staged on a warehouse floor, soft directional light, uncluttered background`
- Kitchen: `small kitchen appliance (stand mixer or blender) on a dark studio surface, warm amber accent light, blurred warehouse backdrop`
- Outdoor: `outdoor patio or grill item staged on a warehouse loading dock, natural daylight`
- Home: `home decor item (lamp or storage unit) on a dark pedestal, warehouse blurred background`
- Office: `office chair or desk item staged in a warehouse aisle, clean composition`
- Toys: `boxed toy product on a dark studio surface, warm accent light, blurred warehouse backdrop`
- Tools: `power tool in original box on a workbench-style surface, warehouse setting, dramatic side light`
- Fitness: `fitness equipment item (dumbbell set or treadmill) staged on warehouse floor, dramatic lighting`

---

## Seeded product photos (12 products — 2 images each: primary + detail)

For each, generate a **primary** (full product/pallet, clean composition) and a **detail** (close-up on condition/label/texture) shot.

1. **Amazon General Merchandise Return Pallet** (`TC-AMZ-0001`)
   - Primary: `wrapped pallet of mixed general merchandise boxes — home goods, small toys, apparel — stretch-filmed, warehouse floor`
   - Detail: `close-up on stretch film texture over an assorted stack of retail boxes, shallow depth of field`
2. **Amazon Electronics Return Pallet** (`TC-AMZ-0002`)
   - Primary: `wrapped pallet of electronics retail boxes, cables and small appliance boxes visible through film`
   - Detail: `close-up of an electronics box corner with visible shipping label edge, wrapped in stretch film`
3. **Amazon Home & Kitchen Return Pallet** (`TC-AMZ-0003`)
   - Primary: `tall wrapped pallet of kitchen and home goods boxes, cookware box shapes visible`
   - Detail: `close-up on stacked kitchenware boxes texture, warm light`
4. **Assorted Electronics Liquidation Pallet** (`TC-ELE-0001`)
   - Primary: `wrapped pallet of assorted electronics boxes — TVs, audio equipment — warehouse aisle`
   - Detail: `close-up of TV box corner and cable bundle through stretch film`
5. **Smart Home Devices Liquidation Pallet** (`TC-ELE-0002`)
   - Primary: `smaller wrapped pallet of smart-home device boxes — speakers, cameras, hubs`
   - Detail: `close-up of compact smart-device boxes stacked, cool-toned accent light`
6. **Audio & Headphones Liquidation Pallet** (`TC-ELE-0003`)
   - Primary: `wrapped pallet of headphone and speaker boxes, high box count, compact packaging`
   - Detail: `close-up of headphone box texture and packaging graphics area (no readable text/logo)`
7. **Refurbished 55" 4K Smart TV** (`TC-IND-0001`)
   - Primary: `55-inch flat screen TV on a dark studio stand, screen off, amber rim light`
   - Detail: `close-up on TV bottom bezel and stand connection, dark studio background`
8. **Wireless Noise-Cancelling Headphones** (`TC-IND-0002`)
   - Primary: `over-ear wireless headphones on a dark pedestal, dramatic single-source light`
   - Detail: `close-up on ear cushion and hinge detail`
9. **Robot Vacuum Cleaner** (`TC-IND-0003`)
   - Primary: `round robot vacuum on a dark studio floor with charging dock beside it`
   - Detail: `close-up on robot vacuum top sensor array`
10. **Portable Bluetooth Speaker** (`TC-IND-0004`)
    - Primary: `compact portable speaker upright on a dark pedestal, amber accent light`
    - Detail: `close-up on speaker mesh grille texture`
11. **Gaming Laptop 15"** (`TC-IND-0005`)
    - Primary: `15-inch laptop open at 45 degrees on a dark studio desk, screen displaying abstract dark wallpaper (no readable text/logo), backlit keyboard glow`
    - Detail: `close-up on laptop hinge and side vent detail`
12. **Smartwatch Fitness Tracker** (`TC-IND-0006`)
    - Primary: `smartwatch on a dark cylindrical stand, display showing an abstract dark watch face (no readable text/logo)`
    - Detail: `close-up on watch band texture and clasp`

---

## Open Graph fallback background (only if not generating OG images in code via `@vercel/og`)
**Size:** 1200x630
> Dark charcoal (#0D0D0D) abstract background with subtle wrapped-pallet silhouette texture in the corner, warm amber (#F5B000) glow gradient from bottom-left, plenty of empty negative space in the center-right for text overlay, minimal, no text, no logo

---

## Notes
- Keep every generated image free of embedded text, logos, or watermarks — the site renders real titles/prices/badges in Oswald/Inter typography over these images in code.
- Export as WebP where possible (or convert after generation) — `next/image` and the `product-images` bucket expect WebP, max 1920px per `DATABASE.md`.
- Alt text is written per-product in the database already (required, not-null) — these prompts are for the pixels only.
