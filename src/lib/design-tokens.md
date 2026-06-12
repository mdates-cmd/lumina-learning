# Lumina Design Tokens

Locked in Phase A. Future sessions: read this, don't re-derive.

## Color

Raw brand values are HSL triplets in `src/app/globals.css` `:root`; shadcn
semantic tokens (`--background`, `--primary`, …) are derived from them. Change
brand values in one place only.

| Token | Value | Use |
| --- | --- | --- |
| `--brand-bg` | `39 40% 96%` | Page background (soft cream) |
| `--brand-bg-elevated` | `39 35% 98%` | Card surfaces |
| `--brand-card` | `39 38% 94%` | Warmer card variant, sidebar, muted |
| `--brand-primary` | `28 75% 52%` | Warm amber — primary CTAs, links, focus ring |
| `--brand-primary-soft` | `28 60% 92%` | Soft amber — secondary/hover surfaces |
| `--brand-ink` | `24 10% 13%` | Text (warm near-black) |
| `--brand-ink-muted` | `24 8% 38%` | Secondary text |
| `--brand-ink-subtle` | `24 6% 60%` | Tertiary text, placeholders |
| `--brand-accent` | `158 30% 25%` | Deep forest — secondary actions |

Subject category colors (quests, Phase B+): `--subject-math` (blue),
`--subject-science` (green), `--subject-history` (amber),
`--subject-language` (violet), `--subject-art` (rose). Exposed as Tailwind
`subject-*` colors and mapped to `chart-1..5`.

## Typography

- **Display**: Fraunces (Google Font, variable, optical sizing). Decision
  locked: Tiempos Headline self-hosting is blocked by licensing, Fraunces is
  the chosen free alternative with comparable warmth. `font-display` utility;
  `h1–h3` use it by default.
- **Body**: Inter. Default `font-sans`.
- **Mono**: JetBrains Mono. `font-mono`.

All loaded via `next/font/google` in `src/app/layout.tsx` with CSS variables
`--font-fraunces`, `--font-inter`, `--font-jetbrains-mono`.

## Component conventions

- Cards: `rounded-2xl` default (`--radius: 1rem`), `rounded-3xl` for
  hero/feature panels.
- Borders: `ring-1 ring-black/5`, not `border` — softer.
- Shadows: minimal; prefer ring over shadow.
- Transitions: 200ms default, ease-out (set as Tailwind defaults in
  `@theme`).
- Buttons: pill (`rounded-full`) for primary CTAs; `rounded-md` for utility
  actions.
- Motion: Framer Motion sparingly — hero entrance and one or two anchor
  moments. No parallax.
