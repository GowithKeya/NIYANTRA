---
version: alpha
name: NIYANTRA Minimal Light (Vercel Minimal Light)
description: A stark, spacious, high-contrast light design system with restrained monochrome styling, crisp 1px structural borders, and precise Geist typography for NIYANTRA AI Security Checkpoint & Action Governance.
colors:
  primary: "#171717"
  secondary: "#6b7280"
  tertiary: "#e5e7eb"
  neutral: "#fafafa"
  surface: "#ffffff"
  on-surface: "#171717"
  error: "#dc2626"
  border: "#e5e7eb"
  shadow: "#ebebeb"
  allow: "#15803d"
  review: "#b45309"
typography:
  headline-display:
    fontFamily: Geist Sans
    fontSize: 64px
    fontWeight: 400
    lineHeight: 64px
    letterSpacing: -3.84px
  headline-lg:
    fontFamily: Geist Sans
    fontSize: 50px
    fontWeight: 400
    lineHeight: 56px
    letterSpacing: -3.36px
  headline-md:
    fontFamily: Geist Sans
    fontSize: 39px
    fontWeight: 400
    lineHeight: 47px
    letterSpacing: 0px
  headline-sm:
    fontFamily: Geist Sans
    fontSize: 31px
    fontWeight: 400
    lineHeight: 37px
    letterSpacing: 0px
  body-lg:
    fontFamily: Geist Sans
    fontSize: 24px
    fontWeight: 400
    lineHeight: 36px
    letterSpacing: -0.96px
  body-md:
    fontFamily: Geist Sans
    fontSize: 16px
    fontWeight: 400
    lineHeight: 24px
    letterSpacing: 0px
  body-sm:
    fontFamily: Geist Sans
    fontSize: 14px
    fontWeight: 400
    lineHeight: 20px
    letterSpacing: 0px
  label-lg:
    fontFamily: Geist Sans
    fontSize: 16px
    fontWeight: 500
    lineHeight: 24px
    letterSpacing: 0px
  label-md:
    fontFamily: Geist Sans
    fontSize: 14px
    fontWeight: 500
    lineHeight: 20px
    letterSpacing: 0px
  label-sm:
    fontFamily: Geist Sans
    fontSize: 12px
    fontWeight: 500
    lineHeight: 16px
    letterSpacing: 0px
rounded:
  none: 0px
  sm: 4px
  md: 8px
  lg: 12px
  xl: 16px
  full: 9999px
spacing:
  xs: 2px
  sm: 12px
  md: 20px
  lg: 32px
  xl: 80px
components:
  button-primary:
    backgroundColor: "{colors.primary}"
    textColor: "{colors.surface}"
    typography: "{typography.label-md}"
    rounded: "{rounded.full}"
    padding: 12px
    height: 40px
  button-primary-hover:
    backgroundColor: "#2e2e2e"
    textColor: "{colors.surface}"
    typography: "{typography.label-md}"
    rounded: "{rounded.full}"
    padding: 12px
    height: 40px
  button-secondary:
    backgroundColor: "transparent"
    textColor: "{colors.primary}"
    borderColor: "{colors.border}"
    typography: "{typography.label-md}"
    rounded: "{rounded.full}"
    padding: 12px
    height: 40px
  button-tertiary:
    backgroundColor: "transparent"
    textColor: "{colors.primary}"
    typography: "{typography.label-md}"
    rounded: "{rounded.none}"
    padding: 0px
  card:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.on-surface}"
    borderColor: "{colors.border}"
    rounded: "{rounded.md}"
    padding: 16px
  card-subtle:
    backgroundColor: "{colors.neutral}"
    textColor: "{colors.on-surface}"
    borderColor: "{colors.border}"
    rounded: "{rounded.md}"
    padding: 16px
  input:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.on-surface}"
    borderColor: "{colors.border}"
    typography: "{typography.body-md}"
    rounded: "{rounded.md}"
    padding: 12px
  chip:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.on-surface}"
    borderColor: "{colors.border}"
    typography: "{typography.label-sm}"
    rounded: "{rounded.full}"
    padding: 8px
---

## Overview
NIYANTRA adopts a minimal, monochrome, spacious light design system derived from **Vercel Minimal Light**. The interface communicates deterministic security confidence through restraint: an airy `#FAFAFA` page wash, crisp `#FFFFFF` content surfaces, `1px` `#E5E7EB` structural borders, and near-black `#171717` ink for primary typography, navigation emphasis, and call-to-action controls.

Color outside the monochrome core is reserved strictly for security governance telemetry (`ALLOW`, `REVIEW`, `BLOCK` / `error: #DC2626`) so policy violations and risk states remain immediately legible without decorative gradients or neon clutter.

## Colors
- **Primary (`#171717`):** Near-black ink for primary headings, filled primary pill CTAs, active tabs, and high-contrast icons.
- **Secondary (`#6B7280`):** Muted neutral gray for secondary navigation links, helper labels, timestamps, and supporting copy.
- **Tertiary (`#E5E7EB`):** Light neutral border and divider token for subtle separation between controls, tables, and workspace columns.
- **Neutral (`#FAFAFA`):** Default page background wash (`--background`) and recessed code/preview surfaces.
- **Surface (`#FFFFFF`):** Crisp white surface for cards, modals, inputs, interactive 3D viewport framing, and workbench panels.
- **On-surface (`#171717`):** Primary body copy and label ink on `#FFFFFF` and `#FAFAFA`.
- **Error (`#DC2626`):** Reserved strictly for `BLOCK` verdicts, `CRITICAL` risk thresholds, and destructive/validation failures.
- **Shadow (`#EBEBEB`):** Subtle hairline shadow token (`0 1px 2px #ebebeb` or `0 4px 16px #ebebeb`) for floating modals and elevated interactive panels.
- **Restrained Governance Semantics:** `ALLOW` (`#15803D` on `#F0FDF4` with `#BBF7D0` border) and `REVIEW` (`#B45309` on `#FFFBEB` with `#FDE68A` border) are used sparingly in policy decision pills and risk gauges.

## Typography
**Geist Sans** (`--font-geist-sans`) is the primary typeface across marketing and workbench UI, paired with **Geist Mono** (`--font-geist-mono`) strictly for code payloads, SARIF/JSON exports, audit fingerprints, and numeric telemetry.

- Headings are **lightweight (`font-weight: 400`)** with tight negative letter-spacing at display scales (`-0.06em` / `-3.84px` on `64px` display, `-3.36px` on `50px` large headings).
- Avoid heavy `font-black` / `font-extrabold` display weights or excessive all-caps styling on headings; rely on size, whitespace, and contrast for hierarchy.
- Buttons, navigation links, and form labels use medium weight (`500`) via `label-md` (`14px`) and `label-sm` (`12px`).

## Layout
- Maintain generous whitespace and wide, measured alignment (`max-w-7xl` containers with `py-16` / `80px` vertical section rhythm and `20px–32px` grid gaps).
- Keep the landing hero centered and airy on the `#FAFAFA` wash, transitioning cleanly into `1px` bordered `#FFFFFF` sections for the 3D Orbital Gate, Field Evidence Timeline, and Comparison Matrix.
- Keep the Dual-Checkpoint Workspace (`/dashboard`) crisp and developer-tool focused: clean 2-column grids, flat `#FFFFFF` cards, recessed `#FAFAFA` code editors, and clear visual hierarchy without heavy background fills.

## Elevation & Depth
- **Border-led hierarchy:** Prefer `1px solid #E5E7EB` structural borders over layered shadows.
- Avoid multi-layer drop shadows, neon glows, colorful gradients, and dark glassmorphism.
- Floating overlays (such as the 3D agent inspector drawer and the Flow HITL Escalation modal) use `#FFFFFF` surfaces with `1px solid #E5E7EB` and a subtle `#EBEBEB` shadow.

## Shapes
- **Pill interactive controls (`rounded-full`):** Primary CTAs, secondary outlined buttons, status chips, and compact filter pills use `rounded-full` with `40px` (`h-10`) standard button height.
- **Soft-rectangle containers (`rounded-md` / `8px`):** Cards, form inputs, textareas, tabs, and data tables use `rounded-md` (`8px`). Code blocks and nested evidence rows use `rounded-sm` (`4px`) or `rounded-md`.

## Application Mapping & Theme Toggle
1. **Light & Dark Modes (`ThemeProvider.tsx`, `globals.css`):** Defaults to **Vercel Minimal Light** (`#fafafa` / `#ffffff` / `#171717` / `#e5e7eb`) and toggles cleanly to **Vercel Minimal Dark** (`#0a0a0a` background, `#111111` surface, `#171717` subtle surface, `#262626` borders, `#ededed` primary ink, `#a1a1aa` secondary) via the `SiteHeader` theme pill (`localStorage` key `niyantra-theme`).
2. **Header & Footer (`SiteHeader.tsx`, `src/app/layout.tsx`):** Translucent sticky bar (`bg-surface/90`) with `1px` `border-border` hairline, monochrome `NIYANTRA` mark, desktop nav + collapsible mobile hamburger drawer (`< md`), theme toggle pill, and `Open Dashboard` pill CTA.
3. **Responsive Breakpoints:**
   - **Mobile (`375px`):** Single-column cards, collapsible mobile header menu, stacked hero CTAs, compact `360px` 3D viewport with footer agent selector bar and bottom-sheet telemetry drawer, and inline comparison column labels.
   - **Tablet (`768px`):** 2-column tab selector, 2-column Five-Agent Trace cards (`sm:grid-cols-2 lg:grid-cols-5`), and 2-column Audit Record grid.
   - **Desktop (`1024px+`):** Full 5-column agent telemetry row, 12-column scanner/gateway grids, and 4-column Audit Record bar.

## Do's and Don'ts
- **Do** keep surfaces overwhelmingly `#FFFFFF` and `#FAFAFA` with `#171717` ink and `#E5E7EB` 1px borders.
- **Do** use lightweight `400` headings with tight negative tracking on `headline-display` and `headline-lg`.
- **Do** use `rounded-full` pill buttons (`h-10` / `40px` height) for primary/secondary actions and `rounded-md` (`8px`) for cards and inputs.
- **Do** reserve `#DC2626` (`error`) and muted semantic greens/ambers strictly for security verdicts (`BLOCK`, `ALLOW`, `REVIEW`) and risk levels.
- **Don't** use dark obsidian `#130924` backgrounds, cyan/purple gradients, neon glow shadows, or glassmorphic blur cards.
- **Don't** over-round cards (`rounded-3xl`) or crowd sections with tight padding.
