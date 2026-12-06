## Live Deployment

PasteShare is successfully deployed on Vercel with Neon PostgreSQL as its persistent database.

- **Live Application:** https://pasteshare-chi.vercel.app/
- **GitHub Repository:** https://github.com/Sriramt13/pasteshare
- **Health Endpoint:** https://pasteshare-chi.vercel.app/api/healthz

The frontend and backend are hosted under a single public domain using Vercel Functions and URL rewrites.

## Final Test Results

| Test Suite | Total | Passed | Failed |
|---|---:|---:|---:|
| Local Integration Tests | 20 | 20 | 0 |
| Production Integration Tests | 20 | 20 | 0 |
| Standalone Concurrency Test | 1 | 1 | 0 |

**Production success rate: 100%**

The application successfully enforces time-based and view-based expiration, including concurrent requests, through atomic PostgreSQL operations.

### Run Production Tests

```powershell
cd backend
$env:TEST_BASE_URL="https://pasteshare-chi.vercel.app"
npm test
```

### Run Local Tests

Start the local backend before executing:

```powershell
cd backend
$env:TEST_BASE_URL="http://localhost:5000"
npm test
```
