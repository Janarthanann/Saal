"use client";

import type { ReactNode } from "react";
import {
  createContext,
  useContext,
  useMemo,
  useSyncExternalStore,
} from "react";
import { reach } from "@/components/reach";
import { cn } from "@/lib/utils";

// The prices are in rupees (INR), so this is not a localisation feature — it is
// a template feature. A buyer reselling this will not be selling into India,
// and the thing they need to see working is that every price on the page goes
// through one component and moves together.
//
// Which is the rule this file exists to enforce: a `₹38` written into copy is a
// price that lies the moment the control is touched. Every figure that is money
// renders through <Money>.
export const currencies = [
  { id: "INR", symbol: "₹", rate: 1 },
  { id: "EUR", symbol: "€", rate: 0.011 },
  { id: "GBP", symbol: "£", rate: 0.0095 },
] as const;

export type Currency = (typeof currencies)[number];

const KEY = "saal.currency";
const EVENT = "saal:currency";
const Ctx = createContext<{
  currency: Currency;
  setCurrency: (c: Currency) => void;
}>({ currency: currencies[0], setCurrency: () => {} });

// The pick is read through useSyncExternalStore rather than copied into state
// by an effect — the same argument as lib/use-shortlist.ts, which this file now
// matches. INR on the server and through hydration, the saved pick on the
// commit after it, and no setState in an effect for React to warn about.
//
// Where the pick lives once the browser has refused storage. The choice still
// has to apply to this page view even when it cannot be written down.
let broken = false;
let memory: Currency = currencies[0];

function subscribe(onChange: () => void) {
  // `storage` is the other tabs, the custom event is this one — <Money> is
  // mounted dozens of times per page and they all read the same store.
  window.addEventListener("storage", onChange);
  window.addEventListener(EVENT, onChange);
  return () => {
    window.removeEventListener("storage", onChange);
    window.removeEventListener(EVENT, onChange);
  };
}

function getSnapshot(): Currency {
  if (broken) return memory;
  try {
    const saved = window.localStorage.getItem(KEY);
    // The objects in `currencies` are the only ones ever handed out, so this is
    // the same reference until the pick actually changes — which is what
    // useSyncExternalStore requires of a snapshot.
    return currencies.find((c) => c.id === saved) ?? currencies[0];
  } catch {
    broken = true;
    return memory;
  }
}

function getServerSnapshot(): Currency {
  return currencies[0];
}

function choose(c: Currency) {
  memory = c;
  try {
    window.localStorage.setItem(KEY, c.id);
  } catch {
    broken = true;
  }
  window.dispatchEvent(new Event(EVENT));
}

export function CurrencyProvider({ children }: { children: ReactNode }) {
  const currency = useSyncExternalStore(
    subscribe,
    getSnapshot,
    getServerSnapshot,
  );
  const value = useMemo(() => ({ currency, setCurrency: choose }), [currency]);

  return <Ctx.Provider value={value}>{children}</Ctx.Provider>;
}

export const useCurrency = () => useContext(Ctx);

// Every price on the site. `amount` is the figure in the market's own currency and
// the conversion is demo arithmetic, not a rate feed — there is no backend here
// and a template that pretended otherwise would break on the buyer's first day.
export function Money({
  amount,
  per,
  className,
}: {
  amount: number;
  // "hr", "lesson", "mo" — rendered muted and at the same size, which is the
  // style's split-weight line rather than a smaller unit hanging off a figure.
  per?: string;
  className?: string;
}) {
  const { currency } = useCurrency();
  const value = amount * currency.rate;
  // Whole rupees above ten, paise below it: ₹38 and ₹4.50 are both how a price
  // in this range is actually written, and rounding the second to ₹5 would be
  // a different claim. Zero is the exception at the bottom of that rule — a
  // page whose whole argument is that Saal adds nothing to a rate has to be
  // able to print that as ₹0 rather than as ₹0.00, and no currency writes its
  // zero with paise on it.
  const shown =
    value >= 10 || value === 0
      ? Math.round(value).toLocaleString("en-IN")
      : value.toFixed(2);

  return (
    <span className={className}>
      {currency.symbol}
      {shown}
      {per && <span className="font-normal text-muted-foreground">/{per}</span>}
    </span>
  );
}

// The footer's baseline control, drawn as the segmented pill its reference puts
// there. Three options fit a segment; a fourth would want the select instead.
export function CurrencySelect() {
  const { currency, setCurrency } = useCurrency();

  return (
    <div
      role="group"
      aria-label="Currency"
      className="flex items-center gap-0.5 rounded-full bg-muted p-1"
    >
      {currencies.map((c) => {
        const active = c.id === currency.id;
        return (
          <button
            key={c.id}
            type="button"
            onClick={() => setCurrency(c)}
            aria-pressed={active}
            className={cn(
              reach,
              // nowrap: the space between the symbol and the code is the one
              // place "₹ INR" can break, and in a 54px chip it takes it.
              "rounded-control px-3 py-1 text-xs whitespace-nowrap press",
              active
                ? "bg-card font-medium text-foreground shadow-soft active:shadow-none"
                : "text-muted-foreground hover:text-foreground",
            )}
          >
            {c.symbol} {c.id}
          </button>
        );
      })}
    </div>
  );
}
