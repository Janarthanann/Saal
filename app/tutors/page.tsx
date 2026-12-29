import type { Metadata } from "next";

import { filtersFromParams } from "@/components/search/filter-params";
import { Reveal } from "@/components/site/reveal";
import { SiteFooter } from "@/components/site/site-footer";
import { SiteHeader } from "@/components/site/site-header";
import { ListingClose } from "@/components/tutors/listing-close";
import { TutorBrowser } from "@/components/tutors/tutor-browser";
import { pageMeta } from "@/lib/seo";

export const metadata: Metadata = pageMeta({
  title: "Tutors taking students this week",
  description:
    "Browse checked tutors by subject, level, rate and the hours you can meet. The first thirty minutes are free.",
  path: "/tutors",
});

// The search params are read on every request, so this route cannot be a
// static file whatever else changes.
export const dynamic = "force-dynamic";

export default async function Page({ searchParams }: PageProps<"/tutors">) {
  const params = await searchParams;
  const initial = filtersFromParams(params);
  const page = Number(
    Array.isArray(params.page) ? params.page[0] : params.page,
  );

  return (
    <>
      <SiteHeader />
      <main
        id="content"
        className="flex flex-col gap-32 pt-12 sm:gap-40 sm:pt-16"
      >
        {/* The listing is one child of the run, not two. Inside it the gap is
            shorter than the page rhythm's 32, because the results are the
            answer to the search sitting above them rather than a second
            argument — but not so short that the band under the search reads as
            attached to it; between the listing and the closing band the page
            rhythm applies like anywhere else. */}
        <div className="flex flex-col gap-16 sm:gap-20">
          <TutorBrowser
            initial={initial}
            initialPage={
              Number.isFinite(page) && page > 0 ? Math.floor(page) : 1
            }
          />
        </div>
        {/* Not the home page's close: that one asks for the search again, and
            the search is at the top of this page. This one answers what the
            cards could not and hands over the two pages that carry it.

            No rule of its own: the results section closes on one, and a second
            hairline 128px below the first would be the same boundary drawn
            twice. */}
        <Reveal>
          <ListingClose />
        </Reveal>
      </main>
      <SiteFooter />
    </>
  );
}
