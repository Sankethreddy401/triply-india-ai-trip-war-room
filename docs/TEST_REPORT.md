# Test & Performance Report

## Reproducible commands

```powershell
cd server
npm.cmd install
npm.cmd test
cd ..\client
npm.cmd install
npm.cmd run build
```

For the API/socket smoke benchmark, start the backend and run:

```powershell
cd server
$env:CLIENTS=5
npm.cmd run benchmark -- <access-token> <trip-id>
```

## Results status

| Check | Status | Evidence |
|---|---|---|
| Backend Jest suite | Not executed in this packaging pass | Run `npm.cmd test` |
| Frontend production build | Not executed in this packaging pass | Run `npm.cmd run build` |
| API latency P95 | Not measured | Run benchmark against local backend; record output |
| Socket ping RTT | Not measured | Run benchmark with `CLIENTS=5` or higher |
| Board sync drift | Not measured | Timestamp mutation and receipt in two browser sessions |
| Socket fan-out | Not measured | Timestamp server receipt and last-client receipt |
| AI Concierge P95 | Not measured | Run at least 100 representative questions and calculate P95 |
| Recommendation Precision@5 | Not measured | Use held-out interaction set and evaluation script |
| Budget accuracy | Automated helper tests included; rerun locally | `npm.cmd test` and manual cent-level scenarios |

No latency, accuracy or relevance result is asserted without a completed run. Append raw outputs, date, OS/CPU/RAM, MongoDB version and sample size before submission.
