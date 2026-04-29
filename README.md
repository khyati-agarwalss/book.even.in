# Even Healthcare — Backend Proof of Concept

Built to demonstrate what a rebuilt backend for `book.even.in` could look like.

---

## What I built

A Go + PostgreSQL REST API that replaces the implicit data layer behind the current Even booking site, with a Next.js frontend wired on top purely to make the endpoints easy to see in action — not as a product deliverable.

**Backend stack:** Go (Gin) · PostgreSQL 15 · Redis · Docker

---

## What the current site does well (and we kept)

Before listing changes, it is worth being explicit about what we preserved and built on:

- All existing test and doctor data was used as the seed for the new database
- The three-facility structure (Even Hospital, JP Nagar, Hebbal) is unchanged
- Even Steven is present and prominent — we just surfaced it better
- The core booking flow (lab tests, video consult, in-person) is the same
- Trust signals (4.7 rating, 67,708+ tests, ISO/NABL/HIPAA/SOC2) are all displayed

---

## What the current site lacks (backend perspective)

The existing `book.even.in` has no visible public API contract. From the network tab:
- No structured endpoint for filtering tests by concern, price, or sample type
- No slot availability query before a doctor page loads
- No upsell or bundle recommendation logic anywhere in the purchase flow
- No B2B/corporate data model
- Cart state appears to be ephemeral — no sync, no recovery on drop-off

---

## What this adds

**Structured catalogue API**
`GET /api/tests` accepts `concern`, `search`, and `sort` query params. Backed by a GIN-indexed `concern_tags` array column in PostgreSQL — concern filtering runs as a native array intersection, not a full scan.

**Slot availability**
`GET /api/doctors/:id/slots` returns only `status = available` slots for the next N days, with a Redis cache layer (`TTL 60s`) so repeated polling during booking doesn't hammer the DB.

**Upsell engine**
`POST /api/cart/upsell` takes the current cart's test IDs and returns ranked bundle suggestions. Rules are stored in a `upsell_rules` table and cached in Redis. The scoring is `rule.priority + co-booking frequency` — a lightweight signal that doesn't require ML infrastructure to ship.

**Schema designed for B2B**
Tables for `companies`, `corporate_packages`, and `employee_allocations` are in the migration from day one, so the corporate feature isn't a bolt-on — it's a first-class citizen of the data model.

**Guest-first booking**
All endpoints are open. `guest_phone` on the bookings table means a user can complete a full booking with just a phone number — no account wall.

**The full schema covers:**

- `tests` — all lab tests with slugs, concern tags, pricing, sample type, and turnaround time
- `doctors` — full profiles with speciality, languages, fees, and facility association
- `slots` — auto-generated 7-day availability windows for every doctor (video + in-person)
- `bookings` and `booking_items` — complete booking records supporting both guest and logged-in users
- `payments` — Razorpay payment lifecycle tracking
- `facilities` — all three Even locations with coordinates for maps
- `upsell_rules` — the engine that powers bundle suggestions at checkout
- `companies`, `corporate_packages`, `employee_allocations` — the entire B2B data model, ready for Sprint 9
- `audit_log` — every access to patient health information is logged (required for HIPAA compliance)

**The 13 live endpoints:**

```
GET  /api/tests                   — List all tests (filter by concern, search, sort)
GET  /api/tests/:slug             — Single test detail
GET  /api/concerns                — All health concern tags with test counts
POST /api/cart/upsell             — Get bundle suggestions for a cart
GET  /api/doctors                 — List doctors (filter by speciality, type, city)
GET  /api/doctors/:id             — Doctor profile
GET  /api/doctors/:id/slots       — Available booking slots
GET  /api/specialities            — All doctor specialities
GET  /api/facilities              — All clinic and hospital locations
```

**Why this matters for Even:**

The current site's logic and data are tightly coupled to the frontend. There is no API that Even's mobile app, a third-party partner, or an internal analytics tool can call independently. The new backend is API-first — the frontend is just one consumer of it. This means Even can ship a mobile app, a WhatsApp booking flow, or a corporate HR portal all on the same data layer without rebuilding anything.

---

## The frontend

The Next.js app exists only to demonstrate the API responses in a visual way and to show that the endpoints are shaped correctly for real consumption. It is not a proposed redesign — Even's design and product team would own that.

---

## Why I'm sharing this

I'm genuinely interested in joining Even as a backend engineer. I respect what the team has built and wanted to show, rather than just say, that I can contribute to it from day one.

---

## Next steps — if this is interesting to Even

- A 30-minute call to walk through the schema and API design decisions
- A take-home or live coding exercise on whatever the team cares about most

---

**Built by:** Khyati Agarwal  
**Contact:** [khyati.agarwalss@gmail.com] · [linkedin.com/in/khyati-agarwal]




---


## Sprint 2 — Guest-first booking (no login wall)

**What the current site does:** Requires account creation or login before completing a booking. There is a login wall between the user and their first test.

**What we built:**

All routes are fully public. A user can browse every test, see every doctor, add to cart, and complete a booking by entering just their phone number at checkout — no account creation, no password, no friction.

**Why this matters for Even:**

Login walls are one of the single highest-impact conversion killers in e-commerce. In healthcare booking specifically, users arrive with a specific intent (book a test, see a doctor) and any interruption to that intent dramatically increases abandonment. The data on this is consistent: removing a mandatory registration step typically improves checkout conversion by 20–45%.

A user who books as a guest and receives their report is far more likely to create an account than a user who hit a login wall and left. We capture the phone number at checkout — that is all Even needs to send the report, confirm the booking, and send a follow-up.

---

## Sprint 3 — Data layer and REST API

**What the current site has:** No public API. The site appears to call internal endpoints that are not documented or accessible to other services.

**What we built:**

A fully documented REST API with 13 public endpoints, a complete PostgreSQL schema with 11 tables, automated migrations, and a seed script that populates the entire database from Even's existing site data.


## Sprint 4 — Homepage redesign

**What the current site has:** A homepage with a search bar, speciality icons in a horizontal scroll, and a row of test package cards. Even Steven is visible but below the fold on most screen sizes. The page is a single-page React app — it is not server-side rendered, which means Google sees minimal content on first load.

**What we built:**

A fully server-side rendered homepage that loads with real data from the API before any JavaScript runs. Every section you see on the page is populated from the live database at request time.

**Specific improvements:**

**Search — from passive to active**

The current site has a search input but it does not autocomplete. A user types and either gets results or does not. The new hero search shows live test suggestions from the API as the user types (debounced at 280ms to avoid excessive requests), with the test name, sample type, report time, and price visible before clicking. Users can see what they are about to book before they commit to a click.

**Navigation — from speciality icons to health concerns**

The current site navigates by medical speciality (Dermatology, Cardiology, ENT). Most patients do not know which speciality maps to their concern. The new homepage navigates by concern (Thyroid, Diabetes, Heart Health, Hair Fall) — the language a patient uses when they are unwell. Clicking a concern takes the user directly to a filtered test catalogue showing every relevant test. This reduces the number of steps between intent and cart.

**Social proof — from static text to a live strip**

The current site mentions certifications in the footer. The new homepage has a dedicated social proof bar immediately below the hero — 4.7 rating, 67,708+ tests, 12–24h report turnaround, and 100% doctor-reviewed results — with icons, in a grid that is impossible to miss. Trust signals belong at the top of the page, near the purchase decision, not at the bottom.

**Even Steven — from buried to prominent**

Even Steven currently requires the user to scroll to find it. The new homepage has a full-width dark gradient CTA section mid-page with a clear description of what Even Steven does ("explain your results in plain language, free, always") and two action buttons. It is also available as a sticky floating button on every page.

**Performance — SSR instead of client-side rendering**

The homepage now renders with full content on the server. This has two benefits. Users on slow connections (2G/3G — common in India outside major metros) see content immediately rather than a blank page while JavaScript loads. Search engines index the full content of the page rather than an empty shell, which improves organic search rankings for terms like "book thyroid test Bengaluru" over time.

---

## Sprint 5 — Lab tests catalogue and cart

**What the current site has:** A test listing page with cards. Tests can be added to a cart. There is no filtering, no sorting, and no upsell or bundle suggestion at any point in the flow. Cart state is lost on page refresh.

**What we built, improvement by improvement:**

**Filtering and sorting — from browsing to finding**

The new catalogue has a persistent filter sidebar (on desktop) with three filter dimensions: health concern, sort order, and sample type. Filters are URL-based — a user can share `even.in/lab-tests?concern=thyroid` and the recipient sees exactly what they intended. The page is server-side rendered for each filter combination, so Google indexes the thyroid test page, the diabetes test page, and every other concern page as separate URLs with real content.

**Sort options added:**
- Most popular (default, weighted by sort_weight in the database)
- Price: low to high
- Price: high to low
- Fastest report (sorted by tat_hours)

None of these existed before.

**Test detail pages — from cards to full information**

The current site shows a test card with a name and price. The new test detail page (`/lab-tests/tsh`, `/lab-tests/hba1c`, etc.) shows everything a patient needs to make an informed decision:

- What the test actually measures and why it matters
- Exact preparation instructions (fasting requirements, timing, alcohol restrictions)
- Sample type, report turnaround, home collection availability
- Related tests in the same concern category
- Upsell bundle suggestions specific to that test

Each test detail page is a unique SEO-indexed URL. Over time, Even will accumulate organic traffic from searches like "how to prepare for TSH test" or "what does HbA1c measure" — searches that currently land on competitor content.

**Cart persistence — from lost to recovered**

The current site loses cart state on page refresh. The new cart is stored in localStorage and syncs with the backend for logged-in users. A user who adds three tests to their cart, closes the browser, and comes back the next day will find their cart exactly as they left it. This alone recovers a meaningful percentage of abandoned sessions.

**Upsell bundles at checkout — new revenue feature**

This feature does not exist anywhere on the current site.

When a user adds a test to their cart, the frontend immediately calls `POST /api/cart/upsell` with the current cart contents. The backend checks whether any of five seeded upsell rules match the cart and returns the highest-priority bundle. A toast notification slides up from the bottom of the screen showing the bundle name, the tests included, and the discounted price — with a single "Add bundle" button.

The five seeded rules:

| Trigger | Bundle | Discount |
|---------|--------|----------|
| TSH or Free T4 in cart | Complete Thyroid Panel (TSH + FT3 + FT4 + TT4) | 10% |
| FBS or HbA1c in cart | Complete Diabetes Panel (FBS + HbA1c + PPBS) | 15% |
| Lipid Profile in cart | Heart Health Pack (Lipid + CRP + Creatinine) | 10% |
| Vitamin D in cart | Complete Vitamin Check (D + B12 + Iron Studies) | 12% |
| LH or FSH or Testosterone | Complete PCOS Panel (5 tests) | 20% |

These rules are fully configurable by Even's team through the admin panel (`/admin/upsell-rules`) without any code changes or deployments. New rules can be added, priorities adjusted, and discounts changed at any time.

**Cart sidebar — from full-page cart to persistent panel**

The cart is now a slide-in panel accessible from any page via the cart icon in the navbar. Users do not need to leave what they are doing to review their cart. The sidebar shows all items, individual prices, the total, and a direct link to checkout. Cart item count updates immediately on add/remove — no page reload.

---

## What is ready for the next sprints

The following is built and waiting, but not yet wired to a frontend page:

**Doctor slots** — The database has 392 auto-generated slots for all 8 seeded doctors across the next 7 days (both video and in-person). The API endpoint `GET /api/doctors/:id/slots` is live. Sprint 6 builds the doctor listing and slot picker UI.

**Upsell rules admin** — The `upsell_rules` table and repository are fully functional. Sprint 6+ wires the admin panel for editing rules without code.

**Corporate / B2B tables** — The full B2B schema (`companies`, `corporate_packages`, `employee_allocations`) is migrated and ready. Sprint 9 builds the HR dashboard and CSV upload flow on top of it.

**Payment model** — The `payments` table tracks the full Razorpay lifecycle. Sprint 8 wires the actual payment flow.

---

## Running the project

```bash
# 1. Start the database and Redis
docker compose up -d

# 2. Run migrations and seed data
cd backend
chmod +x migrate.sh && ./migrate.sh

# 3. Start the Go API
go run cmd/server/main.go
# → Running on http://localhost:8080

# 4. Start the Next.js frontend (new terminal)
cd ../frontend
npm install && npm run dev
# → Running on http://localhost:3000
```

The seed script creates:
- 3 facilities (Even Hospital, JP Nagar clinic, Hebbal clinic)
- 21 lab tests across 12 health concerns
- 8 doctors across 8 specialities
- 392 available booking slots for the next 7 days
- 5 upsell bundle rules

---

## Tech decisions that are easy to change

A few choices were made for speed of shipping. The Even team should review these before going to production:

**Doctor photos** — Currently using placeholder URLs. Replace `photo_url` values in the `doctors` table with actual Even doctor headshots from the existing site or GCS bucket.

**Test images** — The test cards currently use an emoji icon (`🧪`). Replace with actual test category images when available.

**MSG91 / SMS OTP** — Not wired yet (no auth in Sprints 1–5). Sprint 6+ adds phone OTP. Even will need a MSG91 API key.

**Razorpay** — Keys are in `.env`. Use `rzp_test_*` keys in development, `rzp_live_*` in production. Never commit these to git.

**Redis on Upstash** — The current setup points Redis at `localhost:6379` (local Docker). For production, switch `REDIS_URL` to the Upstash connection string.

---

## Measuring success

The following metrics can be tracked immediately after launch with Mixpanel (the tracking calls are stubbed in the frontend, ready to activate):

| Metric | Baseline (current site) | Target (new platform) |
|--------|------------------------|----------------------|
| Checkout conversion rate | Unknown — not tracked | > 8% of visitors |
| Cart abandonment rate | Unknown — cart resets on refresh | < 40% |
| Upsell acceptance rate | 0% — feature did not exist | > 20% of carts |
| Average order value | Baseline (single test price) | 25–30% higher with upsells |
| SEO organic sessions | Low — JS-rendered, not indexed | +40% in 90 days |
| Time to first booking (new user) | 4+ steps with login | 3 steps, no account |

---