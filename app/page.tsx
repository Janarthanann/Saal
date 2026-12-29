import type { Metadata } from "next";

import { BookingFirstLesson } from "@/components/home/booking-first-lesson";
import { CloseInline } from "@/components/home/close-inline";
import { CostsBands } from "@/components/home/costs-bands";
import { FaqPaperTray } from "@/components/home/faq-paper-tray";
import { HeroCard } from "@/components/home/hero-card";
import { HowItWorks } from "@/components/home/how-it-works";
import { LessonRoomBento } from "@/components/home/lesson-room-bento";
import { ResultsColumns } from "@/components/home/results-columns";
import { ReviewsMosaic } from "@/components/home/reviews-mosaic";
import { StoryTiles } from "@/components/home/story-tiles";
import { Subjects } from "@/components/home/subjects";
import { TrustStaggerTiles } from "@/components/home/trust-stagger-tiles";
import { TutorResultsRows } from "@/components/home/tutor-results-rows";
import { VerifiedFilmRows } from "@/components/home/verified-film-rows";
import { Reveal } from "@/components/site/reveal";
import { SiteFooter } from "@/components/site/site-footer";
import { Divider } from "@/components/site/section";
import { SiteHeader } from "@/components/site/site-header";
import {
  freeMinutes,
  medianRate,
  metros,
  rosterSize,
  subjects,
} from "@/lib/data";
import { pageMeta } from "@/lib/seo";

// The one page in the set that had no metadata of its own, and therefore the
// one running on the root layout's fallback: a bare `<title>Saal</title>` and
// a description written for a route with no content in mind. It is also the
// page every share of this site's front door draws its card from.
//
// The title carries the argument rather than the brand. Nobody searches for
// this marketplace by name — the whole positioning block says a visitor
// arrives mid-comparison, from Wyzant or Varsity — so the words that have to
// be in it are the ones they typed.
export const metadata: Metadata = pageMeta({
  title: "Find a checked tutor, online or at your table",
  description: `${rosterSize.toLocaleString("en-US")} US tutors cleared on five checks, across ${subjects.length} subjects and ${metros.length} metros. Meet one free for ${freeMinutes} minutes before you pay for anything. The median lesson is $${medianRate}.`,
  path: "/",
});

// Every section between the hero and the close carries a numbered eyebrow,
// {01} to {12}, in mount order. The two that do not are the two that open and
// shut the page rather than standing in it: the hero has an h1 and no h2 to
// label, and the closing band runs on --foreground, where the eyebrow's brand
// ink does not clear its ground — it opens on its own small line instead.
//
// Adding a section between two of these renumbers every one below it. The
// index is written at the call site rather than counted here, because the
// alternative is a context that exists to hold one integer.
export default function Page() {
  return (
    <>
      <SiteHeader />
      <main id="content" className="flex flex-col gap-32 sm:gap-40">
        <HeroCard />
        <Reveal>
          <StoryTiles />
        </Reveal>
        <Reveal>
          <TrustStaggerTiles />
        </Reveal>
        <Reveal>
          <Subjects />
        </Reveal>
        <Reveal>
          <HowItWorks />
        </Reveal>
        {/* Two boundaries earn a rule: the end of the explanation before the
            product starts, and the end of the proof before the only thing
            left is what the reader has not been told yet. Everything else is
            a run. */}
        <Divider />
        <Reveal>
          <TutorResultsRows />
        </Reveal>
        <Reveal>
          <VerifiedFilmRows />
        </Reveal>
        {/* The last reason before the ask. Everything above it is who the
            tutor is and who checked them; this is the hour itself, which is
            the thing being bought and the one thing the page had never drawn.
            It sits above the booking panel rather than below it because a
            reason read after the form is a reason read too late. */}
        <Reveal>
          <LessonRoomBento />
        </Reveal>
        <Reveal>
          <BookingFirstLesson />
        </Reveal>
        <Reveal>
          <CostsBands />
        </Reveal>
        <Reveal>
          <ResultsColumns />
        </Reveal>
        <Reveal>
          <ReviewsMosaic />
        </Reveal>
        <Divider />
        {/* No `contactPhoto`. The panel was a photograph here and a buoy on
            the other three routes, which made the one section the whole site
            shares the one section that looked different on the page most
            people see first. The buoy is what the other three draw, so it is
            what this draws.

            The list opens closed here as it does everywhere else now — see the
            note on the state in the component for what went with it. */}
        <Reveal>
          <FaqPaperTray eyebrow={12} />
        </Reveal>
        {/* The band this page was built to end on, and now the only thing it
            ends on. /pricing's closing section stood under it for a while —
            borrowed the way the FAQ above travels the other way — and it came
            out because the two made the same promise a paragraph apart: *the
            first thirty minutes are free and no card is asked for* here,
            *the first half hour is free and takes no card* there. One page,
            one close. */}
        <Reveal>
          <CloseInline />
        </Reveal>
      </main>
      <SiteFooter />
    </>
  );
}
