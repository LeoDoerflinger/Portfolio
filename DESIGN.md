# DESIGN.md · Portfolio Alternativo (Leopoldo Doerflinger)

## Design Read & Liveliness Dials

Reading this as: **Creative UI & Frontend Engineer Portfolio + Project Quoter** for **direct clients, agencies, and technical recruiters**, in a **Dual-Personality Architectural Poster / Realtime Telemetry** style, dial **ENERGY 3 / RHYTHM 3 / MOTION 2**.

- `Dial: ENERGY 3 / RHYTHM 3 / MOTION 2`

---

## 1. Visual Identity & Dual-Theme Architecture

This alternative edition merges two distinct structural references requested by the product owner while preserving 100% functional parity across both modes:

1. **Dark Mode Default (`[data-theme="dark"]` · Midnight Carbon & Telemetry Z-Grid):**
   - **Canvas & Surfaces:** Warm carbon near-black `#12130F` (`--bg-canvas`) with flush architectural panels `#171813` (`--bg-surface`) and subtle elevated wells `#1E2019` (`--bg-surface-elevated`), avoiding pure `#000000` or generic slate blue.
   - **Primary & Muted Inks:** Warm bone off-white `#E4DFDA` (`14.09:1` on `#12130F`), secondary stone `#A7A29B` (`7.36:1`), and muted technical ink `#96918A` (`5.55:1` on `#191B15`).
   - **Borders & Hairlines:** Warm charcoal vein `#3C3C38` (`1px solid`), sharp `2px`–`6px` module geometry paired with `9999px` hairline pill controls.
2. **Light Mode (`[data-theme="light"]` · Pumice Plaster & Limestone Poster Planes):**
   - **Canvas & Surfaces:** Warm plaster `#E2E2DF` (`--bg-canvas`) layered with shadowless `#F7F6F2` Limestone cards and floating pill navbar (`--bg-surface`), lifting strictly through surface contrast with zero drop shadows.
   - **Primary & Muted Inks:** Warm obsidian `#070607` (`15.58:1` on `#E2E2DF`, `18.71:1` on `#F7F6F2`), secondary charcoal `#44433F` (`7.63:1`), and muted earth `#57554F` (`5.74:1` on `#E2E2DF`).
   - **Dividers & Radii:** `1.5px dotted #070607` structural dividers in navigation and metadata strips, generous `32px`–`40px` poster card radii, and `9999px` full-pill buttons.
3. **Theme-Bound Chromatic Signal Accents (Dark = Neon Lime `#C6FF33` / Light = Electric Aqua `#00F5D4`):**
   - **Dark Mode (`#12130F`)** binds exclusively to **Neon Lime (`#C6FF33`)** with `#070607` ink on solid fills (`17.10:1` WCAG AAA) and `#C6FF33` inline signal text (`15.77:1`).
   - **Light Mode (`#E2E2DF` / `#F7F6F2`)** binds exclusively to **Electric Aqua (`#00F5D4`)** with `#070607` ink on solid fills (`14.46:1` WCAG AAA) and deep teal `#0B5D56` (`5.96:1` WCAG AA) for inline signal text.
   - All ambient telemetry (clocks, coordinates, resolutions, location tags) is omitted in favor of concise, project-focused copy and an interactive **3x3 Signal Sequence Mini-Game** in the Hero.
   - **Decode Text Transition (`js/decode.js`):** Extended to `~1350ms` (`65ms` legible glyph cadence) so each display heading visibly decodes into place.

---

## 2. Typography & Decode Text Choreography

- **Display Headings (`Anton`, fallback `Impact, Arial Narrow, sans-serif`):** Ultra-condensed poster display voice inspired by *PP Neue Corp Compact* and *Inline VF*. Used exclusively on `h1`, `h2`, hero clock/index readouts, and major section numerals with tight line-height (`0.94`–`1.04`) and `+0.02em` tracking.
- **Body & UI Workhorse (`DM Sans`, fallback `system-ui, sans-serif`):** Medium-weight (`400`–`600`) geometric clarity for descriptions, interactive cards, form fields, and quoter steps.
- **Telemetry & Code Metrics (`JetBrains Mono`, fallback `monospace`):** `12px`–`13px` tabular-numeral voice reserved for Córdoba local time (`UTC-3`), viewport coordinates, project indices (`01`..`07`), and GitHub language breakdown percentages.
- **Decode Text Transition (`js/decode.js`):** Section titles and stage headings scramble through technical glyphs (`ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789/_#`) into their final Spanish characters over `520ms` when entering the viewport or when switching active projects. Immediately bypassed when `prefers-reduced-motion: reduce` is enabled.

---

## 3. Written Decisions Log (R-31 Purpose-Gate)

- **Why this palette?** Warm carbon `#12130F` + bone `#E4DFDA` in dark mode and Pumice `#E2E2DF` + Limestone `#F7F6F2` in light mode establish a tactile, non-generic architectural poster aesthetic with `>5.5:1` verified contrast everywhere.
- **Why Neon Lime / Aqua accent?** Serves as the single high-energy signal focal point for primary CTAs, active stage indicators, and 3D isometric highlights without scattering multiple competing colors across the page.
- **Why Anton + DM Sans + JetBrains Mono?** Separates poster-scale editorial announcements (`Anton`) from readable interface prose (`DM Sans`) and tabular technical metrics (`JetBrains Mono`).
- **Why varied section rhythm (RHYTHM 3)?** Hero uses a corner-anchored Z-pattern with an interactive 3D isometric cluster + L-cut feature block; Projects uses a 4-step scroll-guided sticky showcase + horizontal catalog rail; Skills uses a sticky 4-layer isometric stack + scroll-vanishing spec cards; Contact uses a direct action matrix + mail composer.
- **Why zero drop shadows on cards?** Elevation is communicated cleanly through tonal plane contrast (`#E2E2DF` -> `#F7F6F2` in light, `#12130F` -> `#191B15` + `1px` charcoal vein in dark), avoiding floating AI-template cards.
