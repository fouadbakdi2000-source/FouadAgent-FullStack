# Replit exports

## Layout: several artifacts behind one router

Current Replit projects are a pnpm workspace. Each folder under `artifacts/` is one service, and Replit's router joins them by path. `artifacts/<name>/.replit-artifact/artifact.toml` is the authority for each one:

| Field | Meaning |
| --- | --- |
| `kind` | `web` and `api` are the product. `design` (the `mockup-sandbox` canvas served at `/__mockup`) is a Replit tool: leave it out |
| `[[services]] paths` | The URL prefix the router sends to this service, such as `/` or `/api` |
| `services.development.run` | The dev command; `localPort` and `services.env` give the port and variables it expects |
| `services.production` | Either `serve = "static"` with `publicDir` and `rewrites`, or `build` and `run` commands with a health path |

No artifact serves another's paths: the web artifact has no `/api`, and the API server serves no pages. On Manus one project publishes them together: the static artifact through the [static build](../../references/build-contracts.md#static-build), the server through the [container build](../../references/build-contracts.md#container-build), and the path split through [routes](../../references/routing-and-responses.md#published-routes). Keep the same prefixes, and reproduce in development the split the router provided. When one process serves both by mounting Vite as middleware, pass its HTTP server to Vite as `server.hmr.server`: Preview reaches only the declared port, so Vite's separate default hot-reload port never connects.

Shared packages live under `lib/` (database schema, API client, generated types). Keep the workspace and its package names.

## What the archive carries besides the product

- `.git` with the full history, `dist/` and `*.tsbuildinfo` build output, `.config/` browser and npm state. `.cache/` can hold cached secret values. None of these belong in the project.
- `.replit`, `.replitignore`, `replit.nix`: run and deployment settings for Replit.
- `replit.md` and `.agents/`: the Replit agent's notes on architecture, commands, test accounts and constraints.

## Build settings bound to Replit

- The web artifact's `vite.config.ts` throws unless `PORT` and `BASE_PATH` are set, and loads `@replit/vite-plugin-runtime-error-modal`, `-cartographer` and `-dev-banner`. Remove the plugins; keep the base path behaviour.
- `pnpm-workspace.yaml` overrides drop every native binary except linux-x64, and the root `preinstall` script rejects npm and yarn.
- Session cookies are often set `SameSite=None; Secure; Partitioned` for Replit's embedded preview. Preview on Manus is embedded too, so keep them.

## Backend

| Part | How to recognise it | On Manus |
| --- | --- | --- |
| Database | PostgreSQL through `pg` and Drizzle `pgTable`; often no migration files because the schema is pushed with `drizzle-kit push` | Rewrite the schema for the MySQL dialect and generate migrations from it. `DATABASE_URL` keeps its name |
| Sign-in in the app | its own users and sessions tables with password hashes | Keep unchanged |
| Replit Auth | `openid-client`, `passport`, `ISSUER_URL`, `REPL_ID`, `replit.com/oidc` | Manus login |
| Clerk managed by Replit | `@clerk/*`, `CLERK_PUBLISHABLE_KEY`, `CLERK_SECRET_KEY`, `CLERK_PROXY_URL`, `CLERK_PROXY_PATH` | The Clerk tenant belongs to Replit. Manus login, unless the owner brings their own Clerk keys |
| App Storage | `@google-cloud/storage` reached through `REPLIT_SIDECAR_ENDPOINT` or `127.0.0.1:1106`, `PRIVATE_OBJECT_DIR`, `PUBLIC_OBJECT_SEARCH_PATHS` | Manus storage; the local endpoint exists only on Replit |
| AI integrations | `AI_INTEGRATIONS_<PROVIDER>_BASE_URL` and `_API_KEY`, packages under `lib/integrations-*` | Built-in LLM, or the owner's own provider key |
| Scheduled jobs | a script under `scripts/` that Replit runs as a scheduled deployment; the schedule is not in the code | [Scheduled work](../../references/scheduled-work.md); ask the owner for the schedule |
| Connectors | `@replit/connectors-sdk`, `REPLIT_CONNECTORS_HOSTNAME`, `stripe-replit-sync` | The owner's own account and keys for each service |

`REPL_*` and `REPLIT_*` variables describe Replit's runtime. Development and production use separate databases on Replit; the records worth moving are the production ones.
