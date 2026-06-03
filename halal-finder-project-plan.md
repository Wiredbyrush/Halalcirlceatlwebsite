# Halal Finder — Project Plan

A directory app/website for Muslims to find halal businesses (restaurants, butchers, groceries) starting in the Atlanta suburbs, expanding from there. Mission-driven, for-profit hybrid structure.

---

## 0. Ground Rules (decide before writing code)

These are decisions, not code. Lock them so the product stays consistent.

- **We are a directory, not a certifier.** We do NOT declare anything halal ourselves. Each listing shows where its halal info comes from (`cert_source`) and whether the place serves alcohol. Users decide what standard they trust. This keeps us out of legal/trust trouble.
- **Launch zone is narrow.** Pick 2–3 specific ATL suburbs, not "all of Atlanta." A directory that looks complete in a small area beats one that looks empty in a big one.
- **Legal structure:** for-profit LLC now, with the option to add a nonprofit arm later if a strong charitable angle emerges ("hybrid"). The "nonprofit feel" comes from mission-driven branding, not the legal box.
- **Dev equity check:** if this is heading toward real revenue or outside funding, the dev should be a cofounder with equity, not a contractor on an hourly rate. Settle this early.

---

## 1. Phase 1 — Data + Backend Skeleton

Goal: real ATL listings sitting in a database, queryable by location and type.

- Finalize the schema (see Data Model below).
- Build CRUD for listings.
- Build geosearch ("near me") — this is the core feature, design it in from the start, don't bolt it on later.
- Admin-only at first, so the team seeds listings manually.

**Stack suggestion (use what you're fastest in):** Postgres (with PostGIS or lat/lng + distance math for geosearch) + a full-stack framework like Next.js so you're not juggling separate repos. Shipping beats stack purity.

---

## 2. Phase 2 — Frontend (Google Stitch)

Core screens:

- Search / map view
- Listing detail page
- Category filter (restaurant / butcher / grocery)
- "Near me"

When prompting Stitch, give it the actual data fields so the detail page surfaces halal status, alcohol, hours, and cert source. Then wire the screens to your API.

---

## 3. Phase 3 — Make It Real (the make-or-break phase)

- Seed 30–50 genuine listings in your launch suburbs. **An empty directory is a dead directory.** This is the unglamorous work that decides whether the product survives. The business side of the team should be hustling listings while the dev builds.
- You already have a few restaurants onboard with consent — get them in first, show them their live listing, use that to get referrals to other businesses.
- Add a "report inaccurate info" button so listings stay trustworthy and the app doesn't feel abandoned.

---

## 4. Phase 4 — Monetization Plumbing (build it, don't sell yet)

Build the mechanisms now; turn them on once you have traffic.

- **Business-owner accounts:** claim a listing, edit it.
- **`featured` flag** + admin toggle. Don't sell featured slots until there's traffic, but have the mechanism ready.
- Keep rankings honest (reviews, distance). Sell *clearly labeled* "Featured"/"Promoted" slots — never secretly reorder results, or you lose the trust that is the entire product.

---

## 5. Phase 5 — Launch + Grow

- Push to your launch suburbs via local mosques, Muslim community groups, word of mouth.
- Get real users and paying businesses before worrying about ads or VC.
- Reassess: stay a solid profitable regional business, or chase the "raise and go national" path. Traction makes that choice for you and gives you leverage if you do raise.

---

## Data Model (Listing — core fields)

| Field | Type | Notes |
|---|---|---|
| `id` | uuid / serial | primary key |
| `name` | string | business name |
| `type` | enum | restaurant / butcher / grocery (extensible) |
| `cuisine` | string | nullable |
| `address` | string | full address |
| `lat` | float | for geosearch |
| `lng` | float | for geosearch |
| `phone` | string | nullable |
| `hours` | json | open/close per day |
| `website` | string | nullable |
| `halal_status` | enum | fully / partial / varies |
| `cert_source` | enum/string | HMS / HFSAA / self-reported / owner-attested |
| `serves_alcohol` | boolean | matters a LOT to users |
| `slaughter_method` | string | optional, for detail |
| `verified` | boolean | info confirmed current (NOT a halal certification) |
| `claimed_by` | fk → user | which business-owner account owns this listing |
| `featured` | boolean | paid placement flag |
| `featured_until` | datetime | when the paid placement expires |
| `created_at` | datetime | |
| `updated_at` | datetime | |

Later additions: reviews, photos, ratings.

**Two things that bite you if skipped:**
- **Geosearch** — "halal places near me" is the core feature. Use Postgres + PostGIS, or store lat/lng and do distance math from day one.
- **Auth/roles** — three roles: regular user, business owner (claims + edits their listing), admin (the team). Plan for it even if v1 is admin-only.

---

## Revenue Model (full picture)

**Reliable — start here:**
- **Listing fees** — free basic listing, paid monthly to claim + manage profile. Your steadiest income, more than ads.
- **Premium business tiers** — paid plan unlocks analytics (views, clicks, directions), promo posts, featured placement.
- **Featured/promoted slots** — clearly labeled, sold by category or area.
- **Verified badge** — businesses pay for a "verified info" badge (verifying their info is current, not certifying halal).

**Once you have traffic:**
- Halal-only ads (halal brands, Islamic finance, travel)
- Ordering/reservation cut (flat fee or small % per transaction)
- Lead gen for higher-ticket services (catering, event halls, bulk butcher orders)

**Community-driven:**
- Sponsorships (mosques, Islamic orgs, halal brands)
- Events (halal food festivals, Ramadan night-market guides)
- Affiliate (halal grocery delivery, meal kits)

**Pattern:** subscription/listing fees are your predictable floor; everything else scales with traffic. Don't lean on ads early — not enough eyeballs to make them worth anything.

---

## On VC Funding (honest take)

A halal directory for ATL suburbs is a great *business* but likely niche-scale, which most VCs pass on unless framed bigger.

**What a VC would want to see:**
- A path beyond "directory" (directories are easy to copy). Pitch *the platform* for the Muslim consumer market: directory → ordering → payments → community → every major US metro, then global. "The everything app for halal living," not "a halal Yelp."
- Market story: ~4M+ Muslims in the US, growing, underserved, strong community loyalty.
- Traction first. VCs rarely fund just an idea — get ATL live with real users and paying businesses, *then* raise.

**More realistic early funding:**
- Bootstrap with listing fees
- Angel investors (often Muslim entrepreneurs who get the mission; smaller checks)
- Grants / pitch competitions (the mission angle helps)
- Accelerators (Y Combinator, Techstars) — money, mentorship, and credibility that attracts VCs later
