// Saal is a hall — the room you meet in — so the mark is two arches, one behind
// the other: a room, and two people in it. Header, footer and the 404 all draw
// it, which is what makes it a component rather than a copy. Size and colour
// come from the caller's className.
export function Mark({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden
      className={className}
    >
      {/* Rounded at the top and square at the foot, so it reads as a doorway
          rather than as a pill. The second arch is smaller and set behind at
          45% so the pair has depth without a second colour — the same trick as
          the surface ladder, one step of tone and nothing else.

          The two arches are centred in the viewBox, and the numbers below are
          what centres them rather than what draws them. Drawn straight, the
          pair sat at x 2.5–20 and y 4.5–21 in a box whose middle is 12,12 —
          three quarters of a unit low and three quarters left, which is 1.25px
          of each at the header's size-10. `items-center` lines up the svg's
          *box*, so that offset went straight onto the word beside it and the
          lockup read as if the mark had slipped. Everything here is drawn from
          a start point plus relative moves, so shifting the pair is a matter of
          the two `M`s and the one absolute `V`: +0.75 across, -0.75 up. The
          span is untouched — 17.5 by 16.5, the same mark at the same size.

          The invariant, for anyone changing an arch: the union of these two
          paths spans 3.25–20.75 across and 3.75–20.25 down, and both of those
          are centred on 12. Move a radius and the extremes move with it. */}
      <path d="M3.25 20.25V9.25a5.5 5.5 0 0 1 11 0v11Z" />
      <path d="M11.75 20.25v-8.5a4.5 4.5 0 0 1 9 0V20.25Z" fillOpacity="0.45" />
    </svg>
  );
}
