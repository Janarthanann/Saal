"use client";

import { useEffect, useRef, useState } from "react";

// A figure that arrives rather than sits there. The page's two rows of large
// numbers are the two places a visitor is asked to believe something, and a
// number that settles in front of them reads as measured where a printed one
// reads as typed. Once, on the first sighting, and the server renders the
// final value — so a crawler, a screen reader and a visitor with JavaScript
// off all get the number, never a zero.
//
// Reduced motion never enters the branch. The observer threshold is half the
// element, so a figure cut by the fold does not start counting off-screen.
export function CountUp({
  value,
  decimals = 0,
  duration = 1400,
  className,
}: {
  value: number;
  decimals?: number;
  duration?: number;
  className?: string;
}) {
  const ref = useRef<HTMLSpanElement>(null);
  const [shown, setShown] = useState(value);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let frame = 0;
    const io = new IntersectionObserver(
      ([e]) => {
        if (!e.isIntersecting) return;
        io.disconnect();
        const t0 = performance.now();
        const tick = (t: number) => {
          const p = Math.min(1, (t - t0) / duration);
          // Ease-out cubic: fast through the small numbers, slow into the
          // real one, which is where the eye is by then.
          setShown(value * (1 - Math.pow(1 - p, 3)));
          if (p < 1) frame = requestAnimationFrame(tick);
        };
        setShown(0);
        frame = requestAnimationFrame(tick);
      },
      { threshold: 0.5 },
    );
    io.observe(el);
    return () => {
      io.disconnect();
      cancelAnimationFrame(frame);
    };
  }, [value, duration]);

  return (
    <span ref={ref} className={className}>
      {shown.toLocaleString("en-US", {
        minimumFractionDigits: decimals,
        maximumFractionDigits: decimals,
      })}
    </span>
  );
}
