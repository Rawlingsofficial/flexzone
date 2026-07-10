# Trevo Crate — Brand Specification

Source of truth: the approved brand board. Match it exactly.

## Identity
- Name: **TREVO CRATE** (TREVO in white, CRATE in yellow on dark; both black on light)
- Tagline: **Liquidation. Wholesale. Value Delivered.**
- Mark: hexagonal crate with upward "T" arrow. Variations: full lockup (mark + wordmark + tagline), yellow-background version, dark badge version, mark-only icon.
- App icon: mark inside rounded square.

## Color palette
| Token | Hex | Use |
|---|---|---|
| `ink` | `#0D0D0D` | Primary background (header, hero, footer), headline text on light |
| `charcoal` | `#2B2B2B` | Secondary surfaces, cards on dark, borders |
| `brand` | `#F5B000` | Accent, CTAs, highlights, "CRATE" wordmark |
| `smoke` | `#E5E5E5` | Light section backgrounds, dividers |
| `white` | `#FFFFFF` | Text on dark, light backgrounds |

Rules:
- Buttons: yellow bg `#F5B000` + black text `#0D0D0D` (primary) · white outline on dark (secondary)
- Never yellow text on white (contrast fail). Yellow lives on dark or as a background with black text.
- Dark sections dominate hero/header/footer; light (`#FFFFFF` / `#E5E5E5`) for content sections.

## Typography
- **Headings:** Oswald (fallback Bebas Neue), uppercase, bold, tight tracking. Style reference: "BE BOLD."
- **Body:** Inter, regular/medium. Reference line: "Built for value. Driven by trust."
- Load both via `next/font/google` (Oswald + Inter), no layout shift.

## Tailwind config
```ts
colors: {
  ink: '#0D0D0D',
  charcoal: '#2B2B2B',
  brand: '#F5B000',
  smoke: '#E5E5E5',
},
fontFamily: {
  heading: ['var(--font-oswald)'],
  body: ['var(--font-inter)'],
}
```

## Brand icons (line style, used in trust bars / category tiles)
Liquidation Pallets · Truckload Deals · Wholesale Lots · Quality Checked · Great Value · Expert Support
Value props (About section icons): Trusted & Reliable · Quality Inventory · Unbeatable Value · Dedicated Support
Use a single consistent line-icon set (Lucide) styled in `#0D0D0D` on light / `#F5B000` on dark.

## Voice
Direct, confident, no hype. Short declarative sentences. Numbers and facts over adjectives.

## Boilerplate
"Trevo Crate is a liquidation and wholesale company specializing in liquidation pallets, truckloads, overstock, returns, and high-demand products at unbeatable prices."

Mission: "To deliver unbeatable value and build lasting relationships through trust, transparency, and top-quality liquidation inventory."
