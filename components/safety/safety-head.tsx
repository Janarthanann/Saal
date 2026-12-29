import { FaceFill } from "@/components/site/face";
import { PageHead } from "@/components/site/page-head";
import { checks } from "@/lib/data";

export function SafetyHead() {
  return (
    <PageHead
      trail={[{ label: "Home", href: "/" }, { label: "Trust & safety" }]}
      eyebrow="Trust & safety"
      heading="A hundred people apply. Eleven of them teach."
      // The two that are true of every tutor on the site, which is what this
      // slot is for on /pricing too. Neither repeats the heading's own
      // arithmetic: the hundred and the eleven are the h1's, and a figure under
      // it restating them would be the page spending its best number twice
      // before the section that draws it.
      facts={[
        {
          value: String(checks.length),
          label: "Checks before a profile goes live",
        },
        { value: "12 mo", label: "Between criminal searches" },
      ]}
      cta={{ href: "/tutors", label: "Find a tutor" }}
      // The user's pick. Lummi, so hotlinked rather than shipped: the licence
      // allows the use and forbids passing the file on, which is why `FaceFill`
      // draws it and nothing here enters public/photos.
      //
      // No `object-position`. `FaceFill` already draws `object-cover`, and the
      // frame the user picked is the frame that goes in the box — re-aiming the
      // crop is re-composing somebody else's photograph. The source is 4:5 and
      // the box is square, so cover takes a fifth off the height, evenly from
      // top and bottom. That cost is accepted rather than solved: a crop
      // aimed by hand is a photograph recomposed by somebody who was not
      // there.
      photo={
        <FaceFill
          hash="QmTfGdVj6xWECQ3ouHSyjy5zSSFL6Lfdd8iUj3VtzLMf2D"
          alt="A rounded orange armchair on pale wood legs beside a small white table of magazines, against a slatted wood wall in a bright, spare room"
          sizes="(min-width: 1024px) 46vw, 92vw"
          w={1200}
          priority
        />
      }
    />
  );
}
