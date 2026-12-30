# TeamLodgr — Project Handoff
*Prepared December 30, 2026*

## 👋 Overview

TeamLodgr (teamlodgr.com) is a group hotel booking platform for sports teams. The idea: an organizer finds a hotel, picks it, and sends invite links to teammates. Each teammate books their own room through their preferred site (Booking.com, Hotels.com, Expedia, etc.) with the hotel and dates pre-filled. TeamLodgr earns affiliate commissions on those bookings — and longer-term, direct hotel commissions (~10%) once IATAN-accredited.

**Team:**
- **Taylor** — Development (taking over the codebase)
- **Brayden** — Sales & Management
- **Gord** — Founder / Owner

---

## 🔗 Key Links

| Thing | Where |
|-------|-------|
| Live site | https://teamlodgr.com |
| GitHub repo | github.com/gorddickie/teamlodgr |
| Hosting | Vercel (auto-deploys from GitHub `main` branch) |
| Database | Supabase |
| Email | Resend |
| Hotel data | RapidAPI (Booking.com, Priceline, Agoda wrappers) |

---

## 🏗️ Tech Stack

| Layer | Service |
|-------|---------|
| Frontend | Vanilla HTML/CSS/JS |
| Backend | Vercel serverless functions (`/api/*.js`) |
| Database | Supabase (Postgres) |
| Email | Resend API |
| Hotel search | RapidAPI wrappers |

**Important:** All `/api/*.js` files must use ES module syntax (`export default`) — NOT `module.exports`. The project has `"type": "module"` in package.json.

---

## 📂 Key Files

| File | Purpose |
|------|---------|
| `index.html` | Main search page |
| `search.js` | Hotel search logic (RapidAPI) |
| `share.html` | Share page — organizer sends team emails; team sees "Book Your Room" |
| `book.html` | Team member booking page (`?token=X&email=Y`) |
| `confirmed.html` | Shown to organizer after confirming |
| `api/notify.js` | Sends invite emails to team members via Resend |
| `api/confirm.js` | Confirms booking + fires team notifications + RFP to hotel |
| `api/rfp-send.js` | Sends RFP email to hotel |
| `api/rfp-reply.js` | Receives hotel replies, forwards to organizer |
| `api/hotel-email.js` | Scrapes hotel website for contact email |
| `supabase.js` | Supabase client |
| `PRODUCT.md` | Full product reference (flows, data model, affiliate notes) |
| `CONFIG.md` | Accounts, affiliate links, file map |

---

## 👤 User Types & Flows

### Organizer
1. Searches hotels on teamlodgr.com (city, dates, # rooms)
2. Picks a hotel
3. Enters their email + team member emails on share.html
4. Gets a confirmation email → clicks "Confirm & Notify My Team"
5. TeamLodgr emails all team members invite links
6. TeamLodgr also sends an RFP (group rate request) to the hotel

### Team Member
1. Receives email invite with unique link (`?token=X&email=Y`)
2. Lands on book.html — sees hotel info, dates, provider buttons
3. Clicks preferred provider (Hotels.com, Expedia, Booking.com, etc.)
4. Books 1 room on that provider's site (affiliate link, dates pre-filled)
5. Can click "I've Booked ✅" to notify teammates (feature in progress)

Typical group: ~15 rooms, often booked across multiple providers.

---

## 💰 Business Model

**Short term — Affiliate commissions:**
- Hotels.com CA/US — APPROVED ✅ (CJ Publisher ID: 101756333)
- Expedia CA/US — APPROVED ✅
- Booking.com via CJ — apply when program opens (was pending as of project handoff)

**Long term — Direct hotel commissions (~10%):**
- TeamLodgr sends RFP emails to hotels on behalf of the organizer
- Hotels reply through the platform
- Goal: get IATAN-accredited under Arlington Development Group (DBA: TeamLodgr)
- IATAN gives credibility with hotel group sales teams → hotels pay commission directly
- Steps needed: register TeamLodgr trade name in NS (~$120 CAD) → apply for IATAN ($280 USD)

---

## 🗄️ Database (Supabase)

| Table | Purpose |
|-------|---------|
| `bookings` | One per hotel selection — hotel info, dates, organizer details, confirm token |
| `team_members` | One per invited player — booking_id, email, notified_at, booked_at |
| `rfp_emails` | Tracks all RFP email threads (direction: inbound/outbound) |

Key columns on `bookings`: `confirm_token`, `confirmed_at`, `organizer_name`, `organizer_email`, `tournament_name`, `hotel_photo`, `hotel_email`, `hotel_website`

---

## 📧 RFP / Hotel Email Flow

1. When organizer confirms → `/api/confirm.js` fires
2. Sends RFP to hotel via `/api/rfp-send.js` from `rfp@teamlodgr.com`
3. Hotel replies to `rfp+BOOKINGID@jrumaxi.resend.app` (Resend inbound domain)
4. Resend inbound is polled by a cron every 5 min → `/api/rfp-reply.js` routes reply to organizer
5. All threads logged in `rfp_emails` table

---

## ✅ What's Working

- Core search → share → confirm → team booking flow (partially — see below)
- Confirmation email gate (no duplicate team emails)
- Per-provider booking deeplinks (Hotels.com, Expedia, Booking.com, Agoda, Priceline)
- CA vs US affiliate link detection (province/city name match)
- Email invite system (Resend)

---

## 🚧 What's Incomplete / Needs Work

**Priority — RFP & Hotel Correspondence System**
This is a core part of the product. TeamLodgr needs to handle all hotel communication on behalf of the organizer — the organizer should never have to call or email a hotel directly.

- [ ] `/api/rfp-send.js` — sends RFP to hotel (built but needs testing/completion)
- [ ] Cron job to poll Resend inbound API every 5 min — routes hotel replies back to organizer
- [ ] `/api/rfp-reply.js` — receives hotel inbound reply, forwards to organizer (built but incomplete)
- [ ] Full correspondence loop: organizer reply → routes back to hotel through TeamLodgr
- [ ] Hotel email scraping (`/api/hotel-email.js`) — needs reliability work
- [ ] `rfp_emails` table tracking — verify inbound/outbound direction is logged correctly
- [ ] Organizer dashboard — view RFP status, email thread, team booking progress

**Other Incomplete Areas**
- [ ] "I've Booked ✅" button on book.html + `/api/booked.js` to notify teammates
- [ ] Warning on book.html about verifying hotel name (Booking.com search may show wrong hotel)
- [ ] Various parts of the UI/flow need QA — some areas not fully functional yet

**Business / Non-Dev**
- [ ] Apply to Booking.com on CJ
- [ ] Apply to Rakuten Advertising → then Marriott + Hilton affiliate programs
- [ ] Register TeamLodgr trade name under Arlington Development Group (NS Registry ~$120 CAD)
- [ ] Apply for IATAN accreditation ($280 USD)
- [ ] Set up Hotelbeds Hotel Content API (has hotel contact info)

---

## ⚠️ Known Gotchas

- All `/api/*.js` files must use `export default` (ESM) — never `module.exports`
- CA/US detection logic lives in `book.html` — if adding new regions, update there
- Booking.com deeplinks are search-based (no direct hotel ID without their affiliate API)
- Agoda doesn't support `checkOut` param externally — uses `los` (length of stay) instead
- Resend inbound domain: `jrumaxi.resend.app` — booking ID extracted from `rfp+BOOKINGID@...`

---

## 📞 For Questions

Contact Gord (gorddickie@gmail.com) for accounts, API keys, and anything that needs ownership-level access.
