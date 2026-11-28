# Unit Converter

A free, client-side unit converter for **weight, temperature, data, length, and
area**. All conversions run locally in the browser — no network requests, no
tracking, no persistence.

Built with [Angular](https://angular.dev/) 22 and [Tailwind CSS](https://tailwindcss.com/) 4.

**Live demo:** [unit-converter-gilt-two.vercel.app](https://unit-converter-gilt-two.vercel.app/)

## Features

- **Five converter categories** behind an accessible tab interface (tablist
  pattern with `aria-selected`):
  - **Weight** — kg, g, mg, t, lb, oz, st
  - **Temperature** — °C, °F, K
  - **Data** — B, KB, MB, GB, TB, PB, EB
  - **Length** — nm, µm, mm, cm, m, km, in, ft, yd, mi
  - **Area** — m², cm², km², ha, ac, ft²
- **⇄ Swap control** — exchanges the "From" and "To" unit selections in one
  click (accessible name: *Swap units*).
- **Honest empty state** — an empty or invalid input renders `—`, never a
  numeric `0`.
- **Absolute-zero validation** (temperature) — inputs below the physical
  minimum (0 K / −273.15 °C / −459.67 °F) are rejected with an inline error
  message.
- **Accessible result** — the result region has an accessible name and
  `aria-live` announcements; all form controls have associated labels.
- **Light/dark styling** that follows the OS color scheme.

## Conversion constants

Factor-based categories convert through exact base-unit multipliers:

| Constant | Value | Status |
| --- | --- | --- |
| 1 lb | 453.59237 g | exact (international pound) |
| 1 oz | 28.349523125 g | exact |
| 1 st | 6350.29318 g | exact |
| 1 in | 0.0254 m | exact (international yard) |
| 1 ft | 0.3048 m | exact |
| 1 yd | 0.9144 m | exact |
| 1 mi | 1609.344 m | exact |
| 1 ac | 4046.8564224 m² | exact (international acre) |
| 1 ft² | 0.09290304 m² | exact |

Temperature converts via Celsius as the intermediate base
(°F = °C × 9/5 + 32, K = °C + 273.15).

## Precision and rounding policy

- **Internal arithmetic** runs in IEEE-754 doubles and every result is
  normalized to **12 significant digits** (`parseFloat(n.toPrecision(12))`),
  which removes floating-point noise (e.g. `0.30000000000000004`).
- **Display formatting**:
  - `0` renders as `0`.
  - Finite values with `1e-6 ≤ |x| < 1e15` render as plain decimal with up to
    12 significant digits, trailing zeros trimmed (so exact constants display
    verbatim, e.g. `1 lb → kg = 0.45359237`).
  - Any other finite value (`|x| < 1e-6` or `|x| ≥ 1e15`) renders in
    scientific notation with 12 significant digits (e.g. `1e-12`, `1e+24`).
  - Overflow renders as `∞` / `-∞`; empty/invalid input renders `—`.
- No thousands separators are used in results.

## Getting started

Prerequisites: a recent Node.js release (the repo pins `npm@11.13.0` via the
`packageManager` field).

```bash
npm install     # install dependencies
npm start       # dev server → http://localhost:4200/ (live reload)
```

## Building

```bash
npm run build   # production build
```

Artifacts are written to `dist/unit-converter/browser/`. Deploy that folder to
any static host.

```bash
npm run watch   # rebuild on change (development configuration)
```

## Testing

Unit tests run with [Vitest](https://vitest.dev/) through the Angular CLI:

```bash
npm test              # watch mode
CI=true npm test      # single run (use this in CI)
```

The suite (`src/app/app.spec.ts`) includes a 36-fixture conversion-math suite
covering all five categories, plus display-formatting and edge-case checks.

There is **no end-to-end (e2e) test suite**; `ng e2e` is not configured and
will exit with an error until an e2e framework (e.g. Playwright or Cypress) is
installed.

## Deployment

The app is a fully static SPA. Build with `npm run build` and serve
`dist/unit-converter/browser/` as the web root.

### Swap the placeholder origin before going live

The metadata files ship with the **placeholder origin
`https://unit-converter.example.com/`**, which must be replaced with the real
deployment origin in **all three** of these locations (kept in sync with each
other):

1. `src/index.html` — the `<link rel="canonical">` and
   `meta property="og:url"` tags (plus the comment at the top of the metadata
   block).
2. `public/robots.txt` — the `Sitemap:` line.
3. `public/sitemap.xml` — the `<loc>` entry.

Forgetting this swap leaves crawlers with a canonical URL and sitemap pointing
at a nonexistent domain.

## Limitations

- **Data units are binary**: 1 KB = 1024 B, 1 MB = 1024² B, etc. (IEC-style
  powers of 1024), not SI decimal (1000-based) prefixes.
- **Double precision only**: results are meaningful to ~12 significant digits;
  very large or very small values are shown in scientific notation.
- **Temperature inputs below absolute zero** are rejected; conversion is not
  defined for them.
- **Client-side only**: nothing is persisted — a page refresh resets the form —
  and the app makes no network calls at runtime.
- **No e2e tests** (see [Testing](#testing)).

## Browser support

Modern evergreen browsers (the build targets ES2022). The UI is responsive
down to 320 px wide.

## Security

Dependency-audit and release-gate procedures are documented in
[`SECURITY_RUNBOOK.md`](./SECURITY_RUNBOOK.md).

## License

Licensed under the [MIT License](./LICENSE) — © 2026 Muhammad Maulana Yusuf.
