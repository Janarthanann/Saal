import type { Metadata } from "next";

import { CompareBoard } from "@/components/compare/compare-board";
import { columnsFromParams } from "@/components/compare/compare-params";
import { SiteFooter } from "@/components/site/site-footer";
import { SiteHeader } from "@/components/site/site-header";
import { pageMeta } from "@/lib/seo";

export const metadata: Metadata = pageMeta({
  title: "Compare tutors",
  description:
    "Up to three tutors side by side on rate, rating, availability and what they teach — with a mark on the cell that wins each row.",
  // A table of somebody's own shortlist is not a page a search engine has any
  // use for, and /tutors is the thing that ought to rank.
  robots: { index: false, follow: true },
  path: "/compare",
});

// The search params are read on every request, so this route cannot be a
// static file whatever else changes.
export const dynamic = "force-dynamic";

export default async function Page({ searchParams }: PageProps<"/compare">) {
  const params = await searchParams;

  return (
    <>
      <SiteHeader />
      <CompareBoard initial={columnsFromParams(params)} />
      <SiteFooter />
    </>
  );
}
