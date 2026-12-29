import type { MetadataRoute } from "next";

import { abs } from "@/lib/seo";

// The same five exclusions the sitemap makes, said the other way round — and
// they have to be the same five. A `Disallow` here on a path the sitemap
// submits is the pair of files disagreeing in the two places a crawler checks
// before it reads a single page.
//
// A disallowed path is not a private one. Everything under these prefixes is
// served to anybody who asks; what the rule says is that there is nothing here
// worth a search result — an empty shortlist, a checkout with no slot picked,
// an account screen showing one made-up learner's week. Real access control is
// a thing this template does not have and does not pretend to: see the
// architecture line in the docs.
export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: "*",
      allow: "/",
      disallow: ["/compare", "/book/", "/dashboard", "/sign-in", "/sign-up"],
    },
    sitemap: abs("/sitemap.xml"),
    host: abs("/"),
  };
}
