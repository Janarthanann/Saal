# Saal

A tutor marketplace front end for Next.js. Nineteen routes, a filter rail over
a roster of people, tutor profiles with an availability grid, a five step
booking flow, a three column compare table and four calculators. Every screen
runs on local data, so the template works with nothing behind it.

Next.js 16, React 19, Tailwind CSS v4, shadcn/ui and Base UI, in TypeScript.

Full documentation: <https://nghiaxchis.gitbook.io/next.js-template-docs/>

## Run it

Node 20.9 or newer.

```bash
npm install
npm run dev
```

Open <http://localhost:3000>. `npm run build` compiles the production build,
and `npm run check` runs that build as a release gate.

## Change this first

`lib/data/company.ts` holds the site's own name and address:

```ts
export const siteName = "Saal";
export const siteUrl = "https://saal.example.com";
```

`siteUrl` is the one line with a consequence off the page. The sitemap, every
canonical link, the `robots` route and the JSON-LD all resolve against it, and
none of them look wrong in a browser when it is stale. It ships pointed at
`example.com`, a domain the IANA reserves and nobody can register, so a
forgotten placeholder can never name a real business. Set it to your own domain
before the first deploy.

## Where things are

| Path | What is in it |
|---|---|
| `app/` | The nineteen routes, the root layout, `globals.css`, `sitemap.ts`, `robots.ts` |
| `components/` | 184 components, grouped by the route that owns them |
| `components/ui/` | The shadcn primitives, styled for this template |
| `lib/data/` | Every string and number on the site: tutors, subjects, reviews, rates, posts, metros, FAQs |
| `public/photos/`, `public/logos/` | The few images that ship |

Most section components carry their reasoning in a comment at the top. Read
that before changing one and the tradeoff is usually already written down.

## The brand hue

One value, in the `:root` block of `app/globals.css`:

```css
--primary: hsl(158 45% 30%);
```

`--ring`, the chart colours and the sidebar tokens follow it. The pastel
accents below it are a separate register and stay where they are.

## Fonts

Plus Jakarta Sans for headings, Geist for body, Geist Mono for code. All three
load through `next/font/google`, which downloads and self hosts them at build
time. Nothing to fetch, nothing to configure.

## Images

The photography is hotlinked from Unsplash and Lummi, allowed in
`next.config.ts` under `images.remotePatterns`. The files are not in the
package, so those two hosts are a live dependency of the demo. Replace the
photographs with your own before launch, then drop the hosts you no longer use.

## Before you launch

1. Set `siteName` and `siteUrl` in `lib/data/company.ts`.
2. Replace the photography, and swap the mark in `components/site/mark.tsx`.
3. Rewrite `lib/data/`. The tutors, reviews, results and metro figures are
   invented for the demo, and a live site quoting them quotes nothing.
4. Point the forms at a backend. Every form validates and shows a success
   state, and none of them send anything.
5. Check `app/robots.ts` and `app/sitemap.ts` against the routes you keep.

## Support

<booliitheme@gmail.com>
