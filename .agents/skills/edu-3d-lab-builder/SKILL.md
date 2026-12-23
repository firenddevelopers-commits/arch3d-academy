---
name: edu-3d-lab-builder
description: >-
  End-to-end blueprint for building high-comprehension (90-100%) interactive 3D
  university educational websites and visual learning labs on ANY subject
  (programming, networking, databases, OS, AI, physics, electronics, medicine,
  chemistry, finance, engineering, etc.). Trigger whenever the user asks to
  create or build an educational website, interactive 3D learning platform,
  university course site, or visual concept lab for any topic — e.g. "أريد موقع
  تعليمي 3D عن...", "ابني منصة تفاعلية لشرح...", "create an interactive 3D
  learning lab for...", or invokes `edu-3d-lab-builder`. Produces a warm human
  editorial React + TypeScript + Vite + Three.js app with Lesson 00 foundations,
  everyday analogies, inline hover glossary, matte studio-lit 3D simulations
  with completed round-trips, a Hands-On Mini-Lab, 3D Side-by-Side Comparison
  Arena, Decision/Diagnostic Wizard, a 4-tier difficulty quiz bank (Easy/Medium/
  Hard/Expert) with Fisher-Yates shuffling, 4 per-option explanations, Socratic
  hints, domain snippets, University Mock Exam, XP/Ranks, printable PDF Study
  Sheet & Certificate, strict Vitest integrity tests, real browser QA, and
  optional GitHub Pages + offline single-file HTML deployment.
---

# Interactive 3D University Learning Lab Builder (`edu-3d-lab-builder`)

Use this skill to transform **any subject** the user provides into a complete, university-grade interactive 3D educational platform designed to push student comprehension from 10–30% up to **90–100%**.

## Core Philosophy (Non-Negotiable Pillars)
1. **Comprehension First, Never Jargon-Dumping**: Every topic starts with **Lesson 00 ("Start From Zero")**, everyday real-world analogies, "Problem Before Solution", common misconceptions, 3 reading depth levels (`Simple` → `University` → `Advanced`), and an inline hover glossary.
2. **Human Editorial Design (Zero AI Neon Cliché)**: Warm paper canvas (`#FAF7F2`), charcoal ink (`#1F1C18`), calm natural academic accents, optional warm dark mode (`#151412`), clean Vanilla CSS (no Tailwind), and `@media print` PDF support.
3. **Studio-Lit 3D Always At The Center**: A matte studio-lit Three.js 3D simulation adapts its 3D geometry and interactive workbench to the subject domain. Every primary happy-path simulation MUST complete its full round-trip / causal closure (never stopping halfway).
4. **Anti-Guessing Active Assessment**: A 4-tier difficulty quiz bank (`Easy` 10 XP, `Medium` 20 XP, `Hard` 35 XP, `Expert` 50 XP) with balanced `correctIndex` across `0..3`, runtime Fisher-Yates option shuffling, **4 tailored per-option explanations** (explaining specifically why each wrong option is wrong), Socratic hints, realistic domain snippets, and a spoiler-free **University Mock Exam** with diagnostic weak-topic links.
5. **Automated Quality Gates**: Zero shipping without strict Vitest data/topology/quiz integrity tests AND real browser visual/interactive verification (`0` console errors, `0` WebGL errors).

---

## Bundled Reference Modules (Load On Demand via `get_skill_resources`)
Keep context lean by loading each reference right before its phase:
- [`references/pedagogy-curriculum.md`](./references/pedagogy-curriculum.md) — Lesson 00, analogy & misconception templates, 3 depth levels, inline glossary + inline code parser, and scale formulas.
- [`references/human-editorial-ui.md`](./references/human-editorial-ui.md) — Exact `tokens.css` warm paper & calm dark themes, RTL bidi isolation rules, nested-button ban, and `@media print` PDF layout.
- [`references/3d-studio-engine.md`](./references/3d-studio-engine.md) — Three.js matte studio lighting, `CatmullRomCurve3` breadcrumb trails, arrival pulses, round-trip invariant, Hands-On Mini-Lab, 3D Comparison Arena, and Decision Wizard.
- [`references/quiz-and-exam-engine.md`](./references/quiz-and-exam-engine.md) — 4-tier difficulty bank architecture, `balanceQuestionOptions` + Fisher-Yates shuffler, Socratic hints, domain snippets, `MockExamView`, XP/Ranks, and PDF Certificate integration.
- [`references/qa-and-deploy.md`](./references/qa-and-deploy.md) — Strict Vitest `integrity.test.ts` blueprint, browser QA checklist, dual Vite build (`dist` + `dist-single/index.html`), and GitHub Pages workflow.

---

## Language & Direction Rule
- **Default**: Natural, clear **Arabic (`dir="rtl"`)** with English technical terms preserved cleanly and explained via the inline hover glossary.
- **Auto-Switch**: If the user writes the topic prompt in English (or explicitly requests another language), build the platform in that language with appropriate `dir="ltr"` / `dir="rtl"`.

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
   - If the user says *"ابدأ مباشرة"*, *"build directly"*, or *"no questions"*, skip asking and launch immediately with defaults (**Full University Scale**, **Arabic RTL** if prompted in Arabic, **prepare GitHub Pages + offline single-file HTML**).
   - Otherwise, show the concise proposed syllabus and ask **2–3 quick questions** via `ask_question` (1 round only):
     1. **Scale**: Full University Course (`10–15` lessons, `90–150` quizzes) *(Recommended)* vs Compact Fast Lab (`5–6` lessons, `45–60` quizzes).
     2. **Audience / Focus**: University students *(Recommended)* vs Complete beginners vs Interview / Certification prep.
     3. **Publishing**: Prepare GitHub Pages live deploy + offline single-file HTML *(Recommended)* vs Local + offline HTML only.

### Phase 1: Domain Adaptation & Project Scaffold
Load `references/pedagogy-curriculum.md` and `references/human-editorial-ui.md`.
1. Scaffold a **React 19 + TypeScript + Vite + Three.js + Lucide + Vitest + vite-plugin-singlefile** project (clean Vanilla CSS, no Tailwind).
2. Configure `index.html` with `lang` + `dir`, inline SVG favicon (prevents 404 console errors), Google Fonts (`IBM Plex Sans Arabic` + `JetBrains Mono`), and semantic title/meta.
3. Map the subject using the **Domain Adaptation Matrix**:

| Subject Domain | 3D Nodes & Flowing Entities | Interactive Workbench (`Workbench`) | Hands-On "Try It Yourself" Mini-Lab |
| :--- | :--- | :--- | :--- |
| **CS / Software / Networks / DB / OS / AI** | Clients, routers, engines, queues, storage cylinders, data/token packets | Code / Config tabs + Wire/Packet Inspector (`HTTP`, `JSON`, `SQL`, `Hex`) | Trigger request/query/event; see live UI state update on round-trip |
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
1. Implement the matte studio-lit Three.js engine (`SceneEngine.ts`, `nodeGeometries.ts`, `labelSprites.ts`, `Viewport3D.tsx`) synchronized with both light paper and calm dark themes.
2. Include breadcrumb trails, arrival node pulse, play/pause, speed control, **"Pause at each station to read"** toggle, camera presets, and the **"✓ Full cycle completed"** badge.
3. Build:
   - `LessonWorkspace.tsx` (3 reading depths + 3D viewport + Mini-Lab + Domain Workbench + lesson quizzes)
   - `InteractiveMiniApp.tsx` (hands-on interactive widget synchronized with 3D completion)
   - `ComparisonArena3D.tsx` (2–3 side-by-side synchronized 3D scenes + metrics table)
   - `DecisionWizard.tsx` (4–5 practical diagnostic questions recommending the optimal concept/solution)

### Phase 4: Human Editorial UI & Student Tools (`src/styles/`, `src/components/`)
1. Implement `tokens.css` and `global.css` strictly following `references/human-editorial-ui.md` (zero neon glow, warm stone borders, RTL bidi isolation on numbers/units/counters, no nested buttons).
2. Implement `GlossaryText.tsx` supporting BOTH inline glossary term popovers AND inline backtick `` `code` `` rendering (never leaking raw backticks into prose).
3. Implement `StudySheetAndCert.tsx` with a printable `@media print` quick-reference **Cheat Sheet** and customizable **Student Completion Certificate** showing Rank, XP, Best Mock Exam %, and 4-tier breakdown.

### Phase 5: 4-Tier Quiz Bank & University Mock Exam (`src/data/quizzes/`, `src/components/`)
Load `references/quiz-and-exam-engine.md`.
1. Split quizzes into clean domain-layer files + `examQuizzes.ts` (cross-concept university/interview scenarios):
   - **Full University Scale**: `9` quizzes per lesson (`3 easy + 2 medium + 2 hard + 2 expert`) + `15` cross-concept exam scenarios (`90–150` total).
   - **Compact Scale**: `6` quizzes per lesson (`2 easy + 2 medium + 1 hard + 1 expert`) + `10` cross-concept exam scenarios (`45–60` total).
2. Enforce `balanceQuestionOptions` (`correctIndex` evenly balanced across `0..3`), runtime `shuffleQuizOptions` (Fisher-Yates), `4` custom `optionExplanations` per question, a Socratic `hint` per question, and domain snippets on `>= 15–20%` of questions.
3. Build `QuestionCard.tsx` (practice + exam modes), `MockExamView.tsx` (configurable count/mix/timer, deferred grading, diagnostic report with weak-topic 3D review links), `QuizCenter.tsx` (3 tabs: Filtered Practice, 4-Tier Difficulty Ladder & XP — all tiers open, Mock Exam), and `useProgress.ts` (`localStorage` persistence).

### Phase 6: Strict Automated Integrity Tests & Real Browser QA
Load `references/qa-and-deploy.md`.
1. Write and run `src/data/__tests__/integrity.test.ts` verifying every pedagogical, 3D round-trip, quiz balance, shuffler, Mock Exam, and XP invariant.
2. Run `npx tsc --noEmit && npm run test && npm run build && npm run build:single` — must exit `0` with all tests passing.
3. Start `npm run preview` (`IsDaemon: true`) and run real **Browser Subagent QA** across every major view (Lesson 00, Lesson + 3D + Mini-Lab, Comparison Arena 3D, Decision Wizard, QuizCenter all 3 modes + Mock Exam report, Study Sheet & Certificate, Light & Dark themes) verifying **0 console errors, 0 WebGL errors, zero raw backticks, zero clipped RTL/LTR badges**. Fix any visual/copy polish issues and re-run tests & builds.

### Phase 7: Publishing & Handoff
1. Prepare dual build (`dist/` for web + `dist-single/index.html` standalone offline file) and `.github/workflows/deploy.yml`.
2. If the user approved GitHub Pages publishing (or confirms when offered): create/use a public GitHub repository, push to `main`, enable GitHub Pages (`build_type=workflow`), watch `gh run watch --exit-status` until `deploy` succeeds, and deliver the live public URL + repo URL + `walkthrough.md`.
3. Never tell the user to open `localhost` on their own machine; always direct them to the live GitHub Pages URL or standalone file/preview artifact.
