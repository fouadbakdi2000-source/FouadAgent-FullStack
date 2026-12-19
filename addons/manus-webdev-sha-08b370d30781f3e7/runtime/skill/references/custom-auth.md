# Custom login on Web: an own identity provider or own accounts

Google, Microsoft and GitHub sign-in are [platform login providers](login-providers.md), also under the user's own OAuth app. This page covers the two requests outside them, on Web projects, whose sessions are browser cookies; Mobile native sign-in is not covered. Do either only when the user explicitly asks.

- Sign-in through the user's own identity provider (Okta, Auth0, Keycloak, one Microsoft Entra tenant, any OIDC issuer): a small addition, and most of this page.
- Accounts the application keeps itself (email/password, magic link, 2FA): a replacement of the application's login, in the last section.

## Adding an identity provider

The application already has users, a session and a login callback. The provider only supplies one more kind of identity, so the change is small and additive: an OIDC client library, a start route, a callback route and a button. Everything after the callback stays as it is: the session cookie, how requests are authenticated, roles, sign-out, the database schema and the existing sign-in methods.

Write the callback as a copy of the existing login callback with one step replaced. Where the existing one exchanges the code with the platform for an `openId`, this one lets the library exchange the code with the provider and derives the `openId` from the validated ID token.

1. Library: `openid-client` for TypeScript and JavaScript; Authlib for Python; `coreos/go-oidc` with `golang.org/x/oauth2` for Go; Spring Security OAuth2 Client for Java and Kotlin; ASP.NET Core's OpenID Connect handler for C#; `omniauth_openid_connect` for Ruby; `openidconnect` for Rust. Read its current documentation and let it do the protocol: discovery from the issuer URL, the authorization code flow with PKCE, and `state`, `nonce` and the PKCE verifier bound to the browser in one short-lived cookie, as the existing flow keeps its state. Prefer OIDC when the provider also offers SAML.
2. Identity: `openId` is a short fixed prefix plus a lowercase hex hash of the ID token's `iss` and `sub`, cut so the whole value fits the application's `openId` column; never the email. It cannot collide with a platform `openId`, so nothing else has to guard against one.
3. Finish as the existing callback does: create or update the user, issue the same session, redirect. In an application on the Manus session contract that session is the `webdev_app_session` project JWT of [authentication](authentication.md#preview-and-application-sessions); it is one session with one more source of `openId`, not a second session beside it. For a workforce provider make it last hours: a person disabled at the provider keeps access until it expires.
4. Collect the issuer URL, client ID and client secret as [secrets](secrets.md), never in chat or code.

In the `web-db-user` starter the two routes go beside `server/_core/oauth.ts`. End the new callback the way that file's `/api/oauth/callback` ends: call `finishLogin(req, res, user, sessionMs)` where the file exports it, otherwise make the same closing calls that handler makes, which store the user, issue the session cookie and redirect. Storing the user is required: the platform cannot resolve these users, so `sdk.authenticateRequest` rejects a session whose user is missing from the table. The `openId` column holds 64 characters, which a full SHA-256 hex digest already fills, so cut the hash to leave room for the prefix. The same file derives the browser-visible origin, and the button navigates to the start route.

## What differs on this platform

- Callback URLs use the browser-visible origin, not the internal host the server sees ([authentication](authentication.md#authentication-implementation)). The stable Preview origin, the published origin and every custom domain are different origins: give the user the callback URL for each to register at the provider.
- `preview_origin` in `GET config` is the Preview origin; `GET infra/domains` lists the custom domains.
- The site must be public for people without a Manus account to reach the sign-in: on any other visibility the gateway admits only Manus users it allows, before a page loads. A public site serves its pages and scripts to anyone, so protect the data in the API, and say so to the user of an internal application.
- Provider pages refuse to render in a frame and the embedded Preview has its own cookie storage: exercise the sign-in in a standalone tab. Preview auto-login still signs the builder in with their Manus identity, in the Preview only.
- To make the provider the only way in, remove the application's Manus login routes. A missing button is not enough: the callback route still signs in any Manus account.
- The platform is outside this sign-in. It stores nothing about these users: there is no consent page and no `DeleteUser`, and Dashboard Settings -> Authentication neither lists nor controls the method.

## Replacing login with the application's own accounts

This is a different and much larger change. Use Better Auth for TypeScript and JavaScript, or the framework's own account system in another stack; read its current documentation and never hand-write password handling. Better Auth owns users and sessions, with its own tables and cookie, so it replaces the application's Manus login instead of joining it. An application already on Better Auth adds an identity provider with its generic OAuth plugin and the discovery URL, not with the section above.

- Set `baseURL: { allowedHosts: [...] }` with the Preview, published and custom-domain hosts, `advanced.trustedProxyHeaders: true` because the platform proxies every request, and `advanced.defaultCookieAttributes` to `sameSite: "none"`, `secure: true`.
- Do not write its session into `webdev_app_session`. Preview auto-login no longer applies, and the builder signs in like any user.
- Scheduled callbacks keep the platform credential of [scheduled work](scheduled-work.md); do not put them behind the new session.
- The platform sends no mail to an application's users. Email verification and password reset need a mail provider key from the user, as a secret; without one, offer only methods that need no mail.
- The public-site, callback-origin and standalone-tab points above apply here too.
