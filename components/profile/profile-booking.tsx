import { Eyebrow } from "@/components/site/eyebrow";
import { pageFrame, type Frame } from "@/components/profile/frame";
import { BookingStack } from "@/components/tutor/booking-stack";
import type { Tutor } from "@/lib/data";
import { cn } from "@/lib/utils";

export function ProfileBooking({
  tutor,
  frame = pageFrame,
}: {
  tutor: Tutor;
  frame?: Frame;
}) {
  const first = tutor.name.split(" ")[0];

  return (
    <section id="book" className={cn(frame.wrap, "scroll-mt-24")}>
      <div className="max-w-[46rem]">
        <Eyebrow index={5}>Book a lesson</Eyebrow>
        <h2 className={cn("mt-5", frame.heading)}>
          {first}&rsquo;s open hours for the next three weeks
        </h2>
        <p className="mt-4 max-w-xl text-base text-muted-foreground">
          Pick a slot, say what the lesson is for, and confirm. The first thirty
          minutes cost nothing and no card is asked for to hold them.
        </p>
      </div>

      <BookingStack tutor={tutor} split={frame.split} className="mt-12" />
    </section>
  );
}
