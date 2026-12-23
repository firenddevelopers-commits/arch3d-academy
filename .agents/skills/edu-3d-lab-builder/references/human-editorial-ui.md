# Human Editorial UI & Design System Blueprint (Zero AI Neon)

Students spend 30–90 minutes studying inside an educational platform. Dark cyber-neon, glowing purple gradients, and glassmorphic clichés immediately scream "AI-generated" and cause severe eye fatigue. Use this **Warm Paper Academic Book** design system in clean **Vanilla CSS** (no Tailwind).

---

## 1. Visual Identity Rules
- **Default Theme = Warm Paper Light Mode (`#FAF7F2`)**: Feels like a beautifully typeset modern university textbook / drafting notebook.
- **Optional Theme = Calm Warm Dark Mode (`#151412`)**: Charcoal espresso warmth — NEVER harsh `#000000` or `#0a0f1f` cyber-blue. Switching themes MUST also synchronize the 3D scene's background, floor, fog, and lighting in real time.
- **Zero AI Clichés**:
  - NO purple-pink gradients, NO neon `box-shadow` glows, NO pulsing rainbow borders, NO generic hero stock illustrations.
  - Use crisp `1px solid var(--border-subtle)` warm stone borders, subtle paper elevation shadows, and muted academic drafting ink accents (Deep Cobalt `#1D4ED8`, Warm Ochre/Terracotta `#B45309`, Forest Green `#15803D`, Crimson Rose `#BE123C`).
- **Typography**:
  - Load `IBM Plex Sans Arabic` (400, 500, 600, 700) for Arabic/UI prose and `JetBrains Mono` (400, 500, 600) for code, equations, wire payloads, and counters.
  - Include an inline SVG `<link rel="icon" href="data:image/svg+xml,..." />` in `index.html` to prevent `404 favicon.ico` console errors.

---

## 2. Canonical `src/styles/tokens.css`
```css
:root,
[data-theme='light'] {
  /* Warm Paper & Ink Surfaces */
  --bg-canvas: #faf7f2;
  --bg-surface-1: #ffffff;
  --bg-surface-2: #f4efe6;
  --bg-surface-3: #ebe4d8;
  --bg-elevated: #ffffff;
  --bg-glass: rgba(250, 247, 242, 0.92);
  --bg-code: #1f1d1a;
  --bg-story: #fdfaf3;

  /* Warm Stone Borders */
  --border-subtle: #e7e0d4;
  --border-default: #d8cfc0;
  --border-strong: #bfb3a0;

  /* Ink Typography Hierarchy */
  --text-primary: #1f1c18;
  --text-secondary: #433e37;
  --text-muted: #6e665c;
  --text-dim: #8c8378;
  --text-on-code: #f1ede6;

  /* Authentic Academic Drafting Accents (Zero Neon) */
  --accent-primary: #1d4ed8;
  --accent-primary-strong: #1e40af;
  --accent-primary-soft: rgba(29, 78, 216, 0.09);
  --accent-primary-ink: #ffffff;

  /* Pillar / Layer Semantic Colors (Adapt semantic names to domain) */
  --layer-1: #1d4ed8;
  --layer-1-soft: rgba(29, 78, 216, 0.09);
  --layer-2: #b45309;
  --layer-2-soft: rgba(180, 83, 9, 0.1);
  --layer-3: #15803d;
  --layer-3-soft: rgba(21, 128, 61, 0.1);
  --layer-4: #7c3aed;
  --layer-4-soft: rgba(124, 58, 237, 0.09);

  /* Status & Difficulty Badges */
  --status-success: #15803d;
  --status-success-soft: rgba(21, 128, 61, 0.1);
  --status-warning: #b45309;
  --status-warning-soft: rgba(180, 83, 9, 0.1);
  --status-danger: #be123c;
  --status-danger-soft: rgba(190, 18, 60, 0.09);

  --font-sans: 'IBM Plex Sans Arabic', 'Segoe UI', system-ui, -apple-system, sans-serif;
  --font-mono: 'JetBrains Mono', 'Fira Code', ui-monospace, SFMono-Regular, Menlo, monospace;

  --radius-sm: 6px;
  --radius-md: 10px;
  --radius-lg: 14px;
  --radius-xl: 18px;
  --shadow-sm: 0 1px 2px rgba(31, 28, 24, 0.06);
  --shadow-md: 0 4px 16px rgba(31, 28, 24, 0.06), 0 1px 3px rgba(31, 28, 24, 0.04);
  --shadow-lg: 0 12px 32px rgba(31, 28, 24, 0.1);

  --topbar-height: 64px;
  --sidebar-width: 296px;
}

[data-theme='dark'] {
  --bg-canvas: #151412;
  --bg-surface-1: #1d1b18;
  --bg-surface-2: #25221e;
  --bg-surface-3: #2f2b26;
  --bg-elevated: #292621;
  --bg-glass: rgba(21, 20, 18, 0.92);
  --bg-code: #12110f;
  --bg-story: #221f1a;

  --border-subtle: rgba(235, 227, 213, 0.1);
  --border-default: rgba(235, 227, 213, 0.17);
  --border-strong: rgba(235, 227, 213, 0.3);

  --text-primary: #f2eee6;
  --text-secondary: #d4cdc0;
  --text-muted: #a39b8e;
  --text-dim: #7d7569;
  --text-on-code: #ede8df;

  --accent-primary: #60a5fa;
  --accent-primary-strong: #3b82f6;
  --accent-primary-soft: rgba(96, 165, 250, 0.14);
  --accent-primary-ink: #0f172a;

  --layer-1: #60a5fa;
  --layer-1-soft: rgba(96, 165, 250, 0.14);
  --layer-2: #f59e0b;
  --layer-2-soft: rgba(245, 158, 11, 0.14);
  --layer-3: #4ade80;
  --layer-3-soft: rgba(74, 222, 128, 0.14);
  --layer-4: #a78bfa;
  --layer-4-soft: rgba(167, 139, 250, 0.14);

  --status-success: #4ade80;
  --status-success-soft: rgba(74, 222, 128, 0.14);
  --status-warning: #fbbf24;
  --status-warning-soft: rgba(251, 191, 36, 0.14);
  --status-danger: #fb7185;
  --status-danger-soft: rgba(251, 113, 133, 0.14);
}
```

---

## 3. Hard-Won RTL & Layout Reliability Checklist
Every site built with this skill MUST enforce these exact CSS protections learned from live browser QA:
1. **LTR Bidi Isolation inside RTL**: Always apply `direction: ltr; unicode-bidi: isolate;` to:
   - `.metric-value`, `.step-counter`, `.exam-timer-pill`, HUD counters (`3 / 6`, `120 ms`, `4.2 V`, `85%`), code blocks, and wire/formula boxes. Otherwise browsers flip slashes, arrows, and units backward in RTL.
2. **Prevent Wrapping Distortion in Comparison Headers**: Give side-by-side comparison card headers a consistent `min-height: 76px;` and set `white-space: nowrap;` on `.tag-chip` / `.diff-badge` pills so adjacent 3D viewports align horizontally on the exact same baseline.
3. **Zero Nested Interactive Controls**: Never render `<button>` inside `<button>` (e.g., inside quiz choice cards or sidebar items).
4. **Difficulty Tier Badges (`.diff-badge`)**:
   - `.diff-easy` → Forest green soft background + green ink
   - `.diff-medium` → Cobalt blue soft background + blue ink
   - `.diff-hard` → Warm ochre soft background + ochre ink
   - `.diff-expert` → Deep crimson soft background + crimson ink
5. **Responsive Shell**: Sticky top navigation (`64px`), collapsible left/right course sidebar (`296px`) with progress bar, and clean single-column mobile fallback (`< 960px`).

---

## 4. Printable PDF Study Sheet & Certificate (`@media print`)
Every platform MUST include a **Study Sheet & Certificate** page (`StudySheetAndCert.tsx`) with clean `@media print` CSS:
- Hide `.topbar`, `.sidebar`, `.no-print`, buttons, and interactive filters during printing.
- Reset `background: #ffffff; color: #111111;` and `box-shadow: none;` for crisp paper/PDF output.
- Use `break-inside: avoid;` on cheat-sheet cards and `.certificate-frame`.
- Certificate displays: Student Name (live editable input), Course Title, Completion Date, Lessons Completed, **Engineering/Academic Rank**, **Total XP**, **Best Mock Exam Score %**, and **4-Tier Difficulty Breakdown**.
