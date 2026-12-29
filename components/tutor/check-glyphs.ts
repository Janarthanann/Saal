import {
  JusticeScale01Icon,
  LicenseIcon,
  Mortarboard02Icon,
  Quiz01Icon,
  Video01Icon,
} from "@hugeicons/core-free-icons";

// One glyph per check, in the order `checks` is written, and shared the moment
// a second page wanted to draw the five: the profile's rail and the safety
// page's gate list. A check has to wear the same glyph in both, or a reader who
// met the scales on a tutor's profile meets a different mark for the same
// search two clicks later.
//
// Zipped by index rather than keyed by id, like `checks` is zipped against
// `tutor.credentials` — a check added to lib/data has to be added in the same
// position here.
export const checkGlyphs = [
  LicenseIcon,
  Mortarboard02Icon,
  JusticeScale01Icon,
  Quiz01Icon,
  Video01Icon,
];
