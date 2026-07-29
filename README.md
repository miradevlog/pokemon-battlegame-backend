# Pokemon Battle Game Backend

Express and TypeScript API for authentication, scores, and the leaderboard.

## Setup

1. Install dependencies with `npm install`.
2. Copy `.env.example` to `.env` and enter your local values.
3. Start development mode with `npm run dev`.

The API health check is available at `GET /api/health`.

Required application routes use the paths from the project specification:

- `POST /auth/register`
- `POST /auth/login`
- `GET /leaderboard`
- `POST /leaderboard`

## Scripts

- `npm run dev` starts the development server with file watching.
- `npm run typecheck` checks the TypeScript source.
- `npm run build` creates the production output in `dist`.
- `npm start` runs the compiled production server.

## Modules

- `src/modules/auth` contains registration, login, JWT, and user logic.
- `src/modules/leaderboard` contains scores and leaderboard logic.
- `src/middleware` contains shared Express middleware.
- `src/config` contains environment and database configuration.

## Authentication and protected routes

Registration and login are public:

- `POST /auth/register`
- `POST /auth/login`

A successful login returns a JWT. Protected API requests must send this token in the Authorization header:

```text
Authorization: Bearer <token>
```

The shared `requireAuth` middleware validates the token with `verifyAccessToken`. Invalid and expired tokens are rejected with HTTP status `401`.

After successful verification, the authenticated user ID is available as `request.userId`.

New protected routes can use the shared middleware:

```ts
import { requireAuth } from "../../middleware/require-auth.js";
```

Services that verify tokens independently must use the same `JWT_SECRET`. Secrets must only be stored in environment variables and must never be committed to Git.

## Leaderboard API

Both leaderboard endpoints require a valid JWT.

### GET /leaderboard

Returns the top 20 scores, sorted highest to lowest. User email is not exposed for privacy; usernames are shown instead.

**Headers**

```text
Authorization: Bearer <token>
```

**Response 200**

```json
{
  "leaderboard": [
    {
      "_id": "6a628c776ebbfe5bf3dd13ad",
      "userId": {
        "_id": "6a628c346ebbfe5bf3dd13ac",
        "username": "testplayer"
      },
      "score": 100,
      "roster": ["charizard", "gengar", "raichu"],
      "runId": "unique-run-identifier-123",
      "date": "2026-07-23T21:49:43.052Z"
    }
  ]
}
```

**Example**

```bash
curl http://localhost:3000/leaderboard \
  -H "Authorization: Bearer <token>"
```

### POST /leaderboard

Creates a new score for the authenticated user. The user ID is taken from the token, not from the request body, so users cannot submit scores for other accounts.

`runId` uniquely identifies a game run and prevents duplicate score submissions. Submitting the same `runId` twice returns `409 Conflict`.

**Headers**

```text
Authorization: Bearer <token>
Content-Type: application/json
```

**Body**

```json
{
  "score": 100,
  "roster": ["charizard", "gengar", "raichu"],
  "runId": "unique-run-identifier-123"
}
```

**Response 201**

```json
{
  "message": "Score submitted successfully",
  "score": {
    "userId": "6a628c346ebbfe5bf3dd13ac",
    "score": 100,
    "roster": ["charizard", "gengar", "raichu"],
    "runId": "unique-run-identifier-123",
    "_id": "6a628c776ebbfe5bf3dd13ad",
    "date": "2026-07-23T21:49:43.052Z"
  }
}
```

**Response 409 (duplicate runId)**

```json
{
  "message": "This run has already been submitted"
}
```

**Example**

```bash
curl -X POST http://localhost:3000/leaderboard \
  -H "Authorization: Bearer <token>" \
  -H "Content-Type: application/json" \
  -d '{"score": 100, "roster": ["charizard", "gengar", "raichu"], "runId": "unique-run-identifier-123"}'
```

## Manual test checklist

- [x] Register a user via `POST /auth/register`
- [x] Log in via `POST /auth/login` and receive a token
- [x] A request without a token returns `401`
- [x] A request with an invalid token returns `401`
- [x] A request with an expired token returns `401`
- [x] `GET /leaderboard` with a valid token returns `200`
- [x] `POST /leaderboard` with a valid token creates a score
- [x] `GET /leaderboard` returns scores sorted highest to lowest
- [x] `GET /leaderboard` does not expose user email
- [x] `GET /leaderboard` shows usernames instead of raw user IDs
