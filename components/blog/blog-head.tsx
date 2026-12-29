import Image from "next/image";

import { PageHead } from "@/components/site/page-head";
import { postAuthors, posts } from "@/lib/data";

export function BlogHead() {
  return (
    <PageHead
      trail={[{ label: "Home", href: "/" }, { label: "Resources" }]}
      eyebrow="Resources"
      // Not *tips for parents*, which is what a marketplace blog says when it
      // has nothing a marketplace blog can uniquely say. The one claim this
      // page can make that a content site cannot is who is holding the pen —
      // so the h1 makes it, and the second figure below proves it.
      heading={<>Written by the people you would book.</>}
      // Both counted off the array below rather than typed, which is the whole
      // of why the second one is worth printing: a buyer who deletes half the
      // posts gets an honest byline count instead of a boast that has come
      // loose from its evidence.
      facts={[
        { value: String(posts.length), label: "Guides, and no guest posts" },
        {
          value: String(postAuthors.length),
          label: "Tutors from the roster wrote them",
        },
      ]}
      // Down to the shelf rather than off to another route: a reader who has
      // opened a resources index has already decided what they came to do, and
      // a head that sends them to /tutors is a page arguing against its own
      // first section.
      cta={{ href: "#guides", label: "Browse every guide" }}
      // The user's pick, and the first frame of the blog roll — the six under
      // it are on the cards in {01}. Unsplash, so downloaded into
      // public/photos/ rather than hotlinked: the licence allows
      // redistribution, which is what separates a scene here from every Lummi
      // portrait on the site.
      //
      // It replaced a frame of marked multiplication, the last unspent one
      // of the original roll, since deleted. Marked multiplication was a
      // photograph of the *problem*; a shelf holding a plant, a candle and a
      // framed line about not blooming all year is a photograph of the reader,
      // which is who a resources index is addressed to.
      //
      // 3:4 into a square box, so `cover` scales the source until its width
      // matches and takes an even eighth off the top and the foot: the ceiling
      // above and the pot of pencils below. The shelf, the plant and the sign
      // sit inside what survives. No `object-position` — the box crops and the
      // frame is never re-aimed inside it.
      //
      // `sizes` is the box's own width, unlike the two heads before it: a 3:4
      // source under `cover` is scaled by its *height*, so the rendered width
      // is the box's exactly and asking for more would ship pixels nothing
      // paints.
      photo={
        <Image
          src="/photos/shelf-sign.jpg"
          alt="A white glass-shelved trolley against a pale wall: a trailing plant, small bottles, a lit candle and a framed card reading “be patient with yourself, nothing in nature blooms all year”"
          fill
          sizes="(min-width: 1024px) 46vw, 92vw"
          priority
          className="object-cover"
        />
      }
    />
  );
}
