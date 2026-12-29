# Saal

Tutor Marketplace React & Next.js Template. This file is for the coding agent working in this repo —
Claude Code, Cursor, Copilot, whichever. It is the short version; the long
version is `documentation/index.html` in the download, and the shared
documentation is at <https://nghiaxchis.gitbook.io/next.js-template-docs/>.

## Change this before deploying

`siteUrl` in `lib/data/company.ts` ships as a reserved `example.com` address,
and the sitemap, every canonical URL and the JSON-LD all resolve against it.
Nothing in the browser looks wrong until a crawler reads it. Set that and
`siteName` to the real site, and treat it as part of the first deploy rather
than a later polish pass.

```ts
export const siteName = "Saal";
export const siteUrl = "https://saal.example.com";
```

## What this is

A two-sided tutor marketplace front end: a directory of people you filter,
shortlist, compare and book, rather than a catalogue of courses. Nineteen
routes, 184 components, a light and a dark half, and every screen runs on local
data in `lib/data/`.

A buyer changes three things first, in this order: `lib/data/company.ts` for
the site's own identity, `lib/data/` for the roster and every figure on the
page, and the photography — scene photographs are files in `public/photos/`,
faces are hotlinked.

## Stack

- Framework: Next.js 16.3.4, App Router, Turbopack. React 19.2.8.
- Styling: Tailwind CSS v4 with `tw-animate-css`. Every colour, radius, shadow
  and motion value is a CSS variable in `app/globals.css`; the dark half is its
  `.dark` block, switched by `next-themes`.
- Components: shadcn/ui on Base UI 1.8. The primitives are in `components/ui/`,
  styled for this template rather than left at their defaults.
- Icons: HugeIcons stroke-rounded, plus Heroicons `24/outline` for arrows and
  chevrons and `24/solid` for the rating star.
- Language: TypeScript 5.9, strict.

## Design language

`DESIGN.md` at the repo root is this template's design language: the values in
its front matter — generated from `app/globals.css` by `npm run design`, so edit
the CSS and run it — and the rules for using them, in twelve sections. Read it
before changing anything a visitor sees. Three agent skills in `.claude/skills/`
carry the common jobs; Claude Code finds them on its own, and any other agent
can read them as plain files:

- `build-page` — a new page, section or component in this language
- `restyle` — the brand colour, the fonts, the corners, the motion, the
  opening mode
- `review-design` — changed files checked against `DESIGN.md`, section by
  section

## Conventions worth not breaking

These are not preferences; the design falls apart without them. `DESIGN.md`
holds every rule — these are the few a plausible edit breaks first.

- Surfaces and inks come from the CSS variables in `app/globals.css`, never a
  hard-coded hex and never a `dark:` colour. The `.dark` block already carries
  every token into the dark half; a colour written for one half is a bug.
- Brand-coloured text is `text-primary-ink`, not `text-primary`. They are one
  green in the light half and two in the dark one, where the fill is too deep
  to read as text.
- The pastels — `sage`, `butter`, `peach`, `sky` — are read from
  `components/site/tone.ts` by faculty or review tag, never picked at a call
  site, and never colour a button or a border.
- Two ink levels and two weights: `text-foreground` and
  `text-muted-foreground`, normal and `font-medium`. Every size comes off the
  Tailwind scale.
- Controls are `rounded-control` and 40px tall; one drawn at 36 carries `reach`
  from `components/reach.ts`. Every control takes `press`; a card or a row
  presses with `active:bg-*` one rung below its hover.
- Every duration and curve is a token — `duration-answer ease-answer` and the
  rest — never a number.

## Demo data and state

Everything readable on the site is in `lib/data/`: `tutors.ts`, `subjects.ts`,
`reviews.ts`, `rates.ts`, `posts.ts`, `metros.ts`, `faqs.ts`, `plans.ts`,
`company.ts` and their neighbours. Nothing reads from a network.

Every interaction is local React state. The filter rail, the sort, the compare
tray, the booking stepper, the availability grid, the four calculators and all
five forms hold their state in the client. The shortlist and the light/dark
choice are kept in `localStorage`, so a refresh keeps them. The forms validate
and show a success state, and none of them send anything. There is no API to
look for, and no `fetch` to a backend anywhere in the tree.

Filter and compare state lives in the URL, so `/tutors?subject=algebra` and
`/compare?t=a,b,c` are links that work.

## Commands

```bash
npm install
npm run dev
npm run build
npm run design     # after editing app/globals.css: rewrites DESIGN.md's values
npm run check      # DESIGN.md in step with the CSS, then the production build
```

## Support

booliitheme@gmail.com
