import type { Metadata } from "next";

import { Reveal } from "@/components/site/reveal";
import { SubjectBrowser } from "@/components/subjects/subject-browser";
import { SubjectsClose } from "@/components/subjects/subjects-close";
import { TestPrepCells } from "@/components/subjects/test-prep-cells";
import { WhereToStart } from "@/components/subjects/where-to-start";
import { Divider } from "@/components/site/section";
import { SiteFooter } from "@/components/site/site-footer";
import { SiteHeader } from "@/components/site/site-header";
import { pageMeta } from "@/lib/seo";

export const metadata: Metadata = pageMeta({
  title: "Subjects",
  description:
    "Twelve academic subjects and four tests, each with the tutors teaching it, the levels it is taught at and the lowest rate anyone charges.",
  path: "/subjects",
});

export default function Page() {
  return (
    <>
      <SiteHeader />
      <main id="content" className="flex flex-col gap-32 pt-12 sm:gap-40 sm:pt-16">
        {/* The head and the index are one child of the run, not two, and they
            are one component because they share a filter as well as a subject —
            the pills in the head count what the rows under them show. The gap
            inside SubjectBrowser is the listing's 16 rather than the page
            rhythm's 32. */}
        <SubjectBrowser />
        {/* The one boundary that earns a rule: the catalogue ends, and what
            follows is bought against a calendar rather than a school term. */}
        <Divider />
        <Reveal>
          <TestPrepCells />
        </Reveal>
        <Reveal>
          <WhereToStart />
        </Reveal>
        <Reveal>
          <SubjectsClose />
        </Reveal>
      </main>
      <SiteFooter />
    </>
  );
}
