import type { Metadata } from "next";

import { LogIn } from "@/components/auth/log-in";
import { cancelHours, say } from "@/lib/data";
import { pageMeta } from "@/lib/seo";

export const metadata: Metadata = pageMeta({
  title: "Log in to your account",
  description: `Join a lesson, move one free up to ${say(cancelHours)} hours ahead, read what a tutor wrote and keep the shortlist. Or ask for a link instead of a password.`,
  // An account screen. Nothing here to rank, and `follow` stays true because
  // the two legal links and the way back to /sign-up are real pages.
  robots: { index: false, follow: true },
  path: "/sign-in",
});

// No SiteHeader and no SiteFooter, which is deliberate and is argued in
// components/auth/auth-shell.tsx: this is the one pair of routes in the set
// that is an application screen rather than a page of the site.
export default function Page() {
  return <LogIn />;
}
