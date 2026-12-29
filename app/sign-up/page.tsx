import type { Metadata } from "next";

import { Join } from "@/components/auth/join";
import { checks, say } from "@/lib/data";
import { pageMeta } from "@/lib/seo";

export const metadata: Metadata = pageMeta({
  title: "Create an account",
  description: `One account, two ways in. A learner is finished at the button and the first half hour is free; teaching carries on into an application and ${say(checks.length)} checks after it.`,
  // An account screen, as /sign-in. It ranks nothing and links to pages that
  // do — /become-a-tutor is the page a would-be tutor should be finding.
  robots: { index: false, follow: true },
  path: "/sign-up",
});

export default async function Page({
  searchParams,
}: {
  searchParams: Promise<{ as?: string }>;
}) {
  // Which branch the form opens on, in the URL, because the Explore menu points
  // a would-be tutor here from the Teach column and a link that lands on the
  // learner form has sent them to the wrong half of the page. Filters on this
  // site already live in search params; this is the same idea one screen out.
  const { as } = await searchParams;

  const start = as === "tutor" ? "teach" : "learn";

  return <Join start={start} />;
}
