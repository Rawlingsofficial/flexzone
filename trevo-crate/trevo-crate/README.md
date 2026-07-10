# Trevo Crate — Build Pack

Everything Claude Code needs to build trevocrate.com.

## Files
| File | Purpose |
|---|---|
| `CLAUDE.md` | Master instructions — drop in project root, Claude Code reads it automatically |
| `BRAND.md` | Colors, fonts, logo rules from the approved brand board |
| `DATABASE.md` | Schema docs, RLS model, env vars, lead flow |
| `schema.sql` | Run once in Supabase SQL editor |
| `SEO.md` | Full organic SEO implementation spec |
| `PAGES.md` | Page-by-page build spec incl. homepage matching the mockup |

## Start
```bash
mkdir trevo-crate && cd trevo-crate
# copy all 6 files into the folder
claude
```
First prompt:
```
Read CLAUDE.md, BRAND.md, DATABASE.md, SEO.md, PAGES.md. Then start Phase 1 of the build order in CLAUDE.md. Confirm the scaffold plan with me before writing code.
```

## Before Phase 2
1. Create Supabase project → run `schema.sql`
2. Create storage buckets: `product-images`, `manifests`, `blog-images`
3. Create your auth user, then: `insert into profiles (id, role) values ('<your-user-uuid>', 'admin');`
4. Fill `.env.local` per DATABASE.md
5. Get a Resend API key for lead emails

## Launch checklist
- [ ] Lighthouse ≥90 perf / ≥95 SEO / ≥95 a11y
- [ ] Rich Results Test passes on product, category, blog, FAQ pages
- [ ] Sitemap submitted to Google Search Console + Bing
- [ ] All 6 launch blog posts published
- [ ] site_settings filled with real numbers and contact info
- [ ] /admin noindexed and behind auth
