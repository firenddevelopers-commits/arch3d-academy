---
name: edu-3d-lab-builder
description: >-
  End-to-end blueprint for building high-comprehension (90-100%) interactive 3D
  university educational websites and visual learning labs on ANY subject
  (programming, networking, databases, OS, AI, physics, electronics, medicine,
  chemistry, finance, engineering, etc.), branded by default in the Nawah One ·
  نواة ون design direction (Core Navy #1B2A4A, Nawah Blue #4D6FB0, Signal Cyan
  #2FA7C9, Mist #E8EDF6, Inter Tight + IBM Plex Sans Arabic + IBM Plex Mono,
  and official Nawah One SVG logos & favicon). Trigger whenever the user asks
  to create or build an educational website, interactive 3D learning platform,
  university course site, or visual concept lab for any topic — e.g. "أريد موقع
  تعليمي 3D عن...", "ابني منصة تفاعلية لشرح...", "create an interactive 3D
  learning lab for...", or invokes `edu-3d-lab-builder`. Produces a calm,
  engineered React + TypeScript + Vite + Three.js app with Lesson 00
  foundations, everyday analogies, inline hover glossary, matte studio-lit 3D
  simulations with completed round-trips, a Hands-On Mini-Lab, 3D Side-by-Side
  Comparison Arena, Decision/Diagnostic Wizard, a 4-tier difficulty quiz bank
  (Easy/Medium/Hard/Expert) with Fisher-Yates shuffling, 4 per-option
  explanations, Socratic hints, domain snippets, University Mock Exam, XP/Ranks,
  printable PDF Study Sheet & Nawah One Certificate, strict Vitest integrity
  tests, real browser QA, and optional GitHub Pages + offline single-file HTML
  deployment.
---

# Interactive 3D University Learning Lab Builder (`edu-3d-lab-builder`)

Use this skill to transform **any subject** the user provides into a complete, university-grade interactive 3D educational platform branded in the **Nawah One · نواة ون** visual identity and engineered to push student comprehension from 10–30% up to **90–100%**.

## Core Philosophy (Non-Negotiable Pillars)
1. **Comprehension First, Never Jargon-Dumping**: Every topic starts with **Lesson 00 ("Start From Zero")**, everyday real-world analogies, "Problem Before Solution", common misconceptions, 3 reading depth levels (`Simple` → `University` → `Advanced`), and an inline hover glossary.
2. **Nawah One · نواة ون Default Brand Identity (Calm, Exact, Engineered — Zero AI Clichés)**:
   - Built on **Core Navy `#1B2A4A`**, **Nawah Blue `#4D6FB0`**, **Signal Cyan `#2FA7C9`**, **Mist `#E8EDF6`**, **Slate `#5B6577`**, and **White `#FFFFFF`** (with official Nawah One Dark Mode `#09152E` / `#12203E` / `#1B2A4A`).
   - Typography: **IBM Plex Sans Arabic** (web Arabic, ~10% larger, `line-height: 1.85`, never letter-spaced, never italic), **Inter Tight** (English), and **IBM Plex Mono** (code/data/Western digits `0–9`). Never self-host `Thmanyah Sans` on public websites.
   - Official bundled **Nawah One SVG logos & favicon** in `assets/nawah/` — NEVER redraw, retype, stretch, or mirror the logo or symbol.
   - Strict WCAG contrast: **Signal Cyan is NEVER text on white or white text on cyan** (`2.8:1` fails); use it for shapes, lines, active 3D signals, and data marks only, paired with Core Navy text (or cyan text on Core Navy `#1B2A4A`). Small text/links on Mist use **Blue 600 `#405D95`**.
   - Clean Vanilla CSS (no Tailwind), no hype, no gradients, no AI neon glow, and crisp `@media print` PDF support.
3. **Studio-Lit 3D Always At The Center**: A matte studio-lit Three.js 3D simulation harmonized with Nawah One's Mist / Core Navy / Nawah Blue / Signal Cyan palette adapts its 3D geometry and interactive workbench to the subject domain. Every primary happy-path simulation MUST complete its full round-trip / causal closure (never stopping halfway).
4. **Anti-Guessing Active Assessment**: A 4-tier difficulty quiz bank (`Easy` 10 XP, `Medium` 20 XP, `Hard` 35 XP, `Expert` 50 XP) with balanced `correctIndex` across `0..3`, runtime Fisher-Yates option shuffling, **4 tailored per-option explanations** (explaining specifically why each wrong option is wrong), Socratic hints, realistic domain snippets, and a spoiler-free **University Mock Exam** with diagnostic weak-topic links.
5. **Automated Quality Gates**: Zero shipping without strict Vitest data/topology/quiz integrity tests AND real browser visual/interactive verification (`0` console errors, `0` WebGL errors).

---

## Bundled References & Brand Assets (Load On Demand via `get_skill_resources`)
Keep context lean by loading each module right before its phase:
- [`references/pedagogy-curriculum.md`](./references/pedagogy-curriculum.md) — Lesson 00, analogy & misconception templates, 3 depth levels, inline glossary + inline code parser, and scale formulas.
- [`references/human-editorial-ui.md`](./references/human-editorial-ui.md) — **Nawah One · نواة ون** full web design system, contrast matrix, logo usage table, Arabic typography rules, RTL bidi isolation, nested-button ban, and `@media print` PDF layout.
- [`references/3d-studio-engine.md`](./references/3d-studio-engine.md) — Three.js matte studio lighting tuned to Nawah One Light (Mist) & Dark (Core Navy) themes, `CatmullRomCurve3` Signal Cyan breadcrumb trails, arrival pulses, round-trip invariant, Hands-On Mini-Lab, 3D Comparison Arena, and Decision Wizard.
- [`references/quiz-and-exam-engine.md`](./references/quiz-and-exam-engine.md) — 4-tier difficulty bank architecture, `balanceQuestionOptions` + Fisher-Yates shuffler, Socratic hints, domain snippets, `MockExamView`, XP/Ranks, and PDF Certificate integration.
- [`references/qa-and-deploy.md`](./references/qa-and-deploy.md) — Strict Vitest `integrity.test.ts` blueprint, browser QA checklist (including Nawah One contrast/logo audit), dual Vite build (`dist` + `dist-single/index.html`), and GitHub Pages workflow.
- **Bundled Nawah One Assets (`assets/nawah/`)**:
  - Tokens: `assets/nawah/tokens/nawah-tokens.css`, `assets/nawah/tokens/nawah-type.css`, `assets/nawah/tokens/palette.json`
  - Favicon: `assets/nawah/favicon.svg`
  - SVG Logos: `assets/nawah/logo/nawah-logo-horizontal-ar-primary.svg`, `nawah-logo-horizontal-ar-reverse.svg`, `nawah-logo-horizontal-primary.svg`, `nawah-logo-horizontal-reverse.svg`, `nawah-logo-bilingual-primary.svg`, `nawah-logo-bilingual-reverse.svg`, `nawah-logo-stacked-primary.svg`, `nawah-symbol-primary.svg`, `nawah-symbol-reverse.svg`, `nawah-symbol-small-primary.svg`, `nawah-symbol-small-reverse.svg`

---

## Language & Direction Rule
- **Default**: Natural, clear **Arabic (`dir="rtl"`)** with English technical terms preserved cleanly and explained via the inline hover glossary, using `nawah-logo-horizontal-ar-primary.svg` (light) / `reverse` (dark) in the header.
- **Auto-Switch**: If the user writes the topic prompt in English (or explicitly requests another language), build the platform in that language with appropriate `dir="ltr"` / `dir="rtl"` and switch the header logo to `nawah-logo-horizontal-primary.svg` / `reverse`.

---

## 7-Phase Execution Workflow

### Phase 0: Smart Auto-Pilot Gate (Syllabus Proposal + Quick Confirmation)
When the user gives a new topic:
1. Immediately map the subject into:
   - **Lesson 00** (Zero-prerequisites mental model & visual layer/system map)
   - **3–4 Logical Pillars / Layers**
   - **Core Concepts** (Full University Scale: `10–15` lessons; Compact Scale: `5–6` lessons)
   - **Domain-Adapted 3D Geometry & Workbench** (see Domain Adaptation Matrix below)
2. **Check for fast-track**:
   - If the user says *"ابدأ مباشرة"*, *"build directly"*, or *"no questions"*, skip asking and launch immediately with defaults (**Full University Scale**, **Nawah One · نواة ون** brand identity, **Arabic RTL** if prompted in Arabic, **prepare GitHub Pages + offline single-file HTML**).
   - Otherwise, show the concise proposed syllabus and ask **2–3 quick questions** via `ask_question` (1 round only):
     1. **Scale**: Full University Course (`10–15` lessons, `90–150` quizzes) *(Recommended)* vs Compact Fast Lab (`5–6` lessons, `45–60` quizzes).
     2. **Audience / Focus**: University students *(Recommended)* vs Complete beginners vs Interview / Certification prep.
     3. **Publishing**: Prepare GitHub Pages live deploy + offline single-file HTML *(Recommended)* vs Local + offline HTML only.

### Phase 1: Domain Adaptation & Project Scaffold
Load `references/pedagogy-curriculum.md`, `references/human-editorial-ui.md`, and the needed `assets/nawah/` tokens & SVGs via `get_skill_resources`.
1. Scaffold a **React 19 + TypeScript + Vite + Three.js + Lucide + Vitest + vite-plugin-singlefile** project (clean Vanilla CSS, no Tailwind).
2. Copy the bundled Nawah One `favicon.svg` and required SVG logos into `public/` or `src/assets/nawah/` (NEVER redraw the logo).
3. Configure `index.html` with `lang` + `dir`, Nawah One SVG favicon (prevents 404 console errors), Google Fonts (`Inter Tight` + `IBM Plex Sans Arabic` + `IBM Plex Mono`), and semantic title/meta.
4. Map the subject using the **Domain Adaptation Matrix**:

| Subject Domain | 3D Nodes & Flowing Entities | Interactive Workbench (`Workbench`) | Hands-On "Try It Yourself" Mini-Lab |
| :--- | :--- | :--- | :--- |
| **CS / Software / Networks / DB / OS / AI** | Clients, routers, engines, queues, storage cylinders, Signal Cyan data/token packets | Code / Config tabs + Wire/Packet Inspector (`HTTP`, `JSON`, `SQL`, `Hex`) | Trigger request/query/event; see live UI state update on round-trip |
| **Physics / Electronics / Mechanical Eng.** | Sources, resistors, coils, lenses, gears, particles, waves, force vectors | Formulas, variable tables, and live parameter/waveform readout | Sliders (voltage, frequency, mass, angle) changing 3D flow & outputs |
| **Medicine / Biology / Chemistry** | Organs, cells, receptors, blood/nerve pathways, molecules, reactions | Clinical vitals, lab panel values, reaction stoichiometry / mechanisms | Trigger stimulus/dose/condition; watch physiological/chemical loop |
| **Finance / Economics / Supply Chain** | Wallets, banks, central ledgers, warehouses, cash & goods flows | Accounting entries, ratios, balance sheets, scenario calculations | Adjust interest rate / demand / order; watch ledger & flow settle |
| **Other Analytical / Humanities Subjects** | Actors, institutions, causal stages, timelines, evidence tokens | Primary source / rule breakdown + comparative matrix | Toggle historical/policy decision; observe causal ripple across stages |

### Phase 2: Pedagogical Data Layer (`src/data/`)
1. Define strongly typed schemas in `src/data/types.ts` (concepts, 3D nodes/edges/scenarios, pedagogy, glossary, quizzes, comparisons, wizard).
2. Author **Lesson 00 Foundations** (`FoundationsLesson.tsx`) eliminating the #1 confusion beginners face in this subject.
3. Author modular concept files grouped by layer/pillar, plus `pedagogyContent.ts` (everyday analogy, problem before solution, common misconceptions, Mini-Lab config) and `glossary.ts` (`20+` domain terms).
4. Ensure every concept's `happy` 3D scenario has `>= 4` steps and **returns to its originating node** (unless explicitly marked as an asymmetric `fan-out` broadcast pattern).

### Phase 3: Studio-Lit 3D Engine & Interactive Labs (`src/engine/`, `src/components/`)
Load `references/3d-studio-engine.md`.
1. Implement the matte studio-lit Three.js engine (`SceneEngine.ts`, `nodeGeometries.ts`, `labelSprites.ts`, `Viewport3D.tsx`) synchronized with Nawah One's Light (`Mist`) and Dark (`Core Navy`) themes.
2. Include Signal Cyan breadcrumb trails, arrival node pulse, play/pause, speed control, **"Pause at each station to read"** toggle, camera presets, and the **"✓ Full cycle completed"** badge.
3. Build `LessonWorkspace.tsx`, `InteractiveMiniApp.tsx`, `ComparisonArena3D.tsx`, and `DecisionWizard.tsx`.

### Phase 4: Nawah One Editorial UI & Student Tools (`src/styles/`, `src/components/`)
1. Inline `nawah-tokens.css` + `nawah-type.css` into `src/styles/tokens.css` and build `global.css` strictly following `references/human-editorial-ui.md` (zero neon glow, zero gradients, strict WCAG contrast, RTL bidi isolation on numbers/units/counters, no nested buttons, unmirrored official Nawah One header logo).
2. Implement `GlossaryText.tsx` supporting BOTH inline glossary term popovers AND inline backtick `` `code` `` rendering (never leaking raw backticks into prose).
3. Implement `StudySheetAndCert.tsx` with a printable `@media print` quick-reference **Cheat Sheet** and customizable **Nawah One Student Completion Certificate** featuring `nawah-logo-bilingual-primary.svg`, Rank, XP, Best Mock Exam %, and 4-tier breakdown.

### Phase 5: 4-Tier Quiz Bank & University Mock Exam (`src/data/quizzes/`, `src/components/`)
Load `references/quiz-and-exam-engine.md`.
1. Split quizzes into clean domain-layer files + `examQuizzes.ts` (`9` per lesson + `15` exams for Full Scale; `6` per lesson + `10` exams for Compact Scale).
2. Enforce `balanceQuestionOptions` (`correctIndex` evenly balanced across `0..3`), runtime `shuffleQuizOptions` (Fisher-Yates), `4` custom `optionExplanations` per question, a Socratic `hint` per question, and domain snippets on `>= 15–20%` of questions.
3. Build `QuestionCard.tsx` (practice + exam modes), `MockExamView.tsx`, `QuizCenter.tsx` (3 tabs, all 4 tiers open without artificial locks), and `useProgress.ts` (`localStorage` persistence).

### Phase 6: Strict Automated Integrity Tests & Real Browser QA
Load `references/qa-and-deploy.md`.
1. Write and run `src/data/__tests__/integrity.test.ts` verifying every pedagogical, 3D round-trip, quiz balance, shuffler, Mock Exam, and XP invariant.
2. Run `npx tsc --noEmit && npm run test && npm run build && npm run build:single` — must exit `0` with all tests passing.
3. Start `npm run preview` (`IsDaemon: true`) and run real **Browser Subagent QA** across every major view in Light & Dark modes verifying **0 console errors, 0 WebGL errors, zero raw backticks, zero clipped RTL/LTR badges, crisp unmirrored Nawah One logos, and zero contrast violations**. Fix any polish issues and re-run tests & builds.

### Phase 7: Publishing & Handoff
1. Prepare dual build (`dist/` for web + `dist-single/index.html` standalone offline file) and `.github/workflows/deploy.yml`.
2. If the user approved GitHub Pages publishing (or confirms when offered): create/use a public GitHub repository, push to `main`, enable GitHub Pages (`build_type=workflow`), watch `gh run watch --exit-status` until `deploy` succeeds, and deliver the live public URL + repo URL + `walkthrough.md`.
3. Never tell the user to open `localhost` on their own machine; always direct them to the live GitHub Pages URL or standalone file/preview artifact.
