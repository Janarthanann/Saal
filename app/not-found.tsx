import { NothingHere } from "@/components/notfound/nothing-here";
import { SiteFooter } from "@/components/site/site-footer";
import { SiteHeader } from "@/components/site/site-header";

// The 404, and a file convention rather than a route — `app/not-found.tsx`
// catches every unmatched URL in the app and renders inside the root layout,
// which is why the header and the footer are mounted here the way every page
// mounts them.
//
// No `metadata` export, and that is the convention rather than an oversight: it
// is only read from the experimental `global-not-found`, so the tab falls back
// to the root layout's own title, which is what that fallback was written for.
// Next injects `noindex` on a 404 without being asked.
export default function NotFound() {
  return (
    <>
      <SiteHeader />
      {/* One section, so the `gap-32` rhythm every other page runs on has
          nothing to space. `flex-1` instead: on a tall window the footer sits
          at the foot of the viewport rather than halfway up it, which is the
          one layout problem a short page has and a long one never does.

          No bottom padding. The footer brings its own `mt-32 sm:mt-40` on every
          route, and a `pb` here paid it a second time — 288px of nothing
          between the last card and the footer's rule, against 160 everywhere
          else. */}
      <main id="content" className="flex flex-1 flex-col justify-center pt-12 sm:pt-16">
        <NothingHere />
      </main>
      <SiteFooter />
    </>
  );
}
