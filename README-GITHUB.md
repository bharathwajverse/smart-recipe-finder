# GitHub: Additional Repository Files

This file lists the extra files added to make the repository ready for GitHub:

- `.github/workflows/nodejs.yml` — CI workflow (lint, test, build)
- `.github/dependabot.yml` — Dependabot weekly updates for npm
- Issue templates and PR template under `.github/`
- `CODE_OF_CONDUCT.md` and `SECURITY.md`
- `.editorconfig` and `.gitattributes`
- `vitest.config.ts` and a sample test at `src/__tests__/sample.test.js`

Quick run locally:

```bash
npm ci
npm run dev   # starts Vite dev server
npm run build # builds production assets
npm test      # runs Vitest (if installed)
```

To enable tests locally, install dev dependencies (example):

```bash
npm install -D vitest
```
