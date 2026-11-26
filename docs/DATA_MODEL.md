# Data Model Overview

The application uses MongoDB/Mongoose (MERN option in the PRD). Main collections:

- `users`: unique email, password hash, display name, global role and budget ceiling.
- `trips`: leader reference, destination, date range, group budget, status, participants, per-room roles, invite code and settings.
- `venues`: destination, category, per-person price, operating hours, coordinates, dietary tags and descriptive metadata.
- `itineraryitems`: trip and venue references, day/time slot, lifecycle stage, votes and `positionVersion` for optimistic concurrency.
- `chatmessages`: trip/user references, message type/body, timestamp and reactions.
- `interactions`: user/trip/destination/category/like signal used by hybrid recommendations.
- `tripevents`: append-style activity/analytics records.

Relationships: one user can participate in many trips; one trip has many participants, itinerary items, chat messages and events; each itinerary item references a venue; users can cast at most one vote per item (enforced by the vote map/application logic); interactions connect users to destinations/categories. Venue dietary tags are stored as an array in the document model rather than a separate relational join table.

Concurrency: itinerary moves use a conditional update on the current `positionVersion`; a stale client cannot silently overwrite a newer position and receives a conflict response containing current state.
