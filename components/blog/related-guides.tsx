import Link from "next/link";
import { ChevronRightIcon } from "@heroicons/react/24/outline";

import { container } from "@/components/site/container";
import { Face } from "@/components/site/face";
import { authorOf, postDate, relatedPosts, type Post } from "@/lib/data";

export function RelatedGuides({ post }: { post: Post }) {
  const more = relatedPosts(post);
  if (!more.length) return null;

  return (
    <section className={container}>
      <div className="flex flex-col items-center text-center">
        <p className="inline-flex rounded-lg bg-accent px-3 py-1.5 text-xs font-medium tracking-widest uppercase">
          Keep reading
        </p>
        <h2 className="mt-6 max-w-[22ch] text-3xl tracking-tighter text-balance sm:text-4xl">
          Three more, and the tutors who wrote them
        </h2>
      </div>

      <ul className="mt-12 grid grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-3">
        {more.map((p) => {
          const author = authorOf(p);
          return (
            <li key={p.slug} className="flex">
              <article className="group relative flex w-full flex-col">
                {/* The reference's caps meta line, with the face taking the
                    place its cover image had — small, and in the row rather
                    than above it, because a 32px portrait says *a person wrote
                    this* and a 200px one would be a different section. */}
                <div className="flex min-w-0 items-center gap-2.5">
                  {author && (
                    <Face
                      hash={author.face}
                      alt=""
                      size={28}
                      className="size-7 shrink-0"
                    />
                  )}
                  <p className="min-w-0 truncate text-xs tracking-widest text-muted-foreground uppercase">
                    {author?.name}
                    <span aria-hidden> · </span>
                    <span className="tabular-nums">{p.minutes} min</span>
                  </p>
                </div>

                <h3 className="mt-5 text-lg tracking-tight text-pretty">
                  <Link
                    href={`/blog/${p.slug}`}
                    className="rounded-sm underline-offset-4 outline-none after:absolute after:inset-0 after:content-[''] group-hover:underline focus-visible:underline"
                  >
                    {p.title}
                  </Link>
                </h3>

                {/* `mt-auto` so the three rules land on one baseline whatever
                    the titles do above them, which is the whole reason the
                    reference has a rule there at all. */}
                <div className="mt-auto pt-6">
                  <div className="flex items-center justify-between gap-4 border-t border-border pt-4 text-sm">
                    <span className="font-medium">Read this one</span>
                    <span className="flex items-center gap-2 text-muted-foreground">
                      <span className="tabular-nums">{postDate(p.date)}</span>
                      <ChevronRightIcon
                        aria-hidden
                        className="size-4 text-foreground transition-transform group-hover:translate-x-0.5 motion-reduce:transition-none"
                      />
                    </span>
                  </div>
                </div>
              </article>
            </li>
          );
        })}
      </ul>
    </section>
  );
}
