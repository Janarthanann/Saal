import {
  Home01Icon,
  LaptopIcon,
  LibraryIcon,
  Tick02Icon,
} from "@hugeicons/core-free-icons";
import { HugeiconsIcon } from "@hugeicons/react";

import { container } from "@/components/site/container";
import { Eyebrow } from "@/components/site/eyebrow";
import { cn } from "@/lib/utils";

const places = [
  {
    icon: LaptopIcon,
    name: "On the call",
    note: "Most lessons, and every free first half hour",
    rules: [
      "Lessons run in the browser, with no download and no link to pass around.",
      "Recording stays off unless you and the tutor both switch it on.",
      "Messages run through Saal, so nobody trades a phone number.",
    ],
  },
  {
    icon: Home01Icon,
    name: "At your table",
    note: "The lesson a parent asks about",
    rules: [
      "An adult stays in the home and in earshot for any student under 18.",
      "Lessons happen in a shared room, never behind a closed door.",
      "Your address reaches the tutor once you book, and never before.",
    ],
  },
  {
    icon: LibraryIcon,
    name: "Somewhere public",
    note: "Neutral ground, if you would rather",
    rules: [
      "Libraries, campus study rooms and coffee shops all count.",
      "Name the place yourself if the tutor's suggestion does not suit.",
      "A tutor who asks to meet somewhere private is a report, and the button is on their profile.",
    ],
  },
];

export function WhereLessons() {
  return (
    <section className={container}>
      <div className="max-w-[46rem]">
        <Eyebrow index={4}>Three rooms</Eyebrow>
        <h2 className="mt-5 text-3xl tracking-tighter text-balance sm:text-4xl">
          A lesson happens in one of three places, and the rules differ in all
          three
        </h2>
        <p className="mt-4 max-w-xl text-base text-muted-foreground">
          In person is two lessons rather than one, with two sets of rules, so
          this page writes it out as two.
        </p>
      </div>

      <ul className="mt-12 grid gap-4 lg:grid-cols-3">
        {places.map((p, i) => {
          // The middle one. Not a prop and not a flag: the whole reason this
          // card carries the focus is its position in a row of three, and a
          // flag would let it stay lit after somebody reordered the array.
          const focal = i === 1;
          return (
            <li
              key={p.name}
              className={cn(
                "flex flex-col rounded-lg p-6 sm:p-8",
                // Solid, not a tint. The chip rule holds everywhere a mark has
                // to sit inside something else and not pull focus; this card is
                // the one object in the section whose whole job is to pull it,
                // so it takes the hue at full strength. White on spruce reads
                // 6.60. No hairline with it — a filled ground and a card are
                // already two rungs apart.
                focal
                  ? "bg-primary text-primary-foreground"
                  : "border border-border bg-card",
              )}
            >
              <span
                className={cn(
                  "grid size-11 place-items-center rounded-full",
                  focal
                    ? "bg-primary-foreground/10"
                    : "bg-accent text-muted-foreground",
                )}
              >
                <HugeiconsIcon icon={p.icon} size={20} strokeWidth={1.5} />
              </span>

              <h3 className="mt-6 text-xl tracking-tight">{p.name}</h3>
              {/* A filled ground ships one ink level and the palette has no
                  second one for it, so the caption steps down in *size* at full
                  strength rather than down in opacity — measured, a /70 here
                  runs under the floor. */}
              <p
                className={cn(
                  "mt-2",
                  focal ? "text-xs" : "text-sm text-muted-foreground",
                )}
              >
                {p.note}
              </p>

              <ul
                className={cn(
                  "mt-8 flex flex-col gap-4 border-t pt-6 text-sm",
                  focal ? "border-primary-foreground/15" : "border-border",
                )}
              >
                {p.rules.map((r) => (
                  <li key={r} className="flex gap-3">
                    <span
                      className={cn(
                        "mt-0.5 grid size-4 shrink-0 place-items-center rounded-full",
                        focal
                          ? "bg-primary-foreground/15 text-primary-foreground"
                          : "bg-primary/5 text-primary-ink",
                      )}
                    >
                      <HugeiconsIcon
                        icon={Tick02Icon}
                        size={11}
                        strokeWidth={2.5}
                      />
                    </span>
                    <span className={cn(!focal && "text-muted-foreground")}>
                      {r}
                    </span>
                  </li>
                ))}
              </ul>
            </li>
          );
        })}
      </ul>
    </section>
  );
}
