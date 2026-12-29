import type { MetadataRoute } from "next";

import { posts, subjects, tutors } from "@/lib/data";
import { abs } from "@/lib/seo";

// Every page a search engine should land somebody on, which is not every route
// in the set. The five that are missing are missing for the same reason each
// one already carries `robots: { index: false }` in its own metadata, and the
// two lists have to agree: a sitemap that submits a page the page itself asks
// not to index is a site arguing with itself in the one file a crawler reads
// first.
//
//   /compare      somebody's own shortlist, built out of search params
//   /book/[slug]  a checkout mid-flow — the profile above it is what ranks
//   /dashboard    an account screen with a signed-in reading of one learner
//   /sign-in      "  "
//   /sign-up      "  "
//
// `/not-found` is not a route and cannot be listed. Nothing else is left out.
//
// **No `lastModified` on anything but a guide.** A post has a `date` because a
// post is published; the other twelve routes have no such field, and a build
// stamping `new Date()` across all of them tells a crawler the whole site
// changed the moment it was deployed. That is the field's own definition of a
// lie, and a sitemap caught in one is a sitemap whose dates get ignored
// wholesale — including the sixteen that were true.
export default function sitemap(): MetadataRoute.Sitemap {
  // `priority` is relative *within* this file and nothing else — it says which
  // of a site's own pages matter most, not how this site compares to any
  // other. So: the search and the two indexes it is fed from at the top,
  // people and subjects under them, and the pages a visitor reads once at the
  // foot.
  const fixed: [string, number, MetadataRoute.Sitemap[number]["changeFrequency"]][] = [
    ["/", 1, "weekly"],
    ["/tutors", 0.9, "daily"],
    ["/subjects", 0.9, "weekly"],
    ["/near-you", 0.8, "monthly"],
    ["/pricing", 0.8, "monthly"],
    ["/trust-and-safety", 0.7, "monthly"],
    ["/become-a-tutor", 0.7, "monthly"],
    ["/blog", 0.7, "weekly"],
    ["/about", 0.5, "yearly"],
    ["/contact", 0.5, "yearly"],
  ];

  return [
    ...fixed.map(([path, priority, changeFrequency]) => ({
      url: abs(path),
      priority,
      changeFrequency,
    })),
    // The roster. These are the pages this product exists to rank, and they
    // are the reason the sitemap is generated from `lib/data` rather than
    // typed: a buyer who pastes in their own tutors gets their own sitemap.
    ...tutors.map((tutor) => ({
      url: abs(`/tutors/${tutor.slug}`),
      priority: 0.8,
      changeFrequency: "weekly" as const,
    })),
    ...subjects.map((subject) => ({
      url: abs(`/subjects/${subject.slug}`),
      priority: 0.7,
      changeFrequency: "monthly" as const,
    })),
    ...posts.map((post) => ({
      url: abs(`/blog/${post.slug}`),
      lastModified: new Date(post.date),
      priority: 0.6,
      changeFrequency: "yearly" as const,
    })),
  ];
}
