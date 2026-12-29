import { container } from "@/components/site/container";
import { Arrow } from "@/components/site/drawn";
import { Eyebrow } from "@/components/site/eyebrow";
import { BookingStack } from "@/components/tutor/booking-stack";
import { tutors } from "@/lib/data";

const tutor = tutors[0];

export function BookingFirstLesson() {
  return (
    <section className={container}>
      <div className="max-w-[46rem]">
        <Eyebrow index={8}>Book a first lesson</Eyebrow>
        {/* No mark on it, and the word it lost one from is the reason. This
            highlighted *nothing* while {02} rings the same word two sections
            up — one claim, marked twice, in two different hands. {02} is where
            the page makes the claim and this is where it repeats it, so the
            mark stays with the statement rather than the restatement. The
            section keeps its own drawn hand either way: the arrow below curls
            out of this sentence and into the panel it is about, which is a mark
            doing a job a highlighter cannot. */}
        <h2 className="mt-3 text-3xl tracking-tighter text-balance sm:text-4xl">
          Pick a time with {tutor.name.split(" ")[0]} and pay nothing for it
        </h2>
        <p className="mt-4 max-w-xl text-base text-muted-foreground">
          This is the real booking flow, running on {tutor.name}&rsquo;s open
          hours. Choose a slot, say what the lesson is for, and confirm.
        </p>
        {/* The pen's arrow from the sentence to the thing it describes,
            curling down into the flow — drawn, held and drawn again, the way
            it arrives, for as long as the page is open. Still where motion is
            reduced and on paper. */}
        <Arrow loop className="mt-3 ml-2 size-14 sm:size-16" />
      </div>

      {/* The panel goes to the card rung. `BookingStack` draws no ground of
          its own — the geometry is shared with the profile's Book a lesson and
          a background is not geometry — so the section that mounts it says
          which surface it is standing on. Here it is the one rung above the
          page, which is what the hairline it already carries is for: white on
          this ground measures 1.02 and an edge is the only thing that says
          where the panel stops. */}
      <BookingStack tutor={tutor} className="mt-12 bg-card" />
    </section>
  );
}
