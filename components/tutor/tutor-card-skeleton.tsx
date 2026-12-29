// The card while the list is re-running. Drawn at the same geometry as
// TutorCard rather than as a plain grey block, so the grid keeps its height and
// nothing under it jumps when the real cards land.
//
// Bars are `bg-muted`, which is an indoor tint measured against the card it
// sits on rather than against the page. The photo well is `bg-accent`, the same
// value the real card shows behind an image that has not decoded yet.
export function TutorCardSkeleton() {
  return (
    <div
      aria-hidden
      className="flex animate-pulse flex-col overflow-hidden rounded-lg border border-border bg-card motion-reduce:animate-none"
    >
      {/* Rounded on all four, the way the card's own lid is. */}
      <div className="aspect-10/7 w-full rounded-lg bg-accent" />
      <div className="flex flex-1 flex-col p-4">
        <div className="flex items-start justify-between gap-3">
          <div className="min-w-0 flex-1">
            <div className="h-4 w-2/5 rounded-full bg-muted" />
            <div className="mt-2.5 h-3 w-3/5 rounded-full bg-muted" />
          </div>
          <div className="h-7 w-16 shrink-0 rounded-lg bg-muted" />
        </div>
        <div className="mt-4 h-3 w-full rounded-full bg-muted" />
        <div className="mt-2 h-3 w-4/5 rounded-full bg-muted" />
        <div className="mt-auto flex items-center gap-3 border-t border-border pt-4">
          <div className="h-4 w-24 rounded-full bg-muted" />
          <div className="h-4 w-16 rounded-full bg-muted" />
        </div>
      </div>
    </div>
  );
}
