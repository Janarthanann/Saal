"use client";

import { Textarea } from "@/components/ui/textarea";
import { Checkbox } from "@/components/ui/checkbox";
import { FilterSelect } from "@/components/search/filter-controls";
import { Money } from "@/components/site/currency";
import { PlanPrice } from "@/components/site/plan-price";
import {
  Field,
  OptionTile,
  TextField,
  TileGroup,
} from "@/components/site/fields";
import {
  formatCard,
  formatDigits,
  formatExpiry,
  type Booking,
  type Errors,
} from "@/components/book/book-state";
import { AvailabilityGrid } from "@/components/tutor/availability-grid";
import { goals } from "@/components/tutor/booking-panel";
import {
  chargedToday,
  metroBySlug,
  plans,
  planById,
  type Tutor,
} from "@/lib/data";
import { cn } from "@/lib/utils";

/** Every panel is handed the whole booking and one setter. Four panels each
 *  taking the six fields they happen to touch is twenty-odd props and a rename
 *  that has to be made in five files. */
export type StepProps = {
  tutor: Tutor;
  booking: Booking;
  set: (patch: Partial<Booking>) => void;
  errors: Errors;
};

/** The heading every panel opens with. A step is a question, so it is asked as
 *  one and answered underneath — and the lede is the sentence that stops the
 *  question needing to be re-read. */
function Ask({ title, lede }: { title: string; lede: string }) {
  return (
    <div className="max-w-[46ch]">
      <h2 className="text-2xl tracking-tight text-balance">{title}</h2>
      <p className="mt-2 text-sm text-muted-foreground">{lede}</p>
    </div>
  );
}

// --- 1 · Time -------------------------------------------------------------

export function StepTime({ tutor, booking, set, errors }: StepProps) {
  const first = tutor.name.split(" ")[0];

  return (
    <div className="flex flex-col gap-7">
      <Ask
        title={`When can ${first} sit down with you?`}
        lede={`These are ${first}'s own open hours for the next three weeks. Pick the length first — a longer lesson needs a longer gap, so fewer of them survive.`}
      />

      <AvailabilityGrid
        week={booking.week}
        setWeek={(week) => set({ week })}
        length={booking.length}
        setLength={(length) => set({ length })}
        picked={booking.slot}
        onPick={(slot) => set({ slot: slot === booking.slot ? null : slot })}
        parts={tutor.availability}
      />

      {errors.slot && (
        <p role="alert" className="text-xs font-medium text-destructive">
          {errors.slot}
        </p>
      )}

      <p className="rounded-sm bg-accent px-4 py-3 text-sm text-muted-foreground">
        {first} usually replies within{" "}
        <span className="font-medium text-foreground tabular-nums">
          {tutor.replyHours} {tutor.replyHours === 1 ? "hour" : "hours"}
        </span>
        , and a slot is held for you while they do.
      </p>
    </div>
  );
}

// --- 2 · Lesson -----------------------------------------------------------

export function StepLesson({ tutor, booking, set, errors }: StepProps) {
  return (
    <div className="flex flex-col gap-7">
      <Ask
        title="What are you booking, and what is it for?"
        lede="The four ways to buy this tutor's time, priced at the length you picked. Nothing renews on its own except the weekly slot, and that stops the week you say so."
      />

      <TileGroup legend="What you are booking">
        {plans.map((p) => (
          <OptionTile
            key={p.id}
            checked={booking.plan === p.id}
            onCheck={() => set({ plan: p.id })}
            title={p.title}
            line={p.line}
            aside={
              <PlanPrice
                plan={p.id}
                rate={tutor.rate}
                minutes={booking.length}
              />
            }
          />
        ))}
      </TileGroup>

      <TileGroup
        legend="What you want from the lesson"
        hint="The tutor reads this before the lesson starts."
        error={errors.goal}
        columns
      >
        {goals.map((g) => (
          <OptionTile
            key={g.id}
            checked={booking.goal === g.id}
            onCheck={() => set({ goal: g.id })}
            title={g.label}
            line={g.hint}
          />
        ))}
      </TileGroup>

      <label className="block">
        <span className="text-sm font-medium">
          Anything they should read first
        </span>
        <span className="mt-1 block text-xs text-muted-foreground">
          Optional, and the most useful thing on this page.
        </span>
        <Textarea
          rows={3}
          value={booking.note}
          onChange={(e) => set({ note: e.target.value })}
          placeholder="Last week's quiz came back at 62%, and quadratics are where it fell apart."
          className="mt-2 resize-none"
        />
      </label>
    </div>
  );
}

// --- 3 · Learner ----------------------------------------------------------

export function StepLearner({ tutor, booking, set, errors }: StepProps) {
  const l = booking.learner;
  // The tutor's own metro, so an in-person address is asked for under a ZIP in
  // the city they actually travel in rather than under whichever one happened
  // to get typed into the placeholder first.
  const zip = metroBySlug(tutor.metro)?.zip ?? "";
  const setL = (patch: Partial<Booking["learner"]>) =>
    set({ learner: { ...l, ...patch } });
  const child = l.who === "child";

  return (
    <div className="flex flex-col gap-7">
      <Ask
        title="Who is the lesson for?"
        lede="Only the first name reaches the tutor. The email is where the confirmation and the join link go."
      />

      <TileGroup legend="Booking for" columns>
        <OptionTile
          checked={child}
          onCheck={() => setL({ who: "child" })}
          title="My child"
          line="You hold the account, they sit the lesson."
        />
        <OptionTile
          checked={!child}
          onCheck={() => setL({ who: "self" })}
          title="Myself"
          line="One name on the booking and on the account."
        />
      </TileGroup>

      <div className="grid gap-5 @lg:grid-cols-2">
        <TextField
          label={child ? "Their first name" : "Your first name"}
          value={l.name}
          error={errors.name}
          autoComplete="given-name"
          placeholder={child ? "Maya" : "Alex"}
          onChange={(e) => setL({ name: e.target.value })}
        />

        {/* The site's own dropdown, not the bare shadcn one. Its trigger is
            the same pill every filter on /tutors draws and its panel is the
            same panel — which is the whole point: a popup that opens with
            different padding and a different row radius from every other
            popup on the site is the one thing a reader notices without being
            able to say what it was. */}
        <Field label="Grade or level" error={errors.level}>
          {(a) => (
            <FilterSelect
              label="Grade or level"
              id={a.id}
              invalid={a["aria-invalid"]}
              describedBy={a["aria-describedby"]}
              // The levels this tutor actually teaches, off the roster. A
              // select offering all six on a tutor who takes high school and
              // up is a control that can be answered wrongly.
              options={tutor.levels.map((v) => ({ value: v, label: v }))}
              value={l.level}
              onValueChange={(v) =>
                setL({ level: (v ?? "") as Booking["learner"]["level"] })
              }
              trigger={
                l.level || (
                  <span className="text-muted-foreground">Pick one</span>
                )
              }
              className="w-full justify-between"
            />
          )}
        </Field>

        <TextField
          label="Email"
          type="email"
          value={l.email}
          error={errors.email}
          autoComplete="email"
          placeholder="you@example.com"
          onChange={(e) => setL({ email: e.target.value })}
        />

        <TextField
          label="Phone"
          type="tel"
          inputMode="tel"
          value={l.phone}
          error={errors.phone}
          hint="Optional — a text an hour before the lesson."
          autoComplete="tel"
          placeholder="(512) 555 0148"
          onChange={(e) => setL({ phone: e.target.value })}
        />
      </div>

      {/* Asked only of the tutors who do both. The other two have answered it
          already, and a radiogroup with one live option is a control that
          cannot be operated. */}
      {tutor.mode === "both" ? (
        <TileGroup legend="Where the lesson happens" columns>
          <OptionTile
            checked={l.place === "online"}
            onCheck={() => setL({ place: "online" })}
            title="Online"
            line="A join link, sent with the confirmation."
          />
          <OptionTile
            checked={l.place === "in-person"}
            onCheck={() => setL({ place: "in-person" })}
            title="At your table"
            line={`${tutor.name.split(" ")[0]} travels within ${tutor.city}.`}
          />
        </TileGroup>
      ) : (
        <p className="rounded-sm bg-accent px-4 py-3 text-sm text-muted-foreground">
          {l.place === "online"
            ? "This tutor teaches online only. A join link goes out with the confirmation."
            : `This tutor teaches in person only, and travels within ${tutor.city}.`}
        </p>
      )}

      {l.place === "in-person" && (
        <div className="grid gap-5 @lg:grid-cols-[minmax(0,2fr)_minmax(0,1fr)]">
          <TextField
            label="Street address"
            value={l.address}
            error={errors.address}
            autoComplete="street-address"
            placeholder="1400 Ravenwood Dr"
            onChange={(e) => setL({ address: e.target.value })}
          />
          <TextField
            label="ZIP"
            inputMode="numeric"
            value={l.zip}
            error={errors.zip}
            autoComplete="postal-code"
            placeholder={zip}
            onChange={(e) => setL({ zip: formatDigits(e.target.value, 5) })}
          />
        </div>
      )}
    </div>
  );
}

// --- 4 · Payment ----------------------------------------------------------

export function StepPay({ tutor, booking, set, errors }: StepProps) {
  const plan = planById(booking.plan);
  const zip = metroBySlug(tutor.metro)?.zip ?? "";
  const { total } = chargedToday(plan, tutor.rate, booking.length);
  const setCard = (patch: Partial<Booking["card"]>) =>
    set({ card: { ...booking.card, ...patch } });

  return (
    <div className="flex flex-col gap-7">
      <Ask
        title={
          total === 0
            ? "Nothing to pay for this one"
            : "How you would like to pay"
        }
        lede={
          total === 0
            ? "A first lesson of thirty minutes costs nothing and takes no card. One thing left to confirm and the slot is yours."
            : "Saal holds the payment and releases it to the tutor after the lesson. No card details are stored in this demo."
        }
      />

      {total === 0 ? (
        <div className="rounded-sm border border-border bg-accent p-6">
          <p className="text-2xl tracking-tight tabular-nums">
            <Money amount={0} />
          </p>
          <p className="mt-2 text-sm text-muted-foreground">
            Add a card the day you book a paid lesson, and not before. If you go
            on to a weekly slot or a pack, that is where this asks again.
          </p>
        </div>
      ) : (
        <>
          <TileGroup legend="When the card is charged" columns>
            <OptionTile
              checked={booking.payWhen === "now"}
              onCheck={() => set({ payWhen: "now" })}
              title="Now"
              line="Taken as soon as the tutor confirms the slot."
            />
            <OptionTile
              checked={booking.payWhen === "after"}
              onCheck={() => set({ payWhen: "after" })}
              title="After the lesson"
              line="The card is held. Nothing is taken until it has happened."
            />
          </TileGroup>

          <div className="grid gap-5 @lg:grid-cols-2">
            <TextField
              label="Card number"
              inputMode="numeric"
              autoComplete="cc-number"
              value={booking.card.number}
              error={errors.cardNumber}
              placeholder="1234 1234 1234 1234"
              className="@lg:col-span-2"
              onChange={(e) => setCard({ number: formatCard(e.target.value) })}
            />
            <TextField
              label="Expiry"
              inputMode="numeric"
              autoComplete="cc-exp"
              value={booking.card.expiry}
              error={errors.cardExpiry}
              placeholder="MM / YY"
              onChange={(e) =>
                setCard({ expiry: formatExpiry(e.target.value) })
              }
            />
            <TextField
              label="Security code"
              inputMode="numeric"
              autoComplete="cc-csc"
              value={booking.card.cvc}
              error={errors.cardCvc}
              placeholder="123"
              onChange={(e) =>
                setCard({ cvc: formatDigits(e.target.value, 4) })
              }
            />
            <TextField
              label="Name on the card"
              autoComplete="cc-name"
              value={booking.card.name}
              error={errors.cardName}
              placeholder="Alex Whitfield"
              onChange={(e) => setCard({ name: e.target.value })}
            />
            <TextField
              label="Billing ZIP"
              inputMode="numeric"
              autoComplete="postal-code"
              value={booking.card.zip}
              error={errors.cardZip}
              placeholder={zip}
              onChange={(e) =>
                setCard({ zip: formatDigits(e.target.value, 5) })
              }
            />
          </div>
        </>
      )}

      {/* The reference's closing checkbox line. It is the last thing above the
          button in both, and here it is the one field on the page that is
          about what happens *after* the money. */}
      <label className="group/field flex cursor-pointer items-start gap-3">
        <Checkbox
          checked={booking.policy}
          aria-invalid={Boolean(errors.policy)}
          onCheckedChange={(policy) => set({ policy: Boolean(policy) })}
          className="mt-0.5"
        />
        <span className="text-sm text-muted-foreground">
          I have read how changes work: a lesson can be moved or cancelled free
          up to{" "}
          <span className="font-medium text-foreground">
            twelve hours before it starts
          </span>
          , and a paid lesson is refundable for twenty-four hours after it ends.
        </span>
      </label>
      {errors.policy && (
        <p
          role="alert"
          className={cn("-mt-4 text-xs font-medium text-destructive")}
        >
          {errors.policy}
        </p>
      )}
    </div>
  );
}
