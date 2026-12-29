"use client";

import { useRouter } from "next/navigation";
import { ChevronDownIcon } from "@heroicons/react/24/outline";
import { Search01Icon } from "@hugeicons/core-free-icons";
import { HugeiconsIcon } from "@hugeicons/react";
import { Select as SelectPrimitive } from "@base-ui/react/select";

import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectLabel,
} from "@/components/ui/select";
import { container } from "@/components/site/container";
import {
  subjectLevels,
  type RailLevel,
} from "@/components/subjects/subject-glyph";
import type { SubjectIndexState } from "@/components/subjects/use-subject-index";
import { subjects } from "@/lib/data";
import { cn } from "@/lib/utils";

const levelOptions = subjectLevels.map((l) => ({ value: l, label: l }));

export function HubHead({ s }: { s: SubjectIndexState }) {
  const router = useRouter();

  // The round button leaves for the roster rather than filtering in place: the
  // two fields already narrow the index below as they are typed, so a submit
  // that did the same thing twice would be a control with nothing left to do.
  const findTutors = () => {
    const hit = subjects.find(
      (x) => x.name.toLowerCase() === s.query.trim().toLowerCase(),
    );
    const p = new URLSearchParams();
    if (hit) p.set("subject", hit.slug);
    else if (s.query.trim()) p.set("q", s.query.trim());
    if (s.litLevel) p.set("level", s.litLevel);
    const qs = p.toString();
    router.push(qs ? `/tutors?${qs}` : "/tutors");
  };

  return (
    <section className={cn(container, "text-center")}>
      <h1 className="mx-auto max-w-[18ch] text-4xl tracking-tighter text-balance sm:text-5xl">
        Sixteen subjects, and who teaches them
      </h1>
      <p className="mx-auto mt-5 max-w-[56ch] text-base text-balance text-muted-foreground">
        Every rate below is what the cheapest tutor in that subject charges for
        a fifty-minute lesson. The first thirty minutes are free whichever one
        you land on.
      </p>

      {/* The reference's search pill: fields split by hairlines rather than
          boxed, and the submit a round stamp on the end. It is one raised
          object, so it takes a shadow and no border — the cells inside it are
          divided by the page showing through, not by painted rules. */}
      <form
        onSubmit={(e) => {
          e.preventDefault();
          findTutors();
        }}
        className="mx-auto mt-10 flex w-full max-w-2xl flex-col gap-3 rounded-lg bg-card p-2 shadow-soft-lg sm:flex-row sm:items-center sm:rounded-full sm:p-1.5"
      >
        <label className="flex min-w-0 flex-1 items-center gap-2.5 rounded-control px-4 py-2 text-left sm:py-0">
          <HugeiconsIcon
            icon={Search01Icon}
            size={16}
            strokeWidth={1.5}
            className="shrink-0 text-muted-foreground"
          />
          <span className="sr-only">Find a subject</span>
          <input
            type="search"
            value={s.query}
            onChange={(e) => s.setQuery(e.target.value)}
            placeholder="Algebra, Spanish, SAT…"
            className="h-10 w-full min-w-0 bg-transparent text-base outline-none placeholder:text-muted-foreground sm:text-sm"
          />
        </label>

        {/* At mobile the pill becomes a card and the level select and the
            submit share a row inside it — stacked, the button sat alone under a
            void as tall as itself. `sm:contents` dissolves this wrapper at the
            width where the whole thing is one row again. */}
        <div className="flex items-center justify-between gap-2 sm:contents">
          <span aria-hidden className="hidden h-8 w-px bg-border sm:block" />

          <Select
            items={levelOptions}
            value={s.level}
            onValueChange={(v) => s.setLevel((v ?? "All levels") as RailLevel)}
            modal={false}
          >
            <SelectPrimitive.Trigger
              className={cn(
                "flex h-10 shrink-0 cursor-pointer items-center gap-1.5 rounded-control px-4 text-sm transition-colors outline-none hover:bg-accent focus-visible:ring-3 focus-visible:ring-ring/50 data-[popup-open]:bg-accent",
                s.litLevel ? "font-medium" : "text-muted-foreground",
              )}
            >
              <span className="grid">
                {levelOptions.map((o) => (
                  <span
                    key={o.value}
                    aria-hidden={o.value === s.level ? undefined : true}
                    className={cn(
                      "col-start-1 row-start-1 text-left whitespace-nowrap",
                      o.value !== s.level && "invisible",
                    )}
                  >
                    {o.label}
                  </span>
                ))}
              </span>
              <SelectPrimitive.Icon
                render={
                  <ChevronDownIcon className="pointer-events-none size-4 shrink-0 text-muted-foreground" />
                }
              />
            </SelectPrimitive.Trigger>
            <SelectContent
              align="center"
              className="w-auto rounded-md min-w-[max(var(--anchor-width),12rem)]"
            >
              <SelectGroup className="p-2">
                <SelectLabel>Level</SelectLabel>
                {levelOptions.map((o) => (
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

          {/* 44px, and the page's one control drawn there: everything the head
            does converges on this. */}
          <button
            type="submit"
            className="grid size-11 shrink-0 rounded-full bg-primary text-primary-foreground press outline-none hover:bg-primary/80 focus-visible:ring-3 focus-visible:ring-ring/50"
          >
            <span className="sr-only">Find tutors</span>
            <HugeiconsIcon
              icon={Search01Icon}
              size={18}
              strokeWidth={2}
              className="place-self-center"
            />
          </button>
        </div>
      </form>

    </section>
  );
}
