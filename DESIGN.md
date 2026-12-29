---
version: alpha
name: saal
colors:
  background: "#fcfcfc"
  foreground: "#121821"
  card: "#ffffff"
  card-foreground: "#121821"
  popover: "#ffffff"
  popover-foreground: "#121821"
  primary: "#2a6f56"
  primary-foreground: "#ffffff"
  primary-ink: "#2a6f56"
  secondary: "#e8e9eb"
  secondary-foreground: "#121821"
  muted: "#ecedee"
  muted-foreground: "#586474"
  accent: "#f5f6f7"
  accent-foreground: "#121821"
  border: "#eff0f1"
  input: "#e0e3e6"
  ring: "#2a6f56"
  destructive: "#a52f27"
  chart-1: "#2a6f56"
  chart-2: "#409677"
  chart-3: "#62b294"
  chart-4: "#b3b7bd"
  chart-5: "#d6d8db"
  sage: "#ebf4f1"
  sage-ink: "#1f5144"
  butter: "#fcf4d9"
  butter-ink: "#6a4a1b"
  peach: "#fbe7df"
  peach-ink: "#773622"
  sky: "#e7f1f9"
  sky-ink: "#24456b"
  primary-soft: "#76bca2"
  peach-deep: "#f88d4f"
  marker: "#fce77d"
typography:
  heading:
    fontFamily: Plus Jakarta Sans
    fontSize: "48px"
    fontWeight: 500
    lineHeight: 1
    letterSpacing: "-0.05em"
  title:
    fontFamily: Plus Jakarta Sans
    fontSize: "20px"
    fontWeight: 600
    lineHeight: 1.4
    letterSpacing: "-0.025em"
  body:
    fontFamily: Geist
    fontSize: "16px"
    fontWeight: 400
    lineHeight: 1.5
  body-sm:
    fontFamily: Geist
    fontSize: "14px"
    fontWeight: 400
    lineHeight: 1.4286
  label:
    fontFamily: Geist
    fontSize: "14px"
    fontWeight: 500
    lineHeight: 1.4286
  caption:
    fontFamily: Geist
    fontSize: "12px"
    fontWeight: 400
    lineHeight: 1.3333
rounded:
  sm: "14.4px"
  md: "19.2px"
  lg: "24px"
  xl: "33.6px"
  2xl: "43.2px"
  3xl: "52.8px"
  4xl: "62.4px"
  control: "9999px"
  full: "9999px"
omitted:
  - section: spacing
    reason: "Tailwind's default 4px scale; the rules for using it are under Layout & Spacing"
  - section: components
    reason: "Each component's states live in components/ui; the rules are under Components"
---
# Design language

Read this before adding or changing anything a visitor sees, and build in it.
The values live in `app/globals.css`; the front matter above is generated from
that file by `npm run design`, so edit the CSS and run it — never the front
matter. Below are the rules for using the values, in twelve sections: the first
eight are what a component needs to look right, the last four what a page needs
to not look templated.

## Overview

A tutor's desk in daylight. The page is a point under white and the surfaces
under it are a slate ladder that separates by tint rather than by borders or
heavy shadow. One forest green carries trust — the primary action, the verified
mark, the rating stars, links — and four paper-pale tints carry the warmth:
sage, butter, peach and sky, each with its own dark ink. Controls are pills,
containers are generously rounded, and density is airy. A pen in the brand's
own green draws on the page now and then: a ring round the words that matter,
an arrow to the thing being pointed at. Friendly from the radius, the tints and
the hand; precise from the restraint everywhere else.

## Colors
<!-- axis: colors -->

- **Surfaces are a ladder, measured below the page.** The page is
  `bg-background`, one point under white. `bg-card` and `bg-popover` are the one
  step above it; then `bg-accent` (the whisper surface: rails, table headers,
  bands), `border`, `bg-muted` (resting rows, chips, secondary buttons) and
  `bg-secondary` (the deepest well). The rungs are slate, hue 214; the page
  itself is neutral.
- **A card takes exactly one cue:** a hairline where it rests, `shadow-soft` or
  `shadow-soft-lg` where it has left the surface, or `bg-accent` instead of
  `bg-card` where the block is content rather than an object.
- **The brand hue has a token for every strength.** `bg-primary` for the
  primary action and the one green band a page may carry. `text-primary-ink`
  for brand-coloured text, links, ticks and selected outlines — never
  `text-primary`, which is the fill. `bg-chip` for a tinted disc. `--chart-1..3`
  for an ordered series.
- **The pastel register is the colour beyond the brand.** `bg-sage
  text-sage-ink`, `bg-butter text-butter-ink`, `bg-peach text-peach-ink`,
  `bg-sky text-sky-ink` — a fill and the only ink that sits on it. They are never
  picked at a call site: `components/site/tone.ts` maps a subject's faculty and
  a review's tag to one, so the same thing is the same colour on every page.
  Never a button, a border or the page.
- **Three colours are drawn, not filled.** `primary-soft` is the pen — the ring,
  the arrow, a pin on the map; `marker` is a highlighter behind one word;
  `peach-deep` is the warm step between peach and its ink on a drawn ramp.
  None of them carries text.
- **Two ink levels, never three.** `text-foreground` and
  `text-muted-foreground`. Lowering ink with opacity drops it under 4.5:1.

<!-- budget:colors -->
- The brand hue, and up to three accent decisions a page — a set of peers drawn one hue each is one decision.
- No secondary colour: outside a chip, a set and a mark, the brand is the page's only colour.
- Colour beyond the brand is the pastel register: `sage`, `butter`, `peach` and `sky`, each with its own ink — no other.
- One saturated moment — gradient art, a photograph, a tinted band — in every four sections.
<!-- /budget -->

## light-dark
<!-- axis: light-dark -->

- **Both halves ship, and the site opens light.** `next-themes` puts `dark` on
  `<html>` when the visitor presses `ModeToggle` in the header, and remembers it.
  To follow the visitor's system setting instead, set `enableSystem` and
  `defaultTheme="system"` on the provider in `app/layout.tsx`.
- **The dark half is its own ladder, in the `.dark` block of `globals.css`.**
  Every surface sits a step *above* a near-black slate page — the card nearest,
  then the tint, the hairline, the resting row and the deepest well — so the
  same classes (`bg-card`, `bg-muted`, `hover:bg-accent`) are right in both
  halves. The green lifts so white type still holds on it, and its ink rises to
  a light green.
- **Read the tokens; never paint the dark half by hand.** No `dark:bg-…` or
  `dark:text-…` on a component: the `.dark` block already carries every colour.
  A `dark:` that changes what is shown — `dark:hidden` on a logo — is fine.
- **The pastels keep their class string.** In the dark half each tint becomes
  its hue mixed into the page and its ink a light step of the same hue.
- **An inverted band wears `slab`.** `bg-foreground text-background` — the
  closing calls, the 404, the author panel — would be a lit panel on a black
  page; `slab` rebinds the two inks under it so it becomes a raised dark rung.
- **What sits on a photograph or a screen keeps its colour:** a scrim, the type
  on it, a video plate take `bg-fixed-dark` and `text-fixed-light`.

## Typography
<!-- axis: typography -->

- **Two faces.** Geist for body (`font-sans`), Plus Jakarta Sans for every
  heading and for display figures (`font-heading`), both through `next/font` in
  `app/layout.tsx`. The heading face's weights and tracking are bound in
  `:root`, so `font-medium` on a heading means Jakarta's step, not Geist's.
  `font-mono` only over machine text.
- **Two weights.** Normal and `font-medium`, and display type carries no weight
  utility at all.
- **Sized by how a line is read.** 16px is body copy. 14px is a product
  object's data — a rate, a slot, a review line — and a one-line meta line.
  12px is a caption of a few words, and an eyebrow. A section heading is
  `SectionHead` in `components/site/section.tsx`: 30, then 36 from `sm`.
- **The eyebrow counts.** `Eyebrow` prints the section's index in braces —
  `(03) Pick a subject` — so every eyebrowed section passes its number.
- **Stay on the Tailwind scale.** An arbitrary size only above 36px. Leave
  `leading-*` and `tracking-[…]` off headings: both are bound to the face.
- **`tabular-nums`** on times, durations, rates, counts and IDs.

## Layout & Spacing
<!-- axis: spacing-scale -->

- **One container line.** `container` from `components/site/container.ts`:
  1200px, `px-6 sm:px-8`. A full-bleed section keeps its own ground and puts
  the container on an inner div.
- **Sections carry no vertical padding.** One `gap-32 sm:gap-40` on `<main>`
  spaces them, and `Divider` marks a boundary in the same container.
- **A control is 40px tall** (`h-10`); one drawn at 36 carries `reach` from
  `components/reach.ts`, which pushes the hit area back out to 40. A section's
  one call to action may be 44.
- **Give things a `max-w-*`, not a percentage.** Prose runs 45–75 characters;
  a lede under a heading is `max-w-xl`.
- **Every tap target clears 40px**, and nothing spills sideways at 390px.
- **Every list on the site is a typed array in `lib/data/`.** Tutors, subjects,
  reviews, posts, rates and metros live there and nowhere else, so replacing
  the content is editing those files.

## icons
<!-- axis: icons -->

- **HugeIcons, stroke-rounded,** from `@hugeicons/react` and
  `@hugeicons/core-free-icons`, at stroke 1.5: 16px beside text, 18px in the
  header's icon buttons.
- **Heroicons for direction and rating:** arrows and chevrons from `24/outline`
  at `size-4`; the rating star from `24/solid`.
- Never a third family, and never an emoji standing in for an icon.

## Shapes
<!-- axis: shape-effects -->

- **`rounded-control` on everything interactive** — buttons, inputs, the select
  trigger, chips and pills. It ships as the pill; change `--radius-control` in
  `globals.css` and every control changes with it. `rounded-lg` (24px) on
  containers, `rounded-sm` on rows inside a card, `rounded-full` only on true
  circles: avatars, dots, icon wells.
- **One depth cue, never two.** A resting card takes a hairline. Something that
  has left the surface — a dropdown, popover, the mega menus, a dialog — takes
  `shadow-soft-lg`; a raised control `shadow-soft`. Never Tailwind's stock
  shadows, never a border beside a shadow.
- **A card's edge carries its hairline and nothing else** — no coloured bar
  across the top, no stripe down a side.

## Components
<!-- axis: component-states -->

- **Every control has six states:** rest, hover, pressed, `focus-visible`,
  disabled, and loading where it submits. Every list has an empty state and
  every form an error state.
- **Hover moves one step on the ladder.** A filled control shades itself
  (`bg-primary/80`); a row or tile moves to `bg-accent`.
- **Pressed:** a control takes `press` and sinks 3%; anything larger — a card
  link, a row — moves its fill one step below its hover with `active:bg-*`.
- **Disabled is lower ink**, not lower opacity. Leave focus rings alone.
- **One component each:** every dropdown is `components/ui/select`, every range
  the Slider, the mobile menu the Drawer, every call to action a `Button`
  variant. The header's two mega menus are native popovers.
- **A card that goes to a page is one target:** its title link stretches over
  it (`after:absolute after:inset-0`), its other controls sit `relative z-10`.
- **Every control does something.** The shortlist heart, compare, filters,
  sort, the booking steps and the calculators all hold real state on the
  client; a button with nothing behind it does not ship.

## motion
<!-- axis: motion -->

- **Every length and curve is a token:** `duration-answer ease-answer` for the
  page answering a pointer, `-spring` for a release or a menu opening, `-sheet`
  for the drawer, `-morph` for the header, `-arrive` for the reveal, a drawn
  stroke and the hero's photographs crossing. A bare `transition-*` already
  reads `answer`. Never a number.
- **The pointer gets the motion, not the scroll.** `<Reveal>` lifts a section
  once as it arrives; nothing parallaxes, pins or scrubs.
- **Transform and opacity only**, and the page is complete with motion reduced:
  the carousel stops, the loops hold their last frame, every stroke is drawn.

<!-- budget:motion -->
- At most three things move on their own a page, and one of them may ground a section. At most one of them is a shader.
<!-- /budget -->

## sections
<!-- axis: sections -->

- **Every section carries one point of interest past its words** — a
  photograph, a figure, a drawn detail, a control that does something.
- **A large photograph carries a fragment of the product** layered over it — a
  verified badge, a slot, a shortlist count — each on its own surface with
  `shadow-soft-lg`, clear of the subject's face.
- **The second use of anything is a component.** Reuse the header, the footer,
  `SectionHead`, `Eyebrow`, `Divider`, the tutor card and the closing band
  rather than drawing new ones.
- **Alike items do one job.** Tiles drawn alike are worth the same press; a row
  of peers wears its pastel from `tone.ts`, never a pick per tile.

## marks
<!-- axis: marks -->

- **There is one hand on the site, and it writes in the brand's own green.**
  `Ring` and `Arrow` from `components/site/drawn.tsx` draw themselves once as
  they arrive, in `primary-soft`. One mark a section, one marked heading a page
  below the hero, and two marks never land on the same claim.
- **The quieter marks are textures and figures:** `paper-grid` under a worked
  number, `paper-grain` on the green band, `ghost-digits` for a figure set as a
  dot screen, a pin's pulse on the map.
- **A mark is decoration**: `aria-hidden="true"` and `pointer-events-none`.
  Marks may spend colour; chrome may not.

<!-- budget:marks -->
- At least 4 different marks a page, and no more than 2 sections in a row with nothing drawn.
- At least one figure mark a page — a line, an annotation, an oversized glyph or a kit.
<!-- /budget -->

## imagery
<!-- axis: imagery -->

- **Real photographs, framed.** A fixed aspect on the frame and `object-cover`
  on the image; never stretched, never a placeholder meant to be swapped later.
- **Scenes and faces come from two places.** Scene photographs are files in
  `public/photos/`; every face — tutors, reviewers, the hero — is hotlinked from
  Lummi through `Face` and `FaceFill` in `components/site/face.tsx`, so a face
  is swapped by changing a hash in `lib/data/`, not a file.
- **Logos are ink:** placeholder wordmarks from `public/logos/`, drawn as
  masks so the ink is `text-muted-foreground` rather than the file's own black,
  sized by height, no box around each. Swap them in `lib/data/company.ts`.

One person mid-task at a desk or a table — a teenager working a problem, an
adult at a laptop, a hand over a page — close and cropped, waist-up or nearer,
off-centre with room on one side for a card to overlap. Indoor daylight from
one side, soft and slightly warm; warm neutrals — paper, oak, oatmeal, denim —
with one muted accent a frame at most, and never smiling down the lens, a
chalkboard, a mortar board or a laptop screen carrying fake UI.

<!-- budget:imagery -->
- No more than 2 sections in a row without a large picture, and a real photograph on every page.
<!-- /budget -->

## copy
<!-- axis: copy -->

- **Real copy in the product's own language.** A parent choosing a tutor, in US
  English: rates per hour, metros by name, numbers that add up across pages. No
  lorem, and no sentence that says nothing.
- **A section heading runs ten words at most**; a caption or a stat label two
  lines.
- **A button names its action**, and the same action keeps the same name across
  the site: *Find a tutor*, *Book a lesson*.
- **A figure printed twice is printed from one place.** Counts, rates and
  ratings are computed from `lib/data/`, so two pages cannot disagree.

## Do's and Don'ts

- Do spend the brand green at full strength on the primary action and the one
  green band, and nowhere else as a fill.
- Do separate surfaces by one step of tint before reaching for a border.
- Do give every section a photograph, a figure or a drawn detail.
- Don't pick a pastel at a call site; read it from `tone.ts`.
- Don't use a gradient as a surface — a button, a nav, a section ground — or as a
  loose blurred wash.
- Don't add a third ink level, a third icon family or a second Select.
- Don't put a weight on display type or `font-mono` on chrome.
- Don't type a duration, a curve, a hex or a shadow into a class string.
