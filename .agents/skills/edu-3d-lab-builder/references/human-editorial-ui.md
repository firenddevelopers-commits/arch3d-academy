# Nawah One · نواة ون Design System & Editorial UI Blueprint

Every educational platform created by `edu-3d-lab-builder` uses the **Nawah One · نواة ون** visual identity by default — **cool, structured, exact, and quiet**: mostly White & Mist with Core Navy ink, Nawah Blue carrying structure, and Signal Cyan marking the single focal point. **No hype, no gradients, no neon glows, no AI clichés.**

> Always load the master tokens and SVG assets from `assets/nawah/` via `get_skill_resources`. **Never redraw or retype the logo, and never guess hex codes.**

---

## 1. Brand Identity & Core Palette (`assets/nawah/tokens/nawah-tokens.css`)

| Role | Light Mode | Dark Mode (`[data-theme="dark"]`) | Usage |
| :--- | :--- | :--- | :--- |
| **Page Background (`--color-bg`)** | `#FFFFFF` | `#09152E` | Primary page canvas |
| **Surface / Card (`--color-surface`)** | `#E8EDF6` (Mist) | `#12203E` | Cards, panels, sidebar, info callouts |
| **Elevated / Highlight (`--color-surface-strong`)** | `#F1F6FE` | `#1B2A4A` | Active panels, subtle table headers, code frames |
| **Border (`--color-border`)** | `#BEC4CD` | `#1C2E52` | Crisp `1px` dividers and outlines (no heavy drop shadows) |
| **Primary Text (`--color-text`)** | `#1B2A4A` (Core Navy) | `#ECEFF6` | All headings and body prose |
| **Secondary Text (`--color-text-muted`)** | `#5B6577` (Slate) | `#A4ABB7` | Captions, metadata, helper notes |
| **Primary Action (`--color-primary`)** | `#4D6FB0` (Nawah Blue) | `#8CA4D0` | Primary buttons, active borders, key diagrams |
| **Primary Hover (`--color-primary-strong`)** | `#334B7B` | `#ADBFE0` | Hover/pressed state, small links on Mist (`#405D95`) |
| **On-Primary Text (`--color-on-primary`)** | `#FFFFFF` | `#09152E` | Button text on primary fill |
| **Focal Signal (`--color-accent`)** | `#2FA7C9` (Signal Cyan) | `#60B8D5` | Active 3D signal, progress indicator, single focal mark |
| **On-Accent Text (`--color-on-accent`)** | `#1B2A4A` | `#09152E` | Text inside a cyan badge/fill (NEVER white!) |
| **Success (`--color-success`)** | `#267B4C` (`#EBF9EF` soft) | `#8CB99B` | Correct answers, completed journeys, Easy tier |
| **Warning (`--color-warning`)** | `#944D04` (`#FFF5EA` soft) | `#DDAB7D` | Misconception alerts, Hard tier, caution banners |
| **Danger (`--color-danger`)** | `#B63B35` (`#FFF2F0` soft) | `#E19890` | Wrong options, Expert tier, error flows |

### Non-Negotiable WCAG Contrast Rules
1. **Signal Cyan (`#2FA7C9`) is NEVER text on white (`#FFFFFF`) and white text is NEVER placed on Signal Cyan** (`2.80:1` fails!). On light backgrounds, Signal Cyan is strictly for shapes, thin lines, progress bars, 3D active trails, and small icons; any text sitting on cyan MUST be **Core Navy (`#1B2A4A`)**. On Core Navy dark surfaces, Signal Cyan text passes AA (`5.07:1`).
2. **Links and small text on Mist (`#E8EDF6`)** MUST use **Blue 600 (`#405D95`)** (not `#4D6FB0`, which only reaches `4.24:1` on Mist).
3. **One accent per layout**: Use Signal Cyan sparingly like the cyan flag of the `1` in the Nawah One symbol — to highlight the single thing that matters most right now.
4. **Zero AI Clichés**: No multi-color gradients, no neon `box-shadow` halos, no glassmorphism blur spam. Keep elevation crisp and flat-structured with `1px solid var(--color-border)`.

---

## 2. Official Bundled Logo & Favicon Rules (`assets/nawah/`)
Never redraw the open-ring `1` mark or retype `NAWAH ONE` / `نواة ون` in a font. Copy the needed SVGs directly from `assets/nawah/logo/` and `assets/nawah/favicon.svg`:

| Placement | Light Theme File | Dark Theme File |
| :--- | :--- | :--- |
| **Arabic RTL Header (Default)** | `nawah-logo-horizontal-ar-primary.svg` | `nawah-logo-horizontal-ar-reverse.svg` |
| **English LTR Header** | `nawah-logo-horizontal-primary.svg` | `nawah-logo-horizontal-reverse.svg` |
| **PDF Certificate / Study Sheet / Cover** | `nawah-logo-bilingual-primary.svg` | `nawah-logo-bilingual-reverse.svg` |
| **Compact / Square Slot** | `nawah-logo-stacked-primary.svg` | `nawah-symbol-reverse.svg` |
| **Symbol >= 48 px** | `nawah-symbol-primary.svg` | `nawah-symbol-reverse.svg` |
| **Small Icon (16–32 px)** | `nawah-symbol-small-primary.svg` | `nawah-symbol-small-reverse.svg` |
| **Browser Favicon (`index.html`)** | `assets/nawah/favicon.svg` | same |

### Logo Non-Negotiables
- **NEVER mirror the logo or symbol in RTL!** The ring opening always faces half-past-ten with the cyan flag pointing out. (In Arabic layouts, `nawah-logo-horizontal-ar-*` already places the unmirrored symbol on the right side of the Arabic wordmark.)
- **Clear space**: Keep clear padding at least equal to the height of the cyan flag on all four sides.
- **Minimum widths**: Horizontal logo `>= 96px`, bilingual logo `>= 120px`; below `32px` use `nawah-symbol-small-*`.
- **Never** stretch, rotate, recolor, add drop shadows, or place the logo over busy backgrounds.

---

## 3. Typography Rules (`assets/nawah/tokens/nawah-type.css`)
Load Google Fonts in `index.html`:
```html
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Inter+Tight:wght@400;500;600;700&family=IBM+Plex+Sans+Arabic:wght@400;500;600;700&family=IBM+Plex+Mono:wght@400;500&display=swap" />
```
- **Web Arabic (`--font-ar`)**: `'IBM Plex Sans Arabic', 'Segoe UI', Tahoma, sans-serif` — **IMPORTANT LICENSE RULE**: Never self-host `Thmanyah Sans` on public websites; always use `IBM Plex Sans Arabic` on the web.
- **English (`--font-en`)**: `'Inter Tight', 'Segoe UI', system-ui, sans-serif` (700/600 headings, 400/500 body).
- **Code / Data / Numbers (`--font-mono`)**: `'IBM Plex Mono', ui-monospace, Consolas, monospace` with **Western digits (`0–9`)** in both Arabic and English.
- **Arabic Sizing & Spacing**:
  - Set Arabic ~10% larger than English (`18px` body vs `16px` EN, `line-height: 1.85` for body, `1.45` for headings).
  - **NEVER letter-space Arabic** (`letter-spacing: 0 !important;` — tracking breaks Arabic letter joins).
  - **NEVER use italics in Arabic** — emphasize with weight (`600`/`700`) or `Nawah Blue` (`#4D6FB0` on white / `#405D95` on Mist).
  - Right-align Arabic (`text-align: right;`), never justify body text on screen, keep line lengths around `50–65` characters.

---

## 4. Mapping Course Layers & Quiz Difficulty Badges to Nawah Scales
Use Nawah One's official 50–950 semantic scales from `nawah-tokens.css`:
- **Pillar / Layer Badges**:
  - Pillar 1: `--nawah-blue-600` (`#405D95`) on `--nawah-blue-50` (`#F1F6FE`)
  - Pillar 2: `--nawah-cyan-700` (`#187290`) on `--nawah-cyan-50` (`#EFFAFF`) *(AA compliant dark cyan ink!)*
  - Pillar 3: `--nawah-green-600` (`#267B4C`) on `--nawah-green-50` (`#EBF9EF`)
  - Pillar 4: `--nawah-orange-700` (`#944D04`) on `--nawah-orange-50` (`#FFF5EA`)
- **Difficulty Tier Badges (`.diff-badge`)**:
  - `.diff-easy` → `--nawah-green-600` on `--nawah-green-50`
  - `.diff-medium` → `--nawah-blue-600` on `--nawah-blue-50`
  - `.diff-hard` → `--nawah-orange-700` on `--nawah-orange-50`
  - `.diff-expert` → `--nawah-red-600` on `--nawah-red-50`

---

## 5. Hard-Won RTL & Layout Reliability Checklist
1. **LTR Bidi Isolation inside RTL**: Always apply `direction: ltr; unicode-bidi: isolate;` to `.metric-value`, `.step-counter`, `.exam-timer-pill`, HUD counters (`3 / 6`, `120 ms`, `85%`), code blocks, and wire/formula boxes.
2. **Comparison Header Alignment**: Give side-by-side comparison card headers `min-height: 76px;` and set `white-space: nowrap;` on `.tag-chip` / `.diff-badge` pills so adjacent 3D viewports align on the exact same baseline.
3. **Zero Nested Interactive Controls**: Never render `<button>` inside `<button>` (e.g., never wrap interactive glossary triggers inside quiz choice buttons).
4. **Printable PDF Study Sheet & Certificate (`@media print`)**:
   - Hide `.topbar`, `.sidebar`, `.no-print`, buttons, and interactive filters during print.
   - Reset `background: #ffffff; color: #1B2A4A; box-shadow: none;` and set `break-inside: avoid;` on cheat-sheet cards and `.certificate-frame`.
   - Place `nawah-logo-bilingual-primary.svg` cleanly in the certificate header (with proper clear space) alongside Student Name, Course Title, Completion Date, Rank, Total XP, Best Mock Exam %, and 4-Tier Breakdown.
