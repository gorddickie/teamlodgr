# TeamLodgr — Task List
*Last updated: December 30, 2026*

---

## 👨‍💻 Taylor — Development

### 🔴 Priority 1: Fix Broken API Files
These use `module.exports` in an ESM project and will crash on Vercel.
Convert each to `export default` syntax.

- [ ] `api/booking.js`
- [ ] `api/confirm.js`
- [ ] `api/hotel-availability.js`
- [ ] `api/hotel-email.js`
- [ ] `api/hotel-links.js`
- [ ] `api/notify.js`

### 🔴 Priority 2: RFP & Hotel Correspondence System
This is the core of the product. TeamLodgr must handle ALL hotel communication
on behalf of the organizer — they should never have to call or email a hotel directly.

- [ ] Test and complete `api/rfp.js` end-to-end (create → hotel email → bid → accept)
- [ ] Complete `api/email-inbound.js` — receives hotel replies, routes to organizer
- [ ] Set up cron job to poll Resend inbound API every 5 min (hotel reply routing)
- [ ] Test full correspondence loop: hotel replies → organizer sees it → organizer replies → hotel gets it
- [ ] Verify `rfp_emails` table logs inbound + outbound correctly
- [ ] Test `api/hotel-email.js` — scrapes hotel contact email from their website (reliability issues)

### 🟡 Priority 3: Incomplete Features
- [ ] Hook up `api/booked.js` to the "I've Booked ✅" button on `book.html`
- [ ] Add warning on `book.html` — tell users to verify hotel name before booking (Booking.com search may show wrong hotel)
- [ ] Build organizer dashboard — RFP status, email thread view, team booking progress

### 🟡 Priority 4: Environment Variables
Confirm all of these are set in Vercel:
- [ ] `SUPABASE_SERVICE_ROLE_KEY`
- [ ] `RESEND_API_KEY`
- [ ] `RAPIDAPI_KEY`
- [ ] `SERPAPI_KEY`
- [ ] `HOTELBEDS_API_KEY`
- [ ] `HOTELBEDS_SECRET`

### 🟡 Priority 5: Database Audit
- [ ] Confirm `bookings` table schema matches what all API files expect
- [ ] Confirm `team_members` table schema is correct
- [ ] Confirm `rfp_emails` table exists and has correct columns
- [ ] Review Supabase row-level security — make sure it's locked down appropriately

### 🔵 Backlog
- [ ] Hotelbeds API integration (`api/hotelbeds.js`) — needs API keys wired up and tested
- [ ] Full QA pass on the search → share → confirm → book flow end-to-end
- [ ] Apply to Booking.com API for direct hotel IDs (removes the wrong-hotel risk on Booking.com links)

---

## 🤝 Brayden — Sales & Management

### 🔴 Priority 1: Affiliate Programs
- [ ] Log into CJ (Commission Junction) — Publisher ID: 101756333
- [ ] Check Booking.com affiliate status — program was supposed to open June 1, 2026
- [ ] Sign up for Rakuten Advertising account
- [ ] Apply to Marriott affiliate program via Rakuten
- [ ] Apply to Hilton affiliate program via Rakuten

### 🔴 Priority 2: Business Registration & IATAN
- [ ] Confirm Arlington Development Group is registered in Nova Scotia
- [ ] Register "TeamLodgr" as a trade name under Arlington Development Group
  - NS Registry — approximately $120 CAD
- [ ] Apply for IATAN accreditation after trade name is confirmed
  - Cost: $280 USD
  - Unlocks ~10% direct hotel commissions (vs. 4–6% affiliate)

### 🟡 Priority 3: Infrastructure Verification
- [ ] Confirm `rfp@teamlodgr.com` email is active and sending correctly
- [ ] Confirm Resend inbound domain is routing hotel replies into the system
- [ ] Do a test booking end-to-end — search, pick a hotel, go through the full flow as an organizer

### 🟡 Priority 4: Go-to-Market
- [ ] Build a target list: sports tournaments, leagues, associations in Atlantic Canada to start
- [ ] Identify warm contacts — who do you know in sports admin, hockey associations, soccer leagues, etc.?
- [ ] Develop outreach message — lead with the pain (coordinating hotels is a nightmare), not the product
- [ ] Define commission share model if bringing in referral partners or reps

### 🔵 Backlog
- [ ] Research sports tournament directories — where do organizers list events?
- [ ] Look into partnerships with tournament software (GameSheet, LeagueApps, etc.)
- [ ] Explore hotel group sales team outreach — build relationships before IATAN is approved

---

## 🗂️ Shared / Gord

- [ ] Grant Taylor access to GitHub repo (gorddickie/teamlodgr)
- [ ] Grant Taylor + Brayden access to Vercel project
- [ ] Grant Taylor access to Supabase project
- [ ] Share Resend account access
- [ ] Share CJ (Commission Junction) account access with Brayden
- [ ] Brief Taylor on the ESM requirement — all `/api/*.js` files must use `export default`, never `module.exports`
