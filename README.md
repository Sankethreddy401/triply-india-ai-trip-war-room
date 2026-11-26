# Triply India — AI Trip War Room

An India-first, colourful, responsive MERN application for collaborative group trip planning. The product direction, functional scope and evaluation checklist are based on the supplied **AI Trip War Room: Collaborative Group Itinerary** PRD.

## India-first experience

- Hyderabad, India is the default destination and seeded demo trip.
- Destination catalog includes Hyderabad, Delhi, Jaipur, Mumbai, Bengaluru, Goa, Kochi, Varanasi, Agra and Chennai.
- All catalog, sample transport and budget values are displayed in Indian rupees (₹) and use Indian number grouping.
- Sample venue categories include sightseeing, culture, food, dinner, lodging, activities, shopping and transport.
- Sample records cover vegetarian, vegan, halal and gluten-free tags; zero-cost attractions; high-cost options; and venues with restrictive opening hours.
- Visual identity uses a custom monsoon-teal, indigo, saffron, turmeric and festival-rose palette.

**Data disclaimer:** venue names, ratings, prices, opening hours, weather and transit costs are locally authored demonstration data for this engineering prototype. They are not live quotes, live availability, live weather or verified operator information. Confirm current details with providers before travelling. The project intentionally does not call third-party flight/hotel APIs or process payments, consistent with the PRD boundaries.

## Stack

- React 18 + Vite + CSS + Lucide
- Node.js + Express + MongoDB + Mongoose
- Socket.IO authenticated real-time rooms
- bcrypt password hashing, JWT access tokens and refresh tokens
- Jest unit and acceptance-style tests

## Implemented feature set

### Epic 1 — Collaborative trip board
- Registration/login, hashed passwords, JWT-protected APIs, refresh endpoint, and four roles (`viewer`, `planner`, `leader`, `admin`). Public registration cannot self-assign elevated roles.
- Trip creation, invite codes, joining, participant caps, per-room Viewer/Planner role assignment, room locking, leader transfer, participant mute/removal and lock override APIs.
- Itinerary item lifecycle: Drafting → Voting → Locked; timed vote windows, candidate validation, one vote per participant, deterministic tally and server broadcast.
- Atomic optimistic concurrency for moves using a MongoDB conditional update on `positionVersion`; stale writes return HTTP 409 with current server state.
- Socket.IO handshake JWT verification; room membership and role checks for pin/move/chat; persisted chat; typing events; emoji reactions; presence join/leave; leader-disconnect notification; reconnect receives board, messages, conflicts and role snapshot.
- Socket and REST board mutations broadcast to every connected participant.

### Epic 2 — Concierge & logistics
- India-first locally authored venue catalog and sample transit/weather metadata for 10 Indian destinations (`server/data`).
- Deterministic retrieval + ranking grounded only in MongoDB venue records; no invented venue names, prices, tags, hours or coordinates.
- Hard filtering for per-person price ceiling, all requested dietary tags, opening hours plus configurable buffer, and 2 km default proximity when an anchor item is supplied. Missing coordinates fail a proximity-constrained request.
- Natural-language extraction for common budget, dietary and time phrases, including rupee amounts with commas; callers can also provide explicit structured constraints and an `anchorItemId`.
- Explainable source venue IDs, distance and applied constraints in concierge response; graceful no-match response.
- Conflict detection for same-day schedule overlaps and group budget breaches.
- Exact-cent even and weighted budget splitting.

### Epic 3 — Dashboard, recommendations & analytics
- Dashboard, trip history, India-first discover catalog, concierge, group chat, itinerary and budget split views.
- Interaction-driven hybrid ranking using content/category signals from the user's likes and co-traveler interaction signals, with venue rating as a small tie-breaker.
- Trip analytics endpoint, persisted trip event log, AI question counts, itinerary and conflict summary.
- Admin-only single and bulk venue ingestion with validation for positive price, dietary vocabulary, coordinate ranges and 24-hour time values.

## Setup — Windows PowerShell / VS Code

### Prerequisites

- Node.js 18 or newer and npm
- MongoDB Community Server running locally, or a MongoDB connection URI
- VS Code (recommended)

### 1. Start MongoDB

If MongoDB Community Server is installed as a Windows service, check it with:

```powershell
Get-Service MongoDB
```

Its status should be `Running`. Docker is optional; it is not required when the local MongoDB service is installed.

### 2. Backend — first terminal

From the project root:

```powershell
cd server
Copy-Item .env.example .env
```

Edit `server/.env` and set two different long random secrets for `JWT_SECRET` and `JWT_REFRESH_SECRET`. Keep the local MongoDB URI:

```dotenv
PORT=5000
MONGODB_URI=mongodb://127.0.0.1:27017/ai_trip_war_room
JWT_SECRET=replace_with_a_long_random_secret
JWT_REFRESH_SECRET=replace_with_another_long_random_secret
CLIENT_URL=http://localhost:5173
```

Then install, seed and start:

```powershell
npm.cmd install
npm.cmd run seed
npm.cmd run dev
```

`npm.cmd` is used to avoid the Windows PowerShell `npm.ps1` execution-policy issue. Seeding upserts the India-first sample catalog and resets the demo trip's sample itinerary to the Hyderabad demo data. It does not delete other trips or their venue records.

API: `http://localhost:5000`

### 3. Frontend — second terminal

From the project root in a second VS Code terminal:

```powershell
cd client
Copy-Item .env.example .env
npm.cmd install
npm.cmd run dev
```

App: `http://localhost:5173`

Keep both terminal processes open while using the app.

### Demo account

- Email: `demo@tripwarroom.dev`
- Password: `TripDemo123!`
- Sample invite code: `TRIP2026`
- Default demo destination: Hyderabad, India
- Default demo trip budget: ₹35,000

The seed script creates a demo administrator. Change the demo password and secrets before sharing or deploying the application.

## Tests and build verification

Backend tests:

```powershell
cd server
npm.cmd test
```

Frontend production build:

```powershell
cd client
npm.cmd run build
```

Local latency smoke benchmark (requires a running backend, an access token and a trip ID):

```powershell
cd server
npm.cmd run benchmark -- <access-token> <trip-id>
```

Set `CLIENTS` to adjust the simulated socket count. The included benchmark reports API latency and socket ping RTT; it does not measure true board drift or WebSocket fan-out.

## API and events

See `docs/API_REFERENCE.md` and `docs/ARCHITECTURE.md`. All protected HTTP routes require `Authorization: Bearer <access-token>`. Socket.IO connects with `io(url, { auth: { token } })` and must join a trip before room actions.

## PRD verification boundary — read before submission

This is a functional engineering prototype, not a claim that every PRD acceptance KPI has already been met. The target sync drift (<100 ms), WebSocket fan-out (<500 ms), API P95 (<200 ms), AI Concierge P95 (<3 s), 50-person room design target and recommendation Precision@5 must be measured in the actual environment. Browser testing, concurrent multi-client testing, a recorded walkthrough and a measured test report are still required before calling the submission fully accepted. No performance numbers are fabricated here.

The Concierge is deterministic retrieval and constraint filtering over authored sample metadata. It is a grounded Concierge prototype, not a hosted LLM integration. Native mobile apps, real payment processing and live third-party travel APIs are outside the supplied PRD's scope.

## Security notes

- Never commit `.env` files. `.env.example` contains placeholders only.
- Replace the demo credentials and JWT secrets before sharing or deploying.
- Admin endpoints require an Admin account; Leader-only operations are checked server-side.
- Chat content is length-limited and markup characters are stripped before persistence.
