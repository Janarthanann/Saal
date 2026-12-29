import Image from "next/image";

import { faceUrl } from "@/lib/data";
import { cn } from "@/lib/utils";

// Every generated face on the site. Lummi is an imgix CDN and its face
// detection works, which is the whole reason for `fit=facearea`: under a plain
// cover crop a 40px avatar is a torso with a speck of face on it.
//
// Hotlinked rather than downloaded, and that is a licence decision rather than
// a preference. Lummi's terms forbid redistributing its images, and the stores
// this template sells through forbid generated imagery inside a download file,
// so a generated face is referenced and never shipped. The URL is a content
// hash, so it does not rotate. Replace these with your own portraits before you
// launch, then drop the host from `images.remotePatterns` in `next.config.ts`.
export function Face({
  hash,
  alt,
  size,
  className,
  priority,
}: {
  hash: string;
  alt: string;
  /** Drawn size in px. The request asks for twice it, for a retina screen. */
  size: number;
  className?: string;
  priority?: boolean;
}) {
  const px = size * 2;

  return (
    <Image
      src={faceUrl(hash, px)}
      alt={alt}
      width={size}
      height={size}
      priority={priority}
      className={cn("rounded-full object-cover", className)}
    />
  );
}

// The photograph whole, for a card's photo lid. No crop of any kind is asked of
// the CDN — the URL resizes and nothing else — so what arrives is the frame the
// photographer framed. The caller owns the box and `object-cover` fills it,
// which is the only cutting that happens and it happens in the browser.
//
// This used to ask for `fit=facearea`, which *zooms* to the detected face plus
// its padding and throws the rest of the frame away: on a 1024px source it was
// handing back a 367px crop for a box wanting 982, a 2.7x upscale, and with it
// went the shoulders, the room and the bokeh the photograph was chosen for.
//
// `w` is therefore the whole frame's width, and the number to give it is what
// the box needs on its *longer* axis once cover has scaled it. The sources are
// not one shape — the roster runs from 2:3 to 4:3 — so the number is read off
// the widest frame a caller can be handed, not off the box: covering a tall box
// with a landscape frame renders it far wider than the box, and a source cut to
// the box's own width is upscaled by whatever that difference is.
//
// The round avatar above keeps facearea on purpose: at 40px a whole frame in a
// circle is a speck of face in a field of room.
export function FaceFill({
  hash,
  alt,
  sizes,
  w = 640,
  priority,
  className,
}: {
  hash: string;
  alt: string;
  sizes: string;
  /** Delivered width of the whole frame, in pixels. */
  w?: number;
  priority?: boolean;
  className?: string;
}) {
  return (
    <Image
      src={`https://assets.lummi.ai/assets/${hash}?auto=format&w=${w}`}
      alt={alt}
      fill
      sizes={sizes}
      priority={priority}
      className={cn("object-cover", className)}
    />
  );
}
