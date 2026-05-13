# Future Is Now

A full-stack web application with a React frontend and Express API backend.

## Run & Operate

- **Frontend** (port 5000): `PORT=5000 BASE_PATH=/ pnpm --filter @workspace/future-is-now run dev`
- **Backend** (port 3000): `PORT=3000 pnpm --filter @workspace/api-server run dev`
- `pnpm run typecheck` — full typecheck across all packages
- `pnpm run build` — typecheck + build all packages
- `pnpm --filter @workspace/api-spec run codegen` — regenerate API hooks and Zod schemas from the OpenAPI spec
- `pnpm --filter @workspace/db run push` — push DB schema changes (dev only)
- Required env: `DATABASE_URL` — Postgres connection string (auto-provisioned by Replit)

## Stack

- pnpm workspaces, Node.js 24, TypeScript 5.9
- Frontend: React 19, Vite 7, Tailwind CSS 4, shadcn/ui, wouter (routing)
- API: Express 5
- DB: PostgreSQL + Drizzle ORM
- Validation: Zod (`zod/v4`), `drizzle-zod`
- API codegen: Orval (from OpenAPI spec)
- Build: esbuild (CJS bundle)

## Where things live

- `artifacts/future-is-now/` — React + Vite frontend app
- `artifacts/api-server/` — Express 5 API server
- `lib/db/` — Drizzle ORM schema and database client
- `lib/api-spec/openapi.yaml` — OpenAPI spec (source of truth for API contracts)
- `lib/api-client-react/` — generated React Query hooks (from Orval)
- `lib/api-zod/` — generated Zod schemas (from Orval)
- `attached_assets/` — static assets shared across the workspace

## Architecture decisions

- Frontend runs on port 5000 (Replit webview); backend runs on port 3000
- API client is code-generated from the OpenAPI spec via Orval — edit the spec, then run codegen
- Drizzle schema lives in `lib/db/src/schema/` — one file per table, exported from `index.ts`
- esbuild bundles the API server to a single ESM file for production
- Vite is configured with `allowedHosts: true` and `host: 0.0.0.0` for Replit's proxy

## Product

_Describe the high-level user-facing capabilities of this app once they exist._

## User preferences

_Populate as you build — explicit user instructions worth remembering across sessions._

## Gotchas

- Always run `pnpm --filter @workspace/api-spec run codegen` after changing `openapi.yaml`
- Always run `pnpm --filter @workspace/db run push` after modifying the DB schema (dev only)
- The `PORT` and `BASE_PATH` env vars are required by the Vite config at startup

## Pointers

- See the `pnpm-workspace` skill for workspace structure, TypeScript setup, and package details
