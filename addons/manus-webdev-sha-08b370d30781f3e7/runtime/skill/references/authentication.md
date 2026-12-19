# Default login and project access

When adding login, sign-up, user accounts, or authentication without a specified provider, use Manus OAuth by default. The user does not need to mention Manus. On Web and Game projects, Google, Microsoft and GitHub sign-in are [platform login providers](login-providers.md): when the user asks for one, enable it instead of hand-rolling OAuth or asking the user for credentials. The platform provides no password login; do not build one or choose another provider unless the user explicitly requests it, and then, on Web, follow [custom login](custom-auth.md). Preserve an existing application's authentication unless the user requests a change.

Application login is separate from project visibility. Manus OAuth requires `features.server: true`, without a separate auth feature key; the declaration schema is in [features](features.md). Credentials for a provider the platform does not offer use [secrets](secrets.md).

## "Who can open this URL" is not your login

Project visibility is a platform access setting, not application configuration. On the published site, the platform checks non-public access after Manus authentication, before a page request reaches the application. `/api/*` requests can reach the application without that check, so an API that returns or changes private data must authenticate and authorize the caller itself. `owner` visibility admits the owner, the project's session collaborators, and invited users, subject to team policy. `team` additionally admits current accepted members of the owner's team permitted by team policy. Legacy `team_only` admits only the owner and those team members; invitations and session collaboration do not widen that audience. Effective public visibility has no such platform access gate. When a visitor completes the gateway's Manus sign-in callback (`/manus-oauth/callback`) for non-public access, the published gateway sets both its own `app_session_id` and `webdev_app_session` with the project JWT, so applications following the Manus session contract recognize the signed-in visitor without a second prompt. The gateway does not reissue `webdev_app_session` on later requests, so visitors who already hold an earlier gateway session or who logged out inside the application remain logged out of the application until they use its normal login; applications using custom authentication still manage their own session.

## Manus account login: the wire contract

The following values are platform-provided for application authentication.
Managed Cloud development injects them into the application environment; the published deployment receives them too. [Local](../worklocally/SKILL.md) owns Local Host loading. The internal config tool's `GET env` shows redacted names, not usable values.

| Value | Meaning |
| --- | --- |
| `MANUS_PROJECT_ID` | OAuth client ID; public |
| `MANUS_OAUTH_PORTAL_URL` | Browser authorization base; public |
| `MANUS_OAUTH_API_URL` | Token exchange and identity API base |

The browser authorization endpoint is `$MANUS_OAUTH_PORTAL_URL/app-auth` with query fields `appId`, `redirectUri` (absolute callback URL), `state` (base64-encoded JSON containing `redirectUri` and `nonce`), and `responseType=code`.

Token exchange is server-side HTTP POST, JSON:

```text
$MANUS_OAUTH_API_URL/webdev.v1.WebDevAuthPublicService/ExchangeToken
{"clientId":"<MANUS_PROJECT_ID>","grantType":"authorization_code","code":"...","redirectUri":"..."}
```

Successful exchange returns the following camelCase JSON fields:

| Field | Meaning |
| --- | --- |
| `accessToken` | Access token supplied to the subsequent identity lookup |
| `tokenType` | `Bearer` |
| `expiresIn` | Lifetime value in seconds; the current service returns `2147483647` and stores no time-based expiry |
| `refreshToken` | Optional in the response schema; the current exchange supplies one |
| `scope` | The scope stored with the authorization code |
| `idToken` | Current service's opaque ID-token value, not a signed OIDC JWT |

The current exchange implementation accepts only `grantType: "authorization_code"`. A `refreshToken` field does not imply a supported refresh-token grant on this endpoint.

Identity lookup is HTTP POST, JSON:

```text
$MANUS_OAUTH_API_URL/webdev.v1.WebDevAuthPublicService/GetUserInfo
{"accessToken":"..."}
→ {openId, name, email, emailVerified, loginProvider, platforms, teamRole?}
```

The callback is the application's actual frontend URL. Its acceptance is governed by the platform redirect policy; a loopback URL is not automatically permitted. The browser-visible frontend origin can differ from the server's internal host. The platform OAuth exchange does not create an application's own login implementation or session handling.

## Reserved names the platform occupies

`app_session_id` is a platform-owned cookie. On non-public projects the gateway verifies it with the project's signing secret; an application cookie using that name can be rejected by the gateway before application code runs.

The [platform environment contract](service-api.md#platform-owned-compatibility-names) owns
signing-secret names and publication-only compatibility aliases. Use that contract when
choosing environment names for an application's separate session implementation.

The [routing contract](routing-and-responses.md#published-routes) owns reserved path prefixes and interception. Platform OAuth endpoints include `/manus-oauth/callback` and `/manus-oauth/logout`. The storage namespace is owned by [assets and storage](storage.md#stable-asset-addresses), not an application OAuth callback namespace.

## Preview and application sessions

For Web applications using Manus account login, preserve the exact application session cookie name `webdev_app_session` to remain compatible with Preview auto-login and published non-public gateway sign-in. This applies to the default starter and `template: "flexible"`, regardless of framework or backend language. Both Preview and the published gateway supply this fixed cookie name; neither discovers a renamed cookie or reads the application's `COOKIE_NAME` variable. Use the same name when setting the normal OAuth session cookie, reading authenticated requests, and clearing the session on logout.

For adopted legacy Webdev projects, Preview also supplies `app_session_id` with the same project
session for existing application code. Preserve their working login implementation instead of
renaming the cookie solely because management changed.

The cookie name alone is insufficient: validate the project JWT using `MANUS_JWT_SECRET` and HS256, check expiry and that `appId` matches `MANUS_PROJECT_ID`, and resolve the authenticated `openId` through the application's user and permission logic. Because gateway-issued sessions bypass `/api/oauth/callback`, sync first-time users via `POST $MANUS_OAUTH_API_URL/webdev.v1.WebDevAuthPublicService/GetUserInfoWithJwt` (`{"jwtToken":"...","projectId":"<MANUS_PROJECT_ID>"}`), and enforce any allowlist or admission checks in session authentication or protected procedures rather than only in `/api/oauth/callback`. Preserve the starter's validation when adapting it to another stack. Preview auto-login requires support from the Preview host; if no valid session is supplied, keep normal login and the logged-out state. On a published non-public site, logging out inside the application clears `webdev_app_session` while keeping the gateway's `app_session_id` access session; an application that replaces this session with its own account system uses its own cookie name instead of overwriting `webdev_app_session`, while an external identity provider joined to this session keeps the name and format ([custom login](custom-auth.md)).

`GetUserInfoWithJwt` returns `{openId, name, email, platforms, teamRole?, teamRoleTtlSeconds?, taskUid?}`; `taskUid` is cron-only. Both user-info APIs supply the same optional `teamRole` contract, while `GetUserInfoWithJwt` also supplies the optional server-configured refresh interval `teamRoleTtlSeconds` (default 300s, clamped to 60–3600s). Normalize a missing, empty or null role to `null`. Cron identities always have `teamRole=null` and must not receive human team permissions.

Cloud Preview forwards the application's `Authorization` and `Cookie` headers to the development
server. An application may use its own Bearer token through Preview; forwarding a header does not
authenticate a user or grant a role. Browser cookie delivery still follows the rules below.

Cloud Dashboard embeds the application's public Preview in a cross-site iframe. The public connection is HTTPS even when the development server receives HTTP internally. Browser cookies marked `SameSite=Lax` or `SameSite=Strict` are not sent on that cross-site iframe request. `SameSite=None; Secure` makes a cookie eligible for that context, but browser third-party-cookie restrictions can still block it.

For application-owned login, do not choose `Secure`/`SameSite` from the internal `req.secure` value
or `NODE_ENV`: the HTTPS Preview may reach the app over HTTP while running in development mode.

Partitioned cookies have separate storage contexts for the embedded Preview and a standalone tab. Login in one context therefore does not establish a session in the other. The internal request scheme alone does not describe the browser's HTTPS cookie context. [Runtime](runtime.md) owns the platform proxy and embedding-header contract.

## Team roles and application authorization

`teamRole` describes the authenticated account's current accepted membership in the project creator's team: `owner` (team owner), `admin`, or `member`. It is not project ownership or the default starter's `users.role` (`user`/`admin`), which is the application's independent site role. A team member who creates a site can have `teamRole=member` and a site-admin role. The platform currently maps free-tier/guest team members (`free_tier_member`) to `member`; do not invent a separate guest grant or infer paid membership. Treat an unknown nonempty role as no more than `member`, never as owner/admin.

Membership is scoped to the actual login identity, not its related personal account: a personal account on a team site, an outside-team account, or any account on a personal project has no team role. For team-only application features, prompt a member using personal identity to switch to their team account and log in again. If the project creator leaves the team without transferring the project, no visitor receives a team role for that project. Restored membership, account/team switching, and a previously null role require a new OAuth login to recover team permissions; null users are not periodically refreshed.

Use only backend user-info responses for team authorization. Persist the role in the application's nullable user field on OAuth login and first JWT sync, after checking the returned identity matches the validated session. Frontend copies (including local/session storage and `auth.me`) are for display only: enforce team permissions in backend protected procedures. Never accept a client-supplied role or embed it into the long-lived session JWT/cookie. A nonempty team role is not itself permission to access every team asset; apply the application's resource and permission checks too.

For default starters, flexible applications, other backend stacks, and adapted legacy sites that use team permissions, persist `teamRole` in a single nullable `varchar(64)` column (never an `ENUM`) and revalidate existing nonempty roles through `GetUserInfoWithJwt` during authenticated requests using the server-supplied `teamRoleTtlSeconds` (default 5 minutes, clamped to 60–3600 seconds; first cycle after fresh OAuth login uses the current or default TTL until the first `GetUserInfoWithJwt` refresh). Do not add background polling or periodic calls for null roles. Keep bounded per-process freshness evidence and same-user single-flight work (the default starter caps entries and in-flight users at 10,000); all waiting requests must use the refreshed result, and old refresh writes must not overwrite a newer OAuth login. When a refresh confirms the canonical role is unchanged, skip the database write and update only local freshness so multi-instance deployments do not amplify writes or trigger unnecessary upstream lookups; write to the database only when the role changes or explicit 401 clears it (using a conditional update on `(openId, expected teamRole)`), and insert first-time JWT sync users only when absent so a concurrent OAuth login is never overwritten. Invalidate prior freshness evidence before persisting a definitive role change or 401 so a write failure cannot restore old team permissions. Log only whitelisted status or error codes on auth/database failures — never tokens, request config, SQL parameters, or emails — and never hold database transactions or locks across upstream HTTP calls.

An invalid local JWT/project binding or failed first-time sync still rejects authentication. For an existing locally validated session, an explicit upstream 401 only clears the persisted team role and continues ordinary application login, without granting team permissions. On 5xx, timeout or transport failure, retry no sooner than 30 seconds and use a cached role only up to `max(30 minutes, 2 * ttl)` from the last successful server validation; failures never advance that time. Beyond that window, or after cold start/cache eviction with no success evidence, return `teamRole=null` for this request without persisting that outage downgrade. Repeated failures must not produce a retry storm or retain privileges indefinitely. Preserve the site's independent admission checks and site-role policy.

The backend user-info contract must be deployed before Addon starter/Skill consumers. Missing roles from an older backend normalize to null; deploying the new backend afterward does not automatically recover those users, so log in again. New starter bytes apply only to new projects; existing sites retain their code and schema unless explicitly adapted with a reviewed additive migration (`ALTER TABLE users ADD COLUMN teamRole varchar(64) NULL;`).

## Authentication implementation

For a new application using Manus OAuth, declare its server capability at creation, before implementing login. Implement application sessions and permissions around the returned identity. Credentials for an explicitly requested provider the platform does not offer use the protected-secret declaration path.

Bind OAuth `state` to the initiating browser using a single-use nonce in a short-lived cookie. On callback, verify that state/nonce binding before exchanging the code and fail closed on mismatch. After login, redirect only to a fixed in-application path, never to an arbitrary URL supplied in the request. Preserve the actual frontend callback origin and the platform's redirect-acceptance rules.

Use real login and validated application sessions in Cloud Preview, Manus Studio and the published site. Show logged-out state until it succeeds; do not invent a Preview user, bypass authentication under `NODE_ENV`/another development switch, or defer real login until publishing. If cookies, callback policy or authorization prevent the flow, keep the real implementation and report the specific observed failure.
