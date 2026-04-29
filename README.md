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
