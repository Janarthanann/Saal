"use client";

import Link from "next/link";
import { Menu01Icon } from "@hugeicons/core-free-icons";
import { HugeiconsIcon } from "@hugeicons/react";

import {
  Drawer,
  DrawerClose,
  DrawerContent,
  DrawerTitle,
  DrawerTrigger,
} from "@/components/ui/drawer";
import { reach } from "@/components/reach";
import { siteMap, subjectMenu } from "@/components/site/nav";
import { cn } from "@/lib/utils";

/** The phone menu, and the one client island in the header — the two mega
 *  menus above it are a native popover and stay server rendered.
 *
 *  A sheet rather than the dropdown this used to be: a panel hung under the
 *  bar has the whole site map in it and nowhere to put it, so it opened at
 *  75svh with its own scrollbar inside a page that also scrolls. The drawer
 *  holds its own scroll, closes on a swipe or on the backdrop, and brings the
 *  focus trap and the scroll lock the popover never had.
 *
 *  In from the right, which is where a nav drawer comes from and where the
 *  button that opens it already sits. Up from the bottom is the sheet idiom
 *  for a short list of actions; this is the whole site map, full height, read
 *  top to bottom.
 */
export function MobileMenu() {
  return (
    <Drawer swipeDirection="right" showSwipeHandle>
      <DrawerTrigger
        aria-label="Menu"
        className={cn(
          reach,
          "flex size-9 items-center justify-center rounded-full text-muted-foreground transition-colors hover:bg-accent hover:text-foreground lg:hidden",
        )}
      >
        <HugeiconsIcon icon={Menu01Icon} size={18} strokeWidth={1.5} />
      </DrawerTrigger>

      {/* Square. Written with the same `data-[swipe-direction=right]` variant
          the kit rounds it with, not a bare `rounded-none`: matched, the two
          are one conflict and tailwind-merge keeps mine; unmatched, the kit's
          attribute selector outranks a plain class and the corners stay. */}
      <DrawerContent className="data-[swipe-direction=right]:rounded-l-none">
        {/* Named for assistive tech and hidden from sight: the handle above it
            already says what this is, and a heading reading "Menu" over a menu
            is a label the sighted reader has to scroll past. */}
        <DrawerTitle className="sr-only">Menu</DrawerTitle>

        {/* The padding goes inside the content, not on it. `DrawerContent`
            passes its className to the popup, so padding there insets the
            scrolling box while that box keeps inheriting the popup's 33.6px
            radius and clipping to it — and a first line sitting 8px into that
            corner loses 33.6−√(33.6²−25.6²) ≈ 12px off its left, which is
            exactly the "Fi" that went missing from "Find a tutor". Full width
            inside, the corner cuts only where the padding already is. */}
        <nav className="flex flex-col gap-6 overflow-y-auto px-5 pt-7 pb-8">
          {/* The same array the desktop menu draws, in one column with its
              headings kept. It used to be a hand-kept list of eight, which is
              how a phone came to be the one place on the site where /compare,
              /about and /dashboard could not be reached at all. The notes come
              off: at this width they double the height of a menu somebody is
              scrolling to leave. */}
          {siteMap.map((column) => (
            <div key={column.heading}>
              <p className="text-xs text-muted-foreground">{column.heading}</p>
              <div className="mt-2 flex flex-col gap-0.5">
                {column.links.map((item) => (
                  <DrawerClose
                    key={item.href}
                    // The sheet closes with the tap that navigates. Left open,
                    // it would still be over the page the link just loaded.
                    render={<Link href={item.href} />}
                    className="-mx-3 rounded-sm px-3 py-2.5 text-left text-sm transition-colors hover:bg-accent"
                  >
                    {item.label}
                  </DrawerClose>
                ))}
              </div>
            </div>
          ))}

          <div>
            <p className="text-xs text-muted-foreground">Popular subjects</p>
            <div className="mt-3 flex flex-wrap gap-1.5">
              {subjectMenu
                .flatMap((c) => c.links)
                .slice(0, 8)
                .map((item) => (
                  <DrawerClose
                    key={item.href}
                    render={<Link href={item.href} />}
                    className="rounded-control bg-muted px-3 py-1.5 text-xs transition-colors hover:bg-accent"
                  >
                    {item.label}
                  </DrawerClose>
                ))}
            </div>
          </div>
        </nav>
      </DrawerContent>
    </Drawer>
  );
}
