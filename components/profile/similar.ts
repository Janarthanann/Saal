import { subjectBySlug, tutors, type Tutor } from "@/lib/data";

// The tabs under a profile, worked out on the server and handed down. No
// "use client" here on purpose: the page is a server component and the section
// that draws these is not, and a client module's exports arrive at a server
// component as references it may not call — the same split filter-params.ts is
// built on.

export type SimilarGroup = {
  id: string;
  label: string;
  /** Where the tab's own link out goes, filtered the way the tab is. */
  href: string;
  linkLabel: string;
  tutors: Tutor[];
};

const PER_GROUP = 4;

/** A tab needs two cards to be a tab. One tutor under a heading reads as the
 *  end of the roster rather than as a comparison. */
const MIN_GROUP = 2;

const overlap = <T,>(a: T[], b: T[]) => a.filter((v) => b.includes(v)).length;

/** Rank the roster against one tutor and take the top few.
 *
 *  A rank rather than a filter, and that is the whole design. Twenty-four
 *  tutors is one page of a marketplace claiming 2,180, so `physics` has two
 *  other names in it and `denver` has one — a strict filter would hand back a
 *  four-column grid with two holes in it on a third of the profiles. Ranking
 *  the whole roster and taking four keeps the row full, and the tab says which
 *  axis it was ranked on rather than promising a match on it. */
function ranked(
  from: Tutor[],
  score: (t: Tutor) => number,
  count = PER_GROUP,
) {
  return [...from]
    .sort((a, b) => score(b) - score(a) || b.rating - a.rating || b.lessons - a.lessons)
    .slice(0, count);
}

export function similarGroups(tutor: Tutor): SimilarGroup[] {
  const others = tutors.filter((t) => t.slug !== tutor.slug);
  const lead = subjectBySlug(tutor.subjects[0]);

  const groups: SimilarGroup[] = [
    {
      id: "subjects",
      label: "Same subjects",
      href: `/tutors?subject=${tutor.subjects[0]}`,
      linkLabel: `Every ${lead?.name ?? "subject"} tutor`,
      tutors: ranked(others, (t) => overlap(t.subjects, tutor.subjects)),
    },
    {
      id: "levels",
      label: "Same levels",
      href: `/tutors?level=${encodeURIComponent(tutor.levels[0])}`,
      linkLabel: `Every tutor at ${tutor.levels[0]}`,
      tutors: ranked(others, (t) => overlap(t.levels, tutor.levels)),
    },
  ];

  // The one tab that is a filter and not a rank: "In Denver" holding somebody
  // from Boston would be the tab lying about the only thing it claims. It shows
  // what the city actually has, and the grid narrows to fit.
  const near = others.filter((t) => t.metro === tutor.metro);
  if (near.length >= MIN_GROUP) {
    groups.push({
      id: "metro",
      label: `In ${tutor.city}`,
      href: `/tutors?metro=${tutor.metro}`,
      linkLabel: `Every tutor in ${tutor.city}`,
      tutors: ranked(near, () => 0),
    });
  }

  return groups;
}
