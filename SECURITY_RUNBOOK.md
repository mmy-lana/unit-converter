# Security Runbook — unit-converter

Console-only operational steps that cannot be expressed as committed code or
CI configuration (this repository has no CI pipeline). Recorded per
SEC-001 (dependency advisory exposure) in the production readiness audit
(`.full-review.md`).

## Release gate: dependency audit

Run before every release (or wire into CI when a pipeline exists):

```sh
npm_config_cache=/tmp/npm-cache npm audit --omit=dev   # must show 0 high/critical
npm_config_cache=/tmp/npm-cache npm audit              # full tree; triage dev-toolchain advisories
```

Exit code 0 is the pass condition for the prod-declared tree.

## Dependency refresh procedure (console-only)

Performed for BATCH-01 (SEC-001):

1. `npm audit fix` — bumps vulnerable packages **within existing semver
   ranges only** and regenerates `package-lock.json` through npm. No
   package.json range edits, no major upgrades.
2. `npm install` to sync `node_modules` with the regenerated lockfile.
3. Re-run the two audit commands above and record the counts.

Do not use `npm audit fix --force` (semver-major, migration churn) without a
dedicated migration batch.

## Reachability notes (from audit, 2026-10-28)

- Shipped runtime bundle: `@angular/*`, `rxjs`, `tslib` only.
- SSR / HttpTransferCache advisories are unreachable: no SSR, no `HttpClient`.
- Angular host-binding sanitization advisory: the app renders no user-supplied
  HTML and uses no dynamic host bindings.
- `tailwindcss` / `@tailwindcss/postcss` / `postcss` / `nanoid` / `zod` /
  `source-map-js` are build-time only (dev toolchain), not shipped.
- Criticals under `@angular/build` (transitive: `express`, `piscina`,
  `proxy-addr`) are dev-toolchain only and may report `fixAvailable: false`
  at current ranges; they never reach the shipped bundle.
