import { metros, type Metro } from "@/lib/data";

// A ZIP field on a template is usually a lie — a box that accepts anything and
// answers with whichever city the demo was written around. This one does only
// what it can actually prove, and says so when it cannot.
//
// The first digit of a US ZIP is a real geographic band, assigned east to west:
// 0 is New England, 1 is New York and Pennsylvania, 9 is the west coast. So the
// lookup takes the band the digit names, and inside it the numerically nearest
// of the twelve ZIPs on `metros`. Nothing is geocoded, no distance is computed
// and no coordinate is consulted — the map's x/y are percentages for drawing,
// not a projection anything can be measured against.
//
// Three of the ten bands hold no metro of ours, which is the point rather than
// a gap: a field that always finds you is a field that is not looking.

const bands: Record<string, string> = {
  "0": "New England",
  "1": "New York and Pennsylvania",
  "2": "the mid-Atlantic",
  "3": "the Southeast",
  "4": "the Great Lakes",
  "5": "the upper Midwest",
  "6": "the central plains",
  "7": "the south central states",
  "8": "the Mountain West",
  "9": "the West Coast",
};

export type ZipResult =
  /** Nothing typed yet, or nothing that reads as a ZIP. */
  | { kind: "idle" }
  /** Digits, but not yet five of them. Held rather than answered — resolving on
   *  three would move the map under a hand that is still typing. */
  | { kind: "typing" }
  | { kind: "hit"; metro: Metro; exact: boolean }
  /** A real band, and we cover nothing in it. */
  | { kind: "miss"; band: string };

export function resolveZip(input: string): ZipResult {
  const digits = input.replace(/\D/g, "").slice(0, 5);
  if (!digits) return { kind: "idle" };
  if (digits.length < 5) return { kind: "typing" };

  const band = digits[0];
  const inBand = metros.filter((m) => m.zip[0] === band);
  if (!inBand.length) return { kind: "miss", band: bands[band] };

  const n = Number(digits);
  const metro = inBand.reduce((best, m) =>
    Math.abs(Number(m.zip) - n) < Math.abs(Number(best.zip) - n) ? m : best,
  );
  return { kind: "hit", metro, exact: metro.zip === digits };
}
