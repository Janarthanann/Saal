"use client";

import type { ReactNode } from "react";
import Link from "next/link";
import { ChevronDownIcon } from "@heroicons/react/24/outline";
import {
  Cancel01Icon,
  FilterIcon,
  ShieldEnergyIcon,
  Tick02Icon,
} from "@hugeicons/core-free-icons";
import { HugeiconsIcon } from "@hugeicons/react";

import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectLabel,
} from "@/components/ui/select";
import { Select as SelectPrimitive } from "@base-ui/react/select";
import { Slider } from "@/components/ui/slider";
import { Face } from "@/components/site/face";
import { Money, useCurrency } from "@/components/site/currency";
import { Stars } from "@/components/site/stars";
import {
  subjectGlyph,
  type SubjectSlug,
} from "@/components/subjects/subject-glyph";
import {
  metros,
  subjects as allSubjects,
  tutorBySlug,
  tutors,
} from "@/lib/data";
import { compareHref } from "@/components/compare/compare-params";
import { reach } from "@/components/reach";
import { cn } from "@/lib/utils";
import {
  allLanguages,
  allLevels,
  dayParts,
  type DayPart,
  RATE_MAX,
  RATE_MIN,
  sorts,
  type useTutorFilters,
} from "./use-tutor-filters";

type F = ReturnType<typeof useTutorFilters>;

export const pill =
  "inline-flex h-10 items-center gap-1.5 rounded-lg border border-border bg-card px-3.5 text-sm press outline-none focus-visible:ring-3 focus-visible:ring-ring/50";

/** A hover is a step down from the surface the control rests on, so it depends
 *  on what is under the control rather than on the control. On the page a card
 *  pill darkens to `accent` and that is one rung, as the ladder intends.
 *
 *  On a tinted band `accent` is the band itself, so the pill would darken to
 *  exactly the colour behind it and disappear. The page value is not the
 *  answer either: on the White ground `--background` and `--card` are the same
 *  number, so the hover would be no hover at all. It steps to `muted` instead —
 *  the rung the ladder already gives a resting row and a secondary button,
 *  which reads 1.10 against the band and stays inside the whisper band against
 *  the card it started from.
 *
 *  `data-[popup-open]` takes the same value: without it the pill drops back to
 *  its resting colour for as long as its own panel is open, which is exactly
 *  when it is most obviously on. */
export const pillHover = (tone: Tone) =>
  tone === "tint"
    ? "hover:bg-muted data-[popup-open]:bg-muted"
    : "hover:bg-accent data-[popup-open]:bg-accent";

const pillOn =
  "border-primary-ink bg-primary/5 text-primary-ink hover:bg-primary/5 data-[popup-open]:bg-primary/5";

/** What the control is standing on: the page, or a tinted band. */
export type Tone = "page" | "tint";

// Set on the pill's corner rather than inside it. Inline, every tick in a
// popup resized its own trigger and shunted the rest of the rail sideways
// under the pointer — the count is a state marker, and a state marker may not
// move the thing it marks.
function Count({ n }: { n: number }) {
  if (!n) return null;
  return (
    <span className="pointer-events-none absolute -top-1.5 -right-1.5 grid size-5 place-items-center rounded-full bg-primary text-xs font-medium text-primary-foreground tabular-nums">
      {n}
    </span>
  );
}

type Opt = { value: string; label: ReactNode; hint?: string };

/** **The site's dropdown.** Every one of them, so a tick means "chosen" in all
 *  of them and the popup is the same object each time — the hero form's big
 *  cell selects are the deliberate exception, being a different size of thing
 *  entirely.
 *
 *  It started on the filter rail and kept the name, and it is exported for the
 *  same reason `pill` and `pillHover` next to it are: six components outside
 *  this file already draw their chrome from here, and the seventh — the grade
 *  field on `/book/[slug]` — reached for the bare shadcn `Select` instead and
 *  drew a popup nobody else on the site draws. The trigger is the half that
 *  varies; the panel is the half that may not.
 *
 *  On the rail the trigger keeps a fixed label and puts the count on its
 *  corner: a pill that renamed itself to "Middle, High, College" would be the
 *  widest thing on the row one tick after you opened it. Inside the dialog
 *  each control sits in a fixed grid cell with its own heading, so there the
 *  trigger carries a summary instead and nothing moves. In a form it is a
 *  field, so it takes the id and the invalid state its label and its error
 *  message are wired to. */
export function FilterSelect({
  label,
  trigger,
  count,
  options,
  value,
  onValueChange,
  multiple,
  sizeToOptions,
  tone = "page",
  className,
  width = "min-w-[max(var(--anchor-width),14rem)]",
  id,
  invalid,
  describedBy,
}: {
  /** Names the filter at the head of the popup. */
  label: string;
  /** What the trigger reads. Defaults to `label`. */
  trigger?: ReactNode;
  count?: number;
  options: Opt[];
  value: string | string[];
  onValueChange: (value: string | string[] | null) => void;
  multiple?: boolean;
  /** Hold the trigger at the width of the longest option, as a native select
   *  does. Single-select only — a summary is not one of the options. */
  sizeToOptions?: boolean;
  tone?: Tone;
  className?: string;
  width?: string;
  /** Set where the control is a form field: the three attributes that tie a
   *  trigger to its `<label>` and to the sentence shown when it is refused.
   *  A filter has none of them, which is why they are optional rather than
   *  required and why the pill carries the invalid ring only when told to. */
  id?: string;
  invalid?: boolean;
  describedBy?: string;
}) {
  return (
    <Select
      items={options}
      value={value}
      onValueChange={onValueChange}
      multiple={multiple}
      // A filter on a marketing page has no business locking the page behind
      // it, and the dialog is already the modal layer when it is open.
      modal={false}
    >
      <SelectPrimitive.Trigger
        id={id}
        aria-invalid={invalid || undefined}
        aria-describedby={describedBy}
        className={cn(
          pill,
          pillHover(tone),
          "relative shrink-0 cursor-pointer",
          // Same treatment `Input` gets, so a refused dropdown and a refused
          // text field beside it are refused in the same way.
          "aria-invalid:border-destructive aria-invalid:ring-3 aria-invalid:ring-destructive/20",
          count && pillOn,
          className,
        )}
      >
        {sizeToOptions ? (
          // What a native select does, and the reason it never resizes when
          // you choose: the box is as wide as its longest option. Every label
          // is laid into the same grid cell and all but the chosen one hidden,
          // which is the only way the box can measure them — and it re-measures
          // itself when the options change, where a min-width would go stale.
          <span className="grid">
            {options.map((o) => (
              <span
                key={o.value}
                aria-hidden={o.value === value ? undefined : true}
                className={cn(
                  "col-start-1 row-start-1 truncate text-left",
                  o.value !== value && "invisible",
                )}
              >
                {o.label}
              </span>
            ))}
          </span>
        ) : (
          <span className="truncate">{trigger ?? label}</span>
        )}
        <Count n={count ?? 0} />
        <SelectPrimitive.Icon
          render={
            <ChevronDownIcon className="pointer-events-none size-4 shrink-0 text-muted-foreground" />
          }
        />
      </SelectPrimitive.Trigger>
      {/* `max()` rather than a plain min-width: the panel has to clear its own
          rows *and* never come up short of the trigger, and a dialog's
          full-width trigger is wider than any row in it. */}
      <SelectContent align="start" className={cn("w-auto rounded-md", width)}>
        <SelectGroup className="p-2">
          <SelectLabel>{label}</SelectLabel>
          {options.map((o) => (
            <SelectItem
              key={o.value}
              value={o.value}
              className="h-9 rounded-[12px]"
              trailing={
                o.hint && (
                  <span className="ml-auto pr-1 text-xs text-muted-foreground tabular-nums">
                    {o.hint}
                  </span>
                )
              }
            >
              {o.label}
            </SelectItem>
          ))}
        </SelectGroup>
      </SelectContent>
    </Select>
  );
}

// "Any subject" beats "0 selected", and a count beats listing three names in a
// space that fits one.
const summary = (n: number, none: string, one: string) =>
  n === 0 ? none : n === 1 ? `1 ${one}` : `${n} ${one}s`;

function Check({
  checked,
  onChange,
  label,
  hint,
}: {
  checked: boolean;
  onChange: () => void;
  label: string;
  hint?: string;
}) {
  return (
    <label className="flex min-h-9 cursor-pointer items-center gap-3 py-1.5 text-sm select-none">
      {/* The input leads the box rather than following it, and it is the only
          reason for the order: `peer-*` compiles to a general sibling
          selector, so a focus ring on the drawn box can only be written when
          the real control comes first. It is `sr-only`, which is absolutely
          positioned, so nothing about the row moves. */}
      <input
        type="checkbox"
        checked={checked}
        onChange={onChange}
        className="peer sr-only"
      />
      <span
        className={cn(
          // A literal 5px, not `rounded-sm`. The scale is seeded at 1.5rem, so
          // its bottom rung is 14.4px — past half of an 18px box, which CSS
          // clamps to a circle. A multi-select that draws radio buttons is
          // telling the reader they may only pick one.
          "grid size-[18px] shrink-0 place-items-center rounded-[5px] border transition-colors",
          "peer-focus-visible:ring-3 peer-focus-visible:ring-ring/50",
          checked
            ? "border-primary-ink bg-primary text-primary-foreground"
            : "border-input",
        )}
      >
        {checked && (
          <HugeiconsIcon icon={Tick02Icon} size={12} strokeWidth={2} />
        )}
      </span>
      <span className="flex-1">{label}</span>
      {hint && <span className="text-xs text-muted-foreground">{hint}</span>}
    </label>
  );
}

function RateControl({ f }: { f: F }) {
  return (
    <>
      <div className="flex items-baseline justify-between text-sm">
        <span className="font-medium">
          <Money amount={f.rate[0]} /> to <Money amount={f.rate[1]} />
        </span>
        <span className="text-xs text-muted-foreground">an hour</span>
      </div>
      <Slider
        thumbLabel={["Lowest rate", "Highest rate"]}
        className="mt-5"
        min={RATE_MIN}
        max={RATE_MAX}
        step={1}
        value={f.rate}
        onValueChange={(v) => f.setRate(v as [number, number])}
      />
    </>
  );
}

// One list of modes, read by the rail and by the dialog, because two copies is
// how "In person only" ends up worded differently in the two places.
const modes = [
  ["any", "Online or in person"],
  ["online", "Online only"],
  ["in-person", "In person only"],
] as const;

const modeOptions: Opt[] = modes.map(([value, label]) => ({ value, label }));

// No count beside a subject. `subjects.ts` carries the platform figure — 412
// for Algebra — and the list under these controls is one page of a roster of
// twenty-four, so an option reading 412 above a result line reading 4 is the
// page arguing with itself inside one eyeful. The result line answers how
// many; an option only has to say what it is.
const subjectOptions: Opt[] = allSubjects.map((s) => ({
  value: s.slug,
  label: s.name,
}));

const metroOptions: Opt[] = [
  { value: "any", label: "Anywhere in the US" },
  ...metros.map((m) => ({
    value: m.slug,
    label: `${m.name}, ${m.state}`,
  })),
];

const partOptions: Opt[] = dayParts.map((d) => ({
  value: d.id,
  label: d.label,
  hint: d.hint,
}));

const languageOptions: Opt[] = allLanguages.map((l) => ({
  value: l,
  label: l,
}));

const ratingOptions: Opt[] = [0, 4, 4.5, 4.8].map((r) => ({
  value: String(r),
  label:
    r === 0 ? (
      "Any rating"
    ) : (
      <span className="flex items-center gap-2">
        <Stars value={r} size="size-3.5" />
        {r.toFixed(1)} and above
      </span>
    ),
}));

// How many the verified switch would take off the list. Counted rather than
// written, because the roster is edited more often than this line is.
const unverifiedCount = tutors.filter((t) => !t.verified).length;

/** One group in the vertical rail: a heading, its controls, and the hairline
 *  that closes it. `border-input` rather than `border-border` — the rule sits
 *  inside a tinted panel and has to be seen, which is the token whose job that
 *  is. */
function RailGroup({
  label,
  children,
  className,
}: {
  label?: string;
  children: ReactNode;
  className?: string;
}) {
  return (
    <div
      className={cn(
        "border-t border-input pt-5 first:border-t-0 first:pt-0",
        className,
      )}
    >
      {label && <p className="text-sm font-medium">{label}</p>}
      <div className={label ? "mt-3" : undefined}>{children}</div>
    </div>
  );
}

/** The eight filters as one column, for a listing page with room for them.
 *
 *  Short lists are drawn as checkboxes and long ones stay behind the same
 *  Select the dialog uses: six levels read faster ticked than opened, and
 *  sixteen subjects in a rail would push the rating control a screen and a half
 *  down. The split is the list's length, not the filter's importance.
 *
 *  Below `lg` this is not rendered at all — the dialog above the results is the
 *  same eight filters and it is the control a phone can actually work. */
export function FilterRail({ f, className }: { f: F; className?: string }) {
  return (
    <div className={cn("rounded-lg bg-accent p-5", className)}>
      <div className="flex items-baseline justify-between gap-3">
        <p className="font-medium">Filters</p>
        <button
          type="button"
          onClick={f.clearAll}
          disabled={!f.active.length}
          className="h-8 text-sm text-muted-foreground underline-offset-4 transition-colors hover:text-foreground hover:underline disabled:pointer-events-none disabled:opacity-40"
        >
          Clear all
        </button>
      </div>

      <div className="mt-5 flex flex-col gap-5">
        <RailGroup label="Rate">
          <RateControl f={f} />
        </RailGroup>

        <RailGroup label="Subject">
          <FilterSelect
            multiple
            label="Subject"
            tone="tint"
            trigger={summary(f.subjects.length, "Any subject", "subject")}
            options={subjectOptions}
            value={f.subjects}
            onValueChange={(v) => f.setSubjects((v ?? []) as string[])}
            className="w-full justify-between"
          />
        </RailGroup>

        <RailGroup label="Level">
          <div className="-mt-1">
            {allLevels.map((l) => (
              <Check
                key={l}
                label={l}
                checked={f.levels.includes(l)}
                onChange={() => f.toggleLevel(l)}
              />
            ))}
          </div>
        </RailGroup>

        <RailGroup label="Where">
          <div className="flex flex-col gap-2">
            <FilterSelect
              tone="tint"
              label="Mode"
              trigger={modeOptions.find((o) => o.value === f.mode)!.label}
              options={modeOptions}
              value={f.mode}
              onValueChange={(v) => f.setMode((v ?? "any") as F["mode"])}
              className="w-full justify-between"
            />
            {/* Only for a lesson at a table. Online has no metro, so the
                control that would filter one is hidden rather than disabled —
                there is nothing to explain and nothing to come back to. */}
            {f.mode !== "online" && (
              <FilterSelect
                tone="tint"
                label="Metro area"
                trigger={
                  metroOptions.find((o) => o.value === f.metro)?.label ??
                  "Anywhere in the US"
                }
                options={metroOptions}
                value={f.metro}
                onValueChange={(v) => f.setMetro((v ?? "any") as string)}
                className="w-full justify-between"
              />
            )}
          </div>
        </RailGroup>

        <RailGroup label="When you can meet">
          <div className="-mt-1">
            {dayParts.map((d) => (
              <Check
                key={d.id}
                label={d.label}
                hint={d.hint}
                checked={f.parts.includes(d.id)}
                onChange={() => f.togglePart(d.id)}
              />
            ))}
          </div>
        </RailGroup>

        <RailGroup label="Rating">
          <FilterSelect
            tone="tint"
            label="Rating"
            trigger={
              f.minRating ? `${f.minRating.toFixed(1)} and above` : "Any rating"
            }
            options={ratingOptions}
            value={String(f.minRating)}
            onValueChange={(v) => f.setMinRating(Number(v ?? 0))}
            className="w-full justify-between"
          />
        </RailGroup>

        <RailGroup label="Language spoken">
          <FilterSelect
            multiple
            label="Language spoken"
            tone="tint"
            trigger={summary(f.languages.length, "Any language", "language")}
            options={languageOptions}
            value={f.languages}
            onValueChange={(v) => f.setLanguages((v ?? []) as string[])}
            className="w-full justify-between"
          />
        </RailGroup>

        <RailGroup>
          <Check
            label="Verified tutors only"
            checked={f.verifiedOnly}
            onChange={() => f.setVerifiedOnly(!f.verifiedOnly)}
          />
          <p className="mt-1 pl-[30px] text-xs text-muted-foreground">
            Takes off the {unverifiedCount} whose yearly background re-check is
            open. Every other check on them cleared.
          </p>
        </RailGroup>
      </div>
    </div>
  );
}

/** The rail. One door into the dialog, a rule, then the three filters a buyer
    actually reaches for — the other five were eight pills of equal weight, and
    a row where nothing is primary is a row nobody starts at. */
export function FilterBar({
  f,
  tone = "page",
  className,
}: {
  f: F;
  tone?: Tone;
  className?: string;
}) {
  return (
    <div
      className={cn(
        "no-scrollbar -mx-6 -my-2 flex items-center gap-2 overflow-x-auto px-6 py-2 sm:mx-0 sm:px-0",
        className,
      )}
    >
      <FilterDialog f={f} tone={tone} />

      {/* `input`, not `border`: a hairline reads as an edge because it divides
          two surfaces, and this one divides nothing — on the page ground at
          1.06 it is invisible. The rule that has to be seen takes the token
          whose job is being seen. */}
      <span aria-hidden className="mx-1 h-6 w-px shrink-0 bg-input" />

      <button
        type="button"
        aria-pressed={f.verifiedOnly}
        onClick={() => f.setVerifiedOnly(!f.verifiedOnly)}
        className={cn(
          pill,
          pillHover(tone),
          "shrink-0 gap-2",
          f.verifiedOnly && pillOn,
        )}
      >
        <HugeiconsIcon
          icon={ShieldEnergyIcon}
          size={15}
          strokeWidth={1.5}
          className={f.verifiedOnly ? undefined : "text-muted-foreground"}
        />
        Verified only
      </button>

      <FilterSelect
        multiple
        label="Subject"
        tone={tone}
        count={f.subjects.length}
        options={subjectOptions}
        value={f.subjects}
        onValueChange={(v) => f.setSubjects((v ?? []) as string[])}
      />

      <FilterSelect
        multiple
        label="Availability"
        tone={tone}
        count={f.parts.length}
        options={partOptions}
        value={f.parts}
        onValueChange={(v) => f.setParts((v ?? []) as DayPart[])}
        width="min-w-[max(var(--anchor-width),13rem)]"
      />
    </div>
  );
}

// The rate histogram, computed once off the roster rather than drawn as
// decoration. Twenty-eight bins across the slider's whole span, so the empty
// tails either side of what tutors actually charge are part of what the reader
// sees: the shape says where the market is, and the handles say where they are
// standing in it.
const RATE_BINS = 28;
const BIN_WIDTH = (RATE_MAX - RATE_MIN) / RATE_BINS;
const rateHistogram = Array.from({ length: RATE_BINS }, (_, i) => {
  const lo = RATE_MIN + i * BIN_WIDTH;
  const hi = i === RATE_BINS - 1 ? RATE_MAX + 1 : lo + BIN_WIDTH;
  return {
    lo,
    hi,
    n: tutors.filter((t) => t.rate >= lo && t.rate < hi).length,
  };
});
const rateHistogramPeak = Math.max(...rateHistogram.map((b) => b.n));

/** One toggle in the dialog. A chip rather than a row in a dropdown: eleven
 *  filters behind eleven selects is eleven popups to open before the reader
 *  knows what is on offer, and the whole point of the sheet is that the offer
 *  is on the page. */
function Chip({
  on,
  onClick,
  children,
}: {
  on: boolean;
  onClick: () => void;
  children: ReactNode;
}) {
  return (
    <button
      type="button"
      aria-pressed={on}
      onClick={onClick}
      className={cn(
        "inline-flex h-10 items-center gap-1.5 rounded-lg border px-4 text-sm press outline-none focus-visible:ring-3 focus-visible:ring-ring/50",
        on
          ? "border-primary-ink bg-primary/5 font-medium text-primary-ink"
          : "border-border bg-card hover:bg-accent",
      )}
    >
      {children}
    </button>
  );
}

/** A titled block with the rule that closes it. Every section in the sheet is
 *  one of these, so the rhythm is written once. */
function Sheet({
  title,
  hint,
  children,
}: {
  title: string;
  hint?: string;
  children: ReactNode;
}) {
  return (
    <section className="border-b border-border px-6 py-7 last:border-b-0 sm:px-8">
      <h3 className="text-base font-medium">{title}</h3>
      {hint && <p className="mt-1 text-sm text-muted-foreground">{hint}</p>}
      <div className="mt-5">{children}</div>
    </section>
  );
}

/** The four subjects the site carries most tutors in. They open the sheet as
 *  tiles rather than as four more rows of the subject list further down,
 *  because a reader who wants one of them is done in one click and never has
 *  to read the rest. */
const featuredSubjects = [...allSubjects]
  .sort((a, b) => b.tutors - a.tutors)
  .slice(0, 4);

function RateSheet({ f }: { f: F }) {
  const { currency } = useCurrency();
  const [lo, hi] = f.rate;

  // The field holds the reader's own currency and the state holds rupees, so
  // the conversion happens at the edge in both directions. Rounding on the way
  // in is what keeps a euro field from writing 41.30435 into a rupee rate.
  const toField = (amount: number) => Math.round(amount * currency.rate);
  const fromField = (v: number) => Math.round(v / currency.rate);

  const field =
    "flex h-10 items-center gap-0.5 rounded-lg border border-input bg-card px-3.5 text-sm focus-within:ring-3 focus-within:ring-ring/50";

  return (
    <>
      <div className="flex h-16 items-end gap-[3px]" aria-hidden>
        {rateHistogram.map((b) => {
          const inRange = b.hi > lo && b.lo <= hi;
          return (
            <span
              key={b.lo}
              className={cn(
                "flex-1 rounded-t-[3px] transition-colors",
                inRange ? "bg-primary" : "bg-muted",
              )}
              // A data fill encodes a value, so the whisper band does not
              // govern it — and an empty bin still draws 4% so the tails read
              // as a floor rather than as a gap in the chart.
              style={{
                height: `${Math.max(4, (b.n / rateHistogramPeak) * 100)}%`,
              }}
            />
          );
        })}
      </div>

      {/* One pixel, not eight: the handles belong to the chart's foot rather
          than to a control under it, and the gap is what tells the eye whether
          the two are one object or two. */}
      <Slider
        thumbLabel={["Lowest rate", "Highest rate"]}
        className="mt-px"
        min={RATE_MIN}
        max={RATE_MAX}
        step={1}
        value={f.rate}
        onValueChange={(v) => f.setRate(v as [number, number])}
      />

      <div className="mt-6 grid grid-cols-2 gap-4">
        <label className="flex flex-col gap-2">
          <span className="text-xs text-muted-foreground">Minimum</span>
          <span className={field}>
            <span className="text-muted-foreground">{currency.symbol}</span>
            <input
              type="number"
              inputMode="numeric"
              min={toField(RATE_MIN)}
              max={toField(hi)}
              value={toField(lo)}
              onChange={(e) =>
                f.setRate([
                  Math.min(
                    hi,
                    Math.max(RATE_MIN, fromField(Number(e.target.value))),
                  ),
                  hi,
                ])
              }
              className="w-full bg-transparent tabular-nums outline-none"
            />
          </span>
        </label>
        <label className="flex flex-col gap-2">
          <span className="text-xs text-muted-foreground">Maximum</span>
          <span className={field}>
            <span className="text-muted-foreground">{currency.symbol}</span>
            <input
              type="number"
              inputMode="numeric"
              min={toField(lo)}
              max={toField(RATE_MAX)}
              value={toField(hi)}
              onChange={(e) =>
                f.setRate([
                  lo,
                  Math.max(
                    lo,
                    Math.min(RATE_MAX, fromField(Number(e.target.value))),
                  ),
                ])
              }
              className="w-full bg-transparent tabular-nums outline-none"
            />
          </span>
        </label>
      </div>
    </>
  );
}

/** Every filter, behind one button, and drawn as a sheet rather than as a grid
 *  of dropdowns. The eight rows a listing filters on are all short lists, and a
 *  short list read behind a popup is a list nobody reads: the tiles, the
 *  segment and the chips put the whole offer on the page, which is what the
 *  dialog is for.
 *
 *  It is also the only filter control under `lg`, so nothing in here may be a
 *  hover away. */
export function FilterDialog({ f, tone = "page" }: { f: F; tone?: Tone }) {
  return (
    <Dialog>
      <DialogTrigger
        className={cn(
          pill,
          pillHover(tone),
          "relative shrink-0 gap-2",
          f.active.length && pillOn,
        )}
      >
        <HugeiconsIcon icon={FilterIcon} size={16} strokeWidth={1.5} />
        Filters
        <Count n={f.active.length} />
      </DialogTrigger>

      {/* Header and footer pinned, body scrolling: eleven sections clear a
          900px window and nothing shorter, and a dialog taller than the screen
          takes its own close button off the bottom of it. */}
      <DialogContent className="max-h-[calc(100svh-2rem)] grid-rows-[auto_minmax(0,1fr)_auto] gap-0 overflow-hidden rounded-lg p-0 sm:max-w-[42rem]">
        <DialogHeader className="border-b border-border px-6 py-4 sm:px-8">
          <DialogTitle className="text-center text-base font-medium">
            Filters
          </DialogTitle>
          <DialogDescription className="sr-only">
            Every filter the tutor list reads. The button at the foot counts
            what is left as you tick.
          </DialogDescription>
        </DialogHeader>

        {/* `no-scrollbar` like every other scroller on this site. The bar
            is chrome the design did not draw, and here it lands inside a
            dialog whose header and footer are hairline-ruled — a Windows
            scrollbar cuts the right rule of both. */}
        <div className="no-scrollbar min-h-0 overflow-y-auto">
          <Sheet title="Asked for most">
            <ul className="grid grid-cols-2 gap-3 sm:grid-cols-4">
              {featuredSubjects.map((s) => {
                const on = f.subjects.includes(s.slug);
                return (
                  <li key={s.slug}>
                    <button
                      type="button"
                      aria-pressed={on}
                      onClick={() => f.toggleSubject(s.slug)}
                      className="w-full text-left outline-none focus-visible:ring-3 focus-visible:ring-ring/50"
                    >
                      <span
                        className={cn(
                          "grid aspect-4/3 w-full place-items-center rounded-lg border transition-colors",
                          on
                            ? "border-primary-ink bg-primary/5 text-primary-ink"
                            : "border-border bg-card text-muted-foreground hover:bg-accent",
                        )}
                      >
                        <HugeiconsIcon
                          icon={subjectGlyph[s.slug as SubjectSlug]}
                          size={30}
                          strokeWidth={1.5}
                        />
                      </span>
                      {/* Under the tile, not inside it — the tile is the
                          target and the name is what it is called, and a name
                          set inside a box that already has a mark in it makes
                          the mark decoration. */}
                      <span
                        className={cn(
                          "mt-2 block text-sm",
                          on && "font-medium text-primary-ink",
                        )}
                      >
                        {s.name}
                      </span>
                    </button>
                  </li>
                );
              })}
            </ul>
          </Sheet>

          <Sheet title="How you meet">
            <div
              role="radiogroup"
              aria-label="How you meet"
              className="grid grid-cols-3 gap-1 rounded-lg border border-border p-1"
            >
              {modes.map(([value, label]) => (
                <button
                  key={value}
                  type="button"
                  role="radio"
                  aria-checked={f.mode === value}
                  onClick={() => f.setMode(value as F["mode"])}
                  className={cn(
                    "h-10 rounded-md px-2 text-sm transition-colors outline-none focus-visible:ring-3 focus-visible:ring-ring/50",
                    f.mode === value
                      ? "bg-foreground font-medium text-background"
                      : "text-muted-foreground hover:bg-accent hover:text-foreground",
                  )}
                >
                  {label}
                </button>
              ))}
            </div>
          </Sheet>

          <Sheet
            title="Rate"
            hint="Per fifty-minute lesson. The whole of it goes to the tutor."
          >
            <RateSheet f={f} />
          </Sheet>

          <Sheet title="Level">
            <div className="flex flex-wrap gap-2">
              {allLevels.map((l) => (
                <Chip
                  key={l}
                  on={f.levels.includes(l)}
                  onClick={() => f.toggleLevel(l)}
                >
                  {l}
                </Chip>
              ))}
            </div>
          </Sheet>

          <Sheet title="When you can meet">
            <div className="flex flex-wrap gap-2">
              {dayParts.map((d) => (
                <Chip
                  key={d.id}
                  on={f.parts.includes(d.id)}
                  onClick={() => f.togglePart(d.id)}
                >
                  {d.label}
                  <span className="text-xs text-muted-foreground">
                    {d.hint}
                  </span>
                </Chip>
              ))}
            </div>
          </Sheet>

          <Sheet title="Rating">
            <div className="flex flex-wrap gap-2">
              {[0, 4, 4.5, 4.8].map((r) => (
                <Chip
                  key={r}
                  on={f.minRating === r}
                  onClick={() => f.setMinRating(r)}
                >
                  {r === 0 ? (
                    "Any rating"
                  ) : (
                    <>
                      <Stars value={r} size="size-3.5" />
                      {r.toFixed(1)} and above
                    </>
                  )}
                </Chip>
              ))}
            </div>
          </Sheet>

          <Sheet title="Subject">
            <div className="flex flex-wrap gap-2">
              {allSubjects.map((s) => (
                <Chip
                  key={s.slug}
                  on={f.subjects.includes(s.slug)}
                  onClick={() => f.toggleSubject(s.slug)}
                >
                  {s.name}
                </Chip>
              ))}
            </div>
          </Sheet>

          <Sheet title="Language spoken">
            <div className="flex flex-wrap gap-2">
              {allLanguages.map((l) => (
                <Chip
                  key={l}
                  on={f.languages.includes(l)}
                  onClick={() => f.toggleLanguage(l)}
                >
                  {l}
                </Chip>
              ))}
            </div>
          </Sheet>

          <Sheet title="Checks">
            <Check
              label="Verified tutors only"
              checked={f.verifiedOnly}
              onChange={() => f.setVerifiedOnly(!f.verifiedOnly)}
            />
            <p className="mt-1 pl-[30px] text-xs text-muted-foreground">
              Takes off the {unverifiedCount} whose yearly background re-check
              is open. Every other check on them cleared.
            </p>
          </Sheet>
        </div>

        <DialogFooter className="mx-0 mb-0 flex-row items-center justify-between rounded-none border-t border-border bg-card px-6 py-4 sm:justify-between sm:px-8">
          <button
            type="button"
            onClick={f.clearAll}
            className="h-9 px-1 text-left text-sm text-muted-foreground underline-offset-4 transition-colors hover:text-foreground hover:underline"
          >
            Clear all
          </button>
          {/* The count is live while the dialog is open, so the button is the
              answer to the filter you just ticked rather than a bare "Done". */}
          <DialogClose render={<Button />}>
            Show {f.results.length}{" "}
            {f.results.length === 1 ? "tutor" : "tutors"}
          </DialogClose>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}

const sortOptions: Opt[] = sorts.map((x) => ({ value: x.id, label: x.label }));

export function SortSelect({
  f,
  tone = "page",
  className,
}: {
  f: F;
  tone?: Tone;
  className?: string;
}) {
  return (
    <FilterSelect
      label="Sort by"
      tone={tone}
      // The one trigger that names its value rather than its filter — the
      // popup's own heading says "Sort by", so the pill does not have to.
      sizeToOptions
      options={sortOptions}
      value={f.sort}
      onValueChange={(v) => f.setSort((v ?? "best") as F["sort"])}
      className={className}
      width="min-w-[max(var(--anchor-width),13rem)]"
    />
  );
}

export function ActiveChips({ f }: { f: F }) {
  if (!f.active.length) return null;
  return (
    <div className="flex flex-wrap items-center gap-2">
      {f.active.map((a) => (
        <button
          key={a.id}
          type="button"
          onClick={a.clear}
          className={cn(
            "inline-flex h-8 items-center gap-1.5 rounded-lg bg-muted px-3 text-xs transition-colors hover:bg-secondary",
            reach,
          )}
        >
          {a.label}
          <HugeiconsIcon icon={Cancel01Icon} size={12} strokeWidth={2} />
        </button>
      ))}
      <button
        type="button"
        onClick={f.clearAll}
        className="h-9 px-1 text-xs text-muted-foreground underline-offset-4 transition-colors hover:text-foreground hover:underline"
      >
        Clear all
      </button>
    </div>
  );
}

/** No apology, and it names the filter that emptied the list. */
export function EmptyResults({ f }: { f: F }) {
  const last = f.active[f.active.length - 1];
  return (
    <div className="rounded-lg border border-dashed border-input px-6 py-16 text-center">
      <p className="text-base font-medium">
        No tutor matches all {f.active.length} filters
      </p>
      <p className="mx-auto mt-2 max-w-[46ch] text-sm text-muted-foreground">
        {last ? (
          <>
            Dropping the last filter you added brings tutors back fastest.
            Widening the rate range is the other one that usually does it.
          </>
        ) : (
          "Widen the rate range or take a level off, and the list fills again."
        )}
      </p>
      <div className="mt-6 flex flex-wrap justify-center gap-3">
        {last && (
          <Button variant="secondary" onClick={last.clear}>
            Drop {last.label}
          </Button>
        )}
        <Button variant="outline" onClick={f.clearAll}>
          Reset every filter
        </Button>
      </div>
    </div>
  );
}

/** Up to three tutors, and the tray is the only door into /compare. */
export function CompareTray({ f }: { f: F }) {
  if (!f.compare.length) return null;
  return (
    <div className="sticky bottom-4 z-30 mt-6">
      <div className="flex flex-wrap items-center gap-x-4 gap-y-3 slab rounded-lg bg-foreground px-4 py-3 text-background shadow-soft-lg">
        <div className="flex -space-x-2">
          {f.compare.map((slug) => {
            const t = tutorBySlug(slug)!;
            return (
              <Face
                key={slug}
                hash={t.face}
                alt={t.name}
                size={32}
                className="size-8 ring-2 ring-foreground"
              />
            );
          })}
        </div>
        <p className="text-sm">
          {f.compare.length} of 3 picked
          {/* Quieter by size, not by opacity: an inverted band has no muted ink
              token, and a /70 on this ground reads under the floor. */}
          <span className="ml-2 text-xs">
            {f.compare
              .map((s) => tutorBySlug(s)!.name.split(" ")[0])
              .join(", ")}
          </span>
        </p>
        <div className="ml-auto flex items-center gap-2">
          <button
            type="button"
            onClick={f.clearCompare}
            className="h-9 rounded-lg px-3 text-sm transition-colors hover:bg-background/10"
          >
            Clear
          </button>
          <Button
            render={<Link href={compareHref(f.compare)} />}
            className="bg-background text-foreground hover:bg-background/90"
          >
            Compare {f.compare.length}
          </Button>
        </div>
      </div>
    </div>
  );
}
