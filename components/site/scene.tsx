import Image from "next/image";

import { cn } from "@/lib/utils";

// The room a lesson happens in, as against the person teaching it. Unsplash
// rather than the Lummi CDN every face comes from, and hotlinked for the same
// reason they are: the licence allows the use and forbids passing the file on,
// so nothing here travels inside the download a buyer receives.
//
// `id` is the CDN's own photo id — `photo-1509228468518-180dd4864904` — and the
// URL is assembled here, so a change of size or quality is one edit rather than
// twenty-four. `fit=crop` is asked for because these frames are not square the
// way the portraits are, and a landscape source dropped into a 16:10 box wants
// the CDN to do the cutting at full resolution rather than the browser to do it
// after a resize.
export function SceneFill({
  id,
  alt,
  sizes,
  w = 1200,
  priority,
  className,
}: {
  id: string;
  alt: string;
  sizes: string;
  /** Delivered width in pixels. */
  w?: number;
  priority?: boolean;
  className?: string;
}) {
  return (
    <Image
      src={`https://images.unsplash.com/${id}?auto=format&fit=crop&w=${w}&q=80`}
      alt={alt}
      fill
      sizes={sizes}
      priority={priority}
      className={cn("object-cover", className)}
    />
  );
}
