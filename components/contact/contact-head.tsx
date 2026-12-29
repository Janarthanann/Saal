import { FaceFill } from "@/components/site/face";
import { PageHead } from "@/components/site/page-head";
import { helpQuestions, supportReplyHours } from "@/lib/data";

export function ContactHead() {
  return (
    <PageHead
      trail={[{ label: "Home", href: "/" }, { label: "Contact" }]}
      eyebrow="Contact"
      // Thirteen routes have already answered every question this site can
      // answer, so the line that makes a fourteenth worth opening is not
      // *we are here to help*. It is the one thing a contact form almost never
      // tells you: which desk you are about to land on.
      heading={<>Six desks. Yours is named before you press send.</>}
      // How fast, and how much is answered already — which is the honest pair
      // for a page whose first section is a list of things you need not write
      // to us about at all. Both are derived: `supportReplyHours` is the figure four
      // routes already promise through `FaqPaperTray`, and the count is the
      // length of the list two hundred pixels below it.
      facts={[
        {
          // A numeral rather than `say()`, which is what the rest of the site
          // spells this figure as. The two facts are read as a pair, and a word
          // beside a numeral is two registers in one row.
          value: `${supportReplyHours} hours`,
          label: "Median first reply",
        },
        {
          value: String(helpQuestions.length),
          label: "Answers already written, below",
        },
      ]}
      cta={{ href: "#write", label: "Write to us" }}
      // The user's pick, named by URL. Lummi, so hotlinked rather than shipped:
      // the licence allows the use and forbids passing the file on, which is
      // why `FaceFill` draws it and nothing here enters public/photos.
      //
      // `FaceFill` asks the CDN for no crop at all — the URL resizes and
      // nothing else — so what arrives is the frame as it was framed, and the
      // only cutting is `object-cover` filling the box. No `object-position`,
      // no zoom, no swapped ratio.
      //
      // The source is 1500x1130, so 4:3 into a square box: cover takes an even
      // eighth off each side — the sideboard and its frames at the far left,
      // the sheepskin at the far right. The sofa, the three prints, the fig and
      // the chair all sit inside what survives.
      //
      // `sizes` is what the frame *renders* at rather than what the box is: a
      // 4:3 source under cover draws at 1.33x the box's width, so a 46vw box
      // wants 61vw or the browser fetches three quarters of the pixels it
      // paints.
      photo={
        <FaceFill
          hash="Qmeeiv4XJyRMvqFqzxi7gMWV71J2mYspk384gi7tLmSxx5"
          alt="A bright minimalist living room: a cream sofa under three framed abstract prints, a fiddle-leaf fig at the window and a striped rug on pale wood"
          sizes="(min-width: 1024px) 61vw, 122vw"
          w={1600}
          priority
        />
      }
    />
  );
}
