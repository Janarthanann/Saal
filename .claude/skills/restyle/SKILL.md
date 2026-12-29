---
name: restyle
description: Change this template's look — the brand colour, the fonts, the corner radius, the feel of the motion, or which mode it opens in. Use when asked to rebrand, "change the primary colour", "use our brand font", "make it less rounded", "make the animations snappier", or "open in dark mode".
---

# Restyle

Every value lives in `app/globals.css`, and the fonts load in `app/layout.tsx`.
Components read tokens, so a value changed there restyles every page; change
values, never component classes.

| To change | Edit |
|---|---|
| The brand colour | The brand row in `:root` — `--primary` (the fill), `--primary-ink` (brand text, links, focus), `--primary-foreground` (text on the fill), `--chip-alpha`, `--chart-1..3` — **and the same row in the `.dark` block**, chosen against the dark page |
| The fonts | Load the face with `next/font` in `app/layout.tsx` as a CSS variable, then point `--font-sans` (body) or `--font-heading` (headings) at it in `:root` |
| The corners | `--radius` for containers (the scale derives from it) and `--radius-control` for buttons, inputs and chips |
| The motion | The `--duration-*` and `--ease-*` tokens in the motion block |
| The opening mode | The `ThemeProvider` props in `app/layout.tsx` |

1. **Read the matching section of `DESIGN.md`** — Colors, Typography, Shapes,
   motion or light-dark — for what the value has to keep true.
2. **Edit the values.** For a colour, measure it in both halves with any WCAG
   contrast checker: every ink at least 4.5:1 on `--background`, `--card` and
   `--muted`, and `--primary-foreground` at 4.5:1 on `--primary`. A fill only
   has to be seen.
3. **Run `npm run design`.** It rewrites `DESIGN.md`'s front matter from
   `globals.css`, so the next agent reads the new values.
4. **Look at the home page and one dense page** at 1280px and 390px, in both
   halves.

Done is `npm run design -- --check` passing and both halves reading at both
widths.
