import type { Metadata } from "next";

import { NearBrowser } from "@/components/near/near-browser";
import { NearClose } from "@/components/near/near-close";
import { SameTable } from "@/components/near/same-table";
import { Reveal } from "@/components/site/reveal";
import { SiteFooter } from "@/components/site/site-footer";
import { SiteHeader } from "@/components/site/site-header";
import { inPersonTotal, metroBySlug, metros } from "@/lib/data";
import { pageMeta } from "@/lib/seo";

export const metadata: Metadata = pageMeta({
  title: "Tutors near you",
  description: `${inPersonTotal.toLocaleString("en-US")} tutors will teach at your table across ${metros.length} US metros. Put in a ZIP code to see who travels to your street, how far they come, and what the visit costs.`,
  path: "/near-you",
});

export default async function Page({ searchParams }: PageProps<"/near-you">) {
  const params = await searchParams;
  const asked = Array.isArray(params.metro) ? params.metro[0] : params.metro;
  // A stale or hand-typed slug falls back to the first city rather than 404ing.
  // A link somebody pasted is a link that has to land somewhere.
  const initial = metroBySlug(asked ?? "") ?? metros[0];

  return (
    <>
      <SiteHeader />
      <main id="content" className="flex flex-col gap-32 pt-12 sm:gap-40 sm:pt-16">
        {/* The lookup and the tutors it answers with are two children of this
            run rather than one, because the rhythm between them is the page's
            and not the panel's — but they share a picked city, so the state
            lives in the wrapper above them. */}
        <NearBrowser initial={initial} />
        <Reveal>
          <SameTable />
        </Reveal>
        <Reveal>
          <NearClose />
        </Reveal>
      </main>
      <SiteFooter />
    </>
  );
}
