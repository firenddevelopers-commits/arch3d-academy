# Automated Quality Gates, Browser QA & Deployment Blueprint

Never declare an educational site finished until it passes **all 3 verification layers**: TypeScript + Vitest integrity tests, dual production builds, and real Browser Visual/Interactive QA.

---

## 1. Mandatory Vitest Integrity Suite (`src/data/__tests__/integrity.test.ts`)
Create a comprehensive Vitest suite that mathematically enforces every pedagogical and structural invariant:

1. **Curriculum Completeness**:
   - Exact expected lesson count and per-pillar distribution.
   - Every lesson has pedagogy metadata (`analogyStory.length > 40`, `problemBefore.length > 30`, `commonMisconceptions.length >= 1`, `miniApp` triggers).
   - `GLOSSARY_ENTRIES.length >= 20`.
2. **3D Graph Topology & Round-Trip Closure**:
   - Unique node IDs per lesson; every edge `from`/`to` and every step `from`/`to` references an existing node.
   - Every lesson has a `happy` scenario with `steps.length >= 4`.
   - **Round-trip check**: For every non-fanout lesson, `happy.steps[happy.steps.length - 1].to === happy.steps[0].from`.
3. **Quiz Bank & Anti-Guessing Invariants**:
   - Exact total quiz count, exact per-lesson tier distribution (`3/2/2/2` for Full Scale or `2/2/1/1` for Compact Scale), and exact cross-concept exam count.
   - Zero duplicate quiz IDs; valid `conceptId` for every quiz.
   - Every quiz has `difficulty`, `hint.trim().length > 10`, `4` options, `4` non-empty `optionExplanations` (`> 12` chars each), and valid `0 <= correctIndex < 4`.
   - **Strict Balanced `correctIndex`**: Each slot `0..3` holds approximately `25%` of total answers (`±4` tolerance on 150 questions, `±3` on compact).
   - **Domain Snippets Quota**: At least `15–20%` of questions (`>= 20` on 150-question bank) have a `codeSnippet` / domain snippet.
   - **Shuffler Integrity**: Running `shuffleQuizOptions(sample, seed)` across 30 seeds preserves the exact correct option text every time AND places the correct answer in at least 3 distinct positions.
4. **Mock Exam & XP Math**:
   - `generateMockExam` produces exact unique counts (`15`, `25`) and excludes `easy` questions in `hardcore` mode.
   - `gradeMockExam` computes exact `correctCount`, `scorePct`, `weakIds`, and `earnedXp`.
   - `computeXpSummary` matches tier totals and earned XP accurately.
5. **Comparison Presets & Decision Wizard**:
   - Every comparison preset references valid lesson IDs; Decision Wizard returns valid recommendations for sample profiles.

---

## 2. Verification & Dual Build Commands
Run all four checks before browser QA AND again after any final polish edits:
```bash
npx tsc --noEmit && npm run test && npm run build && npm run build:single
```

### Canonical `vite.config.ts` (Dual GitHub Pages + Offline Single-File)
```ts
import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'
import { viteSingleFile } from 'vite-plugin-singlefile'

const isSingleFile = process.env.SINGLEFILE === '1'
const isGitHubPages = process.env.GITHUB_PAGES === '1'

export default defineConfig({
  base: isGitHubPages ? '/<repo-name>/' : './',
  plugins: isSingleFile ? [react(), viteSingleFile()] : [react()],
  build: {
    chunkSizeWarningLimit: 1200,
    ...(isSingleFile
      ? { assetsInlineLimit: 100000000, cssCodeSplit: false }
      : {}),
  },
})
```
- `npm run build` → Web bundle in `dist/` (and GitHub Pages bundle when `GITHUB_PAGES=1`).
- `npm run build:single` → Standalone offline `dist-single/index.html` students can double-click with zero internet!

---

## 3. Real Browser Visual & Interactive QA Checklist
Start a background preview server with `IsDaemon: true`:
```bash
npm run preview -- --port 4173 --host 127.0.0.1
```
Then delegate a focused **Browser Subagent** verification pass covering:
1. **Console & WebGL Cleanliness**: Verify **0 console errors, 0 page errors, 0 failed asset/favicon requests, 0 WebGL errors**.
2. **Lesson 00 & Lesson Workspace**: Verify Lesson 00 renders cleanly, open a lesson, switch reading depth (`Simple` / `University` / `Advanced`), verify the 3D WebGL canvas renders cleanly in both Light & Dark themes, trigger the Hands-On Mini-Lab, and confirm the **"✓ Full cycle completed"** state.
3. **3D Comparison Arena & Decision Wizard**: Verify aligned comparison headers (`min-height`, no broken wrapping) and synchronized 3D scenes; complete the Decision Wizard to confirm recommendation links.
4. **QuizCenter All 3 Modes**:
   - Practice filters + **Socratic Hint** toggle + **Domain Snippet** box + clicking a wrong option shows its tailored per-option explanation + Try Again works.
   - 4-Tier Difficulty Ladder cards open freely and filter cleanly.
   - Complete a full **Mock Exam** run (verify zero spoilers while running, then verify diagnostic score report + weak-topic links + review).
5. **Study Sheet & Certificate + Nawah One Brand & Copy Audit**:
   - Confirm Certificate displays `nawah-logo-bilingual-primary.svg` cleanly (unmirrored, generous clear space) alongside updated **Rank, XP, Best Exam %, and 4-tier badges**.
   - Confirm the header displays the official Nawah One SVG logo (never redrawn or mirrored in RTL), the Nawah One `favicon.svg` loads with HTTP 200, **Signal Cyan** is never used as text on white or with white text, Arabic has zero letter-spacing/italics, and **zero raw backticks** (`` ` ``), **zero duplicate prefixes**, **zero RTL bidi flipped counters**, and **zero nested `<button>` warnings** exist.
6. If ANY issue is found: fix it, re-run `npx tsc --noEmit && npm run test && npm run build && npm run build:single`, and re-verify before deployment.

---

## 4. GitHub Pages Auto-Deploy Workflow (`.github/workflows/deploy.yml`)
Always include `.github/workflows/deploy.yml` in every generated project:
```yaml
name: Deploy Learning Lab to GitHub Pages

on:
  push:
    branches: ['main']
  workflow_dispatch:

permissions:
  contents: read
  pages: write
  id-token: write

concurrency:
  group: 'pages'
  cancel-in-progress: false

jobs:
  build:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      - uses: actions/setup-node@v4
        with:
          node-version: 22
          cache: npm
      - run: npm ci
      - run: npx tsc --noEmit && npm run test
      - env:
          GITHUB_PAGES: '1'
        run: npm run build
      - uses: actions/upload-pages-artifact@v3
        with:
          path: ./dist
  deploy:
    environment:
      name: github-pages
      url: ${{ steps.deployment.outputs.page_url }}
    runs-on: ubuntu-latest
    needs: build
    steps:
      - id: deployment
        uses: actions/deploy-pages@v4
```

### Publishing Protocol
- Only create/push a public GitHub repo when the user approved publishing (either in Phase 0 or after reviewing the finished build).
- Enable GitHub Pages via workflow (`gh api -X POST repos/<owner>/<repo>/pages -f build_type=workflow` or `PATCH` if already enabled).
- Watch deployment to completion: `gh run watch <run-id> -R <owner>/<repo> --exit-status`.
- Deliver the live public URL (`https://<owner>.github.io/<repo>/`), repository URL, and `walkthrough.md` (with host-verified browser screenshot embedded). NEVER instruct the user to open `localhost` on their machine.
