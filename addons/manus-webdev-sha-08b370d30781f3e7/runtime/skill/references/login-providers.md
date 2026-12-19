# Platform login providers (Web and Game)

Google, Microsoft and GitHub sign-in are platform providers next to `manus`, enabled per project. The platform owns their OAuth apps: do not hand-build OAuth for them or request credentials. Any other identity provider (Okta, Auth0, one company's Entra tenant) is not a platform provider, but a Web application can add it: follow [custom login](custom-auth.md) rather than answering that it is unsupported. The callback, `ExchangeToken`, `GetUserInfo` and session rules are shared with Manus login and are in [authentication](authentication.md).

## Enabling

- Manus sign-in is the default and stays on. Enable another provider only when the user asks for that provider, and keep `manus` in the set unless the user asks to remove it.
- `GET authentication/login-providers` reads the enabled set. `PUT authentication/login-providers` with `{"providers":["manus","google"]}` replaces it: send the full set, at least one. Only this call changes the set. Dashboard Settings -> Authentication shows it and sends the user here to change it, so change the set and the application's sign-in buttons in the same turn.
- 403 `requires_membership`: adding a provider other than `manus`, turning `manus` off, or an own OAuth app needs a paid plan for the site's owner. Say so to the user and do not build that sign-in another way to get around it. Removing an enabled provider needs no plan.
- `unavailable: true` in the response: this environment has no platform login providers. Tell the user and let them decide whether to build sign-in another way.
- Providers other than `manus` work only while the site is public. On any other visibility the platform refuses them with HTTP 403 whatever is enabled, and honors the setting again once the site is public.
- `manusOnly: true` in the response reports that state, which also stops these sign-ins in the Preview. Read it again after publishing. When it is true do not change code or call `PUT config/visibility`: direct the user to Change visibility on the publish result card.

## Sign-in flow

- On Game, `login()` opens the platform sign-in page, which lists the enabled providers; add no buttons or server routes.
- The application draws its own buttons, with Continue with Manus first while `manus` is enabled. A Google, Microsoft or GitHub button navigates to a route on the application's server. That route binds `state` to the browser as in [Authentication implementation](authentication.md#authentication-implementation), calls `StartProviderLogin` and redirects to the returned `redirectUrl`, the provider's page; no platform page is shown. Build `redirectUri` from the browser-visible origin, not from a request parameter.
- Provider pages refuse to render in a frame, which the embedded Preview is, and a tab opened from that frame cannot reach the Preview. In a frame, neither navigate to them nor open a tab: show a message asking the user to open the Preview in a new tab and sign in there, as `startLogin(provider)` does where the application has it. When delivering an application with one of these providers enabled, tell the user this, and that the published site needs to be public. The platform page in the Preview signs in as the builder's Manus identity instead of listing providers.
- The visitor returns to `redirectUri?code=...&state=...`, handled like any callback. A sign-in the provider did not complete, cancelled or refused, returns `redirectUri?error=access_denied&state=...`; a failure after the provider approved it returns `error=server_error`. Show either in the application's UI.
- `app-auth` with `provider=manus` opens Manus sign-in. Without `provider` it opens the platform sign-in page, which lists the enabled providers; an application that uses only that page needs no code change.
- First sign-in consent: the first time a person uses Google, Microsoft or GitHub with this application, the platform shows one page between the provider and the callback. It names the application as run by a third party and asks the person to allow sharing their name and email with it. Cancelling returns `error=access_denied`. It appears once per person and provider, never for `manus`. The application cannot remove or restyle it; do not promise a flow without it.

## Users

- Identify users by `openId`, which is specific to the project and provider. Different providers give separate accounts even for the same verified email. Do not merge accounts by email.
- Never grant a role or access because of `email`. `name`, `email` and `emailVerified` are what the provider reported at the latest sign-in, from both `GetUserInfo` and `GetUserInfoWithJwt`. `email` can be empty: GitHub reports only a verified primary address. Treat `emailVerified: false`, which is how Microsoft's sign-in name arrives, as unconfirmed; the field is absent for `manus`. A GitHub account without a display name has its username as `name`.
- `loginProvider` names the provider used. `platforms` lists the sign-in methods of a Manus account and is empty for the other providers.
- Deleting a user: call `DeleteUser` with the `openId` first. If it fails, stop and keep the application's data so the deletion can be retried; it succeeds when nothing is left to delete. Only after it succeeds delete the application's own rows and clear the session cookie: while the platform still holds the identity, a request carrying the old session can recreate the user. Without `DeleteUser` the platform keeps each identity, with the reported name and email, until the project is deleted. The same person signing in again gets a new `openId` and sees the consent page again.

## The user's own OAuth app

For each of these providers the user can replace the platform's OAuth app with their own in Dashboard Settings -> Authentication: they enter its client ID and secret, and the page shows the callback URL to register at the provider. Nothing else can set it, and it needs a paid plan.

- Never ask for the secret in chat, store it in Secrets or put it in code. If the user pastes it, do not use or repeat it; send them to that page.
- With an own app the provider's screen names the user's app, the first sign-in consent page is skipped, existing users keep their `openId`, and the application's code does not change. A person who has only signed in through the own app sees the consent page once if the platform's app is used again.
- A Microsoft app must allow accounts in any organizational directory and personal Microsoft accounts. A single-tenant app fails on Microsoft's page and returns as `access_denied`.
- Rejected at the callback: the application gets `error=server_error` with `error_description` set to the provider's error code. `invalid_client`, or GitHub's `incorrect_client_credentials`, is a wrong secret: tell the user to enter it again on that page.
- Wrong client ID, or callback URL not registered at the provider: the visitor stops on the provider's own error page and never returns to the application.
- `apps` in `GET authentication/login-providers` gives each provider's `callbackUrl` and, when an own app is in use, its `ownClientId`. To diagnose, have the user compare both with their app at the provider. `PUT` does not change `apps`.

## Server calls

Read this only when the application's server does not already implement `StartProviderLogin` and `DeleteUser`.

The calls are HTTP POST, JSON, to `$MANUS_OAUTH_API_URL/webdev.v1.WebDevAuthPublicService/<Method>`. Each carries a client assertion proving that the caller is this application's server (OIDC `client_secret_jwt`): a JWT signed HS256 with `MANUS_JWT_SECRET`, with `iss` and `sub` set to `MANUS_PROJECT_ID`, `aud` to the value of `MANUS_OAUTH_API_URL`, `exp` at most 5 minutes ahead, and a random `jti`. An assertion is accepted once, so sign a new one for every call. `<assertion>` below stands for the two fields `"clientAssertionType":"urn:ietf:params:oauth:client-assertion-type:jwt-bearer","clientAssertion":"<jwt>"`. `provider` is `WEBDEV_LOGIN_PROVIDER_GOOGLE`, `_MICROSOFT` or `_GITHUB`.

```text
StartProviderLogin
{"projectId":"<MANUS_PROJECT_ID>","provider":"WEBDEV_LOGIN_PROVIDER_GOOGLE","redirectUri":"...","state":"...",<assertion>}
→ {redirectUrl}

DeleteUser
{"projectId":"<MANUS_PROJECT_ID>","openId":"...",<assertion>}
→ {}
```

Errors: HTTP 401 for a rejected assertion (the error `message` contains `invalid_client`: a server fault to log, usually a wrong `MANUS_JWT_SECRET` or `aud`); 403 when the provider is not enabled for the project or the site is not public; `failed_precondition` from `StartProviderLogin` when this environment has no credentials for that provider.
