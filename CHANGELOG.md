# Changelog — Saal

Written for the person who bought it: what changed on the page, not what changed
in the commit. Newest release on top.

## 1.1.0 — 2026-10-08

Re-download if you want the dark half or plan to build with an AI coding
agent. Nothing in 1.0.0 breaks, and your content in `lib/data/` carries over as
it is.

**Dark mode.** Every page now has a dark half, drawn as its own near-black
slate ladder rather than inverted. A contrast button beside the shortlist heart in
the header switches it, on phones too, and the choice is remembered. The site
still opens light; to follow the visitor's system setting, change two props on
the `ThemeProvider` in `app/layout.tsx`. The four pastel tints keep their colour
as deep tints of the same hue, the forest green lifts so white type still reads
on it, and the dark closing bands, the 404 and the sign-in quote panel become
raised dark panels instead of bright ones. The lesson room's video plate stays
dark in both.

**Built for AI coding agents.** `DESIGN.md` at the root describes the design
language in twelve sections, with every colour, type size and radius read out
of `app/globals.css`. `AGENTS.md` points your coding agent at it, and three
agent skills ship in `.claude/skills/`: build a new page in the house style,
restyle the brand, review a change against the design. After you edit
`globals.css`, `npm run design` rewrites the values in `DESIGN.md`.

**Every control answers a press.** Buttons, chips, pills, tabs and icon buttons
sink slightly while held and spring back on release; cards, rows and option
lists darken one step instead.

**One place for motion and corners.** Every animation length and curve on the
site reads a named token in `globals.css`, so a snappier or calmer feel is a
two-line edit. Every control's pill shape reads `--radius-control`, so a
squarer brand is one line. The two small button sizes, which used to draw a
rounded square, are pills like the rest.

**Header on small phones.** With the mode button added, the word beside the
logo steps aside under 390px and the shortlist heart under 360px (it is still
in the menu), so the bar never runs past its edge.

## 1.0.0 — 2026-09-11

First release.

Nineteen routes and 184 components, on Next.js 16.3.4, React 19.2.8, Tailwind
CSS v4 and shadcn/ui over Base UI. Every screen runs on local data in
`lib/data/`, so the template works with nothing behind it.

What is built in and working, with no backend: the filter rail and sort on the
listing, the compare table for up to three tutors, the availability grid, the
five step booking flow with a receipt, four calculators, the shortlist, the
metro radius control, the review tag filter, five validated forms and a
currency selector.

Filter and compare state lives in the URL, so a filtered listing and a filled
compare table are both links that work.
