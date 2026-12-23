# BSHM — brand foundation (v0.2)

Single source of truth for the website's design tokens is `src/app/globals.css` (`@theme`).
This folder mirrors them for documents, slides, e-mail signatures and print.

> Renamed from the working title "SEFIK" to **BSHM** (Dec 2026). The capability statement was re-issued as `public/downloads/BSHM_Corporate_Capability_Statement.pdf`
> (source: `docs/services/BSHM_Corporate_Capability_Statement.html`, printed with headless Chrome).

## Logo — `logo/`
- `bshm-logo.svg` — full logo: symbol + wordmark (source: `BSHM-vectors/BSHM-01.svg`).
- `bshm-mark.svg` — symbol only (avatars, favicon: also served as `src/app/icon.svg`).
- Logo colours: Midnight Navy `#071D4E`, Vermilion Red `#E6321C`.
- `BSHM-vectors/` and `BSHM-vectors.zip` are the originals as delivered.
- Website component: `src/components/Logo.tsx` (inline SVG; keep in sync with the files above).

## Corporate colour palette — see `colors.json`
Primary (from the corporate palette sheet):
- **Midnight Navy** `#071D4E` — trust, expertise and stability
- **Vermilion Red** `#E6321C` — energy, innovation and ambition
- **Pure White** `#FFFFFF` — clarity and simplicity

Supporting tones used by the website (derived from navy/red, defined in `src/app/globals.css`):
`#2B3F6E` navy-soft, `#C42A15` red-deep (small red text), `#DB2E19` red-cta (buttons with white text — white on `#E6321C` is only 4.3:1), `#8690A5` field (form borders),
`#D6DBE6` hairlines, `#F1F3F8` tint, `#55607A` body-copy grey.

## Typography
- **Lato** (Latin, Latin-Extended for Turkish) — headings 900, body 400/700.
- **Noto Sans JP** for Japanese. Japanese text: no italics, line-height ≈ 1.9, strict line breaking.

## Open
- Katakana rendering of the name (ビーエスエイチエム?) to be confirmed with a native speaker.
- Photography / illustration style, slide and letterhead templates.
