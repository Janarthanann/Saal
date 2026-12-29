import {
  BanknoteIcon,
  Bookmark02Icon,
  Calendar03Icon,
  Profile02Icon,
} from "@hugeicons/core-free-icons";
import { HugeiconsIcon } from "@hugeicons/react";

import { container } from "@/components/site/container";
import { Eyebrow } from "@/components/site/eyebrow";
import { TutorCard } from "@/components/tutor/tutor-card";
import { saalTake, tutors } from "@/lib/data";

// Derived rather than typed. A slug written into a section is a hole in the
// page the day somebody edits the roster, and the conditions are what "demos
// well" actually means here: a live badge, a free first lesson, both modes so
// the card prints its longest label, and enough reviews for the rating row to
// mean something.
const shown =
  tutors.find(
    (t) =>
      t.verified &&
      t.firstFree &&
      t.mode === "both" &&
      t.film &&
      t.reviews > 100,
  ) ?? tutors[0];

// Four cards read two to a column against a card in the middle, so each `body`
// is written to the two lines the other three take. They ran to three and four
// before, which put more prose around the tutor card than the tutor card has in
// it — the section's claim is the object at its centre, and a paragraph beside
// an object is the page explaining what the reader can already see.
const around = [
  {
    icon: Profile02Icon,
    title: "The profile does the selling",
    body: "Your photograph, what each check found, every review and a video intro. You never write a pitch.",
  },
  {
    icon: Calendar03Icon,
    title: "Nobody is assigned to you",
    body: "You open the slots and a family picks one. No queue, no matching, nothing you did not agree to.",
  },
  {
    icon: BanknoteIcon,
    title: "Paid every Friday",
    body: "Into a bank account, for the lessons that finished by the Wednesday. No invoice to raise.",
  },
  {
    icon: Bookmark02Icon,
    title: "They come back to you",
    body: "A family saves you, compares you against two others, and holds the same hour every week.",
  },
];

function Claim({ item }: { item: (typeof around)[number] }) {
  return (
    <div className="rounded-lg bg-accent p-6">
      <HugeiconsIcon
        icon={item.icon}
        size={20}
        strokeWidth={1.5}
        className="text-primary-ink"
        aria-hidden
      />
      {/* The glyph is a mark opening the card rather than a bullet on the
          title, so it needs the room that says so. At `mt-5` the two sat close
          enough to read as one two-part line; at `mt-8` the icon is the card's
          own header and the title starts the copy under it. */}
      <h3 className="mt-8 text-base font-medium">{item.title}</h3>
      <p className="mt-2 text-sm text-muted-foreground">{item.body}</p>
    </div>
  );
}

export function WhileYouTeach() {
  return (
    <section className={container}>
      <div className="flex flex-col items-center text-center">
        <Eyebrow index={4}>What the cut buys</Eyebrow>
        <h2 className="mt-6 max-w-[22ch] text-3xl tracking-tighter text-balance sm:text-4xl">
          Saal keeps {Math.round(saalTake * 100)}%. This is the card it buys
          you, and the four things standing behind it.
        </h2>
      </div>

      {/* The card leads on a phone, because it is the subject and the four
          claims are about it. Above `lg` the two stacks take the columns either
          side and the order swaps back to left, centre, right. */}
      <div className="mt-14 grid gap-8 lg:grid-cols-[minmax(0,1fr)_18rem_minmax(0,1fr)] lg:items-center lg:gap-10">
        <div className="order-2 flex flex-col gap-6 lg:order-1">
          {around.slice(0, 2).map((a) => (
            <Claim key={a.title} item={a} />
          ))}
        </div>

        <div className="order-1 mx-auto w-full max-w-72 lg:order-2">
          <TutorCard tutor={shown} />
          {/* One line under a 288px card, so it is written to that width rather
              than trimmed to it afterwards. */}
          <p className="mt-4 text-center text-xs text-muted-foreground">
            The listing&rsquo;s own card, not a mockup
          </p>
        </div>

        <div className="order-3 flex flex-col gap-6">
          {around.slice(2).map((a) => (
            <Claim key={a.title} item={a} />
          ))}
        </div>
      </div>
    </section>
  );
}
