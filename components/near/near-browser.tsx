"use client";

import { useState } from "react";

import { DEFAULT_RADIUS } from "@/components/near/radius";
import { MetroTutors } from "@/components/near/metro-tutors";
import { NearLookup } from "@/components/near/near-lookup";
import { metroBySlug, metros, type Metro } from "@/lib/data";

// One picked city, two sections. The lookup asks the question and the tutor
// grid answers it, so the state sits above both rather than inside either —
// the same arrangement /tutors and /subjects use for their own filters.
//
// A fragment rather than a wrapper element: both sections are children of the
// <main> whose one `gap-32` is the page's whole vertical rhythm, and a div
// around them would collapse that gap into a single boundary.
export function NearBrowser({ initial }: { initial: Metro }) {
  const [slug, setSlug] = useState(initial.slug);
  const [radius, setRadius] = useState<number>(DEFAULT_RADIUS);
  const metro = metroBySlug(slug) ?? metros[0];

  function pick(next: string) {
    setSlug(next);
    // The city lives in the address bar, so `/near-you?metro=austin` is a link
    // that works — the same promise `/tutors?subject=algebra` makes, and the
    // reason a shortlist of cities can be sent to whoever else is paying.
    //
    // replaceState rather than the router, for the two reasons /compare gives:
    // a push would walk the back button through every city somebody clicked
    // past, and a navigation would re-run the route to be handed back the slug
    // it just sent.
    if (typeof window !== "undefined") {
      const url = new URL(window.location.href);
      // The default is not written. A URL carrying the value it would have had
      // anyway is a URL nobody can read or share.
      if (next === metros[0].slug) url.searchParams.delete("metro");
      else url.searchParams.set("metro", next);
      window.history.replaceState(null, "", url);
    }
  }

  return (
    <>
      <NearLookup
        metro={metro}
        onPick={pick}
        radius={radius}
        onRadius={setRadius}
      />
      <MetroTutors metro={metro} />
    </>
  );
}
