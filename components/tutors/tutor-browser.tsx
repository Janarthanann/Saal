"use client";

import { useTutorFilters } from "@/components/search/use-tutor-filters";
import type { Filters } from "@/components/search/filter-params";
import { ListingHead } from "@/components/tutors/listing-head";
import { ResultsTabs } from "@/components/tutors/results-tabs";

// The search panel at the top and the filters over the results are two views of
// one filter set, so the state is held here and handed to both. Split between
// them it would take a message to keep in step, and the first thing to fall out
// of step would be the chip strip, which is the only thing on the page that
// says what is currently on.
export function TutorBrowser({
  initial,
  initialPage,
}: {
  initial: Filters;
  initialPage: number;
}) {
  const f = useTutorFilters({ initial, initialPage, syncUrl: true });

  return (
    <>
      <ListingHead f={f} />
      <ResultsTabs f={f} />
    </>
  );
}
