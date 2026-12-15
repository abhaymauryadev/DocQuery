# Design: DocQuery

The locked system. Every Hallmark run reads this first and pages share it. Change it on purpose; the file is the rule.

## System
- Genre: modern-minimal
- Shape of the first page: Audit Trail (marketing), app screens inside their existing shell
- Theme: Console, colourway graphite (dealt 1/3, seed research-tool-answers-questions-1be0·2ab3f9a9·2026-12-15·r0)
- Axes: dark/grotesk-sans/chromatic-amber · posture: restrained
- Meaning of colour: amber is a person (the asker, the primary action); cool blue is an instrument (a score, a page or section number, a citation). Ok and bad are for status only. Never swap them.

## Tokens
`src/app/tokens.css` is the source of truth. The roles:
```css
:root {
  --color-paper: oklch(17% 0.008 250);  --color-paper-2: oklch(21% 0.009 250);  --color-paper-3: oklch(13.5% 0.007 250);
  --color-ink: oklch(95% 0.005 250);  --color-ink-2: oklch(83% 0.008 250);  --color-muted: oklch(71% 0.01 250);
  --color-rule: oklch(31% 0.01 250);  --color-rule-2: oklch(42% 0.012 250);
  --color-accent: oklch(82% 0.15 80);  --color-accent-ink: oklch(18% 0.04 75);  --color-focus: oklch(82% 0.15 80);
  --color-cool: oklch(77% 0.12 245);  --color-cool-soft: oklch(29% 0.05 245);
  --color-ok: oklch(76% 0.15 150);  --color-bad: oklch(70% 0.17 25);
  --font-display: "Host Grotesk", ui-sans-serif, system-ui, sans-serif;  --font-body: var(--font-display);
  --font-outlier: "Atkinson Hyperlegible Mono", ui-monospace, monospace;
  --radius-card: 10px;  --radius-pill: 6px;  --rule-hair: 1px;  --shadow-card: none;
}
```
The spacing scale, the type scale, the easings and the durations live in `tokens.css`. `globals.css` keeps the legacy utility names the app screens use (`bg-card`, `text-graphite`, `text-signal`, `text-verified`, `text-flag`) as aliases of these tokens; new code uses the token names above.

## Surfaces
- Three steps, no lamp: the ground (`paper`), a panel one step up (`paper-2`), the deepest step for code, readings and changed rows (`paper-3`).
- A panel is a 1px `rule` edge with `paper-2` inside, radius 10px (6px on controls). Panels that sit together are one surface divided by 1px seams (the `.panels` class).
- No shadows, no glow, no gradients on a surface, no floating cards.

## Type
- Host Grotesk 500 for display, tracking -0.03em, line-height about 1.04, sentence case. Body 400 at 16 to 18px in `muted`, ledes in `ink-2`.
- Labels, captions, table heads and chips use the body face, a step smaller, sentence case, untracked. No eyebrows, no capitals.
- Atkinson Hyperlegible Mono is for what the system measured: a score, a page or section number, a figure, a citation index. Use `.measured` and `.reading`. Never on a label, a heading or a button.

## Controls
- Primary: `accent` fill with `accent-ink` text · 6px radius · 44px minimum height
- Secondary: 1px `rule-2` outline on `paper-2` · same radius and height
- Inputs: `paper-3` fill, 1px `muted` edge, 6px radius. Chips carry state only, in a 1px edge at 4px radius.
- Eight states on every control; focus is a 2px `focus` outline at 2px offset, shown instantly.

## Motion
- Character: still. A value changes when its source does, over 220ms on `ease-out`; transform and opacity only. No reveals, parallax or hover lift. Under reduced motion everything ends at once.

## Rules for new pages
- Heading, one sentence, the action. About 80 words a screen; set the one important value large (see `.reading`).
- Container capped at 1440px and centred; one gutter, one column gap.
- Never an eyebrow, a middle-dot meta string, an arrow glued to link text, a status dot, a card inside a card, or an invented metric, quote or logo.
- Every colour and font goes through a token. No colour literals past the token block (the OG image mirrors the tokens in its own constant because `next/og` runs outside CSS).

## Exports
`src/app/tokens.css` in this project. Tailwind, DTCG or shadcn blocks are added here on request, per `export-formats.md`.
