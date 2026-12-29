// What a crawler reads. Two halves, and they are here together because they
// are the same claim written twice: the `<head>` tags a link preview draws, and
// the JSON-LD a search engine parses. A page whose card says one thing and
// whose structured data says another is the defect neither surface shows you.
//
// ---------------------------------------------------------------------------
//
// **Why `pageMeta` exists rather than an `openGraph` block in the layout.**
// Next merges metadata *shallowly*, and the manual is explicit about what that
// costs: a page that sets `title` and no `openGraph` inherits the parent's
// whole `openGraph` object, `og:title` included. So an `openGraph` written once
// in `app/layout.tsx` does not give nineteen routes nineteen cards — it gives
// nineteen routes the *home page's* card, under nineteen different `<title>`s.
// The tags disagree, both are present, and every validator says the page is
// fine.
//
// The answer is the one this repo keeps arriving at from the other direction:
// one place that draws all of it. `pageMeta` builds the title, the description,
// the canonical, the Open Graph block and the Twitter block from the same two
// strings, so they cannot come apart. A route that wants one of them wants all
// of them.

import type { Metadata } from "next";

import {
  faceUrl,
  postCovers,
  rosterSize,
  siteName,
  siteUrl,
  staff,
  supportReplyHours,
  type Faq,
  type Post,
  type Tutor,
} from "@/lib/data";

/** An absolute URL from a site path, which is what every field below needs.
 *
 *  `metadataBase` in the root layout does this for the metadata fields on its
 *  own, so `pageMeta` passes them a path. JSON-LD gets no such help — it is a
 *  string in a script tag, and `"/tutors"` in an `@id` is a claim about
 *  whatever host happens to be serving it. */
export const abs = (path: string) => new URL(path, siteUrl).toString();

// ---------------------------------------------------------------------------
// The <head>
// ---------------------------------------------------------------------------

type PageMeta = {
  /** Without the site name — `title.template` in the root layout appends it,
   *  and the Open Graph title below appends it by hand because a template does
   *  not reach `og:title`. */
  title: string;
  description: string;
  /** The route, from the root, no host and no trailing slash except on `/`.
   *  This is the canonical, and it is required rather than optional: a page
   *  with no canonical is the page a filtered URL outranks. */
  path: string;
  /** `article` on the two routes that are one. Everything else is a page. */
  type?: "website" | "article";
  /** Set on a route a search engine should not land anyone on — a checkout
   *  mid-flow, somebody's own shortlist, an account screen. `follow` stays true
   *  in every case: the links out of these pages go to pages that should rank. */
  robots?: Metadata["robots"];
  /** An absolute image URL for the card. Falls back to the site's own, once
   *  `opengraph-image` exists. */
  image?: string;
  /** `article` only. */
  published?: string;
  authors?: string[];
};

export function pageMeta({
  title,
  description,
  path,
  type = "website",
  robots,
  image,
  published,
  authors,
}: PageMeta): Metadata {
  // The one string both cards print. It carries the suffix that `<title>` gets
  // from the template, because a share card is read with nothing around it —
  // the tab has the rest of the browser to say where you are and a card in a
  // chat window has nothing.
  const social = `${title} · ${siteName}`;
  const images = image ? [image] : undefined;

  return {
    // `title.template` in the root layout appends the site name to every child
    // segment — and the home page is not one. `app/layout.tsx` and
    // `app/page.tsx` are the *same* segment, and the manual says outright that
    // a template does not apply to a title in the page beside it. So `/` had a
    // bare `<title>` while eighteen routes had the suffix, which is the kind of
    // thing that ships: it is correct on every page you think to look at.
    //
    // `absolute` rather than writing the suffix into the home page's own title,
    // because `social` below already is that string and two of them is the
    // duplicate this whole helper exists to stop.
    title: path === "/" ? { absolute: social } : title,
    description,
    alternates: { canonical: path },
    robots,
    openGraph: {
      title: social,
      description,
      url: path,
      siteName,
      locale: "en_US",
      type,
      images,
      ...(type === "article" && {
        publishedTime: published,
        authors,
      }),
    },
    twitter: {
      card: "summary_large_image",
      title: social,
      description,
      images,
    },
  };
}

// ---------------------------------------------------------------------------
// The JSON-LD
// ---------------------------------------------------------------------------
//
// Seven builders, and no more, because structured data is the one part of a
// page where writing something you cannot prove is worse than writing nothing:
// Google penalises markup that disagrees with the page under it. Every field
// below is read off `lib/data` — the same arrays the page renders — so a buyer
// who replaces the tutors replaces the markup with them. Nothing here is typed
// twice.
//
// **An eighth was written and taken out.** `ItemList` for `/tutors` and
// `/subjects` is the obvious next one and neither page can honour it: the
// listing is paginated and the catalogue is filtered, so the list a crawler
// receives is one state of a control rather than the contents of the page. A
// schema that is true of the first render and false of every other is exactly
// the kind this block opens by refusing.

/** Every schema object carries `@type` and arbitrary further fields. Typed this
 *  loosely on purpose: `schema-dts` is a 400kB dependency for a template that
 *  ships six shapes, and the shapes are checked by the gate against Google's
 *  own vocabulary rather than by a type. */
export type Schema = { "@type": string; [key: string]: unknown };

/** The company. Mounted once, in the root layout, so it is on every route. */
export const organizationLd = (): Schema => ({
  "@type": "Organization",
  "@id": abs("/#organization"),
  name: siteName,
  url: siteUrl,
  description: `A US marketplace for checked tutors, online or at the student's table. ${rosterSize.toLocaleString("en-US")} tutors, each cleared on five checks.`,
  numberOfEmployees: { "@type": "QuantitativeValue", value: staff },
  areaServed: { "@type": "Country", name: "United States" },
  contactPoint: {
    "@type": "ContactPoint",
    contactType: "customer support",
    url: abs("/contact"),
    availableLanguage: "English",
  },
});

/** The site, with the search a visitor actually performs. `/tutors` rather than
 *  a `/search` route that does not exist: the listing *is* the search here, and
 *  a `target` pointing at a 404 is the dead control this product is written
 *  against, one surface out. */
export const webSiteLd = (): Schema => ({
  "@type": "WebSite",
  "@id": abs("/#website"),
  url: siteUrl,
  name: siteName,
  publisher: { "@id": abs("/#organization") },
  potentialAction: {
    "@type": "SearchAction",
    target: {
      "@type": "EntryPoint",
      urlTemplate: abs("/tutors?subject={search_term_string}"),
    },
    "query-input": "required name=search_term_string",
  },
});

/** One tutor, as a person who offers a service at a price.
 *
 *  `aggregateRating` is the field this whole file is worth having for — it is
 *  what puts stars under a result — and it is also the one that has to be true.
 *  Both numbers come off the `Tutor` row the profile header renders, so the
 *  markup cannot claim a rating the page does not show. */
export const tutorLd = (tutor: Tutor): Schema => ({
  "@type": "Person",
  "@id": abs(`/tutors/${tutor.slug}#person`),
  name: tutor.name,
  url: abs(`/tutors/${tutor.slug}`),
  image: faceUrl(tutor.face, 512),
  jobTitle: tutor.headline,
  knowsLanguage: tutor.languages,
  knowsAbout: tutor.subjects,
  address: { "@type": "PostalAddress", addressLocality: tutor.city, addressCountry: "US" },
  aggregateRating: {
    "@type": "AggregateRating",
    ratingValue: tutor.rating,
    reviewCount: tutor.reviews,
    bestRating: 5,
    worstRating: 1,
  },
  makesOffer: {
    "@type": "Offer",
    priceCurrency: "INR",
    price: tutor.rate,
    // Named, because `price` on its own is a number with no unit and this
    // product's whole pricing argument is that the unit is one lesson.
    priceSpecification: {
      "@type": "UnitPriceSpecification",
      price: tutor.rate,
      priceCurrency: "INR",
      unitCode: "HUR",
    },
    availability: "https://schema.org/InStock",
    itemOffered: {
      "@type": "Service",
      serviceType: "Tutoring",
      provider: { "@id": abs(`/tutors/${tutor.slug}#person`) },
    },
  },
});

/** One guide. The author is a `Tutor` rather than a separate byline population,
 *  which is the whole argument of `/blog` — so the `author` here points at the
 *  same `@id` the profile page publishes. */
export const articleLd = (post: Post, author?: Tutor): Schema => ({
  "@type": "Article",
  "@id": abs(`/blog/${post.slug}#article`),
  headline: post.title,
  description: post.excerpt,
  image: abs(postCovers[post.cover].src),
  datePublished: post.date,
  articleSection: post.category,
  timeRequired: `PT${post.minutes}M`,
  isPartOf: { "@id": abs("/#website") },
  publisher: { "@id": abs("/#organization") },
  ...(author && {
    author: {
      "@type": "Person",
      "@id": abs(`/tutors/${author.slug}#person`),
      name: author.name,
      url: abs(`/tutors/${author.slug}`),
    },
  }),
});

/** A page's FAQ, from the same array the accordion renders.
 *
 *  `a` is prose with no markup in it, which is what `acceptedAnswer.text`
 *  wants. If an answer ever grows a link, this becomes the place that has to
 *  strip it — Google reads the text and shows the text. */
export const faqLd = (faqs: Faq[]): Schema => ({
  "@type": "FAQPage",
  mainEntity: faqs.map((faq) => ({
    "@type": "Question",
    name: faq.q,
    acceptedAnswer: { "@type": "Answer", text: faq.a },
  })),
});

/** The trail a page already draws above its h1.
 *
 *  It takes the *same array* `<Crumbs>` renders — the shape is written out here
 *  rather than imported from `components/site/crumbs`, which would point `lib`
 *  at a component and close a circle, but it is structurally that type and the
 *  compiler holds it to it. `Crumbs` calls this itself, so every breadcrumb on
 *  the site publishes markup and no page has to remember: derive it from the
 *  URL instead and the two are free to disagree the first time a trail says
 *  something the path does not.
 *
 *  The last crumb has no `href` — it is where the reader already is — and gets
 *  no `item`, which is what Google's own reference does with the final entry. */
export const breadcrumbLd = (
  trail: { label: string; href?: string }[],
): Schema => ({
  "@type": "BreadcrumbList",
  itemListElement: trail.map((crumb, i) => ({
    "@type": "ListItem",
    position: i + 1,
    name: crumb.label,
    ...(crumb.href && { item: abs(crumb.href) }),
  })),
});

/** The support desk's hours, for `/contact`. Not an `OpeningHoursSpecification`
 *  on the organization: these are a reply promise rather than a door somebody
 *  walks through, and a marketplace with no premises that publishes opening
 *  hours is claiming a shop it does not have. */
export const contactPageLd = (): Schema => ({
  "@type": "ContactPage",
  "@id": abs("/contact#page"),
  url: abs("/contact"),
  name: `Contact ${siteName}`,
  about: { "@id": abs("/#organization") },
  description: `A median first reply of ${supportReplyHours} hours, and every answer this site has written down in one list.`,
});
