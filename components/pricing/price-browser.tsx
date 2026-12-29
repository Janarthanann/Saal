"use client";

import { useState } from "react";

import { bandLink } from "@/components/pricing/bands";
import { PayWays } from "@/components/pricing/pay-ways";
import { defaultLength } from "@/components/pricing/rate-calculator";
import { RateBands } from "@/components/pricing/rate-bands";
import { WhereMoneyGoes } from "@/components/pricing/where-money-goes";
import { YearCost } from "@/components/pricing/year-cost";
import { Reveal } from "@/components/site/reveal";
import { rateBands } from "@/lib/data";

/** Four sections and one band between them.
 *
 *  The alternative was a control per section, which is what a pricing page
 *  usually turns out to be: three widgets that each open on a different default
 *  and quietly disagree by the time a reader has touched two of them. Here the
 *  row is picked once, at the top, and the plan frame, the year and the split
 *  of a lesson all answer for the same level.
 *
 *  The sections are returned as siblings rather than wrapped in a div, because
 *  the rhythm between them belongs to `<main>`'s one gap — and a gap reaches
 *  its own children and nothing deeper.
 *
 *  That is also why each of the four carries its own `Reveal` here rather than
 *  one wrapper around `<PriceBrowser />` at the page. A wrapper at the call
 *  site flattens this fragment into a plain div and takes all three boundaries
 *  inside it to zero: the price table's last row sitting against the next
 *  section's eyebrow, with 160px either side of the run. It shipped that way
 *  once. Four Reveals keep four children in the run, so the gap lands where it
 *  always did and the sections arrive one at a time instead of as one block
 *  three viewports tall. */
export function PriceBrowser() {
  // High school: the band the most lessons are booked in, and the one the home
  // page's own selector opens on. Two pages opening on different rows would be
  // two answers to "what does this normally cost".
  const [picked, setPicked] = useState(2);
  const [length, setLength] = useState<number>(defaultLength);

  const band = rateBands[picked];
  const link = bandLink[band.level];

  return (
    <>
      <Reveal>
        <RateBands picked={picked} onPick={setPicked} />
      </Reveal>
      <Reveal>
        <PayWays band={band} link={link} length={length} onLength={setLength} />
      </Reveal>
      {/* Keyed on the band so the calculator inside it remounts: it holds its
          own rate and opens on `startRate`, and without the key it would keep
          the previous band's number under a heading that had already moved.
          The key is on the section and not on the `Reveal`: remounting the
          wrapper too would re-arm a reveal on a section already on screen, and
          picking a band would fade the year back in under the reader. */}
      <Reveal>
        <YearCost key={band.level} band={band} />
      </Reveal>
      <Reveal>
        <WhereMoneyGoes band={band} />
      </Reveal>
    </>
  );
}
