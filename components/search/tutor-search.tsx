"use client";

import {
  useEffect,
  useId,
  useMemo,
  useRef,
  useState,
  type ReactNode,
} from "react";
import { useRouter } from "next/navigation";
import { ArrowRightIcon, ChevronDownIcon } from "@heroicons/react/24/outline";
import {
  Book02Icon,
  Clock01Icon,
  Dollar02Icon,
} from "@hugeicons/core-free-icons";
import { HugeiconsIcon } from "@hugeicons/react";
import { Select as SelectPrimitive } from "@base-ui/react/select";
import { rateBands, subjects } from "@/lib/data";
import { reach } from "@/components/reach";
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectLabel,
  SelectValue,
} from "@/components/ui/select";
import { cn } from "@/lib/utils";

type Option = { value: string; label: string };

// "any" rather than "" for the do-nothing option: an empty string is the value
// Base UI reads as no selection, which would put a trigger into its placeholder
// state instead of showing the row that is actually chosen.
const levels: Option[] = [
  { value: "any", label: "Any level" },
  ...["Elementary", "Middle", "High", "AP & Honors", "College", "Adult"].map(
    (l) => ({ value: l, label: l }),
  ),
];

const modes: Option[] = [
  { value: "either", label: "Online or in person" },
  { value: "online", label: "Online only" },
  { value: "in-person", label: "In person only" },
];

// Caps rather than bands: a parent knows what they will not go above, not which
// bracket they are in. The steps come off rateBands — 24 at the floor and 85 at
// the ceiling — so the list covers the prices the site actually quotes.
const budgets: Option[] = [
  { value: "any", label: "Any rate" },
  ...[40, 60, 80].map((n) => ({ value: String(n), label: `Up to $${n}/hr` })),
  { value: "over", label: `$80/hr and up` },
];

const topRate = Math.max(...rateBands.map((b) => b.high));

const times: Option[] = [
  { value: "any", label: "Any time" },
  { value: "morning", label: "Mornings" },
  { value: "afternoon", label: "Afternoons" },
  { value: "evening", label: "Evenings" },
];

// The search that starts every flow on the site: every hero, the closing
// section and the top of /tutors mount this one component. Its result is a URL
// — /tutors?subject=algebra&mode=in-person is a link that works, which is what
// makes this site's flows real rather than described.
//
// Every dropdown in here is the house select popup rather than a native
// `<select>` laid over the cell at zero opacity. The overlay trick drew the
// panel the operating system felt like drawing — a grey system menu on macOS,
// a different one on Windows, nothing that could be styled, positioned or
// keyboard-tested — while the styled thing underneath was only a picture of a
// control. The markup each trigger renders is unchanged; what changed is what
// opens when it is clicked.
export function TutorSearch({
  className,
  icons = false,
  defaults,
  onApply,
}: {
  className?: string;
  /** Draws an icon beside each of the three loud labels, and steps those labels
   *  down to normal weight with it — the icon takes the emphasis the weight was
   *  carrying, and two things shouting on one line is one too many. Off by
   *  default, so the closing section's copy of this panel is unchanged. */
  icons?: boolean;
  /** What the panel opens showing. /tutors passes the search it was reached
   *  with, so the row a visitor filled in on the home page is still filled in
   *  when they land on the list it produced. */
  defaults?: Partial<{
    query: string;
    level: string;
    mode: string;
    time: string;
    budget: string;
  }>;
  /** Given, submit hands the values over instead of navigating. The listing
   *  page is already the destination, and a push there would rebuild the route
   *  to change five values it is holding in state. */
  onApply?: (values: {
    query: string;
    level: string;
    mode: string;
    time: string;
    budget: string;
  }) => void;
}) {
  const router = useRouter();
  const uid = useId();
  const [query, setQuery] = useState(defaults?.query ?? "");
  const [level, setLevel] = useState(defaults?.level ?? "any");
  const [mode, setMode] = useState(defaults?.mode ?? "either");
  const [time, setTime] = useState(defaults?.time ?? "any");
  const [budget, setBudget] = useState(defaults?.budget ?? "any");
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState(0);
  const wrap = useRef<HTMLDivElement>(null);

  const matches = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return subjects.slice(0, 6);
    return subjects.filter((s) => s.name.toLowerCase().includes(q)).slice(0, 6);
  }, [query]);

  // A click anywhere else closes the suggestions. Not a native popover: it has
  // to sit inside the card's own stacking context and stay measured to the
  // subject cell.
  useEffect(() => {
    if (!open) return;
    const away = (e: MouseEvent) => {
      if (!wrap.current?.contains(e.target as Node)) setOpen(false);
    };
    document.addEventListener("mousedown", away);
    return () => document.removeEventListener("mousedown", away);
  }, [open]);

  const submit = () => {
    if (onApply) {
      onApply({ query: query.trim(), level, mode, time, budget });
      setOpen(false);
      return;
    }
    const params = new URLSearchParams();
    const hit = subjects.find(
      (s) => s.name.toLowerCase() === query.trim().toLowerCase(),
    );
    if (hit) params.set("subject", hit.slug);
    else if (query.trim()) params.set("q", query.trim());
    if (level !== "any") params.set("level", level);
    if (time !== "any") params.set("part", time);
    if (mode !== "either") params.set("mode", mode);
    if (budget !== "any")
      params.set("max", budget === "over" ? String(topRate) : budget);
    router.push(`/tutors${params.size ? `?${params}` : ""}`);
  };

  // The icon hangs in a gutter to the left of the cell rather than sitting in
  // line with the value, which is how the reference draws it: the label and the
  // thing it labels share one left edge, and the icon is outside both.
  //
  // The gutter is 16px of icon plus a 12px gap = 28px. The cell's own 20px start
  // padding grows by that to 48px, and the label pulls back by the same 28px so
  // its text lands on the content edge while the icon lands on the padding edge.
  // The three numbers are one measurement written three times — change the icon
  // size or the gap and the other two have to follow or the column goes crooked.
  const cell = cn(
    "relative flex flex-col justify-center gap-1.5 px-5 py-4 text-left transition-colors hover:bg-accent focus-within:bg-accent",
    icons && "ps-[48px]",
  );
  const label = cn(
    "flex items-center text-xs text-muted-foreground",
    icons ? "gap-3 font-normal -ms-[28px]" : "gap-1.5 font-medium",
  );
  const cellIcon = (icon: typeof Book02Icon) =>
    icons ? (
      <HugeiconsIcon
        icon={icon}
        size={16}
        strokeWidth={1.5}
        className="shrink-0"
      />
    ) : null;
  // min-h-9, because the line box of `text-xl` is 28 and craft.md's floor for
  // anything a thumb aims at is 36. The label above the field focuses it, but a
  // label is not where a thumb goes — the field is, and it was three quarters
  // of the size the rule asks for on every width.
  const value =
    "min-h-9 w-full truncate bg-transparent text-xl text-foreground outline-none placeholder:text-muted-foreground";

  return (
    <div
      ref={wrap}
      // A hairline rather than a shadow. The panel is not floating over the
      // page — it is set into the copy column beside the headline — and a lift
      // it has not earned puts a soft grey halo under a card whose own edges
      // are already hairlines. The border is the same one the cells inside it
      // are split by, so the panel is drawn in one weight throughout.
      className={cn(
        "@container relative rounded-lg border border-border bg-card",
        className,
      )}
    >
      {/* Row one: the two qualifiers, quiet. They refine the query rather than
          carrying it, which is why they sit above the hairline in muted ink and
          take no labels of their own. */}
      <div className="flex flex-wrap gap-1 border-b border-border px-3 py-1.5">
        <QuietSelect
          srLabel="Level"
          options={levels}
          value={level}
          onChange={setLevel}
        />
        <QuietSelect
          srLabel="Lesson mode"
          options={modes}
          value={mode}
          onChange={setMode}
        />
      </div>

      {/* Row two: the query, loud. Cells split by hairlines, closed by the one
          44px control the page spends. */}
      <div className="grid grid-cols-1 divide-y divide-border @xl:grid-cols-[1.5fr_1fr_1fr_auto] @xl:divide-x @xl:divide-y-0">
        <div className={cn(cell, "@xl:rounded-bl-lg")}>
          <label htmlFor={`${uid}-subject`} className={label}>
            {cellIcon(Book02Icon)}
            Subject
          </label>
          <div className="flex items-center gap-2.5">
            <input
              id={`${uid}-subject`}
              value={query}
              autoComplete="off"
              role="combobox"
              aria-expanded={open}
              aria-controls={`${uid}-list`}
              placeholder="Algebra"
              onChange={(e) => {
                setQuery(e.target.value);
                setOpen(true);
                setActive(0);
              }}
              onFocus={() => setOpen(true)}
              onKeyDown={(e) => {
                if (e.key === "ArrowDown") {
                  e.preventDefault();
                  setOpen(true);
                  setActive((i) => Math.min(i + 1, matches.length - 1));
                } else if (e.key === "ArrowUp") {
                  e.preventDefault();
                  setActive((i) => Math.max(i - 1, 0));
                } else if (e.key === "Enter") {
                  e.preventDefault();
                  if (open && matches[active]) {
                    setQuery(matches[active].name);
                    setOpen(false);
                  } else submit();
                } else if (e.key === "Escape") {
                  setOpen(false);
                }
              }}
              className={value}
            />
          </div>

          {open && matches.length > 0 && (
            <ul
              id={`${uid}-list`}
              role="listbox"
              // `min(18rem,100cqw)` rather than a flat `min-w-72`. The floor
              // is real and it is for the wide case: from `@xl` the subject
              // cell is 1.5fr of a four-cell row and measures about 206, which
              // is not enough for a subject and its tutor count, so the panel
              // is allowed to hang past the cell it belongs to. But a floor
              // written flat is a floor on a phone too, and 288 against a
              // 220-wide cell put the panel 67px past the card and hard
              // against the screen edge at 320.
              //
              // `cqw` is the card, not the cell — the panel may outgrow the
              // cell and may not outgrow the thing the cell is in, which is
              // the actual rule. `100%` would resolve against the cell, which
              // is this element's containing block, and would take the floor
              // away at exactly the width it was written for.
              className="absolute top-full left-0 z-30 mt-2 w-full min-w-[min(18rem,100cqw)] overflow-hidden rounded-lg bg-popover p-1.5 shadow-soft-lg"
            >
              {matches.map((s, i) => (
                <li key={s.slug}>
                  <button
                    type="button"
                    role="option"
                    aria-selected={i === active}
                    onMouseEnter={() => setActive(i)}
                    onClick={() => {
                      setQuery(s.name);
                      setOpen(false);
                    }}
                    className={cn(
                      "flex h-10 w-full items-center justify-between gap-4 rounded-md px-3 text-left text-sm transition-colors",
                      i === active && "bg-accent",
                    )}
                  >
                    <span>{s.name}</span>
                    <span className="text-xs text-muted-foreground tabular-nums">
                      {s.tutors} tutors
                    </span>
                  </button>
                </li>
              ))}
            </ul>
          )}
        </div>

        {/* Cell two: what you will not go above. */}
        <CellSelect
          srLabel="Your budget"
          heading="Your budget"
          icon={cellIcon(Dollar02Icon)}
          options={budgets}
          value={budget}
          onChange={setBudget}
          cell={cell}
          label={label}
        />

        {/* When, in the place the reference puts its date pair. */}
        <CellSelect
          srLabel="When you can meet"
          heading="When you can meet"
          icon={cellIcon(Clock01Icon)}
          options={times}
          value={time}
          onChange={setTime}
          cell={cell}
          label={label}
        />

        <div className="flex items-center justify-end p-3">
          <button
            type="button"
            onClick={submit}
            aria-label="Find tutors"
            className="grid size-11 shrink-0 place-items-center rounded-full bg-primary text-primary-foreground press outline-none hover:bg-primary/80 focus-visible:ring-3 focus-visible:ring-ring/50"
          >
            <ArrowRightIcon className="size-5" />
          </button>
        </div>
      </div>
    </div>
  );
}

/** A dropdown that takes a whole cell of the loud row: the label above, the
 *  value in the cell's own type, and the entire cell as the trigger — so the
 *  target is the panel the eye already reads as one, not a caret at the far end
 *  of it. Three cells use it, which is why it is a component and not a copy. */
function CellSelect({
  srLabel,
  heading,
  icon,
  options,
  value,
  onChange,
  cell,
  label,
}: {
  srLabel: string;
  heading: string;
  icon: ReactNode;
  options: Option[];
  value: string;
  onChange: (v: string) => void;
  cell: string;
  label: string;
}) {
  return (
    <Select
      items={options}
      value={value}
      onValueChange={(v) => onChange((v ?? options[0].value) as string)}
      modal={false}
    >
      <SelectPrimitive.Trigger
        aria-label={srLabel}
        className={cn(
          cell,
          "w-full cursor-pointer outline-none select-none focus-visible:ring-3 focus-visible:ring-ring/50",
        )}
      >
        <span className={label}>
          {icon}
          {heading}
        </span>
        <span className="flex w-full items-center gap-2.5">
          <SelectValue className="flex-1 truncate text-xl text-foreground" />
          <ChevronDownIcon className="pointer-events-none size-5 shrink-0 text-muted-foreground" />
        </span>
      </SelectPrimitive.Trigger>
      <Panel options={options} />
    </Select>
  );
}

/** A bare dropdown for the top row: muted ink, a caret, no label of its own. */
function QuietSelect({
  srLabel,
  options,
  value,
  onChange,
}: {
  srLabel: string;
  options: Option[];
  value: string;
  onChange: (v: string) => void;
}) {
  return (
    <Select
      items={options}
      value={value}
      onValueChange={(v) => onChange((v ?? options[0].value) as string)}
      // Not modal: a qualifier on a marketing page has no business locking the
      // page behind it while it is open.
      modal={false}
    >
      <SelectPrimitive.Trigger
        aria-label={srLabel}
        className={cn(
          "inline-flex h-9 shrink-0 items-center gap-1.5 rounded-md px-2.5 text-sm text-muted-foreground press outline-none select-none hover:bg-accent hover:text-foreground focus-visible:ring-3 focus-visible:ring-ring/50",
          reach,
        )}
      >
        <SelectValue />
        <ChevronDownIcon className="size-4" />
      </SelectPrimitive.Trigger>
      {/* The filter rail's panel, drawn here too: these two are the same size
          of control as the dropdowns on the results row, so they take the same
          object. The cell selects below keep `Panel` — a menu sized to a 44px
          cell is a different thing, and covering that cell with it is the
          misfire the note on `Panel` describes.
          The floor is on the panel, not on the trigger: the trigger stays the
          width of its own label, and `max()` keeps the panel from ever coming
          up narrower than it. */}
      <SelectContent
        align="start"
        className="w-auto min-w-[max(var(--anchor-width),12rem)] rounded-md"
      >
        <SelectGroup className="p-2">
          <SelectLabel>{srLabel}</SelectLabel>
          {options.map((o) => (
            <SelectItem
              key={o.value}
              value={o.value}
              className="h-9 rounded-[12px]"
            >
              {o.label}
            </SelectItem>
          ))}
        </SelectGroup>
      </SelectContent>
    </Select>
  );
}

/** The panel every dropdown in the form drops, drawn to match the subject
 *  suggestions two cells over: same popover ground, same padding, same 40px
 *  rows. Anchored under the trigger rather than over it, because a native-style
 *  select that covers the control it belongs to reads as a misfire on a panel
 *  this size. */
function Panel({
  options,
  className,
}: {
  options: Option[];
  className?: string;
}) {
  return (
    <SelectContent
      align="start"
      sideOffset={6}
      alignItemWithTrigger={false}
      className={cn("w-auto min-w-(--anchor-width) p-1.5", className)}
    >
      {options.map((o) => (
        <SelectItem
          key={o.value}
          value={o.value}
          className="h-10 px-3 pr-9 text-sm"
        >
          {o.label}
        </SelectItem>
      ))}
    </SelectContent>
  );
}
