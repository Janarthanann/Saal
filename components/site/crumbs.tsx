import Link from "next/link";
import { ChevronRightIcon } from "@heroicons/react/24/outline";

import { JsonLd } from "@/components/site/json-ld";
import { breadcrumbLd } from "@/lib/seo";

export type Crumb = {
  label: string;
  /** Left off on the last one, which is where the reader already is. */
  href?: string;
};

/** The way back, as a trail. Written once for the site rather than per page:
 *  the profile's trail is two long and the booking page's is three, and two
 *  hand-rolled navs of the same thing is how one of them ends up without its
 *  `aria-label` or with the wrong chevron. */
export function Crumbs({
  trail,
  className,
}: {
  trail: Crumb[];
  className?: string;
}) {
  return (
    <nav aria-label="Breadcrumb" className={className}>
      {/* The markup for the trail below, off the same array. Here rather than
          in each of the eleven pages that draw a breadcrumb, for the reason
          `siteMap` is in one file: a second copy is a copy free to disagree,
          and structured data that contradicts the page under it is the one
          kind a search engine penalises rather than ignores. */}
      <JsonLd schema={breadcrumbLd(trail)} />
      <ol className="flex items-center gap-1 text-sm text-muted-foreground">
        {trail.map((c, i) => (
          <li key={c.label} className="flex min-w-0 items-center gap-1">
            {i > 0 && (
              <ChevronRightIcon aria-hidden className="size-3.5 shrink-0" />
            )}
            {c.href ? (
              <Link
                href={c.href}
                className="truncate rounded-sm underline-offset-4 press outline-none hover:text-foreground hover:underline focus-visible:ring-3 focus-visible:ring-ring/50"
              >
                {c.label}
              </Link>
            ) : (
              <span className="truncate text-foreground">{c.label}</span>
            )}
          </li>
        ))}
      </ol>
    </nav>
  );
}
