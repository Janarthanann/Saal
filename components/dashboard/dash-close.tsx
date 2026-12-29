"use client";

import { ArrowCta } from "@/components/site/arrow-cta";
import { container } from "@/components/site/container";
import { Money } from "@/components/site/currency";
import {
  chargedToday,
  mostSeen,
  packLessons,
  packPaidLessons,
  planById,
  record,
  say,
} from "@/lib/data";

// The close, and it is the one section here that asks for something.
//
// Every other route on this site closes by handing a stranger somewhere to go.
// This page's reader is not a stranger — they have eight lessons behind them and
// four ahead — so a *find a tutor* band would be the site introducing itself to
// somebody who has already bought. What it offers instead is the only thing the
// record makes newly relevant: they are buying a lesson at a time from a tutor
// they have now booked five times, and the pack is the same lessons for less.
//
// Both figures are read rather than written. The name and the count come off
// the eight rows above; the receipt is `chargedToday`, which is the function the
// checkout charges from and /pricing draws its cards from.

export function DashClose() {
  // Null only if the record is empty, which it never is — but the band is built
  // on two figures it reads out of that record, and a close with nothing to
  // count is a close with nothing to say.
  const tutor = mostSeen?.tutor;
  if (!mostSeen || !tutor) return null;

  const first = tutor.name.split(" ")[0];
  const pack = planById("pack");
  // `quotedAt` rather than a length of this section's own: it is the length the
  // plan's headline price is honestly quoted at, and a band that picked its own
  // would be quoting a fifth price for the same pack.
  const { lines, total } = chargedToday(pack, tutor.rate, pack.quotedAt);
  // The saving is the negative rows, whatever the plan turns out to have.
  const saved = lines.reduce((sum, l) => (l.amount < 0 ? sum - l.amount : sum), 0);

  return (
    <section className={container}>
      <div className="-mx-6 rounded-lg bg-accent px-6 py-14 sm:-mx-8 sm:px-8 sm:py-16 lg:px-12">
        <div className="grid gap-10 lg:grid-cols-2 lg:items-center lg:gap-16">
          <div>
            <p className="text-xs font-medium tracking-widest text-muted-foreground uppercase">
              You have paid for {say(record.lessons)} lessons one at a time
            </p>
            <h2 className="mt-6 max-w-[18ch] text-3xl tracking-tighter text-balance sm:text-4xl">
              {packLessons} lessons at the price of {packPaidLessons}.
            </h2>
            <p className="mt-5 max-w-md text-base text-muted-foreground">
              {say(mostSeen.lessons, true)} of them were with {first}, booked one week at a
              time. A pack is the same lessons paid for once, used whenever, and
              nothing about the weekly slot changes.
            </p>
            <ArrowCta href="/pricing" label="How the packs work" className="mt-8" />
          </div>

          {/* The receipt rather than a figure. A saving claimed in a sentence is
              a claim; the same saving with its two rows above it is the
              arithmetic, and this site has argued since /pricing that it would
              rather show a number than assert one. */}
          <div className="rounded-lg bg-card p-6 shadow-soft sm:p-8">
            <p className="text-sm font-medium">{pack.title}</p>
            <p className="mt-1 text-sm text-muted-foreground">
              With {tutor.name}, at <Money amount={tutor.rate} per="hr" />
            </p>

            <dl className="mt-6 flex flex-col gap-3 border-t border-border pt-6 text-sm">
              {lines.map((line) => (
                <div
                  key={line.label}
                  className="flex items-baseline justify-between gap-4"
                >
                  <dt className="text-muted-foreground">{line.label}</dt>
                  <dd
                    className={
                      line.amount < 0 ? "tabular-nums text-primary-ink" : "tabular-nums"
                    }
                  >
                    {line.amount < 0 && "−"}
                    <Money amount={Math.abs(line.amount)} />
                  </dd>
                </div>
              ))}
              <div className="mt-3 flex items-baseline justify-between gap-4 border-t border-border pt-4">
                <dt className="font-medium">Paid once</dt>
                <dd className="text-2xl tracking-tighter tabular-nums">
                  <Money amount={total} />
                </dd>
              </div>
            </dl>

            <p className="mt-5 text-xs text-muted-foreground">
              <Money amount={saved} /> less than {packLessons} lessons bought one at
              a time, and the pack does not expire.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
