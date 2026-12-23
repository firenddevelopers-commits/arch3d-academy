# Pedagogy & Curriculum Blueprint (90–100% Comprehension System)

This blueprint distills the exact pedagogical upgrades that raised university student comprehension from **10–30%** to **90–100%**. Apply it to every new educational site regardless of subject.

---

## 1. Why Students Fail Traditional Educational Sites (Avoid These Traps)
- **Trap 1 — Jumping straight into jargon**: Dropping learners directly into advanced terminology without anchoring the foundational mental model causes immediate mental overload.
- **Trap 2 — Explaining solutions without the pain**: Describing *how* a concept works before showing *what breaks without it* turns learning into dry memorization.
- **Trap 3 — Flat single-depth prose**: Beginners drown in wire-level/mathematical detail while advanced students get bored with shallow summaries.
- **Trap 4 — Passive reading**: Reading paragraphs without triggering an interactive consequence or testing misconceptions produces an illusion of understanding.

---

## 2. Mandatory Lesson 00: "Start From Zero" (`FoundationsLesson.tsx`)
Before Concept #1, ALWAYS include a dedicated **Lesson 00** pinned at the top of the sidebar and hero CTA:
1. **4–5 Core Building Blocks in Plain Language**: Define the fundamental primitives of the entire field with everyday icons/cards (e.g., for CS: Client, Server, Request/Response, State; for Electricity: Voltage, Current, Resistance, Circuit; for Cardiology: Pump, Arteries, Veins, Valves, Oxygenation).
2. **"Why Do We Need Multiple Concepts/Models?"**: A clear visual 3-or-4-layer **Big Picture Map** showing *where* each pillar of the course sits so students never confuse concepts from different layers (like confusing `MVP` with `RPC`, or `TCP` with `HTTP`, or `Microeconomics` with `Accounting`).
3. **Interactive Mental-Model Check**: A 1-click guided path button ("Start Lesson 1 →") plus direct jump buttons into any pillar.

---

## 3. Mandatory Anatomy of Every Lesson (`src/data/pedagogyContent.ts`)
Every single lesson in the course MUST define all 6 pedagogical blocks (enforced by Vitest):

1. **Everyday Real-World Analogy (`analogyTitle`, `analogyStory`)**:
   - At least `50+` characters of concrete, relatable daily-life storytelling (restaurant waiter, post office, traffic roundabout, water pipes, library index, hospital triage) mapped 1-to-1 to the technical components.
2. **Problem Before Solution (`problemBefore`)**:
   - Concrete description of what breaks or hurts in real life *before* this concept existed.
3. **3 Progressive Reading Depth Levels** (toggle inside `LessonWorkspace.tsx`):
   - **Level 1 — مبسّط (`simple`)**: Everyday analogy + core intuition + high-level 3D tour. Hides intimidating raw syntax/equations.
   - **Level 2 — جامعي (`university`)**: Full architectural/scientific roles, trade-offs, comparison table, and interactive workbench.
   - **Level 3 — متقدم (`advanced`)**: Deep implementation details (wire bytes/hex/Protobuf for CS, formal derivations/edge cases for Physics/Math, pathophysiology/dosing nuances for Medicine, stress-test failure modes).
   - *Sync rule*: Switching the lesson reading depth automatically defaults the lesson's quiz difficulty filter to match (`simple` → `easy`, `university` → `medium/hard`, `advanced` → `expert`), while letting the student freely inspect any tier.
4. **Common Misconceptions (`commonMisconceptions: Array<{ myth: string; truth: string }>`)**:
   - At least `1–2` explicit "Many students mistakenly think X — the reality is Y" cards per lesson.
5. **When To Use vs When To Avoid (`whenToUse`, `whenToAvoid`)**:
   - Concrete engineering/practical decision criteria (feeds both the lesson summary and the Decision Wizard).
6. **Hands-On Mini-Lab Configuration (`miniApp`)**:
   - Interactive trigger labels (`happyButtonLabel`, `errorButtonLabel` or parameter controls) that visibly react when the 3D simulation completes its cycle.

---

## 4. Inline Hover Glossary & Code Span Renderer (`glossary.ts`, `GlossaryText.tsx`)
Never assume a student remembers English technical terms or jargon inside Arabic (or English) prose:
- Maintain a `GLOSSARY_ENTRIES` array with at least **20–35 core terms** for the subject.
- Each entry provides: `{ term: string; aliases?: string[]; arabicMeaning: string; simpleExplain: string; everydayExample: string }`.
- `GlossaryText.tsx` MUST:
  1. First parse inline backtick spans (`` `code` ``) into styled `<code className="mono inline-code">` spans so **zero literal backticks** ever appear in rendered prose.
  2. Match glossary terms (case-insensitive, word-boundary safe) in remaining text segments and wrap them in an accessible `<span className="glossary-term" tabIndex={0}>` with a crisp floating tooltip popover showing the plain explanation + everyday example.
  3. **NEVER nest `<button>` inside another `<button>`**: inside clickable quiz option `<button>` elements, render plain text (or inline `<code>` only), NEVER interactive glossary buttons.

---

## 5. Content Scale Profiles
| Profile | Layers / Pillars | Lessons (+ Lesson 00) | Quizzes per Lesson | Cross-Concept Exam Scenarios | Total Quizzes |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **Full University Course (Default)** | 3–4 layers | 10–15 lessons + Lesson 00 | 9 (`3E / 2M / 2H / 2X`) | 15 (`3M / 5H / 7X`) | 105–150 |
| **Compact / Fast Lab** | 2–3 layers | 5–6 lessons + Lesson 00 | 6 (`2E / 2M / 1H / 1X`) | 10 (`3M / 4H / 3X`) | 40–46 |

---

## 6. Arabic RTL Academic Writing Tone
When building in Arabic (the default):
- Write clear, warm, professor-to-student modern standard Arabic — crisp sentences, active voice, zero robotic literal translations.
- Keep internationally standard technical terms in English inline (e.g., `TCP Handshake`, `ACID`, `Ohm's Law`, `Action Potential`) followed by concise Arabic framing or auto-linked to the inline glossary.
- Avoid repetitive prefixes (e.g., never emit `"القاعدة الذهبية: القاعدة الذهبية:"` — strip duplicate label prefixes defensively in UI components).
