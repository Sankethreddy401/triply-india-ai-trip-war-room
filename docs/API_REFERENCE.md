# API Reference

Base URL: `http://localhost:5000/api/v1`. Protected routes require `Authorization: Bearer <access-token>`.

| Method | Path | Access | Purpose |
|---|---|---|---|
| POST | `/auth/register` | Public | Register user; public role is not caller-selectable |
| POST | `/auth/login` | Public | Login and issue access/refresh tokens |
| POST | `/auth/refresh` | Refresh token | Issue new access token |
| GET | `/me` | Authenticated | Current user profile |
| GET | `/venues?destination=` | Authenticated | Venue catalog |
| POST | `/venues` | Admin | Validate and create venue |
| POST | `/admin/venues/bulk` | Admin | Validate and bulk-create venues |
| GET | `/destinations/:destination/logistics` | Authenticated | Local weather/transit sample data |
| POST | `/trips` | Authenticated | Create Trip Room |
| GET | `/trips` | Authenticated | List joined trips |
| POST | `/trips/join/:code` | Authenticated | Join invite code |
| GET | `/trips/:id` | Room member | Board, messages, participants |
| POST | `/trips/:id/items` | Planner/Leader | Pin item |
| DELETE | `/trips/:id/items/:itemId` | Planner/Leader | Remove a Drafting item |
| PATCH | `/trips/:id/items/:itemId/move` | Planner/Leader | Atomic optimistic move; requires `positionVersion` |
| PATCH | `/trips/:id/items/:itemId/lock` | Leader | Lock item |
| PATCH | `/trips/:id/items/:itemId/override-lock` | Leader | Reopen locked item |
| POST | `/trips/:id/items/:itemId/vote/open` | Leader | Open timed vote; optional candidate venue IDs and minutes |
| POST | `/trips/:id/items/:itemId/vote` | Planner/Leader | Cast one vote per user |
| POST | `/trips/:id/items/:itemId/vote/resolve` | Leader | Apply winning venue and lock item |
| PATCH | `/trips/:id/participants/:userId/role` | Leader | Assign Viewer or Planner |
| POST | `/trips/:id/participants/:userId/remove` | Leader | Remove participant |
| PATCH | `/trips/:id/participants/:userId/mute` | Leader | Mute/unmute chat participant |
| POST | `/trips/:id/transfer-leader` | Leader | Transfer leadership to participant |
| PATCH | `/trips/:id/settings` | Leader | Lock room / update capacity |
| POST | `/trips/:id/ai/ask` | Room member | Grounded suggestion; accepts `question`, `budget`, `dietaryTags`, `time`, `anchorItemId`, `radiusKm` |
| POST | `/trips/:id/chat` | Planner/Leader | Persist chat message |
| POST | `/trips/:id/chat/:messageId/react` | Room member | Toggle an allowed emoji reaction |
| POST | `/trips/:id/budget/split` | Room member | Exact even/weighted split |
| GET | `/trips/:id/analytics` | Room member | Trip analytics |
| GET | `/trips/:id/events` | Room member | Event history |
| GET | `/recommendations?destination=` | Authenticated | Hybrid interaction-driven ranking |
| POST | `/interactions` | Authenticated | Record preference signal |
| GET | `/health`, `/health/live` | Public | Health probes |

## Request examples

Create trip:
```json
{"destination":"Hyderabad, India","startDate":"2026-12-12","endDate":"2026-12-16","totalBudget":35000,"maxParticipants":8}
```

Pin item:
```json
{"venueId":"<venue ObjectId>","dayIndex":0,"startTime":"14:00","endTime":"15:00"}
```

Move item (stale version returns 409 and current item):
```json
{"dayIndex":1,"startTime":"16:00","endTime":"17:00","positionVersion":1}
```

Open vote:
```json
{"minutes":5,"candidateVenueIds":["<venue id 1>","<venue id 2>"]}
```

Budget split:
```json
{"amount":10000,"people":["Aarav","Meera","Kabir"],"weights":[1,1,1]}
```

Concierge anchored to a saved itinerary item:
```json
{"question":"Find a vegetarian dinner under ₹500 near our 5 PM tour","budget":25,"dietaryTags":["vegetarian"],"anchorItemId":"<itinerary item id>","radiusKm":2}
```

## Socket.IO event contract

Handshake: `io(url, {auth:{token}})`. Server authenticates JWT. A client must join a trip and be a participant before room actions.

| Direction | Event | Payload / behavior |
|---|---|---|
| Client → server | `trip:join` | `{tripId}`; returns full board/message snapshot, role and conflicts |
| Client → server | `trip:item.pin` | `{tripId,item:{venueId,dayIndex,startTime,endTime}}`; Planner/Leader only |
| Client → server | `trip:item.move` | `{tripId,itemId,positionVersion,dayIndex,startTime,endTime}`; atomic version check |
| Client → server | `trip:chat` | `{tripId,body}`; persisted and broadcast |
| Client → server | `trip:typing` | `{tripId,typing}` |
| Client → server | `trip:chat.react` | `{tripId,messageId,emoji}`; allowed reactions are 👍 ❤️ 😂 🎉 🔥 👏 |
| Client → server | `trip.sync.ping` | `{clientSentAt}` |
| Server → client | `trip:joined` | snapshot, participant count and role |
| Server → client | `trip.presence.update` | participant joined/left |
| Server → client | `trip.board.update` | pin/move/lock update, conflicts, actor and timestamp |
| Server → client | `trip.board.conflict` | schedule/budget conflict list |
| Server → client | `trip.board.conflict-edit` | stale concurrent move and current item |
| Server → client | `trip.chat.message` | persisted message |
| Server → client | `trip.chat.typing` | typing status |
| Server → client | `trip.chat.reaction` | message reaction map |
| Server → client | `trip.leader.status` | leader connection status |
| Server → client | `trip.vote.open`, `trip.vote.cast`, `trip.vote.resolved` | Vote lifecycle events |
| Server → client | `trip.sync.pong` | client send and server receive timestamps |
| Server → client | `trip:error` | permission/validation failure |

All board event names are server-defined. Clients cannot submit an arbitrary event name for room-wide broadcast.
