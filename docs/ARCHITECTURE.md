# Architecture overview

```text
React + Vite client
  ├─ REST /api/v1 (JWT)
  └─ Socket.IO (JWT handshake)
          │
          ▼
Express application + Socket.IO gateway
  ├─ Auth / RBAC middleware
  ├─ Trip and itinerary routes
  ├─ Venue catalog and ingestion
  ├─ Concierge / constraint engine
  ├─ Budget / analytics / recommendations
  └─ Realtime room fan-out
          │
          ▼
MongoDB (Mongoose)
  ├─ users
  ├─ trips
  ├─ venues
  ├─ itineraryitems
  ├─ chatmessages
  └─ interactions

Local authored datasets: data/venues.json, data/logistics.json
```

## Data model

- `User`: email, password hash, display name, global role and travel preferences.
- `Trip`: leader, destination, dates, total group budget, invite code, participants, room roles and settings.
- `Venue`: destination, category, price, dietary tags, hours, coordinates, rating and description.
- `ItineraryItem`: trip, venue, day/time, lifecycle stage, author, `positionVersion`, votes.
- `ChatMessage`: trip, sender, message type, body and timestamps.
- `Interaction`: user, trip, destination, category, like signal and co-travelers.
- `TripEvent`: append-only trip activity records for pins, moves, conflicts, AI questions and presence.

## Concurrency strategy

The API accepts a client `positionVersion` for a move. If it differs from the persisted version, the server rejects the update with HTTP 409 and returns the current item. A successful move increments the version. This is optimistic concurrency and avoids serializing every edit behind a database lock.

## AI Concierge strategy

1. Retrieve venue records for the trip destination from MongoDB.
2. Apply hard filters for price ceiling, all requested dietary tags, operating window and optional anchor radius.
3. Rank only valid records using 40% proximity, 30% rating and 30% budget headroom.
4. Return a concise answer, suggestions and source venue IDs. If no candidates remain, explicitly say so.

The implementation uses deterministic local retrieval and intent extraction rather than an external LLM call. This guarantees that venues, prices and hours are not fabricated. The service exposes the exact venue source IDs and explicit constraints used in each answer.
