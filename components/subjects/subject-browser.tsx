"use client";

import { HubHead } from "@/components/subjects/hub-head";
import { SubjectIndex } from "@/components/subjects/subject-index";
import { useSubjectIndex } from "@/components/subjects/use-subject-index";

/** The second reading's head and index, holding the filter between them. Same
 *  shape `/tutors` uses: one hook at the top, both sections handed the state as
 *  a prop, so the pills in the head and the rows under them cannot come to
 *  different conclusions about what is filtered. */
export function SubjectBrowser() {
  const s = useSubjectIndex();

  return (
    // Shorter than the page rhythm's 32: the head's controls and the rows they
    // filter are one order of information, the way the listing's search and its
    // results are.
    <div className="flex flex-col gap-16 sm:gap-20">
      <HubHead s={s} />
      <SubjectIndex s={s} />
    </div>
  );
}
