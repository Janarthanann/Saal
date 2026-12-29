"use client";

import { ChipRail } from "@/components/site/chip-rail";
import {
  subjectLevels,
  type RailLevel,
} from "@/components/subjects/subject-glyph";

/** The level rail: `ChipRail` with the seven school levels in it.
 *
 *  The chrome moved to `components/site/chip-rail.tsx` when `/about` became the
 *  fourth drawing of it and wanted three published results rather than seven
 *  levels — the alternative was a second copy of a control that had already
 *  drifted once between its first two. What is left here is the half that is
 *  actually about levels: the array, the type and the group's name.
 *
 *  Nothing about how it draws changed, and the three existing callers did not
 *  move. */
export function LevelRail({
  value,
  onSelect,
  align = "center",
  className,
}: {
  /** `null` for the state no chip can express — two levels ticked in a dialog
   *  somewhere else — which is the truth rather than a chip pretending to be
   *  the whole filter. */
  value: RailLevel | null;
  onSelect: (level: RailLevel) => void;
  align?: "center" | "start";
  className?: string;
}) {
  return (
    <ChipRail
      label="Level"
      options={subjectLevels}
      value={value}
      onSelect={onSelect}
      align={align}
      className={className}
    />
  );
}
