# Isolated test environment

Use an isolated test environment when verifying database or Redis writes, schema migrations, or full-stack HTTP/Playwright E2E flows without touching shared managed data or the resident preview server.

## Cloud sandbox (`manus-webdev-test`)

Check `command -v manus-webdev-test` (plus `command -v tidb-server` when `DATABASE_URL` is set) and run `manus-webdev-test run [flags] -- <command>` (see `run --help` for flags and injected env vars). It starts an ephemeral isolated environment for `DATABASE_URL`, `REDIS_URL`/`REDIS_REST_URL`, and `MANUS_JWT_SECRET`, strips live-prefix third-party keys, and cleans up child process groups on exit:

- **Writes / integration (L1):** `manus-webdev-test run -- <test-cmd>`
- **Migrations / DDL (L2):** `manus-webdev-test run --empty-db --setup "<migration-cmd>" -- <test-cmd>` (test migrations from `--empty-db` with the project's migration script, since default schema copy omits migration-history rows).
- **Full-stack HTTP / Playwright E2E (L3):** `manus-webdev-test run --server "<server-cmd>" --with-auth -- <test-cmd>`, using a server command that honors the injected `PORT`. Run HTTP or Playwright checks inside `<test-cmd>` against `MANUS_WEBDEV_TEST_BASE_URL` (with `MANUS_E2E_<ROLE>_STORAGE_STATE`, `MANUS_E2E_<ROLE>_TOKEN_FILE`, or command-scoped `MANUS_E2E_<ROLE>_LOGIN_URL`)—never add a dev auth bypass route to application code, and never send E2E writes to the resident preview server on port `3000`.

## Boundaries and fallback

- Default schema copy leaves tables empty, so pair isolated E2E with read-only `$DATABASE_URL` queries when validating contracts against existing production rows.
- [Platform runtime APIs](service-api.md#runtime-credentials-and-scope) and external third-party APIs are not locally simulated; use test doubles or exact variable names with `--strip-env` / `--env`.
- When `manus-webdev-test` is unavailable, fall back to `manus-test-db run [--empty] -- <command>` (DB-only; use `--empty`, not `--empty-db`, for migrations; see `manus-test-db run --help`) or keep checks read-only / rolled back.

## Local First (Studio / Cloud Computer)

See [Work Locally](../worklocally/SKILL.md#local-environment-preview-and-recovery) for using or installing an ephemeral local MySQL-compatible server when isolated write/migration testing is needed.
