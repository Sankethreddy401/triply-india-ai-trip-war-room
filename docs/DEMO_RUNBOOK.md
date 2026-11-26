# 8–10 Minute Evaluator Demo Runbook

1. Start MongoDB, backend and Vite frontend using the README instructions.
2. Sign in with the seeded demo account (credentials in README) and open the Hyderabad demo trip.
3. Open a second browser/incognito session; register a second traveler and join using the displayed invite code.
4. In both sessions, show participant/presence updates. Add an activity from Discover in one session and show it appear in the other.
5. Demonstrate a stale/concurrent move if available in the UI/API; explain `positionVersion` and HTTP 409 conflict handling.
6. Open Budget Split and demonstrate an even split and a weighted split. Confirm that the rounded shares sum exactly to the input amount.
7. Start a contested-slot vote through the vote endpoints/API, cast votes from multiple participants, and resolve as Leader.
8. Ask Concierge a constrained question such as “Find a vegetarian dinner under ₹500 near our afternoon activity”. Show returned venue IDs and applied constraints.
9. Ask for an impossible budget/diet combination and show the no-valid-match response. Show a same-day overlap or budget conflict if present in the itinerary.
10. Show recommendations, analytics/events, and the Admin-only bulk venue ingestion endpoint (valid and invalid payload examples).

Do not claim the PRD latency targets are met unless you have measured them. Record machine specs, sample count, P50/P95 and methodology in `TEST_REPORT.md`.
