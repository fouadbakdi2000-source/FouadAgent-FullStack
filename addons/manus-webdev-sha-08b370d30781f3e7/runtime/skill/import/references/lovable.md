# Lovable exports

## Two stacks

- `@tanstack/react-start` in `package.json`: TanStack Start, server-rendered. Publish it as a container.
- Otherwise: React and Vite with `react-router-dom`, a single-page app with static output. Unknown paths must fall back to `index.html`.

The export may hold only `bun.lock`.

## TanStack Start build

`vite.config.ts` imports `defineConfig` from `@lovable.dev/vite-tanstack-config`. That package hides the plugin list and builds for Lovable's own hosting. Replace it with a plain Vite config that lists the same plugins: `vite-tsconfig-paths`, `@tailwindcss/vite`, `tanstackStart` from `@tanstack/react-start/plugin/vite` with the options the old file passed, `nitro` from `nitro/vite` with `preset: "node-server"`, and `@vitejs/plugin-react`. Keep the `@` alias to `src`.

The build then writes `.output/server/index.mjs`, which runs under `node` and listens on `PORT`. `src/server.ts` and `src/start.ts` are the application's own server entry and middleware; keep them.

## Parts bound to Lovable

| Part | Where it shows | On Manus |
| --- | --- | --- |
| Hosted sign-in | `@lovable.dev/cloud-auth-js`, `src/integrations/lovable/`, the `/.lovable/oauth/consent` route | Manus login. Google sign-in used Lovable's OAuth client and cannot move |
| AI and connector calls | `@lovable.dev/ai-gateway` (often `src/lib/ai.server.ts`), requests authorised with `LOVABLE_API_KEY` | Built-in LLM; connectors need the owner's own keys |
| Scheduled calls | `src/integrations/supabase/cron-auth.ts`, `LOVABLE_CRON_SECRET` | [Scheduled work](../../references/scheduled-work.md) |
| Other platform packages | any other `@lovable.dev/*` dependency, such as email, webhooks or workflows | Replace what the product uses |
| MCP endpoint | `@lovable.dev/mcp-js` Vite plugin, `.lovable/mcp/manifest.json`, the `/mcp` and `/.well-known/oauth-protected-resource` routes | Keep the tools listed in the manifest as a server route authorised by the application's own sessions. The OAuth issuer was the old backend, so connected clients must reconnect |
| Reporting | modules that post errors or telemetry to Lovable | Remove |
| Platform values | `.lovable/`, `LOVABLE_SITE_URL` | Remove; use the application's own origin |

## Backend

Data, accounts, files and edge functions are on Supabase, either Lovable's built-in backend or the owner's project: read [Supabase backend](supabase.md). The export's `.env` carries the project URL, publishable key and project id, under `VITE_SUPABASE_*` and, in TanStack projects, `SUPABASE_*`. The schema is in `supabase/migrations/` or `drizzle/migrations/` (order in `meta/_journal.json`); edge functions are in `supabase/functions/`.
