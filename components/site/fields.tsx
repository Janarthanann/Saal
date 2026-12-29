"use client";

import { type ReactNode, useId } from "react";

import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { cn } from "@/lib/utils";

/** A label, its control, and the sentence that appears when the step is
 *  refused. Ten fields on this page and every one of them needs the same three
 *  parts wired the same way — which is exactly the count at which hand-rolling
 *  them starts producing one field whose error is not announced.
 *
 *  `useId` rather than a name passed in: the id has to be unique in the
 *  document and the caller has no way of knowing that, and `aria-describedby`
 *  only works if the two halves genuinely agree. */
export function Field({
  label,
  action,
  hint,
  error,
  children,
  className,
}: {
  label: string;
  /** Held at the right of the label's own line. It exists for one shape of
   *  control: a second thing to do with this field rather than a second thing
   *  to type in it — *Forgot it?* beside a password, *Show* beside a masked
   *  value. Anywhere else the row under the control is the slot, and putting a
   *  control up here would push the label off its own baseline. */
  action?: ReactNode;
  /** Under the control, in the slot the error takes over when there is one. */
  hint?: ReactNode;
  /** A node rather than a string, because a rule about money has to be able to
   *  say the figure through <Money> — every price on this site moves with the
   *  footer's currency control, and an error message is not exempt from that.
   *  A plain sentence is still a node, so nothing that passed one had to
   *  change. */
  error?: ReactNode;
  /** Handed the props the control has to carry, so a Select can be dropped in
   *  where an Input would otherwise go. */
  children: (props: {
    id: string;
    "aria-invalid": boolean;
    "aria-describedby": string | undefined;
  }) => ReactNode;
  className?: string;
}) {
  const id = useId();
  const noteId = `${id}-note`;

  return (
    <div className={cn("flex flex-col", className)}>
      {/* One row whether or not there is an action in it, so a field that grows
          one does not shift its own label by a pixel. */}
      <div className="flex items-baseline justify-between gap-4">
        <Label htmlFor={id} className="gap-0">
          {label}
        </Label>
        {action}
      </div>
      <div className="mt-2">
        {children({
          id,
          "aria-invalid": Boolean(error),
          "aria-describedby": error || hint ? noteId : undefined,
        })}
      </div>
      {/* Hint and error share one slot under the control, and that is a layout
          rule as much as an information one. Put the hint above, and the field
          carrying it starts 20px lower than the field beside it in the same
          grid row — which is what "Optional" under Phone was doing to Email.
          One slot below also means the two can never both be drawn, which is
          already what the `hint && !error` pair says. */}
      {(error || hint) && (
        <p
          id={noteId}
          // Live only for the error: the message appears on a button press
          // somewhere else on the panel, and a visitor who has tabbed away from
          // the field would otherwise be told nothing at all. A hint that
          // announced itself on every render would be noise.
          role={error ? "alert" : undefined}
          className={cn(
            "mt-2 text-xs",
            error ? "font-medium text-destructive" : "text-muted-foreground",
          )}
        >
          {error ?? hint}
        </p>
      )}
    </div>
  );
}

/** The plain text field, which is nine of the ten. */
export function TextField({
  label,
  hint,
  error,
  prefix,
  className,
  ...props
}: {
  label: string;
  hint?: ReactNode;
  error?: ReactNode;
  /** Set inside the control's own left padding, and it exists for exactly one
   *  case: a field somebody types money into. This site has a currency control
   *  in its footer, so a money field has to say which currency the number in it
   *  is being read as — and the symbol belongs in the box rather than in the
   *  label, where it is read once and then forgotten while the control is
   *  focused. Presentational: it is `aria-hidden`, and the rule the figure is
   *  judged against is said in full by the hint under the control. */
  prefix?: ReactNode;
  className?: string;
} & React.ComponentProps<"input">) {
  return (
    <Field label={label} hint={hint} error={error} className={className}>
      {(a) =>
        prefix ? (
          <div className="relative">
            <span
              aria-hidden
              className="pointer-events-none absolute inset-y-0 left-3.5 flex items-center text-sm text-muted-foreground"
            >
              {prefix}
            </span>
            <Input {...a} {...props} className="pl-8" />
          </div>
        ) : (
          <Input {...a} {...props} />
        )
      }
    </Field>
  );
}

/** One choice in a radiogroup, drawn as a tile: the dot, the title, a line
 *  underneath, and an optional figure held out to the right.
 *
 *  A checkout asks five either/or questions and they are all this control, so
 *  it is drawn once. The dot is what the panel's goal tabs on the profile go
 *  without — there they are a compact four-up row and the fill carries the
 *  state; here they are full-width rows against price columns, and at that
 *  width a fill alone stops reading as *pick one of these*. */
export function OptionTile({
  checked,
  onCheck,
  title,
  line,
  aside,
  className,
}: {
  checked: boolean;
  onCheck: () => void;
  title: ReactNode;
  line?: ReactNode;
  /** Held to the right, on its own baseline with the title. */
  aside?: ReactNode;
  className?: string;
}) {
  return (
    <button
      type="button"
      role="radio"
      aria-checked={checked}
      onClick={onCheck}
      className={cn(
        "flex w-full items-start gap-3 rounded-sm border p-4 text-left transition-colors outline-none focus-visible:ring-3 focus-visible:ring-ring/50",
        checked
          ? "border-primary-ink bg-primary/5 active:bg-primary/10"
          : "border-border hover:bg-accent active:bg-muted",
        className,
      )}
    >
      {/* aria-hidden: the button is the radio, and the dot is how it looks. */}
      <span
        aria-hidden
        className={cn(
          "mt-0.5 grid size-4 shrink-0 place-items-center rounded-full border transition-colors",
          checked ? "border-primary-ink" : "border-input",
        )}
      >
        <span
          className={cn(
            "size-2 rounded-full transition-colors",
            checked && "bg-primary",
          )}
        />
      </span>

      <span className="min-w-0 flex-1">
        <span className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
          <span
            className={cn("text-sm font-medium", checked && "text-primary-ink")}
          >
            {title}
          </span>
          {aside && (
            <span className="text-sm tabular-nums whitespace-nowrap">
              {aside}
            </span>
          )}
        </span>
        {line && (
          <span className="mt-1 block text-sm text-muted-foreground">
            {line}
          </span>
        )}
      </span>
    </button>
  );
}

/** The wrapper the tiles sit in. A legend rather than a heading, because five
 *  of these stack inside one step and a run of h3s would tell a screen reader
 *  the panel has five sections in it. */
export function TileGroup({
  legend,
  hint,
  error,
  columns,
  children,
}: {
  legend: string;
  hint?: ReactNode;
  error?: ReactNode;
  /** Two up where the options are short enough to sit side by side. */
  columns?: boolean;
  children: ReactNode;
}) {
  return (
    <fieldset>
      <legend className="text-sm font-medium">{legend}</legend>
      {hint && !error && (
        <p className="mt-1 text-xs text-muted-foreground">{hint}</p>
      )}
      <div
        role="radiogroup"
        aria-label={legend}
        className={cn(
          "mt-3 grid gap-2",
          // On the panel's own width rather than the window's: this column is
          // 60% of the container at lg and the whole of it under that, and the
          // same two tiles have to make the call in both. Same reason the
          // profile's goal tabs carry a container query.
          columns && "@lg:grid-cols-2",
        )}
      >
        {children}
      </div>
      {error && (
        <p role="alert" className="mt-2 text-xs font-medium text-destructive">
          {error}
        </p>
      )}
    </fieldset>
  );
}

/** What this site accepts as an address, in one place.
 *
 *  Three forms refuse on it — the application, the contact message and the two
 *  auth screens — and three regexes would be three slightly different opinions
 *  about whether `a@b` is an email. It deliberately does not try to be RFC
 *  5322: everything past *something, an @, a domain with a dot in it* refuses
 *  addresses that genuinely work, and the only cost of being loose here is a
 *  demo that accepts one that does not.
 *
 *  The *message* stays with the form. What a refusal says is written in the
 *  voice of the page it is on; what counts as an address is not. */
export const looksLikeEmail = (value: string) =>
  /^[^@\s]+@[^@\s]+\.[^@\s]{2,}$/.test(value.trim());
