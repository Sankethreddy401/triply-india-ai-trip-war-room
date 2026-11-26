# Performance Evidence

Run after starting MongoDB, backend and frontend on the machine used for evaluation. Record the date, hardware, OS, Node version, MongoDB version, network topology, sample count and concurrency.

| Metric | PRD target | Actual measurement | Evidence |
|---|---:|---:|---|
| API P95 | <200 ms | Not measured in repository | Run local benchmark and capture output |
| AI Concierge P95 | <3 s | Not measured in repository | Run 100+ representative requests; record P50/P95 |
| Board sync drift | <100 ms | Not measured in repository | Timestamp mutation at sender and receipt at every client |
| WebSocket fan-out | <500 ms | Not measured in repository | Record server receipt and last-client delivery for each room event |
| Concurrent planners | Design for 50 | Not load-tested in repository | Run staged 5/10/25/50-client tests |
| Recommendation Precision@5 | >=0.6 | Synthetic evaluation script available | `node scripts/evaluate-recommendations.js`; replace synthetic labels with held-out app interactions |
| Constraint validity | 100% on test dataset | Automated 20-case acceptance-style test included | `npm test` |
| Budget reconciliation | 100% | Exact-cent unit tests included | `npm test` |

Do not enter estimates as measured results. Attach raw logs, test command, date and environment for every reported value.
