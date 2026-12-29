import type { Metadata } from "next";
import { notFound } from "next/navigation";

import { Reveal } from "@/components/site/reveal";
import { SiteFooter } from "@/components/site/site-footer";
import { SiteHeader } from "@/components/site/site-header";
import { SubjectCost } from "@/components/subject/subject-cost";
import { SubjectFaq } from "@/components/subject/subject-faq";
import { SubjectFirstLesson } from "@/components/subject/subject-first-lesson";
import { SubjectHero } from "@/components/subject/subject-hero";
import { SubjectRelated } from "@/components/subject/subject-related";
import { SubjectSyllabus } from "@/components/subject/subject-syllabus";
import { SubjectTutors } from "@/components/subject/subject-tutors";
import {
  subjectBySlug,
  subjectPageBySlug,
  subjects,
  testPrepBySlug,
  tutors,
} from "@/lib/data";
import { pageMeta } from "@/lib/seo";

// All sixteen. This is the page a marketplace is actually found on, so every
// subject is a real route rather than one that answers only what was typed.
export function generateStaticParams() {
  return subjects.map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({
  params,
}: PageProps<"/subjects/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const subject = subjectBySlug(slug);
  if (!subject) return { title: "Subject not found" };

  return pageMeta({
    title: `${subject.name} tutors`,
    description: `${subject.tutors} ${subject.name} tutors, from ₹${subject.fromRate} an hour, at ${subject.levels.join(", ").toLowerCase()} level. The first thirty minutes with any of them are free.`,
    path: `/subjects/${subject.slug}`,
  });
}

export default async function Page({ params }: PageProps<"/subjects/[slug]">) {
  const { slug } = await params;
  const subject = subjectBySlug(slug);
  const page = subjectPageBySlug(slug);
  if (!subject || !page) notFound();

  // The roster's own share of this subject, which runs from two tutors to
  // eight. Every section below that draws from it takes the count as it comes
  // rather than promising a number the list cannot fill.
  const teaching = tutors.filter((t) => t.subjects.includes(slug));

  return (
    <>
      <SiteHeader />
      <main id="content" className="flex flex-col gap-32 pt-12 sm:gap-40 sm:pt-16">
        <SubjectHero
          subject={subject}
          page={page}
          test={testPrepBySlug(slug)}
        />
        <Reveal>
          <SubjectSyllabus name={subject.name} topics={page.topics} />
        </Reveal>
        <Reveal>
          <SubjectTutors subject={subject} tutors={teaching} />
        </Reveal>
        <Reveal>
          <SubjectCost subject={subject} atBand={page.atBand} />
        </Reveal>
        <Reveal>
          <SubjectFirstLesson subject={subject} page={page} />
        </Reveal>
        <Reveal>
          <SubjectFaq name={subject.name} faqs={page.faqs} />
        </Reveal>
        <Reveal>
          <SubjectRelated subject={subject} />
        </Reveal>
      </main>
      <SiteFooter />
    </>
  );
}
