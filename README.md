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

