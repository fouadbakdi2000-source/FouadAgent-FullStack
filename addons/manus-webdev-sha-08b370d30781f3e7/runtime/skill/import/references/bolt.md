# Bolt exports

- The ZIP wraps the project in a `project/` folder. Use its contents as the project root.
- `.bolt/config.json` names the starter template and `.bolt/prompt` holds Bolt's own instructions to its agent. Neither belongs in the project.
- The common template is a Vite and React single-page app with no router package and no server: pages are switched in client state, and every data call goes from the browser to the backend. On Manus it needs a server added.
- The backend is Supabase, either Bolt's built-in database or the owner's project: read [Supabase backend](supabase.md). The browser reads `VITE_SUPABASE_URL` and `VITE_SUPABASE_ANON_KEY`. The export carries no environment file, so the old data cannot be read from it.
- `supabase/functions-deploy-state.json` is Bolt's deployment bookkeeping for edge functions.
- Bolt has no AI service of its own: an edge function calls a provider directly with a key stored as a Bolt secret, read through `Deno.env.get`.
