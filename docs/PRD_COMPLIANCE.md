# PRD Compliance & Verification Matrix

Track: A — Full-stack MERN. This matrix distinguishes implemented behavior from evidence still required in a live environment.

| PRD area | Implementation in this build | Verification still required |
|---|---|---|
| Authentication | bcrypt password hashing, JWT access/refresh, protected REST routes | Exercise register/login/refresh and invalid-token paths |
| Four-tier RBAC | Viewer, Planner, Leader, Admin middleware and room roles | Run role matrix against REST and Socket.IO actions |
| Shared trip rooms | Create/join/invite, participant cap, presence, reconnect snapshot | Two-browser concurrent demo |
| Board concurrency | Position version optimistic concurrency; stale moves return 409 | Race two clients against same item and verify convergence |
| Voting | Drafting/Voting/Locked lifecycle, one vote per participant, leader resolution | Full contested-slot vote walkthrough |
| Chat | Persisted chat, typing, reactions, presence and socket broadcast | Verify persistence and delivery across sessions |
| Budget | Even and weighted split helper with integer-cent allocation | Run boundary cases and compare totals to hand calculations |
| Concierge | Retrieval from local venue records; hard budget, dietary, hours and proximity filters; source IDs | Test each constraint and no-match case; verify all suggestions |
| Logistics/conflicts | Schedule overlap and budget breach detection | Test overlap, adjacent events and budget edge cases |
| Recommendations | Hybrid content/group interaction ranking | Generate held-out interactions and calculate Precision@5 |
| Dashboard/analytics | Trip dashboard, analytics endpoint and event log | Verify values against seeded and manually created trip data |
| Admin data ingestion | Admin-only validated bulk venue ingestion API | Submit valid and invalid payloads using an Admin token |
| Dataset | India-first local demonstration venues, transit/weather metadata | Verify current details with providers before real travel |
| Documentation | README, architecture, API reference, this matrix, demo and test report | Fresh-machine setup rehearsal |

## Known limitations / honest scope

- Concierge retrieval is deterministic and metadata-grounded; no external LLM is wired in this prototype.
- Venue, weather and transit data are authored demo data, not live feeds.
- Performance thresholds in the PRD are targets, not claims. Run the benchmark and multi-client test on the target machine and record actual results.
- The benchmark measures API latency and socket ping RTT, not end-to-end board sync drift or fan-out latency.
- No payments, live travel-provider integrations, native mobile app or public production deployment are included, consistent with the PRD boundaries.
