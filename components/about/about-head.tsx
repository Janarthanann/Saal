import { FaceFill } from "@/components/site/face";
import { PageHead } from "@/components/site/page-head";
import { founded, rosterSize, staff, thisYear } from "@/lib/data";

export function AboutHead() {
  return (
    <PageHead
      trail={[{ label: "Home", href: "/" }, { label: "About" }]}
      eyebrow="About Saal"
      // The first line is the one thing about this company a reader arriving
      // from any other route does not already know, and it is deliberately the
      // opposite of what an About page usually opens with. Twelve routes have
      // been selling a roster of 2,180 people; the sentence that makes this
      // page worth opening is that none of them work here.
      heading={<>We are {staff} people. The tutors do not work for us.</>}
      // Neither figure repeats the heading's own. The h1 spends `staff`, so the
      // row underneath spends the two readings that place the company in time
      // and against its own marketplace — how long it has been running, and how
      // many people it has said yes to.
      facts={[
        { value: String(thisYear - founded), label: `Years booking lessons` },
        {
          value: rosterSize.toLocaleString("en-US"),
          label: "Tutors we have cleared",
        },
      ]}
      // Not /tutors. Every other head on this site points at the roster, and
      // from this page the honest door is the one that shows the company doing
      // the thing the page spends four sections describing.
      cta={{ href: "/trust-and-safety", label: "How we check people" }}
      // The user's pick, named by URL. Lummi, so hotlinked rather than shipped:
      // the licence allows the use and forbids passing the file on, which is
      // why `FaceFill` draws it and nothing here enters public/photos.
      //
      // `FaceFill` asks the CDN for no crop of any kind — the URL resizes and
      // nothing else — so what arrives is the frame as it was framed, and the
      // only cutting is `object-cover` filling the box. No `object-position`,
      // no zoom, no swapped ratio: choosing the photograph was the decision,
      // and re-composing it inside its own box is not one this file gets to
      // make.
      //
      // The source is 4:3 against a square box, so cover takes an even eighth
      // off each side: the potted palm at the far left and the doorway at the
      // far right. The arched windows, the pouffes and the figure crossing the
      // rug all sit inside what survives.
      //
      // `w` is the whole frame's delivered width, and the number is what the
      // box needs on its *longer* axis once cover has scaled it — a landscape
      // source in a square box is governed by its height, so the width it is
      // scaled to runs about a third past the box.
      photo={
        <FaceFill
          hash="Qma7P3X9VAux3u6pDNidC2FaTB7WxpWKH2hh8S6yrkak58"
          alt="A bright loft lounge with tall arched windows, rounded orange and cream seats on a pale rug, and people crossing the room"
          sizes="(min-width: 1024px) 46vw, 92vw"
          w={1600}
          priority
        />
      }
    />
  );
}
