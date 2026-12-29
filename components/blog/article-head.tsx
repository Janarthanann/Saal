import Link from "next/link";

import { container } from "@/components/site/container";
import { Crumbs } from "@/components/site/crumbs";
import { postDate, type Post } from "@/lib/data";
import { Byline } from "./byline";

export function ArticleHead({
  post,
  standfirst,
}: {
  post: Post;
  standfirst: string;
}) {
  return (
    <header className={container}>
      <Crumbs
        trail={[
          { label: "Home", href: "/" },
          { label: "Resources", href: "/blog" },
          { label: post.title },
        ]}
      />

      {/* Across the top, as the reference runs it, rather than inside the
          measure of the copy below. An article title is the one line on this
          page a reader has already decided about, so it gets the full width
          and everything after it gets a column. */}
      <h1 className="mt-10 max-w-[26ch] text-4xl tracking-tighter text-balance sm:text-5xl">
        {post.title}
      </h1>

      <div className="mt-12 grid grid-cols-1 gap-8 lg:grid-cols-[16rem_minmax(0,1fr)] lg:gap-16">
        {/* One thing in the margin now, and everything in it is the roster's.
            No flex and no alignment: `justify-between` was how the category
            above it and the byline held the two ends of this column, and with
            the category gone from it a flex column with one child is a flex
            column for nothing. `min-w-0` stays — the track is 1fr wide until
            `lg`, and a long headline in the byline would otherwise refuse to
            wrap. */}
        <div className="min-w-0">
          <Byline post={post} variant="margin" />
        </div>

        <div className="min-w-0">
          {/* The reference sets this label in the narrow margin. It heads the
              standfirst instead, which is the one place it is read *with*
              something rather than at: a category over a title is a second
              line to get past before the title, and a category over the
              sentence that says what the guide argues is that sentence's
              subject. `mt-3` under it is the eyebrow step this site takes over
              a heading of about this size.

              Back to the shelf rather than a label on its own: the reader who
              wants another one of these wants this word to be a link, and it
              is the only place on the page where the category is written. */}
          <p className="text-xs font-medium tracking-widest text-primary-ink uppercase">
            <Link
              href="/blog#guides"
              className="rounded-sm underline-offset-4 outline-none hover:underline focus-visible:ring-3 focus-visible:ring-ring/50"
            >
              ({post.category})
            </Link>
          </p>
          <p className="mt-3 max-w-[46ch] text-xl text-pretty sm:text-2xl">
            {standfirst}
          </p>
          <p className="mt-6 text-sm text-muted-foreground">
            {/* The date and the clock, and nothing after them. *Written by the
                tutor who teaches it* was here and it is the byline's sentence —
                said twice, four inches apart, in a block whose whole job is to
                be read once. */}
            <span className="tabular-nums">{postDate(post.date)}</span>
            <span aria-hidden> · </span>
            <span className="tabular-nums">{post.minutes} minutes</span>
          </p>
        </div>
      </div>
    </header>
  );
}
