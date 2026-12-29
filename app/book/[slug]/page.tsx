import type { Metadata } from "next";
import { notFound } from "next/navigation";

import { BookCheckout } from "@/components/book/book-checkout";
import { SiteFooter } from "@/components/site/site-footer";
import { SiteHeader } from "@/components/site/site-header";
import { plans, tutorBySlug, tutors, type PlanId } from "@/lib/data";
import { pageMeta } from "@/lib/seo";

// The whole roster, same as the profile: every tutor a visitor can open is a
// tutor they can book, and a booking route that only answered for a handful
// would be the booking flow going dead halfway along.
export function generateStaticParams() {
  return tutors.map((t) => ({ slug: t.slug }));
}

export async function generateMetadata({
  params,
}: PageProps<"/book/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const tutor = tutorBySlug(slug);
  if (!tutor) return { title: "Tutor not found" };

  return pageMeta({
    title: `Book ${tutor.name}`,
    description: `Pick a time with ${tutor.name}, say what the lesson is for, and book it. The first thirty minutes are free and no card is asked for to hold them.`,
    path: `/book/${tutor.slug}`,
    // A half-finished booking is not a page a search engine should be landing
    // anyone on, and the tutor's own profile is the thing that ought to rank.
    robots: { index: false, follow: true },
  });
}

/** `?plan=pack` and the checkout opens on the pack.
 *
 *  The profile lists these four prices and every one of them is a link in
 *  here, so the row somebody pressed has to survive the navigation — a page
 *  that always opened on the free first lesson would be four links to one
 *  place, which is what those rows were before they carried this.
 *
 *  Anything unrecognised falls back rather than 404s. A plan is a preference,
 *  not the resource, and a mistyped query string is no reason to refuse
 *  somebody a page whose slug was right. */
function planFrom(value: string | string[] | undefined): PlanId {
  return plans.find((p) => p.id === value)?.id ?? "first";
}

export default async function Page({
  params,
  searchParams,
}: PageProps<"/book/[slug]">) {
  const { slug } = await params;
  const tutor = tutorBySlug(slug);
  if (!tutor) notFound();

  return (
    <>
      <SiteHeader />
      <BookCheckout tutor={tutor} plan={planFrom((await searchParams).plan)} />
      <SiteFooter />
    </>
  );
}
