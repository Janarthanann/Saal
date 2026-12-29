/** The four terms that make everything above them reversible, and the only part
 *  of this page's argument that is not a price.
 *
 *  One file rather than four sentences written into a layout, and one caller is
 *  not a reason to inline it. Three copies of these would be three chances for
 *  the refund window to read twelve hours in one and twenty-four in another;
 *  these four are the terms the whole page is answerable to, and editing them
 *  should not mean finding them halfway down a component.
 *
 *  Not in `lib/data` on purpose — a buyer swapping the mock data has no reason
 *  to find marketing copy in there, and these four are copy. */
//  Written to a line each. They sit in a card beside a photograph at half the
//  container's width, which is about sixty characters of `text-sm` — and a
//  tick list whose items wrap is a list where the eye has to find the start of
//  every row twice. The clauses that came off were the ones the page has
//  already said in full somewhere above: the card question is in the FAQ, the
//  refund window is in the FAQ, and *at no charge* is what the whole page is
//  about.
export const closeTerms = [
  "Thirty free minutes, and no card to book them",
  "Move or cancel free, twelve hours ahead",
  "A lesson that misses, refunded within 24 hours",
  "No membership, no minimum, nothing to cancel",
];
