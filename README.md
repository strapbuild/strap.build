# strap.build

Company website. Next.js 14 (app router, static export), React 18, Tailwind CSS 3.4, TypeScript, pnpm.

## Run

Node 22 (`.nvmrc`) and pnpm 8, pinned through the `packageManager` field (use `corepack enable`).

```bash
pnpm install
pnpm dev      # development server
pnpm build    # static export into out/
```

Hosting builds from the repository root with `pnpm run build` and serves `out/`.

## Checks

| Script               | Runs                                                                                                                                  |
| -------------------- | ------------------------------------------------------------------------------------------------------------------------------------- |
| `pnpm typecheck`     | `tsc --noEmit`                                                                                                                        |
| `pnpm lint`          | `next lint` over `src`, `tests` and `functions`, zero warnings allowed                                                                |
| `pnpm format`        | Prettier, write                                                                                                                       |
| `pnpm format:check`  | Prettier, check only                                                                                                                  |
| `pnpm test`          | every Vitest file                                                                                                                     |
| `pnpm verify:static` | frozen-lockfile install, typecheck, lint, format check. Prints that no tests ran.                                                     |
| `pnpm verify:merge`  | `verify:static`, then unit tests                                                                                                      |
| `pnpm verify:full`   | `verify:merge`, then prints which stages are not enabled                                                                              |
| `pnpm verify:live`   | live end-to-end tests (`*.live.e2e.test.ts`); fails until the first one exists, because an enabled stage with no test files must fail |

Stages run cheapest first and stop at the first failure. Integration, mocked E2E and hermetic E2E are not enabled: no test files exist for them, so `verify:merge` and `verify:full` do not run them. Add the stage to the script together with its first test file.

Test files are named by stage: `*.unit.test.ts`, `*.integration.test.ts`, `*.mocked.e2e.test.ts`, `*.hermetic.e2e.test.ts`, `*.live.e2e.test.ts`, `*.smoke.test.ts`, all under `tests/`.

CI (`.github/workflows/verify-merge.yml`) runs `pnpm verify:merge` on push and pull request.

A pre-commit hook (Husky and lint-staged) runs ESLint with zero warnings on staged `ts`/`tsx` files under `src`, `tests` and `functions`, a Prettier check on staged files, and `pnpm typecheck`. It does not run tests.

The inquiry function runs locally under Node 22 after a build: `corepack pnpm exec wrangler pages dev out --kv=INQUIRY_MARKS --compatibility-date=2024-01-08`.

## Styling rules enforced by lint

- Class names use theme tokens only: no bracketed arbitrary values (`w-[13px]`, `[&>svg]:w-4`) and no raw colours (hex, `rgb(`, `hsl(`, `oklch(`) in any string under `src/`. The check is an ESLint `no-restricted-syntax` rule in `.eslintrc.json`; `tests/no-raw-values-in-src.unit.test.ts` proves the rule rejects and accepts the right strings.
- The only exemption from the colour check is a file named `src/components/drawn/*-picture-symbol.tsx`, whose inline SVG keeps its own fills.
- The theme has no default Tailwind colours or font sizes (`bg-white`, `text-gray-500` and `text-sm` produce nothing); only the theme keys exist. The field font size is `text-field-value` and the field border colour is `border-field`.
- Named exports only (default exports only in Next route files and `*.config.ts`); every file under 300 lines.

## Font

Pretendard Variable comes from the `pretendard` npm package, pinned to an exact version. `src/app/globals.css` imports its dynamic-subset stylesheet, so the build bundles the `@font-face` rules and copies the `woff2` subset files to `out/_next/static/media/`; the site requests no font or font stylesheet from another host. Every face uses `font-display: swap`, and no font is preloaded, so text paints at once in the fallback stack of `fontFamily.sans` and switches when a subset arrives.

Pretendard is © Kil Hyung-jin, licensed under the SIL Open Font License 1.1 (<https://openfontlicense.org>). Each shipped `woff2` file carries its copyright notice and licence in its own name table.
