import { Money } from "@/components/site/currency";
import { FaceFill } from "@/components/site/face";
import { PageHead } from "@/components/site/page-head";
import { lessonMinutes } from "@/lib/data";

export function PricingHead() {
  return (
    <PageHead
      trail={[{ label: "Home", href: "/" }, { label: "Pricing" }]}
      eyebrow="What tutoring costs"
      heading="Tutors set the price. We never add to it."
      facts={[
        { value: <Money amount={0} />, label: "Added to a tutor's rate" },
        { value: `${lessonMinutes} min`, label: "What one rate buys" },
      ]}
      cta={{ href: "/tutors", label: "Find a tutor" }}
      // Lummi rather than the Unsplash roll, and therefore hotlinked rather
      // than shipped — the licence allows the use and forbids passing the file
      // on, which is why `FaceFill` is what draws it. The frame is square, so
      // `cover` cuts nothing out of the box it lands in.
      photo={
        <FaceFill
          hash="QmQhswnJ24KiS9vfbWEn5YiHMxfDJANDgcJuB3baYFLoZM"
          alt="A young artist at a desk of sketchbooks and pencils, painted canvases on the wall behind her"
          sizes="(min-width: 1024px) 46vw, 92vw"
          w={1200}
          priority
        />
      }
    />
  );
}
