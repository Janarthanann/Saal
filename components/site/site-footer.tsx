import Link from "next/link";
import { reach } from "@/components/reach";
import { container } from "@/components/site/container";
import { CurrencySelect } from "@/components/site/currency";
import { footerColumns, legal } from "@/components/site/nav";
import { Wordmark } from "@/components/site/wordmark";
import { cn } from "@/lib/utils";

export function SiteFooter({
  ruled = true,
}: {
  /** Whether the link grid draws its own rules.
   *
   *  `false` takes off the top rule and the four vertical dividers and leaves
   *  the one under the columns, which the baseline row still needs as its
   *  boundary. It exists for one page: `/blog` closes on a four-column strip
   *  ruled top, bottom and between, and the footer's grid is that same
   *  construction again a hundred pixels below it — same column count, same
   *  hairlines, same weight. Two of them stacked reads as one thing drawn
   *  twice rather than as a page ending.
   *
   *  A prop rather than a copy of the footer: what the page wants is *this*
   *  footer with two lines off it, and a second footer is nineteen links in a
   *  second place to fall out of step with `siteMap`.
   *
   *  The top rule's other job — marking where the page ends, which is why it
   *  lives here instead of in nineteen page files — is done on that page by
   *  the strip's own closing hairline, which is the line immediately above it. */
  ruled?: boolean;
} = {}) {
  return (
    <footer className="mt-32 sm:mt-40">
      <div className={container}>
        {/* The ruled grid: hairlines between the columns, one under them and
            one over — no fill, no band. The columns stack at sm and the
            vertical rules come off with them, because four rules down a phone
            is four lines of chrome around three words each.

            The top rule is where the page ends, and it is drawn here rather
            than mounted as a `<Divider />` at the foot of each `<main>`. That
            is the same list-drawn-three-ways fault the nav already paid for,
            one surface out: nineteen routes end the same way, and a boundary
            written into nineteen page files is eighteen chances for one of them
            to be missing it — which is exactly what a page ending on a card
            grid rather than a closing band would show first. The `Divider`
            component stays what it is: the mark *between two sections*, inside
            main, where it earns two gaps rather than one. */}
        <div
          className={cn(
            "grid grid-cols-2 gap-x-8 gap-y-10 border-b border-border pt-14 pb-12 lg:grid-cols-4 lg:gap-x-0",
            ruled && "border-t lg:divide-x lg:divide-border",
          )}
        >
          {footerColumns.map((column) => (
            <div
              key={column.heading}
              className="lg:px-8 lg:first:pl-0 lg:last:pr-0"
            >
              <p className="text-sm font-medium">{column.heading}</p>
              <ul className="mt-4 flex flex-col gap-3">
                {column.links.map((item) => (
                  <li key={item.label}>
                    <Link
                      href={item.href}
                      className={cn(
                        reach,
                        "text-sm text-muted-foreground transition-colors hover:text-foreground",
                      )}
                    >
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="flex flex-col gap-6 py-8 sm:flex-row sm:items-center">
          <div className="flex items-center gap-4">
            <Wordmark size="sm" />
            <CurrencySelect />
          </div>

          <div className="flex flex-wrap items-center gap-x-4 gap-y-2 sm:ml-auto">
            <p className="text-sm text-muted-foreground">
              © 2026 Saal. Lessons are between you and your tutor.
            </p>
            {legal.map((item) => (
              <Link
                key={item.label}
                href={item.href}
                className={cn(
                  reach,
                  "text-sm text-muted-foreground press hover:text-foreground",
                )}
              >
                {item.label}
              </Link>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
