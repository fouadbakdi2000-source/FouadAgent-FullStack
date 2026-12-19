# Webdev — Web Guide

## Workflow

Local Web requests follow [Work Locally](../worklocally/SKILL.md) for rediscovery and managed-versus-plain-local choice before entering this Addon workflow. Respect that choice.

Use the project and setup state returned by init/attach. Continue an attached project's current
request and accepted decisions without repeating initialization or planning. Project-file locators
are relative to the returned project directory; documentation links are relative to the Skill directory.
Each selected template README adds its specific facts and overrides.

### 1. Architecture & Design

If a Blueprint is confirmed, it serves as the approved direction: skip upfront plan approval, read required guides, and apply Design directly before Requirements.

For infrastructure and services needed by the task, default to Manus-provided capabilities
unless the user explicitly requests an alternative.

Before designing or coding, select required guides from the [guide facts](#planning-read-set) and user request.
Read them in one parallel tool-call batch; reuse complete guidance in context. Webdev tools are
called through `mcp` on server `webdev-mcp`, and the `webdev.` prefix is part of each tool name
(`"server":"webdev-mcp","name":"webdev.config"`).

Keep core architecture, project structure, dependencies, frontend/backend serving, and visual
design in project-root `architecture.md`, grounded in the project's capabilities, template
guidance, and existing files. Small changes reuse the existing architecture and design.

#### Design

Reuse the Blueprint, user's style/reference, or existing project style; otherwise list three distinct styles (at most one short sentence each) and their probabilities (< 0.10, sampled at random from the tails of the distribution) in `architecture.md`, choose one, and expand only that style below in the user's language:

- **Design Movement**: Reference a specific aesthetic.
- **Core Principles**: 3–4 defining characteristics that guide all design decisions.
- **Color Philosophy**: The palette's reasoning and emotional intent, not just color values.
- **Layout Paradigm**: A distinctive structural approach; avoid grid-based centralized layouts
  as much as possible.
- **Signature Elements**: 2–3 distinctive visual motifs used throughout.
- **Interaction Philosophy**: How interactions reflect the design ethos.
- **Animation**: Detailed animation guidelines that reflect the design ethos.
- **Typography System**: Specific font pairings and hierarchy rules that embody the style.
- **Brand Essence**: One-line positioning (what it is, who it is for, why it is different)
  plus 3 personality adjectives.
- **Brand Voice**: How headlines, CTAs and microcopy sound, with 2 example lines. Avoid generic
  filler such as "Welcome to our website" or "Get started today".
- **Wordmark & Logo**: A distinctive logotype/mark concept, not the brand name in a default font.
- **Signature Brand Color**: One ownable color that is unmistakably this brand's.

Keep this design description in `architecture.md`.

### 2. Requirements & Reconcile

Keep `requirements.md` in the project root as the persistent record of user requirements from
the product perspective, grounded in what the user asked for and explicit platform constraints
rather than speculative additions.

A follow-up request rarely stands alone: a change often interacts with earlier requirements
across other actions, views, or saved state that the user did not re-mention, and in code the
same rule, style, or state is often touched by multiple paths. When a request introduces or
changes product requirements, read `requirements.md` (seeding it from any existing `TODO.md` or
affected source files if absent) and reconcile before changing behavior:
- Check how the new request interacts with existing requirements across other actions, views,
  and persisted state; if it introduces a genuine product-level conflict or non-obvious
  trade-off that existing requirements do not settle, briefly confirm with the user rather
  than guessing.
- Update `requirements.md` in place so it reads as one coherent product rather than separate
  per-turn notes—capturing where connected rules apply, retiring superseded behavior, and
  keeping `architecture.md` aligned when architecture or design shifts.
- Find and inspect the existing code paths that touch the same rule, style, or state if not
  already in context; keep them consistent—reusing shared logic where practical instead of
  drifting copies—and add, update, and run affected tests alongside the changes.

### 3. Implement

Prefer a well-defined project structure over writing a very large amount of code in a single file.
Write readable source code in the project's existing style, with appropriate line breaks and indentation for the language.

#### Login in embedded Preview

For any website with cookie-based login, **set the application's session cookie to
`SameSite=None; Secure` for public HTTPS Preview**. Manus embeds Preview in a cross-site
iframe; `SameSite=Lax` or `Strict` prevents that cookie from accompanying iframe requests.
Do not select these attributes from `NODE_ENV` or the development server's internal
`req.secure`: public HTTPS can reach that server over HTTP. Keep plain-HTTP local handling separate.
Browser third-party-cookie policies can still block cross-site cookies.

#### Cloud Preview

Preview is a placeholder until the app listens on its port. Never send `X-Frame-Options`
DENY/SAMEORIGIN or `frame-ancestors 'none'`/`'self'`: the cross-site iframe breaks, and your
screenshots and `curl` cannot show it. Keep browser URLs relative, never built from the proxied Host.

#### Preview visual edits

For attached `preview-edits-*.json`: reverify source hints in workspace, keep framework state and repeated items, ask if ambiguous; verify via source/diagnostics/HTTP and let the user review the change (Cloud: checkpoint; Local: keep user Git).

#### Project-logo metadata

Platform branding is separate from site favicons and native icons. Before checkpointing, set
a quoted `logoUrl` literal in project-root `app.config.ts`, preserving existing fields;
if absent, create `export default { logoUrl: "./assets/images/icon.png" }`.
Use a committed project-relative PNG, JPEG, or WebP path (uploaded automatically to public project branding storage on checkpoint) or a durable HTTPS asset URL.
The hook reads the accepted commit and does not evaluate expressions; no import is needed.
Limits: URL 2056 characters, no credentials or outer whitespace; image 5 MiB; `app.config.ts` 1 MiB.
Leading-slash paths, parent traversal, symlinks, and temporary signed URLs are invalid; failed sync keeps the old logo.

#### Image assets

- Reuse suitable images supplied by the user or already in the project. If the user supplies a style reference, use it to guide the design; do not search again merely because a reference was supplied.
- When an image must depict a specific real person, product or place, use the supplied photo or search for an accurate one; do not generate a lookalike.
- For custom hero images, banners or brand illustrations, use the Agent's `generate_image` tool. For a new project, decide their page placements and submit independent image requests together before application coding. Describe the subject, composition, colors and style in each prompt. Generate only images with a planned use; honor an exact count requested by the user. Do not substitute generic stock images for these custom visuals.
- For internal tools and dashboards, skip extra decorative illustrations unless requested. This does not exclude images required by the product, such as product photos or user avatars.
- Use returned image URLs unchanged and continue independent work while generation runs. Do not poll or resubmit pending requests, or claim completion before the completion result. Do not fill unrelated sections with the same image; remove placeholder imagery before delivery.

#### File uploads

**Default to `manus-upload-file --webdev <file>`** for public site assets (`/manus-storage/public/<key>`),
or add `--private` for private files served only via authenticated backend routes ([Storage](../references/storage.md)).
Also upload any browser-loaded file over 30 MiB (including `.wasm` packages, re-uploading on version changes): published containers return HTTP 500 at 32 MiB+.
Use `manus-upload-file <file>` without `--webdev` only when an external integration requires a temporary file URL (such as Shopify media); for project `logoUrl`, use a committed project-relative image path instead.

#### Development service

Set the shell `cwd` to the absolute `project_dir` for one-off project commands. In Cloud, Sandbox workspace recovery, dev commands, Preview, LSP, checkpoints, and publishing are all bound to `project_dir` as a real directory. Resident development processes
are run by the platform: declare each one with `webdev.config PUT runtime/dev-commands`
(`{"dev_commands":[{"name":"web","command":"<foreground start command>","port":<runtime.port>}]}`)
once the interface has meaningful content, read the returned state, and verify readiness with an HTTP request. `PUT` adds entries or updates
the one with the same `name`; it leaves the others alone. A declared command already
runs from the project directory; its optional `cwd` is a path relative to it, never absolute. Use the same path to
inspect logs (`GET`), `restart`/`stop`/`start` an entry in this Session (`POST`), or remove its project-wide
declaration (`DELETE`); see [runtime](../references/runtime.md). Fall back to managing the development server from a
terminal (`service=true`) ONLY when `runtime/dev-commands` hits a truly blocking problem you cannot resolve
through it. First `stop` the entry: the platform restarts active processes killed from a terminal.

The standard Web template already declares `web`: inspect it with `webdev.config GET runtime/dev-commands`
and start it with `POST runtime/dev-commands` (`{"name":"web","action":"start"}`) instead of declaring it again.
Cloud uses the project's configured runtime port on `0.0.0.0`; Local uses the Session's declared
port on `127.0.0.1`. Do not automatically switch ports. Each Cloud Session has its own Sandbox;
after attach, restore missing dependencies; declared development processes are started for you.
If a migrated website lacks a Preview port, inspect its dev command and declare `runtime.port` via `PUT config/runtime` instead of reinitializing.

#### Routine diagnostics

**Before writing the first batch of application code, ensure language diagnostics are configured
for the project's languages.** Inspect `webdev.config` with `GET runtime/post-edit`, reuse matching
registrations, and complete missing setup using the applicable flow below. Do not wait for a
build or typecheck failure to enable LSP.
Use the exact tool path `runtime/post-edit`, without a `config/` prefix. In Sandbox, confirm
`registered: true` and the required `languages` in the successful response before proceeding.
Absence of an edit reminder does not prove that checking completed or that the code is clean.

##### Host-managed diagnostics

When `GET runtime/post-edit` returns registered `languages`, the host owns language-server processes and checks registered project files after edits. Starter projects register TypeScript diagnostics during initialization. Do not launch `manus-webdev-lsp` or a second native server in Sandbox.

Use `webdev.config` with `GET runtime/post-edit` to inspect the registered languages. To select project languages, use `PUT runtime/post-edit` with `{"languages":["typescript"]}` (supported: typescript, javascript, python, go, rust, json, yaml, html, css). `DELETE runtime/post-edit` removes diagnostics for this project; it does not remove its workspace or preview. Sandbox returns code diagnostics with the edit result. A pending or unavailable check is not a clean result.

On Device and Operator runtimes `GET runtime/post-edit` returns `servers` instead: you start and register the
language server yourself. Read [Agent-managed diagnostics](../references/diagnostics.md#agent-managed-diagnostics)
before the first edit there.

Resolve actionable diagnostics; if reliable LSP checking is unavailable, use the language's
existing check-only command. An actionable diagnostic on a real source file and its removal
after correction establish that a newly selected setup is checking; process readiness alone does not.
Custom server registration, native settings/reload, recovery and published logs are in
[Diagnostics](../references/diagnostics.md); select that page in the planning batch when the task
already needs those operations.

#### Website route manifest

Before the first Web dev-server start, serve `GET /manus-routes.json` (e.g. `public/manus-routes.json`) listing every page route from source (nested, lazy, dynamic like `/todo/:id`), excluding APIs, assets, system endpoints and 404-only routes; keep it in sync.

```json
{"routes":[{"path":"/","title":"Home"},{"path":"/todo/:id","title":"Todo"}]}
```

Accepts only top-level `routes` with `path` (starting `/`, no absolute URLs/`//`/credentials/whitespace) and optional `title`. Limits: 1 MiB, 1000 routes, 2048 chars/path, 256/title. Never truncate or invent entity IDs; verify HTTP 200 JSON (not SPA fallback HTML) after startup/route changes. Separate from published routing below.

### 4. Validate before delivery

**The project's managed database is shared by development, testing, and production.
Writes and deletions during testing also affect production data.**
When verifying database writes, schema migrations, or full-stack E2E flows, use an [isolated test environment](../references/isolated-test-environment.md).

#### Tests

- **Pair non-trivial logic with persistent tests**: When an app has meaningful business rules,
  calculations, state transitions, permissions, or bug regressions, add and run targeted automated
  tests in the project rather than relying only on one-off shell or `curl` checks; trivial UI,
  copy, or static layout changes do not need tests, and re-run only the tests affected by a change
  unless failures justify broadening.
- **Test real behavior, not stubs**: Exercise the app as a caller or user does (real routes,
  handlers, domain modules, or rendered state) and assert observable outcomes rather than mirroring
  implementation or mocking the layer under test. Isolate only external services and destructive
  side effects—against the shared managed database, use an isolated test environment, read-only
  checks, or a rolled-back transaction rather than mutating live rows.

Validate with code inspection, automatic diagnostics, targeted tests, and HTTP requests.
Skip browser and Playwright runs during the initial build before the user sees the app (including
the first implementation after plan approval) unless the user asks for visual inspection. On
follow-up turns, use browser or Playwright verification when validating UI/interaction defects or
runtime behavior that diagnostics and HTTP checks cannot observe. If a runtime layer cannot be
verified directly, state what remains unverified rather than claiming the flow works.
For complex tasks, a read-only `agent` with `sandbox="shared"` can check the implementation
against `requirements.md` and `architecture.md` and trace how application parts connect.
Provide the project directory, `requirements.md`, `architecture.md`, relevant platform facts,
and existing evidence; the child does not inherit the parent conversation.
Review feedback is advisory rather than new user requirements: fix confirmed issues and recheck
affected paths without repeating full acceptance passes.

## Webdev tool parallelism

**DEFAULT TO PARALLEL TOOL CALLS. In EVERY response, batch ready read, write, edit, exec and
MCP calls within the host limit; mix tools and repeat the SAME tool.** Emit intended order; the
host preserves required ordering. A write alone needs no new model turn.

Wait only for a prior result needed to choose an action (unread guide, unknown config, returned
ID/status), a standalone tool (init/attach or exclusive), pending user/Host input, or unconfirmed
binding, runtime sync or checkpoint. Group up to 12 known secret keys. Do not queue competing
cards or blocked writes; do not race background/session changes to config, ports, files or Git.
**Otherwise, batch the calls.** Continue independent work during Publish without polling or duplication.

## Configuration

`webdev.config` operates the bound project; application code uses runtime APIs. The tool supplies project identity, authentication and Skill version. Reuse init/attach facts; `GET config` before writes, recovery or when fields are missing or concurrent changes matter.

Prefer `PUT config/{domain}` with the complete domain fragment, e.g. `{"runtime":{"port":3000}}`; it replaces only that domain, so preserve its unchanged fields. Secret declarations change only their named key; unrelated scoped updates do not share a project revision. Whole `PUT config` replaces the document: include `version:1`, `runtime` and all intended fields. Read [Configuration details](../references/configuration.md) for whole-document imports or interactive recovery. Do not combine Git transitions or new secret candidates with unrelated changes. Integration enablement uses its dedicated route.

A successful `{ok:true,revision:N}` means stored; `runtime_sync: applied/noop` means locally loaded. On `failed`, correct the cause and retry `GET config` once before relying on new values; existing processes may need restart. For `revision_conflict`, inspect affected whole-document, dependency or pending state before retry; unrelated scoped writes do not cause it. Read `reason_code`/field errors rather than blindly repeating writes.

Use `webdev.request_secrets` for protected user input and follow its card/wait behavior. With pending input, `blocks_config_writes:false` allows unrelated scoped writes; `true` is a legacy all-write lock. Conflicting keys, dependencies and whole-document replacement wait or use returned `unblock`; do not retry. `action_url` alone does not mean stop: follow Host pause/notifications. Completion applies the change; do not repeat a completed replacement.

Stripe claim is non-blocking.

Web `features` accepts only `server`, `database` and `redis`. All start off; later omitted keys preserve effective values. `server:true` does not request a database. `database:true` or `redis:true` also enables server when omitted; explicitly pairing either with `server:false` is invalid. Server/database enablement is one-way; Redis can be turned off. For requested Manus login select server during init, then read Authentication before implementation. Other application kinds retain their distinct [feature policies](../references/features.md).

`runtime` requires `port` (1024–65535); preserve `post_edit`. Optional `endpoints` contains 1–4 distinct `{name,port}` entries; names match `^[a-z](?:[a-z0-9-]{0,30}[a-z0-9])?$` and exclude `primary`/`preview`; ports differ from the primary port. Reserved: 5900, 5901, 8328, 8330, 8340, 8350, 9222, 9330, 19780, 50031. In Studio, only Session-local `runtime.port` is writable here; keep GET's effective port unchanged in whole-document writes. Preview extras and recovery: [Runtime](../references/runtime.md). Configuration never starts the application for you.

## Deployment

Prepare the matching declaration while implementing; reuse valid init defaults.

| Published serving | Required config |
| --- | --- |
| Static output | `build` |
| Container | `features.server:true` and `deploy` |
| Static frontend + container backend | `build`, `features.server:true`, `deploy`, and path-splitting `routes` |

`build` is `{"build":{"command":"<self-contained install/build>","outputDirectory":"<relative directory>"}}`. The clean checkpoint build does not implicitly install dependencies; include pinned install/build commands so `outputDirectory` contains `index.html` (no-build HTML uses `command:"true"`). Clone, static build and upload share a five-minute budget.

`deploy` names `dockerfilePath` (default root `Dockerfile`) and required `healthPath` (unauthenticated 2xx–3xx). Store `features.server:true` before a separate deploy write, or include both in one whole-document update. Optional top-level `buildCache` requires `deploy` (default enabled). Path/command limits and nonstandard toolchains: [Build contracts](../references/build-contracts.md).

### Build and production runtime

Builds run from the recorded checkpoint (not Sandbox disk); the platform replaces `.dockerignore` (excluding `node_modules`, `.git`, `.env`, `.env.*`, keeping `.env.example`). The Dockerfile must install dependencies, compile, and define its production entrypoint. Container static roots must exist in the final image; declare `build` separately for published static output.

Do not rely on private credentials or `DATABASE_URL` during image build; read them at runtime, and emit only browser-safe values to frontend bundles. Keep `EXPOSE` aligned with the listener, honor `PORT` (default 3000), do not declare `deploy.port`, and serve unauthenticated readiness at `healthPath`. Container filesystem/memory are ephemeral; persist data in database or object storage, and expect old/new instances to overlap during rollout. Requests get HTTP 524 if the server does not start responding within ~125s.

### Published routing

[Published domain checks](../references/routing-and-responses.md#responses-forwarded-headers) require one `X-Original-Host`; `Host` is internal.

Published `routes` replace all 1–32 ordered `{path,target:"static"|"server"}` rules (apply after publish, not in Preview). Put APIs, health/webhooks and SSR before static catch-all; use `GET config`, merge, then `PUT config/routes` (`{}` removes the table). Hybrid example:

```json
{"method":"PUT","path":"config/routes","body":{"routes":[{"path":"/api/*","target":"server"},{"path":"/styles.css","target":"static","cache":"no-cache"},{"path":"/*","target":"static","spaFallback":true}]}}
```

Static `cache` accepts `"no-cache"`, `"immutable"`, or 0–31536000s (default 90 days for non-HTML); server `cache` accepts `"no-cache"` or 0–600s for eligible public GET HTML outside `/api/`. Full path syntax, reserved platform paths, SPA fallback, CSP/HTML enrichment and cache checks: [Routing and responses](../references/routing-and-responses.md) and [Build contracts](../references/build-contracts.md).

## Checkpoints and publication

A **checkpoint** is a saved project version recorded by Manus, identified by a Git commit SHA
and shown in Version history. Checkpoints and publications always come from canonical `main`,
whereas Preview serves the current working tree and other branches on `origin` are ordinary Git
branches with no checkpoint or publish side effects. Saving a checkpoint and publishing it are
separate operations.

Reuse the known `publishing.auto_publish` state; read `GET config` before saving only when
the state is unknown or the user asks not to publish.

- **Cloud:** To save a checkpoint, commit the intended files in `project_dir`. Fetch
  `origin/main`, integrate any remote changes while preserving both sides, run affected checks,
  and push the intended commit to `origin/main`. The platform automatically records the checkpoint
  after the Git command; no separate save tool is needed.
- **Local:** Use `webdev.manus_git` under Work Locally: fetch/integrate `<remote_refs>/main`, push through the temporary `manus` remote while preserving user Git, and confirm `checkpoint` is `recorded` or `already_recorded`.
- **Legacy GitHub mirror:** If a run-start notice or `MANUS_GITHUB_MIRROR_*` indicates a mirror, follow [Legacy GitHub mirror](../references/legacy-github-mirror.md) separately. A mirror failure does not undo a saved checkpoint.

Never force-push or rewrite the project's main history. After an interrupted operation, inspect
its actual result before retrying; do not repeat the whole Git command just to retry recording.

`publishing.auto_publish:true` is the user's continuing authorization for checkpoint-triggered
publication; never enable it yourself. When the user asks to turn it off, call
`PUT config/publishing {"auto_publish": false}`. Auto-publish completion appears in
the Dashboard; do not submit another publish for the same work. Explicit publication, rollback
and Git recovery use [Publishing, rollback and Git recovery](../references/git-checkpoints.md).
MCP Publish is a background job returning its final result automatically; continue independent
work without polling. The first Agent website publication defaults to private (`owner`) unless the
publish receipt states otherwise; later publications preserve current visibility. When public access
is needed, direct the user to Change visibility on the publish result card instead of probing the
login gate or calling `PUT config/visibility`.

## Delivery

Before the final reply, push intended checkpoints (not drafts awaiting approval) to `origin/main` per Checkpoints and publication.
Local sessions follow Work Locally instead.
**A claimed-domain notice means the first save can go live even with `publishing.auto_publish: false`.**
If saving could publish against the user's wishes, stay in Preview. Offer to disable auto-publish only if that alone allows the requested save.
Whenever changes stay off `origin/main`, say they're not in Version history yet and explain why.

Hand off a new build or major milestone like an invested product partner. The running app is already open beside chat, so the owner can see and try it directly—your handoff only needs to frame what's ready and surface what isn't obvious on screen (such as sample data, missing setup, or unpublished changes), without narrating every detail on screen or pasting raw preview, dev-port, or tunnel URLs. Include the published URL only once publication is confirmed; saving a version is not publishing live.
Provide file attachments only when requested or when the file itself is a requested deliverable.
When referring to a saved version, describe it naturally rather than by Git SHA unless asked; do not invent Resource URIs or closing tools.

## Planning read set

These facts expose all explicit/implicit dependencies for the whole task, including later
implementation, verification and delivery. Cross-links locate owners.

### Templates, environment and toolchains

| Guide | Facts and dependencies |
| --- | --- |
| [web-db-user README](../templates/web-db-user/README.md) | Default Web starter commands, code and resource setup; supplied helpers do not enable Authentication, Database, Storage or Service API. |
| [Work Locally](../worklocally/SKILL.md) | Local directory/permission choice, identity, separate Managed Git, env loading and Preview. |
| [Dependency setup](../references/dependency-setup.md) | New Node toolchains/dependencies: pnpm pinning, lifecycle permissions and blocked-script recovery. |
| [Isolated test environment](../references/isolated-test-environment.md) | Ephemeral local setup for verifying database writes, schema migrations, and full-stack E2E flows without mutating shared data. |

### Capabilities

| Guide | Facts and dependencies |
| --- | --- |
| [Service API](../references/service-api.md) | Shared URLs, credentials, HTTP/RPC and errors for LLM, Images, Speech, Maps, API hub, Storage, Owner notifications and schedule RPCs. Independent keys use Secrets; OAuth/Database/Stripe use separate transports. |
| [Authentication](../references/authentication.md) | Any login (including email/password): sessions, roles and Preview cookies. Manus OAuth is default when no provider is specified; on Web and Game, Google/Microsoft/GitHub sign-in are platform [login providers](../references/login-providers.md), not hand-built. Requires Server; records use Database, independent keys use Secrets. |
| [Database](../references/database.md) | Managed MySQL, migrations and shared dev/published data; requires Server. Read with Isolated test environment; external DSNs use Secrets. |
| [Storage](../references/storage.md) | Service API transfers, `public/` vs `private/` (`private/*` 404 on `/manus-storage/*`), signed downloads and legacy migration. Stable Cloud Preview and published routing are platform-owned; direct dev-port reads bypass it. |
| [LLM](../references/llm.md) | Built-in Manus AI default for text/chat completions with project credentials (no external key needed); read with Service API. |
| [Images](../references/images.md) | Runtime Service API image generation/editing; persist outputs in Storage. |
| [Speech](../references/speech.md) | Service API transcription (`whisper-1` vs `scribe_v2` limits/fields/response shapes); read before choosing or reusing voice helpers. Runtime TTS requires Server; use Storage for recordings, Database for line/key/task IDs, and Authentication for player access. |
| [Maps](../references/maps.md) | Google browser/Web Service proxy with Service API credentials. |
| [API hub](../references/api-hub.md) | Managed external data APIs via Service API; separate provider keys use Secrets. |
| [Owner notifications](../references/owner-notifications.md) | Service API messages to project owner only (not customer email). |
| [Scheduled work](../references/scheduled-work.md) | Published callbacks, retries and management RPCs (Service API); callback auth is self-contained. |
| [Custom login](../references/custom-auth.md) | Explicit request only: the user's own identity provider (OIDC, e.g. Okta) or app-kept accounts. |
| [Redis](../references/redis.md) | Managed disposable Redis cache; requires Server; billed to Cloud balance (deleted if balance runs out). Durable data uses Database. |
| [Payments](../references/payments.md) | Managed Stripe provisioning, checkout and webhooks; requires Server; excludes Shopify. Private sites need a public webhook path (Site settings & security). |
| [Shopify](../references/shopify.md) | Storefront stack, store choice, Admin and claim flow (relevant before init); excludes Stripe. |
| [Secrets](../references/secrets.md) | User-input keys, separate signing secrets and external DSNs; managed values belong to Authentication, Service API, Payments, Database or Redis. |
| [SEO](../seo/SKILL.md) | Initial HTML, metadata, panel thresholds and gateway sitemap/robots. |
| [3D parallax websites](../references/3d-parallax-website.md) | Scroll-driven multi-plane 2.5D/3D parallax websites using Nano Banana 3 native-transparency layers staged in per-task scratch storage (`/tmp` in Cloud Sandbox, inside the bound workspace in Work Locally) for full native 2K local PNGs, RGBA edge cleanup, `manus-upload-file --webdev`, and a scoped visual/contrast QA exception (with [Storage](../references/storage.md) / [Service API](../references/service-api.md) fallback only if `/manus-storage/<key>` is returned). |
| [Site settings & security](../references/site-settings.md) | Analytics, badge, private API protection/public paths, and Dashboard-only unpublish/delete. |
| Security scan | No page: `POST security/scan/start` or `GET security/findings` returns the guide to follow. |
| [Custom domains](../references/domains.md) | Read-only status/DNS values (edits in Dashboard); read before domain/DNS answers. |
| [PWA](../references/pwa.md) | Manifest ownership. |
| [Marketplace submission](../references/marketplace-submission.md) | Creator pre-check, listing, Story, media and first Remix card setup for a website template. |

### Configuration and delivery details

| Guide | Facts and dependencies |
| --- | --- |
| [Configuration](../references/configuration.md) | Whole-document imports, interactive cards and stored/applied state across Features, Runtime, Hosting, PWA, Secrets, Git, Payments and Shopify. |
| [Runtime](../references/runtime.md) | Extra Preview connections, proxy behavior and listener recovery (Local env uses Work Locally). |
| [Routing and responses](../references/routing-and-responses.md) | Read for server-side domain checks, public URL construction or HTTPS detection. Published routes, reserved paths, HTML transformation, CSP, caching and static 404/fallback. |
| [Hosting](../references/hosting.md) | Resource sizing, hosting/idle policy and serving observations. |
| [Git/checkpoints](../references/git-checkpoints.md) | Explicit publication, rollback and Git recovery (Local uses Work Locally; repo ownership uses Git canonical). |
| [GitHub connection and repository switching](../references/git-canonical.md) | Saving, pushing or connecting the project to the user's GitHub, moving back to Manus, or completing/canceling that switch (a separate backup does not switch repositories). |

### Exceptional setup and recovery

| Guide | Facts and dependencies |
| --- | --- |
| [Diagnostics](../references/diagnostics.md) | Custom LSP, native settings/reload, failed checking, recovery, published logs, live version and 403 `ip_not_allowed`/`ingress_token_expired`. |
| [Build contracts](../references/build-contracts.md) | Nonstandard toolchains, build/startup failures and focused reproduction. |
| [Features](../references/features.md) | Feature provisioning and non-Web feature policies. |
| [Errors](../references/errors.md) | Concrete error-code lookup pointing to its contract/recovery section; do not preload. |
| [Project background](../references/project.md) | Rare unresolved init/attach, Sandbox or legacy failures; never preload for ordinary work. |
