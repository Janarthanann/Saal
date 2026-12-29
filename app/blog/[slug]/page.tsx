import type { Metadata } from "next";
import { notFound } from "next/navigation";

import { ArticleBody } from "@/components/blog/article-body";
import { ArticleHead } from "@/components/blog/article-head";
import { AuthorPanel } from "@/components/blog/author-panel";
import { RelatedGuides } from "@/components/blog/related-guides";
import { Reveal } from "@/components/site/reveal";
import { SiteFooter } from "@/components/site/site-footer";
import { SiteHeader } from "@/components/site/site-header";
import { authorOf, postBodyOf, posts } from "@/lib/data";
import { JsonLd } from "@/components/site/json-ld";
import { articleLd, pageMeta } from "@/lib/seo";

type Params = { params: Promise<{ slug: string }> };

const find = (slug: string) => posts.find((p) => p.slug === slug);

export function generateStaticParams() {
  return posts.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const post = find((await params).slug);
  if (!post) return { title: "Guide not found" };

  const author = authorOf(post);
  return pageMeta({
    title: post.title,
    // The excerpt is written to make somebody click a card, which is the same
    // job a description does — so it is the description, rather than a second
    // sentence about the same article kept somewhere nobody looks at it.
    //
    // And nothing appended to it. The reading time and the byline used to run
    // on the end, 70 to 87 characters of them, which put all sixteen of these
    // between 205 and 242 against a snippet that keeps about 160. So the tail
    // never printed, and it took the excerpt's own last clause out with it —
    // the half that was written to be read is the half that was cut. Both
    // facts are still published: the byline in the article schema below and
    // again on the page, the reading time on the page and on every card.
    description: post.excerpt,
    path: `/blog/${post.slug}`,
    // The one route in the set that is an article rather than a page, which is
    // what puts a byline and a date on the share card instead of a site name.
    type: "article",
    published: post.date,
    authors: author ? [author.name] : undefined,
  });
}

export default async function Page({ params }: Params) {
  const post = find((await params).slug);
  const body = post && postBodyOf(post.slug);
  // Both, not just the post: a row in `posts` with no body is a page with a
  // title and nothing under it, which is worse than a 404 because it looks
  // like the site is broken rather than like the link is.
  if (!post || !body) notFound();

  const author = authorOf(post);
  const guides = posts.filter((p) => p.author === post.author).length;

  return (
    <>
      <SiteHeader />
      {/* The author is a tutor on the roster rather than a byline of its own,
          so `author` points at the same `@id` that tutor's profile publishes.
          That is the one thing this markup says which the page cannot: the
          person who wrote this is the person you can book. */}
      <JsonLd schema={articleLd(post, author)} />
      <main id="content" className="flex flex-col gap-24 pt-12 sm:gap-32 sm:pt-16">
        {/* A tighter rhythm than the rest of the site's `gap-32 sm:gap-40`, and
            the one page that should have one: the head, the contents and the
            prose are a single continuous read rather than four sections a
            visitor is being walked through. */}
        <ArticleHead post={post} standfirst={body.standfirst} />
        {/* The two above the fold, and the body is the one section on the site
            that would be wrong to reveal even if it were below it. The comment
            over this list is the reason: the head, the contents and the prose
            are a single continuous read, and a read that fades in has been cut
            into sections after all. Its contents rail is `lg:sticky` besides,
            and a transform on an ancestor stops a sticky element sticking —
            measured, not assumed. The two blocks after the article ends are
            separate objects and take the reveal like any other section. */}
        <ArticleBody body={body} />
        {author && (
          <Reveal>
            <AuthorPanel tutor={author} guides={guides} />
          </Reveal>
        )}
        <Reveal>
          <RelatedGuides post={post} />
        </Reveal>
      </main>
      <SiteFooter />
    </>
  );
}
