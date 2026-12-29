import { Money } from "@/components/site/currency";
import { FaceFill } from "@/components/site/face";
import { PageHead } from "@/components/site/page-head";
import { medianRate, saalTake } from "@/lib/data";

export function ApplyHead() {
  return (
    <PageHead
      trail={[{ label: "Home", href: "/" }, { label: "Become a tutor" }]}
      eyebrow="Teach with Saal"
      heading="You set the rate. We bring the students to it."
      // The two figures somebody decides on, and neither of them is in the
      // heading above — the h1 makes a claim about who does what, and a pair of
      // numbers restating it would spend the page's best figures before the
      // section that draws them. Both are derived: the share out of
      // lib/data/rates.ts, the rate out of the roster's own twenty-four.
      facts={[
        {
          value: `${Math.round((1 - saalTake) * 100)}%`,
          label: "Of your rate, kept",
        },
        {
          value: <Money amount={medianRate} per="hr" />,
          label: "What the median tutor charges",
        },
      ]}
      // Into the form at the foot of this page rather than off it. Every other
      // head on the site sends a reader somewhere else because every other page
      // is selling something that happens elsewhere; the thing this page is
      // asking for is eight sections down.
      cta={{ href: "#apply", label: "Start an application" }}
      // The user's pick, named by URL. Lummi, so hotlinked rather than shipped:
      // the licence allows the use and forbids passing the file on, which is why
      // `FaceFill` draws it and nothing here enters public/photos.
      //
      // It is 16:9 against a square box, the widest source any head on this site
      // has taken, so `cover` drops about a fifth off each side — the pink sofa
      // and the far window at the left, the outer desks at the right. What is
      // left is a whole composition: the red chair, the wall where the orange
      // meets the blue, the plants, and the glass room. Cover and nothing
      // beside it: no `object-position`, no swapped ratio, no zoom. Choosing the
      // photograph was the decision, and re-aiming it inside its own frame is
      // not one this file gets to make. Where a frame will not survive a box the
      // two levers are a different frame and a different box, and the box here
      // belongs to `PageHead` rather than to this page.
      photo={
        <FaceFill
          hash="Qmcjgd3dF4p3G8JkGZDcsiM57W6uGZ3AaydcLUxLmpe4Ee"
          alt="A modern open-plan office: a red armchair and a low table on a pale rug against a wall running from yellow into orange, plants in white pots, and a glazed meeting room with desks beyond it"
          // Not the box's own width, which is what the other two heads pass.
          // `sizes` describes how wide the *image* renders, and under `cover` a
          // 16:9 frame filling a square box is scaled until its height matches —
          // so it renders 1.78× the box's width and the rest hangs off the sides
          // where the crop takes it. Passed at 46vw the browser fetched 552px
          // for a frame drawing at 953 and the head shipped a 1.7× upscale.
          sizes="(min-width: 1024px) 82vw, 100vw"
          // The frame draws at 1.78× the box — 953px on a 1440 desktop — so a
          // retina screen wants about 1900 of real pixels behind it. The other
          // two heads ask for 1200 against square sources filling the box
          // exactly; this one is wide, and asking for the same number would put
          // a 1.6× upscale under the largest photograph on the page.
          w={2000}
          priority
        />
      }
    />
  );
}
