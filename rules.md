# Project Rules And Decisions

## Stack
- Vue 3 + TypeScript + Vite.
- Tailwind via build pipeline (`postcss` + `tailwind.config.js`), not CDN.
- PDF export uses `html-to-image` + `jspdf` (bundled, no CDN). Fonts (IBM Plex) are self-hosted via `@fontsource`.

## Data Structure
- CV content is stored per language in `src/data/cvData.id.json` and `src/data/cvData.en.json` (keep both in sync; English stays simple).
- Typed access is defined in `src/data/cvData.ts`.
- `App.vue` consumes data from `cvData.ts` (not hardcoded inline objects).

## Layout, Print And PDF (WYSIWYG)
- The CV is a fixed A4 sheet (794 x 1123 px) in `App.vue`; screen, print and PDF render the same sheet.
- On narrow screens the sheet is scaled down with CSS transform; print and export always use scale 1.
- Content must fit one A4 page: check that `#cv-sheet` scrollHeight stays at 1123 after content changes.
- Colors are CSS tokens in `src/style.css`: white/gray light theme, charcoal dark theme. Dark is screen only; print and PDF always use light.

## Lint And Format
- ESLint + Prettier are configured.
- Commands:
  - `yarn lint`
  - `yarn lint:fix`
  - `yarn format`
  - `yarn format:check`

## GitHub Pages Strategy
- Repo target: `abu-abbas.github.io`.
- `vite.config.ts` handles base path for user page (`/`) and project pages (`/<repo>/`) in Actions context.
- GitHub Actions workflow exists at:
  - `.github/workflows/deploy-pages.yml`
- Actions deploy trigger branch: `source`.
- If Actions is blocked, manual deploy path is used.

## Manual Deploy Flow
- Source code branch: `source`.
- Static publish branch: `main`.
- Manual deploy script:
  - `scripts/deploy-manual.sh`
- Command:
  - `yarn deploy:manual`
- Detailed guide:
  - `DEPLOY.md`

## Versioning
- Semantic versioning is enabled in `package.json`.
- Release commands:
  - `yarn release:patch`
  - `yarn release:minor`
  - `yarn release:major`

## Ignore Rules
- Current ignore baseline is in `.gitignore`.
- Includes: `node_modules`, `dist`, `.output-pdf`, logs, local env, editor/system artifacts.
