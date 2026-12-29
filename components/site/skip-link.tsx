// The first tab stop on every page, and invisible until it is one.
//
// The header this sits above holds a wordmark, two mega menus, a Pricing link,
// Book a lesson, Log in, the shortlist counter and a Find a tutor pill — call
// it nine stops before the content on a wide screen, and on a phone the drawer
// trigger opens a panel with nineteen routes in it. A keyboard visitor pays
// that on every route in the set. One stop that jumps the lot is the standard
// answer and the cheapest accessibility fix in the product.
//
// Not `sr-only` — the whole point is that it is *seen* when it is focused, by a
// sighted person navigating with a keyboard, who is the visitor this helps. So
// it is positioned off the top of the viewport and comes down when it takes
// focus, which is the one case where moving an element on focus is right.
//
// `href` rather than a click handler that scrolls: a fragment moves the
// keyboard's own position, and a scroll does not — the next Tab after a
// scripted scroll goes back to the top of the document, which is exactly the
// thing being skipped.
export function SkipLink() {
  return (
    <a
      href="#content"
      className="fixed top-0 left-1/2 z-50 -translate-x-1/2 -translate-y-full rounded-b-lg bg-primary px-5 py-3 text-sm font-medium text-primary-foreground shadow-soft-lg transition-transform focus-visible:translate-y-0 focus-visible:outline-none"
    >
      Skip to content
    </a>
  );
}
