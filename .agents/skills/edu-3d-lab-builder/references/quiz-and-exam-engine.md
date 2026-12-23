# 4-Tier Quiz Bank, Anti-Guessing & University Mock Exam Blueprint

This blueprint prevents students from gaming quizzes (e.g., clicking Option 1 blindly) and turns every single question — right OR wrong — into an active teaching moment.

---

## 1. Difficulty Tiers & XP Progression
Every question carries a mandatory `difficulty` tier, `category`, `hint`, and `optionExplanations`:

| Tier | Arabic Label | English Label | XP Reward | Pedagogical Role |
| :--- | :--- | :--- | :---: | :--- |
| `easy` | سهل | Easy | `10 XP` | Core concept recall, everyday analogy, basic role identification |
| `medium` | متوسط | Medium | `20 XP` | 3D flow tracing, choosing the right mechanism in a standard scenario |
| `hard` | صعب | Hard | `35 XP` | Debugging real code/wire/formula/case snippets, trade-off analysis |
| `expert` | خبير | Expert | `50 XP` | Production architecture / clinical / engineering failure modes & interview scenarios |

- **5 Engineering / Academic Ranks (`computeXpSummary`)**: Scale thresholds cleanly from `0%` to `85%+` of `maxXp` (e.g., مبتدئ / متدرّب / محلّل / مهندس / خبير معماري).
- **Zero Artificial Locks**: All 4 difficulty tiers are **freely accessible** from day one so advanced university students can jump straight to `Hard` or `Expert` while beginners climb from `Easy`.

---

## 2. Modular Bank Organization (`src/data/quizzes/`)
Never dump 150 questions into one monolithic file. Split cleanly by pillar + exam file:
- `src/data/quizzes/<pillar1>Quizzes.ts`
- `src/data/quizzes/<pillar2>Quizzes.ts`
- `src/data/quizzes/<pillar3>Quizzes.ts`
- `src/data/quizzes/examQuizzes.ts` — Cross-concept university & interview scenarios (`3 medium + 5 hard + 7 expert` for Full Scale; `3 medium + 4 hard + 3 expert` for Compact Scale).
- `src/data/quizzes.ts` — Aggregator exporting `DIFFICULTY_ORDER`, `DIFFICULTY_META`, balanced `CONCEPT_QUIZ_BANK`, `UNIVERSITY_EXAM_SCENARIOS`, `ALL_QUIZZES`, `shuffleQuizOptions`, `computeXpSummary`, `generateMockExam`, `gradeMockExam`.

### Question Quota Per Lesson
- **Full University Scale**: Exactly **9 questions per lesson** (`3 easy + 2 medium + 2 hard + 2 expert`).
- **Compact Scale**: Exactly **6 questions per lesson** (`2 easy + 2 medium + 1 hard + 1 expert`).
- **Domain Snippets (`codeSnippet?: { title: string; language: string; code: string }`)**: At least **15–20%** of the entire bank (`20+` in a 150-question bank) MUST include a concrete domain artifact (code block, HTTP/JSON/Protobuf wire payload, physics equation/circuit values, lab vitals, or accounting ledger) that the student inspects to solve the question.

---

## 3. Anti-Guessing Mechanics (Enforced by Vitest)
1. **Deterministic Balanced Base Distribution (`balanceQuestionOptions`)**:
   - Rotate each question's `options` and `optionExplanations` in lockstep using a deterministic target slot (`index % 4`) so `correctIndex` is spread evenly across `0, 1, 2, 3` (~25% each).
2. **Runtime Fisher-Yates Shuffling (`shuffleQuizOptions(question, seed)`)**:
   - Shuffle the 4 options at runtime per attempt so memorizing "Option B" never works across sessions.
3. **4 Tailored Per-Option Explanations (`optionExplanations: [string, string, string, string]`)**:
   - Every single option MUST have its own specific explanation (`> 12` chars).
   - When a student selects a **wrong** option in Practice mode:
     - Show specifically **why THAT option is wrong** (never a generic "Wrong answer!").
     - Offer two choices: **«حاول مرة أخرى بنفسك»** (Try Again) OR **«اكشف الإجابة الصحيحة وشرحها»** (Reveal Answer & Explanation).
4. **Socratic Hint Before Answering (`hint: string`)**:
   - Every question includes an optional collapsible **«تلميح ذكي قبل الحل»** button that nudges the student's thinking without spoiling the answer.
5. **Clean Rule Prefix Handling**:
   - When rendering a summary takeaway box (e.g. `القاعدة الذهبية:`), strip any duplicate leading `القاعدة الذهبية:` from the explanation string so it never renders twice.

---

## 4. Three QuizCenter Modes (`QuizCenter.tsx` & `MockExamView.tsx`)
1. **Mode 1 — Multi-Filter Practice**:
   - Filter by **Difficulty Tier** (`الكل / سهل / متوسط / صعب / خبير`), **Pillar / Scope** (including cross-concept Exam Scenarios), **Specific Concept**, and **«غير المحلولة فقط»** (Unsolved Only).
2. **Mode 2 — 4-Tier Difficulty Ladder & XP Dashboard**:
   - Header strip displaying current **Rank**, **Total XP / Max XP**, progress bar, and **Best Mock Exam %**.
   - 4 interactive tier cards showing `solved / total`, XP value, and 1-click jump straight into practicing that tier.
3. **Mode 3 — University Mock Exam (`MockExamView.tsx`)**:
   - **Setup**: Choose question count (`15` or `25`), mix (`balanced` across all tiers vs `hardcore` medium/hard/expert only), and optional countdown timer (`0 / 15 / 25` min).
   - **Running Exam**: Question number palette (answered/current dots), live timer pill (`direction: ltr`), and **ZERO spoilers** (no correctness feedback or hints until submission).
   - **Diagnostic Report**: Final score `%`, university grade (`ممتاز / جيد جداً / جيد / مقبول / يحتاج مراجعة`), earned XP, breakdown bars by difficulty & pillar, **Weak Topics list with direct jump buttons to their 3D lessons**, and full question-by-question review with all 4 explanations.

---

## 5. Persistent Progress & Certificate Sync (`useProgress.ts`)
Store in `localStorage` (versioned key, backwards-compatible defaults):
- `completedLessonIds: string[]`
- `solvedQuizIds: string[]`
- `bestExamScorePct: number | null`
- `examsCompleted: number`
- Automatically merge any correctly answered Mock Exam questions into `solvedQuizIds` so students earn their XP and see updated Rank, XP, Best Exam %, and 4-tier badges immediately on their printable **PDF Student Certificate**.
