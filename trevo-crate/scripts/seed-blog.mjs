// Seeds the 6 launch blog posts per SEO.md's "Blog" section. Uses the
// secret key — bypasses RLS. Safe to re-run (upserts on slug).
//
// Usage: node --env-file=.env.local scripts/seed-blog.mjs
//
// Cover images reuse existing on-topic photos from public/photos/webp/ —
// no dedicated blog cover images were generated yet. See ASSETS_PROMPTS.md.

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

const posts = [
  {
    slug: "best-liquidation-pallets-for-beginners",
    title: "Best Liquidation Pallets for Beginners",
    excerpt:
      "New to liquidation buying? Here's which pallet categories are easiest to start with, what to expect on your first order, and mistakes to avoid.",
    cover_image_url: "/photos/webp/about/about_warehouse_wide.webp",
    is_published: true,
    content_md: `Liquidation pallets look simple from the outside: pay a fraction of retail value, resell the contents, keep the difference. In practice, your first pallet teaches you more than any guide can — but starting with the right *category* and the right *expectations* is what separates a profitable first order from a discouraging one.

## Why category choice matters more than price

Every liquidation pallet is priced against its retail value and condition, so a "cheap" pallet isn't automatically a good deal — and an expensive one isn't automatically a bad one. What actually determines your outcome as a beginner is how *predictable* the contents are.

Some categories are inherently more variable than others. A mixed-merchandise pallet might contain anything from kitchenware to toys to seasonal decor, which makes pricing and reselling harder to plan around. A single-category pallet — all electronics, all tools, all one retailer's returns — is easier to research, price, and list before it even arrives.

## Categories that suit first-time buyers

### Amazon return pallets

[Amazon return pallets](/pallets/amazon-return-pallets) are a strong starting point because Amazon's own listing data (titles, categories, original prices) is public — you can often identify manifest items before you buy and get a realistic sense of resale value on marketplaces buyers already use.

### Electronics liquidation pallets

[Electronics liquidation pallets](/pallets/electronics-liquidation-pallets) carry higher per-unit value, which means fewer, easier-to-manage items per pallet compared to a 200-item mixed lot. The tradeoff is technical risk — a portion of returned electronics won't power on, so budget for some dead units in your resale math rather than assuming every unit sells.

### Individual items, if pallets feel like too much at once

If a full pallet feels like a lot to manage on a first order, [individual electronics](/products/electronics) let you start smaller — single units, individually condition-graded, with no manifest to parse and no pallet-splitting logistics.

## What to check before you buy

1. **Condition grading.** "Customer returns" means functional-but-used; "shelf pulls" means never sold but pulled from a planogram reset; "salvage" means sold as-is, parts-or-repair. Match the grade to your resale channel — salvage items don't belong on a marketplace expecting working goods.
2. **The manifest.** Whenever one's available, download it before buying. It tells you item count, categories, and — on request — often unit-level detail. Skipping this step is the single most common beginner mistake.
3. **Estimated item count vs. your time.** A 110-item mixed pallet takes far longer to sort, photograph, and list than a 40-item electronics pallet at the same price point. Time is a real cost even when it's not a dollar figure on the invoice.
4. **Freight, not just price.** A pallet is freight-shipped, not parcel-shipped. Use the [freight estimator](/tools/freight-estimator) before you buy so the delivered cost — not just the sticker price — is what you're comparing against expected resale.

## Mistakes almost every first-time buyer makes

### Anchoring on retail value instead of resale value

The savings percentage on a listing is calculated against retail value, and it's easy to let that number do your thinking for you. A pallet showing "76% off retail" sounds like an obvious win — but 76% off retail and what you'll *actually* collect reselling the contents are two different numbers. Retail value is a ceiling, not a forecast. Treat it as context, not as your expected return.

### Buying bigger than you can process

It's tempting to go straight for a high-item-count pallet because the per-item price looks tiny. In practice, 150 unsorted items sitting in a garage for six weeks because you haven't had time to photograph and list them is a worse outcome than 40 items fully processed and sold in two. Match pallet size to the time you actually have, not the time you hope to find.

### Ignoring condition variance within a single pallet

Even a well-graded pallet is an average, not a guarantee on every item. A "customer returns" pallet graded accurately overall can still contain a handful of units in noticeably better or worse shape than the label suggests. Budget mentally for that spread rather than assuming uniform condition across every unit.

### Skipping a dry run on pricing

Before your pallet even arrives, spend twenty minutes researching resale prices for a handful of items you expect to see, based on the manifest or category description. If your assumed resale value doesn't hold up against real current listings for similar items, revise your resale rate assumption downward before you're emotionally invested in a delivered pallet.

## Running the numbers before you commit

Retail value and savings percentage look good on every listing — that's the point of liquidation pricing. What matters is what you can *actually* recover. Before buying, run your numbers through the [profit calculator](/tools/profit-calculator): enter the pallet price, retail value, a conservative resale rate (30-40% is a reasonable first-timer assumption, not the optimistic case), and freight cost. If the number that comes out still works for you, you're buying with real expectations instead of retail-value optimism.

The [savings calculator](/tools/savings-calculator) is worth a quick check too — it's the simpler, faster version of the same idea, useful for comparing multiple pallets side by side before you dig into full profit modeling on your shortlist.

## Setting a realistic first budget

There's no universal "right" amount to spend on a first pallet, but there is a useful way to think about it: spend an amount where a worse-than-expected outcome is a learning expense, not a financial setback. If a total loss on your first order would be genuinely painful, the order is too large for a first attempt — regardless of how good the projected ROI looks on paper. Liquidation rewards buyers who stay in the game long enough to learn its patterns, and that requires surviving a mediocre first pallet without it ending your buying altogether.

## Track your results, not just your gut feeling

After your first pallet sells through, write down three numbers: what you actually spent (price plus freight), what you actually collected in sales, and how many hours you put into sorting and listing. Compare that real resale rate against the assumption you used going in. This single habit — checking assumption against actual outcome — is what turns a first pallet into useful data instead of just an experience. Buyers who do this consistently get measurably better at picking pallets within two or three orders, because they're calibrating real numbers instead of guessing every time.

## Frequently asked questions

**Do I need a business license to buy liquidation pallets?**
Requirements vary by seller and by how you plan to resell. Some liquidation sources require a resale certificate for tax-exempt wholesale purchases; check the specific requirements before your first order rather than assuming either way.

**How long does it take to sell through a first pallet?**
It depends heavily on item count and category, but budget more time than feels intuitive — sorting, testing, photographing, listing, and actually selling 40-100 items is measured in weeks, not days, for most first-time buyers working part-time on it.

**What if an item in the pallet is missing or doesn't match the manifest?**
Policies vary by seller. Read the terms on manifest accuracy before buying, and keep records (photos, the manifest itself) as you unpack, in case discrepancies need to be raised.

## A realistic first order

A sensible first pallet: single-category, manifested, customer-returns or shelf-pull condition, priced so that even a conservative 30% resale rate still nets a profit after freight. That's not the most exciting pallet on the site, but it's the one that teaches you how the business actually works — sorting, grading, listing, and selling — without betting more than you're ready to lose on a category you don't understand yet.

Once you've run one or two orders through that process, the mixed pallets, higher-value electronics lots, and bulk truckloads stop being a gamble and start being a calculation you already know how to make.`,
  },
  {
    slug: "how-to-calculate-pallet-profit",
    title: "How to Calculate Pallet Profit",
    excerpt:
      "Profit, ROI, and margin aren't the same number. Here's exactly how to calculate each one for a liquidation pallet — with a worked example.",
    cover_image_url: "/photos/webp/about/about_team_tablet.webp",
    is_published: true,
    content_md: `"How much can I make on this?" is the first question every liquidation buyer asks, and the honest answer is: it depends which number you're calculating. Profit, ROI, and margin all describe the same deal from different angles, and mixing them up is how buyers talk themselves into bad purchases.

## The core formula

Every pallet profit calculation starts the same way:

**Profit = Estimated Resale Value − Purchase Price − Freight**

The purchase price and freight are known (or close to it) before you buy. Estimated resale value is the variable that requires judgment — it's not the pallet's *retail value*, it's what you realistically expect to collect reselling the contents.

### Why retail value isn't resale value

Every product listing shows a retail value and a savings percentage, and it's tempting to treat that retail number as your revenue. It isn't. Retail value assumes every item sells, at full price, to a retail customer — not a resale-market buyer. A more realistic estimate applies a "resale rate": the percentage of total retail value you actually expect to recover.

Resale rate depends heavily on category and condition:

- Shelf-pull electronics, never sold, often resell at 60-70% of retail
- Customer-returns pallets, mixed condition, often land closer to 30-45%
- Heavily mixed or salvage-grade pallets can be lower still

Use our [profit calculator](/tools/profit-calculator) to model this directly — it lets you adjust the resale rate with a slider so you can see how sensitive your outcome is to that one assumption.

## Worked example

Take a pallet priced at **$1,200**, with a listed retail value of **$5,000**, and freight quoted at **$150**.

At a **50% resale rate**: estimated resale = $2,500
Profit = $2,500 − $1,200 − $150 = **$1,150**

That's the headline number. But profit alone doesn't tell you whether $1,150 is a *good* return — for that you need ROI and margin.

### Running the same pallet at three resale rates

A single profit number hides how sensitive your outcome is to the resale rate assumption. Run the same pallet at three scenarios instead of one:

- **Conservative (30%):** resale = $1,500, profit = $1,500 − $1,200 − $150 = **$150**
- **Moderate (50%):** resale = $2,500, profit = **$1,150**
- **Optimistic (70%):** resale = $3,500, profit = **$2,150**

That spread — $150 to $2,150 — is the real picture. A pallet that only looks good in the optimistic scenario is a riskier buy than one that's still profitable in the conservative case, even if their "expected" profit looks similar on a single-point estimate. This is the single most useful five minutes you can spend before buying, and it takes exactly as long as adjusting the slider in the [profit calculator](/tools/profit-calculator) three times.

## ROI: profit against what you spent

**ROI % = (Profit ÷ Total Cost) × 100**, where total cost is price plus freight.

In the example above: total cost = $1,350. ROI = ($1,150 ÷ $1,350) × 100 = **85%**.

ROI answers "for every dollar I put in, how many did I get back?" It's the number to use when comparing two different pallets against each other, regardless of their size — an 85% ROI pallet is a better use of capital than a 40% ROI pallet, even if the second one has a bigger dollar profit. Run this on any deal with the [ROI calculator](/tools/roi-calculator).

## Margin: profit against revenue

**Margin % = (Profit ÷ Revenue) × 100**, where revenue is the estimated resale value.

Same example: Margin = ($1,150 ÷ $2,500) × 100 = **46%**.

Margin answers a different question: "of every dollar in sales, how much is profit?" It's the number retailers use to think about pricing strategy, and it's always lower than ROI on the same profitable deal, because revenue is always larger than cost. The [margin calculator](/tools/margin-calculator) runs this instantly.

## Which number should you actually use?

- **Comparing multiple pallets to decide which to buy** — use ROI. It normalizes for deal size.
- **Deciding if your pricing strategy makes sense** — use margin. It's the retail-standard way to think about markup.
- **Explaining the deal in plain dollars to a business partner or spreadsheet** — use profit. It's the number that pays the bills.

None of them replace the resale rate assumption underneath them — that's still the single biggest driver of accuracy. Model conservative, moderate, and optimistic resale rates on the same pallet (try 30%, 50%, and 70% in the calculator) before you commit, especially on a category like [Amazon return pallets](/pallets/amazon-return-pallets) or [electronics liquidation pallets](/pallets/electronics-liquidation-pallets) where condition — and therefore resale rate — varies pallet to pallet.

## Common calculation mistakes

**Using retail value as revenue.** Covered above, but worth repeating because it's the single most common error — retail value is not resale value, and using it directly overstates every downstream number.

**Forgetting freight until after the numbers "look good."** A pallet that clears a healthy margin on price-vs-resale alone can shrink considerably once freight is added to total cost. Always include freight in the calculation, not as an afterthought once you've already decided you like the deal.

**Comparing profit dollars across differently-sized pallets.** A $2,000 profit on a $10,000 pallet and a $2,000 profit on a $1,000 pallet are not equivalent outcomes — the second is a dramatically better use of capital. This is exactly why ROI, not raw profit, is the right comparison metric across pallets of different sizes.

**Not revisiting the estimate after the manifest arrives.** Your initial resale rate is a pre-purchase guess. Once you can see the actual manifest, revise the estimate — up or down — based on what's really in the pallet rather than sticking with your original assumption out of habit.

## Frequently asked questions

**Is a higher ROI always a better deal than a higher-profit deal?**
Not necessarily — it depends on whether capital or opportunity is your constraint. If you have limited money to deploy, prioritize ROI to make the most of each dollar. If you have limited *time* or *listing capacity* and capital isn't the constraint, a larger pallet with lower ROI but higher absolute profit might be the better use of your available effort.

**Should I include my own labor as a cost in these formulas?**
The standard formulas above don't include labor by default, but sophisticated buyers often add an estimated labor cost (hours spent × your target hourly rate) to total cost before calculating ROI and margin — it gives a more honest picture of whether a pallet is worth your time, not just your money.

**How often should I revisit these calculations after buying?**
At minimum, once — after the pallet sells through, compare your actual profit, ROI, and margin against your pre-purchase estimates. That comparison is what calibrates your resale rate assumptions for the next purchase.

## The freight line item people forget

Freight is a real cost that's easy to leave out of back-of-envelope math, especially when you're focused on the price-vs-retail-value comparison on a listing page. Get an estimate before you buy, not after, using the [freight estimator](/tools/freight-estimator) — it changes total cost, which changes both ROI and margin, even when profit looks fine on paper.

Once you're comfortable running all three numbers on a pallet before buying, "how much can I make on this?" stops being a guess and starts being a calculation you can defend.`,
  },
  {
    slug: "return-pallets-vs-shelf-pulls",
    title: "Return Pallets vs Shelf Pulls: What's the Difference?",
    excerpt:
      "Two of the most common liquidation condition grades explained — what they mean, how they affect resale value, and which one fits your resale channel.",
    cover_image_url: "/photos/webp/category_pallets/returns_pallets.webp",
    is_published: true,
    content_md: `"Customer returns" and "shelf pulls" are the two condition grades you'll see most often on liquidation pallets, and confusing them is one of the fastest ways to misjudge a deal. They come from different points in the retail supply chain, carry different risk profiles, and suit different resale strategies.

## Where each one comes from

### Return pallets

Return pallets are exactly what the name says: merchandise a retail customer bought, then sent back. Reasons vary — wrong size, changed their mind, arrived damaged, didn't work as expected, or simply "didn't want it anymore." Retailers process an enormous volume of these, and most can't be economically restocked and resold at full price, so they're liquidated in bulk instead.

### Shelf pulls

Shelf pulls never reached a customer at all. They're pulled directly from retail shelves — for a planogram reset, seasonal changeover, discontinued SKU, or simply excess inventory that needs to move. A shelf-pull item was never opened, never used, and never returned. It's liquidated purely because the retailer needs the shelf space or is exiting that SKU.

## How condition actually differs

This is where the two grades diverge in ways that matter for resale:

**Return pallets** are a mixed bag by nature. Some items are genuinely unused (buyer's remorse returns with original packaging intact). Others show real wear, missing parts, or don't function at all. A well-run liquidator inspects and grades what they can, but at pallet-lot volume, some uncertainty is priced in — that's part of why return pallets carry a steeper discount off retail value than shelf pulls do.

**Shelf pulls** are far more consistent. Because the item was never opened or used, the main risks are cosmetic (shelf wear, dusty packaging, discontinued styling) rather than functional. You're far less likely to receive a dead unit in a shelf-pull lot than in a returns lot.

## Where they sit among other condition grades

Return pallets and shelf pulls are the two most common grades, but they're not the only two. A quick map of where they fit:

- **New** — factory-sealed, never on a shelf, closest to standard retail condition. Rare in liquidation and priced accordingly.
- **Shelf pulls** — never sold, pulled from the shelf. Covered above.
- **Open box** — sold, then returned unopened or lightly inspected by the retailer, often close to shelf-pull condition but technically has a prior owner on record.
- **Customer returns** — the returns grade covered above; functional-but-used, mixed condition.
- **Overstock** — excess inventory that never sold, similar risk profile to shelf pulls but liquidated for inventory-management reasons rather than a specific reset.
- **Mixed** — a pallet spanning multiple condition grades, priced to reflect that blend.
- **Salvage** — sold as-is, parts-or-repair; the steepest discount and the highest functional risk, suited only to buyers equipped to test, repair, or part out.

Return pallets and shelf pulls dominate the market because they represent the two largest, most consistent supply streams retailers generate — which is also why they're worth understanding in detail before you branch into the less common grades.

## What this means for pricing and resale rate

If you've read our guide on [how to calculate pallet profit](/blog/how-to-calculate-pallet-profit), you know that resale rate — the percentage of retail value you actually expect to recover — is the biggest driver of your profit estimate. Condition grade is the biggest driver of resale rate.

As a rough starting point when modeling deals in the [profit calculator](/tools/profit-calculator):

- **Shelf pulls**: higher resale rate is defensible (often 55-70%), since functional risk is low and items typically look close to new
- **Customer returns**: more conservative resale rate is safer (often 30-45%), since a real portion of the lot may be non-functional, incomplete, or heavily used

These are starting points, not guarantees — always check the manifest and, where available, the retailer or category-specific grading notes on the listing.

## Which one fits your resale channel?

**Shelf pulls suit channels with less tolerance for returns or complaints** — retail arbitrage, marketplace listings where "like new" claims need to hold up, or any resale format where a non-functional unit becomes a costly return-shipping problem for you.

**Return pallets suit buyers set up to test, refurbish, or bundle** — flea markets and local marketplace sales where buyers expect "used, as-is" pricing, resellers with the tooling to test electronics before listing, or bulk/bundle resale where a few dead units don't sink the whole lot's economics.

Neither is objectively "better" — they're priced differently because they carry different risk, and the right choice depends on how much inspection and testing capacity you have on your end versus how much certainty you're paying for upfront.

## Inspecting each grade on delivery

Your inspection priorities should differ by grade. On a **shelf-pull** pallet, focus on packaging condition and cosmetic wear — the functional risk is already low, so your time is better spent checking for shelf damage or discontinued-model mismatches against the manifest. On a **returns** pallet, prioritize functional testing first: power on electronics, check for missing components against the box contents list, and separate obviously-resalable items from ones needing further evaluation before you invest time photographing and listing anything.

Either way, do this inspection before you commit significant time to listing individual items — sorting the pallet into "ready to list," "needs testing," and "parts only" piles on day one saves far more time than discovering problems item-by-item as you go.

## A quick decision guide

If you're weighing a specific pallet and unsure which grade fits your plan, ask: *what happens if a unit doesn't work?* If the answer is "I can't easily test it and a complaint would hurt my resale reputation," lean shelf-pull or open-box. If the answer is "I can test, refurbish, or bundle it into a lower-price lot," return pallets open up more volume at a steeper discount for the same budget.

## Frequently asked questions

**Can a single pallet contain both shelf-pull and returns items?**
Yes — pallets graded "mixed" condition combine multiple grades, and even single-grade pallets can have some variance, since grading happens at scale rather than unit-by-unit in every case. The listed condition grade reflects the predominant or average condition, not a guarantee on every item.

**Is open-box the same as shelf-pull?**
Close, but not identical. Shelf-pull items were never sold. Open-box items were sold and returned, but returned unopened or with only light inspection by the retailer — functionally similar risk to shelf-pull in most cases, but technically a different point in the supply chain.

**Which grade has better resale value per dollar spent?**
Neither is universally better — shelf-pulls cost more per unit of retail value but carry less functional risk, while returns cost less per unit but require more inspection effort. The right choice depends on your resale channel's tolerance for occasional non-functional units, as covered above.

## Browse by condition

Both grades are available across categories — check [Amazon return pallets](/pallets/amazon-return-pallets) for customer-returns lots, or [electronics liquidation pallets](/pallets/electronics-liquidation-pallets) for a mix of both grades depending on the specific pallet. Every listing shows its condition grade clearly, and the manifest (where available) will tell you the retailer and category mix before you commit.

Once you know which grade fits your resale model, comparing pallets gets a lot faster — you're no longer weighing unknowns, just price against a risk profile you already understand.`,
  },
  {
    slug: "how-freight-shipping-works-for-liquidation-pallets",
    title: "How Freight Shipping Works for Liquidation Pallets",
    excerpt:
      "Pallets ship LTL freight, not parcel post. Here's what that means for cost, delivery, and what to expect on delivery day.",
    cover_image_url: "/photos/webp/about/about_loading_dock.webp",
    is_published: true,
    content_md: `A pallet of liquidation inventory doesn't arrive in a cardboard box on your porch — it ships freight, on a truck, on a pallet. If you've never received a freight shipment before, the process (and the cost) can be genuinely confusing the first time. Here's how it actually works.

## Why pallets ship LTL, not parcel

LTL stands for "less-than-truckload" — freight shipping for loads that don't fill an entire trailer, shared with other shippers' freight on the same route. A single pallet, or even a few, almost always ships LTL rather than as a dedicated full truckload.

Parcel carriers (the trucks that deliver small packages) are built around individually-scannable boxes under roughly 150 lbs. A liquidation pallet is banded or shrink-wrapped as a single unit, often several hundred pounds, sized for forklift or pallet-jack handling — it simply doesn't fit the parcel system. That's why freight, not parcel, is the default for pallet-quantity liquidation orders.

## What drives freight cost

Freight pricing is quoted primarily on:

1. **Weight** — the single biggest factor. Heavier pallets cost more to ship, and the relationship isn't perfectly linear — carriers price in weight brackets.
2. **Dimensions** — very large or oddly-shaped pallets can trigger "dimensional weight" pricing even if actual weight is moderate.
3. **Origin and destination** — distance and lane demand between the shipping warehouse and your delivery address.
4. **Accessorials** — extra services like liftgate delivery (if you don't have a loading dock), residential delivery, or inside delivery, each added on top of base freight.

You can get a fast, weight-based starting estimate with our [freight estimator](/tools/freight-estimator) before you buy — it won't replace an exact quote, but it tells you whether freight is likely to be a rounding error or a meaningful chunk of your total cost.

### A quick freight terms glossary

- **LTL (Less-Than-Truckload):** freight shipped alongside other shippers' loads on a shared trailer, priced by weight and space rather than a full-truck rate.
- **Freight class:** a standardized classification (based on density, value, and handling difficulty) carriers use alongside weight to price a shipment. Denser, more compact freight generally rates lower than bulky, low-density freight of the same weight.
- **Liftgate:** a hydraulic platform on the back of a freight truck that lowers a pallet to ground level — required if the delivery address has no loading dock.
- **Accessorial:** any add-on freight service beyond standard dock-to-dock delivery — liftgate, residential delivery, inside delivery, or notification/appointment scheduling are all common accessorials.
- **BOL (Bill of Lading):** the shipping document that accompanies freight, listing contents, weight, and terms — worth keeping until you've confirmed the delivery matches what shipped.

## Getting an exact quote

Estimators are useful for early planning, but exact freight cost depends on your specific ZIP code, delivery type, and the carrier's current rates. On any pallet listing, use **Request Freight Quote** to get a firm number from our team before you commit — this is the number to plug into your [profit calculator](/tools/profit-calculator) run, not the estimator range.

## What to expect on delivery day

Freight delivery is a different experience than a parcel drop-off, and knowing what's coming avoids a stressful surprise:

- **You'll typically get a delivery window**, not an exact time — freight carriers run multi-stop routes and can't promise a precise hour the way parcel tracking sometimes implies.
- **Liftgate matters if you don't have a loading dock.** Standard freight trucks are dock-height; without a liftgate (a hydraulic platform that lowers the pallet to ground level) or a dock to receive at, you may not be able to unload. Confirm liftgate service if you're receiving at a residential or non-dock address — it's usually an add-on, not a default.
- **You need a way to move the pallet once it's on the ground.** A pallet jack is the minimum; a forklift makes it trivial. Plan this before delivery day, not during it.
- **Inspect before you sign.** Freight carriers generally require noting visible damage on the delivery receipt at the time of delivery — signing "clean" for an obviously damaged pallet can complicate a damage claim later.

## Preparing your receiving location before you buy

If this is your first freight delivery, a few minutes of preparation avoids a delivery-day scramble:

- **Confirm whether your address can receive dock-height freight or needs a liftgate**, and add that accessorial when requesting your quote — not after the truck is already scheduled.
- **Clear a path and confirm ground surface.** Pallet jacks need a reasonably flat, unobstructed surface from the truck to your storage area — gravel, steep inclines, or stairs complicate manual pallet moving significantly.
- **Have a plan for the pallet itself**, not just the goods on it. Wood pallets are heavy and awkward to dispose of — some buyers arrange pickup or recycling in advance rather than discovering a 40 lb pallet taking up garage space indefinitely.
- **Be available for the delivery window**, or arrange for someone who can receive and inspect on your behalf — missed freight appointments often mean rescheduling fees or redelivery charges.

## Pickup as an alternative

Some pallets offer local pickup instead of freight delivery — check the "Pickup Available" field on the listing. If you're within reasonable driving distance and have a vehicle (or trailer) suited to pallet-quantity freight, pickup eliminates freight cost entirely, though you'll need your own loading equipment at the pickup end too. Pickup is often the better choice for buyers close to the shipping warehouse who want to inspect the pallet in person before finalizing the purchase, since it removes both freight cost and freight damage risk from the equation.

## Frequently asked questions

**Can I use my own freight carrier instead of the one arranged by the seller?**
This varies by seller — some allow buyer-arranged freight (sometimes called "third-party billing"), others handle freight in-house as part of the transaction. Confirm before assuming you can substitute your own carrier or account.

**Does freight cost change if I buy multiple pallets at once?**
Often, yes — multiple pallets shipping together to the same destination can sometimes achieve better per-pallet freight economics than the same pallets shipped separately, since fixed costs of a shipment get spread across more weight. Ask about combined shipping if you're ordering more than one pallet.

**What happens if freight arrives damaged?**
Note any visible damage on the delivery receipt before signing, photograph the damage, and contact the seller promptly — most freight damage claims require documentation from the moment of delivery, not after the fact.

**Is freight cost negotiable?**
Base LTL rates are largely set by carrier pricing and current market conditions, but accessorials (liftgate, appointment scheduling, residential fees) sometimes have flexibility depending on the seller's freight arrangements. It's always worth asking when requesting a quote rather than assuming the first number is final.

## Building freight into your numbers early

The biggest freight-related mistake isn't the shipping process itself — it's forgetting to include it in profit math until after checkout. Freight is a real line item in both the [ROI](/tools/roi-calculator) and [margin](/tools/margin-calculator) calculations, not an afterthought. Get a real quote, run it through your numbers, and you'll never be surprised by what a pallet actually costs you delivered — on categories from [Amazon return pallets](/pallets/amazon-return-pallets) to bulkier [electronics liquidation pallets](/pallets/electronics-liquidation-pallets) alike.`,
  },
  {
    slug: "is-buying-liquidation-pallets-profitable-in-2026",
    title: "Is Buying Liquidation Pallets Profitable in 2026?",
    excerpt:
      "A realistic look at liquidation pallet economics in 2026 — what's changed, what hasn't, and how to model profitability before you buy.",
    cover_image_url: "/photos/webp/category_pallets/overstock_pallets.webp",
    is_published: true,
    content_md: `Every year, the same question resurfaces in reseller forums and liquidation communities: is this still profitable, or has the market gotten too competitive? The honest answer for 2026 is the same as it's been for years — it depends entirely on how you buy, not whether liquidation itself works.

## The market hasn't gotten "worse" — it's gotten more transparent

Liquidation buying used to be more opaque: fewer platforms, less manifest data, more guesswork. That opacity used to hide bad deals as easily as good ones. Today's environment — searchable manifests, published retail values, condition grading standards, and calculators that model resale scenarios before you buy — means it's harder to accidentally overpay, but just as possible to profit if you do the work.

More buyers means more competition for the *best-known* deals — heavily discounted, clearly-graded, popular-category pallets get noticed fast. It doesn't mean the underlying economics of liquidation (retailers need to move returned and excess inventory below retail, resellers buy it below retail and resell above their cost) have changed.

## What actually determines profitability in 2026

### 1. Resale rate discipline

The single biggest driver of real-world profitability is whether you use a realistic resale rate — the percentage of retail value you actually collect — rather than anchoring on the optimistic case. Buyers who model 30-40% resale rates on customer-returns pallets and are pleasantly surprised when they beat it stay profitable. Buyers who assume 70%+ across the board and get 40% are the ones who conclude "liquidation doesn't work anymore." Use the [profit calculator](/tools/profit-calculator) with conservative assumptions before every purchase, not after a disappointing one.

### 2. Category selection

Not all categories perform equally. [Electronics liquidation pallets](/pallets/electronics-liquidation-pallets) carry strong retail-value-to-price ratios but real functional risk. [Amazon return pallets](/pallets/amazon-return-pallets) benefit from searchable manifest data that makes pre-purchase research genuinely useful. Matching category to your resale channel and inspection capacity — covered in our [return pallets vs. shelf pulls](/blog/return-pallets-vs-shelf-pulls) guide — matters more than chasing the single "hottest" category.

### 3. Total cost accuracy

Profitability calculations that leave out freight are the most common reason a "great deal on paper" underperforms. A pallet's price and retail value are only two-thirds of the equation — [freight cost](/tools/freight-estimator) is the third, and it can meaningfully change your ROI on a heavy pallet even when the price-to-retail-value ratio looks excellent.

### 4. Time cost, honestly accounted for

Sorting, grading, photographing, and listing 100+ items takes real hours. Buyers who treat their own time as free tend to overestimate profitability on high-item-count mixed pallets; buyers who price their time into the decision often find lower-item-count, higher-per-unit-value categories (like [individual electronics](/products/electronics) or smaller specialized pallets) a better fit even at a lower headline profit number.

## Common skepticism, and what's actually true

**"Liquidation is oversaturated now."** More buyers does mean more competition for the most visible, best-graded deals — but it doesn't shrink the underlying supply of returned and excess retail inventory, which retailers still need to move regardless of how many resellers are shopping for it. Saturation affects how fast the *obvious* deals get noticed, not whether the category works.

**"Everyone's using the same tools now, so there's no edge."** Calculators and manifest data remove *guesswork*, not *effort*. The edge was never secret information — it's discipline: consistently checking manifests, running conservative numbers, and getting real freight quotes before buying. That discipline gap hasn't closed just because the tools to close it are freely available.

**"You need to be big to make it work."** Volume helps with per-unit freight economics, but plenty of profitable buyers operate at single-pallet or few-pallet scale, reselling locally or on marketplaces without warehouse overhead. Profitability scales with discipline before it scales with size.

## Seasonal and category timing

Liquidation supply isn't perfectly steady year-round. Post-holiday months typically bring a surge in customer returns as gift-season purchases get sent back, which can mean more available inventory — and more competition for it — in [Amazon return pallets](/pallets/amazon-return-pallets) and similar categories during that window. Retail planogram resets tend to cluster around seasonal transitions, affecting shelf-pull supply in categories tied to seasonal merchandise. None of this changes the core profitability model above, but it's worth knowing that "what's available and at what price" shifts through the year rather than staying constant.

## A realistic profitability model, not a promise

Here's what a disciplined approach looks like on a single deal:

1. Pick a category matched to your resale channel and inspection capacity.
2. Pull the manifest if one's available — verify item count and category mix before buying, not after.
3. Get a real freight quote via **Request Freight Quote**, not just the estimator range.
4. Run the [profit calculator](/tools/profit-calculator) at a conservative resale rate — 30-40% for returns, 55-65% for shelf pulls, as a starting assumption.
5. Check [ROI](/tools/roi-calculator), not just profit dollars, especially if you're comparing this pallet against other opportunities for the same capital.
6. Only buy if the conservative case still works. Treat anything above that as upside, not the plan.

## Frequently asked questions

**Is liquidation buying still worth starting in 2026 if I'm new to it?**
Yes, with the caveat that "worth it" depends entirely on whether you approach it with the discipline outlined above — manifest review, conservative resale rates, real freight quotes. New buyers who skip those steps have always struggled, in any year; it's not a 2026-specific risk.

**Has increased competition made good deals harder to find?**
Well-known, heavily-discounted, clearly-graded pallets get noticed faster than they used to. Less obvious opportunities — categories that require more manifest-reading effort to evaluate, or less-searched condition grades — still exist for buyers willing to do the research most others skip.

**What's the biggest change in liquidation buying compared to a few years ago?**
Transparency. Searchable manifests, published condition grading standards, and free calculators mean the information gap between careful and careless buyers has narrowed — but the discipline gap between them hasn't, which is exactly why the buyers who use that information consistently still outperform the ones who don't.

**Do I need to specialize in one category to be consistently profitable?**
Specializing helps you build resale-price intuition faster, since you're pattern-matching against a category you've bought and sold repeatedly. It's not strictly required — generalist buyers can do well too — but expect a longer calibration period if you're spreading purchases across many unrelated categories from the start rather than building depth in one or two first.

**Is now a bad time to start because of broader economic uncertainty?**
Liquidation supply is, if anything, somewhat counter-cyclical — economic pressure tends to increase both returns volume and retailer motivation to liquidate excess inventory quickly. That doesn't guarantee resale demand holds steady on your end, which is exactly why conservative resale-rate modeling matters more, not less, when the broader economic picture is uncertain.

## So, is it profitable?

For buyers who do steps 1-6 above: consistently, yes — liquidation remains one of the more accessible ways to acquire resale inventory below market cost, and that fundamental hasn't changed in 2026. For buyers who skip the manifest, ignore freight, and assume optimistic resale rates: results are inconsistent, and that inconsistency gets mistaken for "the market not working anymore" when it's really a modeling problem.

The tools to model this accurately before you buy — profit, [ROI](/tools/roi-calculator), [margin](/tools/margin-calculator), and freight calculators — are free and take under a minute to run per pallet. The buyers who use them consistently are the ones for whom the question in this article's title isn't really a question anymore.`,
  },
  {
    slug: "how-to-inspect-a-pallet-manifest-before-you-buy",
    title: "How to Inspect a Pallet Manifest Before You Buy",
    excerpt:
      "The manifest is the single most useful document for evaluating a liquidation pallet before you buy. Here's what to look for.",
    cover_image_url: "/photos/webp/about/about_hands_clipboard.webp",
    is_published: true,
    content_md: `If you take one habit away from buying liquidation pallets, make it this: read the manifest before you buy, every time one's available. It's the difference between an informed purchase and a bet, and it takes a few minutes to do properly.

## What a manifest actually is

A manifest is an itemized list of what's inside a pallet — typically covering item count, product descriptions or categories, and often unit-level retail value. Manifests come from the retailer's own inventory system as items are pulled for liquidation, so the level of detail varies: some are highly specific (SKU-level, with individual item descriptions), others are more general (category and quantity breakdowns without individual line items).

Not every pallet has a downloadable manifest — some are sold with summary-level information only. When one's available, it's the best pre-purchase research tool you have.

### A worked example line item

A typical manifest line might read: *"Wireless Bluetooth Headphones, Qty 1, Condition: Customer Return, Est. Retail: $89.99."* Reading this properly means checking three things at once — is this a real, sellable product (search the description before you buy), does the condition note tell you anything about functional risk (customer return means untested, in this example), and does the estimated retail value look accurate compared to the actual current price of that product (manifest retail values are sometimes dated or optimistic). Doing this for every line item on a 100-item manifest isn't realistic, but spot-checking a sample of 10-15 line items gives you a strong read on whether the whole manifest is trustworthy.

## What to check first: item count vs. price

Start with the basics. Divide the pallet price by estimated item count to get your average per-item cost, then sanity-check that against the category. A 110-item mixed-merchandise pallet at $950 works out to roughly $8.60 per item before resale — reasonable for small household goods, unrealistic if you expected mostly higher-value electronics. This single calculation catches a surprising number of mismatched expectations before you even look at the detailed list.

## What to check second: category and condition mix

If the manifest breaks down category or condition at the item level, look for:

- **Concentration vs. spread.** Is the pallet mostly one category with a few outliers, or genuinely mixed? Concentration is easier to price and resell than a scattered mix, even at the same total retail value.
- **Condition notes, if present.** Some manifests flag individual items as tested, untested, damaged, or missing parts. Treat any item without a condition note as unknown risk, not as "probably fine."
- **Recognizable brands or SKUs.** If you can identify specific, sellable items by name, you can often check current resale prices on marketplaces before buying — turning manifest research into real revenue estimation instead of a category-level guess.

## What to check third: red flags

A few patterns are worth pausing on:

- **Vague or generic descriptions across most line items** ("assorted merchandise," "misc. household") make it hard to verify the pallet matches its stated retail value — proceed with a more conservative resale rate assumption.
- **Retail value that seems disproportionate to described contents.** If the manifest's total retail value doesn't obviously add up to what's described, treat the retail value figure skeptically rather than assuming a hidden gem.
- **High item count with very low per-item retail value throughout.** This usually means small, low-margin goods — fine if that fits your resale channel, a poor fit if you were expecting to list individually at meaningful prices.

## When there's no manifest available

Some pallets are sold with summary-level information only — a category, item count, and total retail value, but no line-item detail. This isn't automatically a red flag; it's simply less information. Treat these pallets the way you'd treat a vague manifest: apply a more conservative resale rate assumption, lean on the condition grade and category description for what signal you do have, and consider starting with a smaller order in an unfamiliar category before scaling up once you understand how that specific listing type tends to perform.

## Using the manifest to set your resale rate

Once you've read the manifest, you're no longer guessing at a resale rate — you're estimating from real information. A manifest with recognizable, in-demand items in good condition supports a higher resale rate assumption in the [profit calculator](/tools/profit-calculator). A vague, low-detail manifest on a mixed customer-returns pallet supports a more conservative one. This is exactly why manifest review comes *before* running your profit numbers, not after — see our guide on [how to calculate pallet profit](/blog/how-to-calculate-pallet-profit) for the full formula.

## Manifests across categories

Manifest detail and availability varies by category and source. [Amazon return pallets](/pallets/amazon-return-pallets) often benefit from Amazon's own public listing data as a cross-reference. [Electronics liquidation pallets](/pallets/electronics-liquidation-pallets) manifests are worth extra attention to condition notes given the higher functional risk on returned electronics.

## Building a manifest-reading habit

The first few manifests you read will take longer than they should, simply because you don't yet have a feel for what "normal" looks like in a given category. That's expected — treat your first several pallets as calibration, not just purchases. Keep notes on what the manifest predicted versus what actually arrived and sold; within a handful of orders, you'll start recognizing patterns (which retailers grade conservatively, which categories tend to have manifest-accurate retail values, which condition notes correlate with real functional issues) that turn manifest review from a slow checklist into a fast, confident scan. That pattern recognition, more than any single tip in this guide, is what separates buyers who consistently avoid bad pallets from those who keep getting surprised.

## Frequently asked questions

**What if the manifest and the actual pallet don't match when it arrives?**
Keep the manifest and photograph the pallet as you unpack it, item by item if practical. Policies on manifest-accuracy discrepancies vary by seller — check the terms before buying, and raise any significant mismatch promptly with documentation in hand.

**Are manifest retail values reliable?**
They're a reasonable reference point but not gospel — retail values on a manifest reflect the price at the time the item entered the retailer's system, which may not match current market price. Spot-check a sample of items against current listings rather than trusting the manifest total at face value.

**Should I avoid pallets with no manifest at all?**
Not necessarily, but treat them as higher-uncertainty purchases. Apply a more conservative resale rate, and consider starting with a smaller no-manifest pallet before committing significant budget to an unfamiliar seller or category without line-item visibility.

**How much time should reading a manifest actually take?**
For a straightforward, well-organized manifest, five to ten minutes is usually enough to check item count against price, scan for category concentration versus spread, and spot-check a sample of individual line items. Longer, highly detailed manifests on high-item-count pallets naturally take more time — but that time is still far shorter than the hours you'd spend discovering the same information the hard way after the pallet arrives.

## Don't skip it for a "good enough" price

It's tempting to skip manifest review when a pallet's headline savings percentage looks great — but the price-vs-retail-value comparison and the manifest are answering different questions. One tells you the deal *looks* good on paper. The other tells you *what's actually in the box*. A few minutes reading the manifest, every time one's available, is the cheapest risk-reduction step in the entire liquidation buying process.`,
  },
];

async function main() {
  console.log("Seeding blog posts...");
  const rows = posts.map((p) => ({
    ...p,
    published_at: p.is_published ? new Date().toISOString() : null,
  }));
  const { data, error } = await supabase
    .from("blog_posts")
    .upsert(rows, { onConflict: "slug" })
    .select("slug, title");
  if (error) throw error;
  console.log(`  ✓ ${data.length} blog posts`);
  data.forEach((p) => console.log(`    - ${p.title}`));
  console.log("\nDone.");
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
