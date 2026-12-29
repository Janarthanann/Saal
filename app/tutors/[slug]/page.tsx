import type { Metadata } from "next";
import { notFound } from "next/navigation";

import { ProfilePanel } from "@/components/profile/profile-panel";
import { SiteFooter } from "@/components/site/site-footer";
import { SiteHeader } from "@/components/site/site-header";
import { faceUrl, tutorBySlug, tutors } from "@/lib/data";
import { JsonLd } from "@/components/site/json-ld";
import { pageMeta, tutorLd } from "@/lib/seo";

// The whole roster, so every profile is a real page rather than a route that
// only answers what somebody typed. Twenty-four of them cost nothing to build.
export function generateStaticParams() {
  return tutors.map((t) => ({ slug: t.slug }));
}

export async function generateMetadata({
  params,
}: PageProps<"/tutors/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const tutor = tutorBySlug(slug);
  if (!tutor) return { title: "Tutor not found" };

  return pageMeta({
    title: `${tutor.name} · ${tutor.headline}`,
    description: `${tutor.headline} in ${tutor.city}. ${tutor.rating.toFixed(1)} from ${tutor.reviews} reviews, and the first thirty minutes are free.`,
    path: `/tutors/${tutor.slug}`,
    // The portrait, so a shared profile carries the person on it. Lummi's CDN
    // serves an absolute URL already, which is what a card needs.
    image: faceUrl(tutor.face, 1200),
  });
}

export default async function Page({ params }: PageProps<"/tutors/[slug]">) {
  const { slug } = await params;
  const tutor = tutorBySlug(slug);
  if (!tutor) notFound();

  // One reading. The page carried two behind the switch — this rail against a
  // scrolling column, and the same seven sections run full width down the page
  // — and the rail won. `ProfileStack` and the `ProfileHead` it mounted came
  // out with the decision rather than being left in as a dead branch.
  //
  // No `Reveal` on this route, and that is the rail: it is `lg:sticky`, and a
  // transform on an ancestor stops a sticky element sticking. The list of
  // pages that take the reveal and the pages that cannot is in
  // components/site/reveal.tsx.
  return (
    <>
      <SiteHeader />
      {/* The page this whole file exists to rank. `aggregateRating` is what
          puts stars under a search result, and both of its numbers are the
          ones the header above prints — a `Tutor` row, read twice, never
          typed twice. */}
      <JsonLd schema={tutorLd(tutor)} />
      <ProfilePanel tutor={tutor} />
      <SiteFooter />
    </>
  );
}
