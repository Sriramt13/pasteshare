# PasteShare

**Paste. Share. Done.**

PasteShare is a full-stack Pastebin-inspired web application that allows users to create, store and share text through unique URLs. Users can optionally configure time-based expiration, maximum view limits, or both.

## Features

- Instant text sharing through unique URLs
- Time-based paste expiration
- View-based paste expiration
- Combined expiration conditions
- Persistent PostgreSQL storage
- Atomic view counting and concurrency protection
- Server-side HTML rendering
- Input validation and error handling
- XSS protection through HTML escaping
- Copy-to-clipboard functionality
- Responsive dark-themed user interface
- Automated integration and concurrency testing

## Tech Stack

### Frontend

- React.js
- Vite
- Tailwind CSS
- Lucide React
- React Hot Toast

### Backend

- Node.js
- Express.js
- Zod
- Nano ID
- node-postgres (pg)

### Database

- PostgreSQL
- Neon Serverless PostgreSQL

### Deployment

- Vercel (planned)
- Neon PostgreSQL

## System Architecture

```text
User / Browser
       |
React Frontend
       |
Express REST API
       |
Routes
       |
Controllers
       |
Services
       |
Neon PostgreSQL
```

The backend follows a modular architecture that separates routing, request handling, business logic, validation and database operations.

Shared paste pages are rendered directly by the Express backend, allowing browsers and automated evaluators to access paste content without requiring client-side JavaScript.

## Project Structure

```text
pasteshare/
├── backend/
│   ├── database/
│   │   └── schema.sql
│   ├── src/
│   │   ├── config/
│   │   ├── controllers/
│   │   ├── middleware/
│   │   ├── routes/
│   │   ├── services/
│   │   ├── templates/
│   │   ├── utils/
│   │   ├── validators/
│   │   └── app.js
│   ├── tests/
│   │   ├── concurrency.test.js
│   │   └── integration.test.js
│   ├── server.js
│   └── package.json
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   ├── services/
│   │   ├── App.jsx
│   │   ├── index.css
│   │   └── main.jsx
│   ├── vite.config.js
│   └── package.json
├── .gitignore
└── README.md
```

## Getting Started

### Prerequisites

- Node.js 22 or later
- npm
- PostgreSQL database or Neon account
- Git

### Backend Setup

```bash
cd backend
npm install
```

Create a `.env` file inside the backend directory:

```env
PORT=5000
NODE_ENV=development
DATABASE_URL=your_postgresql_connection_string
FRONTEND_URL=http://localhost:5173
```

Execute the SQL statements in `backend/database/schema.sql` using your PostgreSQL database console.

Start the backend:

```bash
npm run dev
```

The backend runs at:

```text
http://localhost:5000
```

### Frontend Setup

Open a separate terminal:

```bash
cd frontend
npm install
npm run dev
```

The frontend runs at:

```text
http://localhost:5173
```

## API Documentation

### Health Check

`GET /api/healthz`

Checks application and database availability.

Successful response — HTTP 200:

```json
{
  "ok": true
}
```

### Create Paste

`POST /api/pastes`

Request body:

```json
{
  "content": "Hello PasteShare!",
  "ttl_seconds": 3600,
  "max_views": 5
}
```

| Field | Type | Required | Description |
|---|---|---|---|
| content | String | Yes | Non-empty text content |
| ttl_seconds | Integer | No | Expiration duration in seconds |
| max_views | Integer | No | Maximum permitted views |

Successful response — HTTP 201:

```json
{
  "id": "example-paste-id",
  "url": "http://localhost:5000/p/example-paste-id"
}
```

Invalid requests return HTTP 400.

### Retrieve Paste

`GET /api/pastes/:id`

Returns the paste content and expiration metadata.

Successful response — HTTP 200:

```json
{
  "content": "Hello PasteShare!",
  "remaining_views": 4,
  "expires_at": "2026-12-06T12:00:00.000Z"
}
```

Unlimited views and expiration times are represented by `null`.

Missing or expired pastes return HTTP 404.

### View Shared Paste

`GET /p/:id`

Returns a server-rendered HTML page containing the paste content, remaining views and expiration information.

Unavailable pastes return an HTML error page with HTTP 404.

## Database Design

The application uses a PostgreSQL table named `pastes`.

| Column | Data Type | Purpose |
|---|---|---|
| id | VARCHAR(21) | Unique paste identifier |
| content | TEXT | Stored text |
| created_at | TIMESTAMPTZ | Creation timestamp |
| expires_at | TIMESTAMPTZ | Optional expiration timestamp |
| max_views | INTEGER | Optional maximum views |
| view_count | INTEGER | Number of successful views |

Database constraints prevent invalid view limits and negative view counts.

## Expiration Logic

A paste becomes unavailable when either of its configured expiration conditions is reached.

- Time-based expiration: the current time reaches or exceeds the expiration timestamp.
- View-based expiration: the number of successful views reaches the maximum allowed views.
- Combined expiration: whichever condition is reached first makes the paste unavailable.

Both API retrieval and browser access use the same view counter.

## Concurrency Handling

PasteShare uses an atomic PostgreSQL UPDATE operation with conditional checks and a RETURNING clause.

Expiration validation, view-limit validation and view-count increment occur within a single database statement.

This prevents race conditions caused by simultaneous requests and ensures that successful views do not exceed the configured maximum.

## Security and Reliability

- Parameterized SQL queries
- Request validation using Zod
- HTML escaping to prevent stored XSS
- Database constraints
- Request body size limits
- Centralized error handling
- Cache prevention for paste retrieval
- HEAD requests do not consume paste views
- Environment variables for database credentials

## Automated Testing

Start the backend before running the tests.

```bash
cd backend
npm test
```

Run the standalone concurrency test:

```bash
npm run test:concurrency
```

### Local Test Results

| Test Suite | Result |
|---|---|
| Integration tests | 20/20 passed |
| Success rate | 100% |
| Concurrency test | Passed |
| Simultaneous requests | 10 |
| Maximum permitted views | 3 |
| Successful requests | 3 |
| Correctly rejected requests | 7 |

The integration suite covers health checks, paste creation, retrieval, input validation, expiration, HTML rendering, XSS protection, concurrency, cache prevention and shared view counters.

## Design Decisions

- Express.js was selected for a lightweight and modular REST API.
- React and Vite provide a responsive frontend with a simple development workflow.
- PostgreSQL provides persistent storage and atomic database operations.
- Server-side HTML rendering ensures shared paste content is directly accessible.
- Expiration is enforced during retrieval without requiring scheduled background jobs.
- Unique paste identifiers are generated using Nano ID.

## Deployment

Production deployment is planned using Vercel and Neon PostgreSQL.

## Author

Sri Ram Teja Pinnamireddy

Built as a full-stack software development assignment.