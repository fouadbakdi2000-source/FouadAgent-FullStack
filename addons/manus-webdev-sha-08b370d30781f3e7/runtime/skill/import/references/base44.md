# Base44 exports

An exported Base44 app still talks to the live Base44 app when run elsewhere: data, accounts, files, AI and schedules all go through its SDK. Every call in the table has to be replaced.

## Stack

- `@tanstack/react-start` in `package.json`: TanStack Start in plain JavaScript, server-rendered, built for Cloudflare Workers through `@cloudflare/vite-plugin`, `wrangler.jsonc` and the `src/server.js` entry. Build it for Node instead, as in [Lovable's TanStack build](lovable.md#tanstack-start-build).
- Older apps use `react-router-dom` and are single-page apps.

## Parts bound to Base44

| Part | Where it shows | On Manus |
| --- | --- | --- |
| Data model | `base44/entities/<Name>.jsonc`: a JSON Schema per entity. Every record also has `id`, `created_date`, `updated_date` and `created_by_id`. `User` is built in and carries `role` | One table per entity in the managed database |
| Access rules | The `rls` object in each entity file: `read`, `create`, `update`, `delete` conditions over `created_by_id`, the signed-in user's id (written as `user.id` in double braces) and `data.<field>`, combined with `$or` | Checks in the server code for that table |
| Data calls | `base44.entities.<Name>.list`, `.filter`, `.get`, `.create`, `.update`, `.delete`, `.bulkUpdate`, in the browser and through `context.getBase44()` on the server | The application's own server functions |
| Sign-in | `base44.auth.*`, `src/lib/AuthContext.jsx`, `src/components/auth/`, `src/lib/auth-middleware.js` (`createClientFromRequest`, `getAccessToken`) | Manus login |
| Files | `base44.integrations.Core.UploadPublicFile`; stored links point at Base44's media host | Manus storage; copy each file and rewrite the link |
| AI | `base44.asServiceRole.aiGateway.connection()`, wrapped in `src/lib/ai.server.js` | Built-in LLM |
| Scheduled work | `base44/workflows/<name>.jsonc`: `trigger.config.cron_expression` and `timezone`, with steps that call a server route (`invoke_server_route`) | [Scheduled work](../../references/scheduled-work.md), which runs in UTC and has its own callback path and identity check; the workflow's schedule is in its own `timezone` |
| Build plugin | `@base44/vite-plugin` and its virtual modules `base44:document` (`<Base44Scripts />` in `src/routes/__root.jsx`) and `base44:runtime` | Remove |
| Reporting | `src/server.js`, `src/lib/error-capture.js`, `src/lib/error-capture.server.js` | A plain server entry |
| Platform values | `VITE_BASE44_APP_ID`, `VITE_BASE44_APP_BASE_URL`, `VITE_BASE44_FUNCTIONS_VERSION`, `src/lib/app-params.js`, `base44/config.jsonc`, `base44.mcp.*` | Remove |
