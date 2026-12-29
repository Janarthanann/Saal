import Link from "next/link";
import { ChevronDownIcon } from "@heroicons/react/24/outline";
import { reach } from "@/components/reach";
import { Wordmark } from "@/components/site/wordmark";
import { container } from "@/components/site/container";
import { MobileMenu } from "@/components/site/mobile-menu";
import { ModeToggle } from "@/components/site/mode-toggle";
import { primaryNav, siteMap, subjectMenu } from "@/components/site/nav";
import { SavedCount } from "@/components/site/saved-count";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";

// Both menus are native popovers rather than state. The browser gives
// light-dismiss, Escape and the top layer for nothing, which means this whole
// header stays a server component and ships no JavaScript of its own — the one
// client thing in it is the saved counter, which genuinely holds state.
//
// `inset-auto` leads every popover class list: the UA stylesheet sets
// `inset: 0; margin: auto` on [popover] and beats preflight on specificity.
const panel =
  "fixed inset-auto left-1/2 m-0 -translate-x-1/2 border-0 rounded-lg bg-popover p-0 text-popover-foreground shadow-soft-lg";

const link =
  "text-sm text-muted-foreground hover:text-foreground";

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-40 bg-background/85 backdrop-blur">
      <div className={cn(container, "flex h-16 items-center lg:h-20")}>
        {/* The word goes under 390, the mark stays. The bar holds five things
            on a phone — mark, shortlist, mode toggle, Find a tutor, menu — and
            at 390 there is 15px between the word and the heart's box, 24 to
            the glyph; at 375 the word would touch it. Of the five the word is
            the only one carrying nothing the mark does not, so it goes first.
            Under 360 the heart goes too: the shortlist is still one tap away
            in the menu, and the toggle is not, since a visitor in the dark half
            has to be able to leave it from where they are. Trimming the button
            instead would want px-2 to free the same room, which is a label held
            at the edge of its pill. */}
        <Wordmark size="lg" wordClassName="max-[389px]:hidden" />

        <nav className="ml-auto hidden items-center gap-7 lg:flex">
          <button
            type="button"
            popoverTarget="subjects-menu"
            className={cn(reach, link, "flex items-center gap-1 transition-colors active:text-foreground/70")}
          >
            Subjects
            <ChevronDownIcon className="size-4" />
          </button>
          {/* The second menu, and the reason it exists: a marketplace this deep
              has fourteen pages and the bar has room for four of them, so the
              ten that did not fit were reachable only from the footer — which
              is to say reachable only by somebody who had already scrolled past
              everything they were looking for. */}
          <button
            type="button"
            popoverTarget="explore-menu"
            className={cn(reach, link, "flex items-center gap-1 transition-colors active:text-foreground/70")}
          >
            Explore
            <ChevronDownIcon className="size-4" />
          </button>
          {primaryNav.map((item) => (
            <Link key={item.href} href={item.href} className={cn(reach, link, "press")}>
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="ml-auto flex items-center gap-2 lg:ml-7 lg:gap-3">
          {/* The reference's short rule before the actions. It is the only
              separator in the bar — no hairline under the header, which is what
              lets the page's own ground run up behind it. */}
          <span
            className="mr-1 hidden h-5 w-px bg-border lg:block"
            aria-hidden
          />
          <Link href="/sign-in" className={cn(reach, link, "press hidden lg:block")}>
            Log in
          </Link>
          {/* The two utilities sit as one cluster, box to box: each glyph is
              18px in a 36px box, so 18px still stands between them, and the
              bar's own gap is spent once rather than twice. */}
          <div className="flex items-center lg:gap-1">
            <SavedCount className="max-[359px]:hidden" />
            <ModeToggle />
          </div>
          <Link
            href="/tutors"
            className={cn(buttonVariants(), reach, "rounded-full")}
          >
            Find a tutor
          </Link>
          <MobileMenu />
        </div>
      </div>

      {/* The subjects menu, four columns divided by hairlines, as the reference
          draws it. A marketplace's nav has to carry its categories or the
          categories only exist on a page nobody reaches. */}
      <div
        id="subjects-menu"
        popover="auto"
        aria-label="Subjects"
        className={cn(
          panel,
          "top-20 max-h-[75svh] w-[min(94vw,60rem)] overflow-y-auto p-2",
        )}
      >
        <div className="grid gap-x-2 gap-y-6 p-4 sm:grid-cols-2 lg:grid-cols-4 lg:divide-x lg:divide-border">
          {subjectMenu.map((column) => (
            <div
              key={column.heading}
              className="lg:px-5 lg:first:pl-0 lg:last:pr-0"
            >
              <p className="text-xs text-muted-foreground">{column.heading}</p>
              <ul className="mt-3 flex flex-col gap-0.5">
                {column.links.map((item) => (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      className="-mx-3 block rounded-sm px-3 py-2 text-sm transition-colors hover:bg-accent"
                    >
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        <div className="border-t border-border p-4">
          <Link
            href="/subjects"
            className={cn(reach, "text-sm font-medium text-primary-ink")}
          >
            See every subject and what it costs
          </Link>
        </div>
      </div>

      {/* The whole site map, in the same four columns the subjects menu draws
          and on the same panel — a second mega menu that looked different from
          the first would be two headers arguing about what a menu is.

          What it adds is the `note` line: a subject tile is its own label, and
          *Compare tutors* against *What it costs* is not. A menu whose rows say
          what a page is is the difference between guessing at a label and
          choosing. */}
      <div
        id="explore-menu"
        popover="auto"
        aria-label="Explore"
        className={cn(
          panel,
          "top-20 max-h-[75svh] w-[min(94vw,60rem)] overflow-y-auto p-2",
        )}
      >
        <div className="grid gap-x-2 gap-y-6 p-4 sm:grid-cols-2 lg:grid-cols-4 lg:divide-x lg:divide-border">
          {siteMap.map((column) => (
            <div
              key={column.heading}
              className="lg:px-5 lg:first:pl-0 lg:last:pr-0"
            >
              <p className="text-xs text-muted-foreground">{column.heading}</p>
              <ul className="mt-3 flex flex-col gap-0.5">
                {column.links.map((item) => (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      className="-mx-3 block rounded-sm px-3 py-2 transition-colors hover:bg-accent"
                    >
                      <span className="block text-sm">{item.label}</span>
                      <span className="mt-0.5 block text-xs text-muted-foreground">
                        {item.note}
                      </span>
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </header>
  );
}
