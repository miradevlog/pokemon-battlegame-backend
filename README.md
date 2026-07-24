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

## Leaderboard API

### GET /leaderboard

Returns the top 20 scores, sorted highest to lowest. Public endpoint, no authentication required. User email is not exposed for privacy; usernames are shown instead.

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
      "date": "2026-07-23T21:49:43.052Z"
    }
  ]
}
```

**Example**

```bash
curl http://localhost:3000/leaderboard
```

### POST /leaderboard

Creates a new score for the authenticated user. Requires a valid JWT in the Authorization header. The userId is taken from the token, not from the request body, so users cannot submit scores for other accounts.

**Headers**

Authorization: Bearer <token>
Content-Type: application/json

**Body**

```json
{ "score": 100 }
```

**Response 201**

```json
{
  "message": "Score submitted successfully",
  "score": {
    "userId": "6a628c346ebbfe5bf3dd13ac",
    "score": 100,
    "_id": "6a628c776ebbfe5bf3dd13ad",
    "date": "2026-07-23T21:49:43.052Z"
  }
}
```

**Example**

```bash
curl -X POST http://localhost:3000/leaderboard \
  -H "Authorization: Bearer <token>" \
  -H "Content-Type: application/json" \
  -d '{"score": 100}'
```

### Manual test checklist (all passing as of 2026-07-24)

- [x] Register a user via `/auth/register` (with username)
- [x] Log in via `/auth/login` and receive a token
- [x] `POST /leaderboard` with a valid token creates a score
- [x] `POST /leaderboard` without a token returns 401
- [x] `GET /leaderboard` returns scores sorted highest to lowest
- [x] `GET /leaderboard` does not expose user email
- [x] `GET /leaderboard` shows username instead of raw userId

### Note on authentication

`POST /leaderboard` currently uses a temporary local JWT verification middleware (`require-auth.ts`) until the shared `verifyAccessToken` helper from the auth module is available. Once that helper exists, `leaderboard.routes.ts` should import it instead.
