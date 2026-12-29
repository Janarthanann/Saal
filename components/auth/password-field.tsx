"use client";

import { useState } from "react";

import { Field } from "@/components/site/fields";
import { Input } from "@/components/ui/input";
import { reach } from "@/components/reach";
import { cn } from "@/lib/utils";
import { strength } from "./auth-state";
import type { ReactNode } from "react";

export function PasswordField({
  label,
  value,
  onChange,
  error,
  autoComplete,
  meter,
}: {
  label: string;
  value: string;
  onChange: (value: string) => void;
  error?: ReactNode;
  autoComplete: string;
  /** The four segments under the box, on the screen where a password is being
   *  chosen rather than recalled. A meter over a login field would be the page
   *  grading a password it already knows the answer to. */
  meter?: boolean;
}) {
  const [shown, setShown] = useState(false);
  const [caps, setCaps] = useState(false);
  const read = strength(value);

  return (
    <Field
      label={label}
      // In the label's own row rather than inside the box. Set inside, the
      // control has to live in the input's right padding, where it overlaps the
      // ring a refused field draws and has to be excused from the click target
      // the field itself is. Up here it is a plain button with its own reach.
      action={
        <button
          type="button"
          onClick={() => setShown((s) => !s)}
          className={cn(
            reach,
            "text-xs font-medium text-muted-foreground press hover:text-foreground",
          )}
        >
          {shown ? "Hide" : "Show"}
        </button>
      }
      // The one thing a password box can tell you that a text box cannot, and
      // the reason half of all failed logins fail. Read off the key event
      // rather than guessed, and dropped on blur — a warning left up about a
      // field nobody is in is a warning about nothing.
      hint={caps ? "Caps lock is on." : undefined}
      error={error}
    >
      {(a) => (
        <>
          <Input
            {...a}
            type={shown ? "text" : "password"}
            value={value}
            autoComplete={autoComplete}
            onChange={(e) => onChange(e.target.value)}
            onKeyUp={(e) => setCaps(e.getModifierState("CapsLock"))}
            onBlur={() => setCaps(false)}
          />

          {meter && (
            <div className="mt-3 flex items-center gap-3">
              {/* Four segments in the brand hue and nothing else. A meter that
                  runs red to amber to green spends three vivid hues on a hint,
                  against a page whose whole budget is one — so the count
                  carries the reading and the word beside it says what the count
                  means. */}
              <div className="flex flex-1 gap-1.5" aria-hidden>
                {[1, 2, 3, 4].map((step) => (
                  <span
                    key={step}
                    className={cn(
                      "h-1 flex-1 rounded-full transition-colors",
                      step <= read.score ? "bg-primary" : "bg-border",
                    )}
                  />
                ))}
              </div>
              {/* Polite rather than assertive: this changes on every keystroke,
                  and a live region that interrupts on each one is unusable. */}
              <span
                aria-live="polite"
                className="w-20 text-right text-xs text-muted-foreground"
              >
                {read.label}
              </span>
            </div>
          )}
        </>
      )}
    </Field>
  );
}
