import { Crumbs } from "@/components/site/crumbs";
import type { Tutor } from "@/lib/data";

/** Tutors → this tutor.
 *
 *  The panel reading sets it above both columns rather than inside one: a
 *  breadcrumb that scrolled away with the rail would be the one piece of chrome
 *  on the page that only answers while you are already at the top of it.
 *
 *  The markup moved to `site/crumbs` when `/book/[slug]` needed the same trail
 *  one node longer. This is the profile's own two links and nothing else, which
 *  is what its callers pass a tutor for. */
export function ProfileCrumb({ tutor }: { tutor: Tutor }) {
  return (
    <Crumbs
      trail={[{ label: "Tutors", href: "/tutors" }, { label: tutor.name }]}
    />
  );
}
