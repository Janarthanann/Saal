"use client";

import { useCallback, useSyncExternalStore } from "react";

// The saved tutors, held in localStorage so a refresh keeps them. One hook
// rather than one per surface: the header counter, the heart on every card,
// /compare and /dashboard all have to agree, and four copies of this state
// would disagree the first time two of them were on screen together.
//
// No backend. This is the whole of it — a list of tutor ids in the browser.
//
// Read through useSyncExternalStore rather than copied into state by an effect.
// localStorage *is* an external store — other tabs write it, and so does every
// other instance of this hook — and mirroring it into React state meant
// rendering a value known to be wrong and then correcting it with a setState in
// an effect. That shape is what `react-hooks/set-state-in-effect` is pointing
// at. The subscription below is the same pair of listeners the effect used to
// install; what changed is that React now owns the read.
const KEY = "saal.shortlist";
const EVENT = "saal:shortlist";

// One shared empty array rather than a fresh `[]` per read. getSnapshot has to
// return the same reference while nothing has changed, or useSyncExternalStore
// re-renders until the stack gives out.
const EMPTY: string[] = [];

// And the parse is cached against the raw string it came from, for that same
// reason: JSON.parse hands back a new array every time it is called.
let cachedRaw: string | null | undefined;
let cachedIds: string[] = EMPTY;

// Where the list lives once the browser has refused storage — a private
// window, or site data blocked. Without it a click in such a browser would
// have nowhere to land and the heart would never fill.
let broken = false;
let memory: string[] = EMPTY;

function parse(raw: string | null): string[] {
  try {
    const value: unknown = raw ? JSON.parse(raw) : [];
    if (!Array.isArray(value)) return EMPTY;
    const ids = value.filter((v) => typeof v === "string");
    return ids.length ? ids : EMPTY;
  } catch {
    // Someone else's key, or a half-written value. An empty shortlist is the
    // right answer to both.
    return EMPTY;
  }
}

function subscribe(onChange: () => void) {
  // Two listeners because they cover two different cases: `storage` fires in
  // *other* tabs, and the custom event fires in this one — a hook instance in
  // the header has to hear a click that happened in a card.
  window.addEventListener("storage", onChange);
  window.addEventListener(EVENT, onChange);
  return () => {
    window.removeEventListener("storage", onChange);
    window.removeEventListener(EVENT, onChange);
  };
}

function getSnapshot(): string[] {
  if (broken) return memory;
  try {
    const raw = window.localStorage.getItem(KEY);
    if (raw !== cachedRaw) {
      cachedRaw = raw;
      cachedIds = parse(raw);
    }
    return cachedIds;
  } catch {
    broken = true;
    return memory;
  }
}

// The server has no localStorage, so it has no shortlist. Hydration renders
// against this one too, which is what keeps the first client render honest;
// the stored list arrives on the commit after it.
function getServerSnapshot(): string[] {
  return EMPTY;
}

function save(next: string[]) {
  memory = next;
  try {
    window.localStorage.setItem(KEY, JSON.stringify(next));
  } catch {
    // Storage refused. `memory` above is what keeps the click from being lost
    // for this page view — it is lost for the next one either way.
    broken = true;
  }
  window.dispatchEvent(new Event(EVENT));
}

export function useShortlist() {
  const ids = useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);

  const toggle = useCallback((id: string) => {
    // Read through the store rather than off `ids`: two instances of this hook
    // can be on screen at once, and the one being clicked must not write back a
    // list it captured a render ago.
    const now = getSnapshot();
    save(now.includes(id) ? now.filter((v) => v !== id) : [...now, id]);
  }, []);

  const has = useCallback((id: string) => ids.includes(id), [ids]);
  const clear = useCallback(() => save(EMPTY), []);

  return { ids, count: ids.length, has, toggle, clear };
}
