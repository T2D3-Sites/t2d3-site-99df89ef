import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getBlogPost, getBlogPosts, siteMeta } from "@/lib/content";
import { Container } from "@/components/ui";

export const dynamicParams = false;

export function generateStaticParams() {
  return getBlogPosts().map((p) => ({ slug: p.slug }));
}

function formatDate(iso?: string | null): string {
  if (!iso) return "";
  const d = new Date(iso);
  if (Number.isNaN(d.getTime())) return "";
  return d.toLocaleDateString("en-US", { year: "numeric", month: "long", day: "numeric" });
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const post = getBlogPost(slug);
  if (!post) return {};
  const description = post.meta_description ?? `An article from ${siteMeta.title}.`;
  return {
    title: post.title,
    description,
    openGraph: {
      title: post.title,
      description,
      type: "article",
      images: post.hero_image_url ? [post.hero_image_url] : undefined,
      publishedTime: post.published_at ?? undefined,
    },
  };
}

export default async function ArticlePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const post = getBlogPost(slug);
  if (!post) notFound();

  // The rendered header already shows the title as <h1>; drop the leading
  // <h1> the article body repeats so the page has a single top heading.
  const bodyHtml = post.body_html.replace(/^\s*<h1[^>]*>[\s\S]*?<\/h1>/i, "");

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: post.title,
    datePublished: post.published_at ?? undefined,
    description: post.meta_description ?? undefined,
    image: post.hero_image_url ?? undefined,
    publisher: { "@type": "Organization", name: siteMeta.title },
  };

  return (
    <article>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />

      <Container className="max-w-3xl pt-14 sm:pt-16">
        <Link href="/blog" className="inline-flex items-center gap-1.5 text-sm font-medium text-muted hover:text-brand">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M19 12H5M11 18l-6-6 6-6" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
          All articles
        </Link>
        <div className="mt-6 flex items-center gap-3 text-sm font-medium text-muted">
          <span>{formatDate(post.published_at)}</span>
          {post.reading_time_minutes ? (
            <>
              <span className="h-1 w-1 rounded-full bg-neutral-300" />
              <span>{post.reading_time_minutes} min read</span>
            </>
          ) : null}
        </div>
        <h1 className="mt-4 text-4xl font-extrabold leading-tight text-ink sm:text-5xl">{post.title}</h1>
      </Container>

      {post.hero_image_url && (
        <Container className="max-w-4xl pt-10">
          <div className="aspect-[16/9] overflow-hidden rounded-2xl border border-line bg-soft">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={post.hero_image_url} alt={post.title} className="h-full w-full object-cover" />
          </div>
        </Container>
      )}

      <Container className="max-w-3xl py-14">
        <div className="article-prose" dangerouslySetInnerHTML={{ __html: bodyHtml }} />
      </Container>

      <Container className="max-w-3xl pb-8">
        <div className="rounded-2xl border border-line bg-soft p-8 text-center">
          <h2 className="text-2xl font-bold text-ink">Run your next engagement on the system</h2>
          <p className="mx-auto mt-3 max-w-md text-muted">
            See how {siteMeta.title} turns your GTM signal into a productized 90-day engagement.
          </p>
          <Link
            href="/pricing"
            className="mt-6 inline-flex rounded-full bg-brand px-6 py-3 text-sm font-semibold text-white hover:bg-brand-600"
          >
            Start free
          </Link>
        </div>
      </Container>
    </article>
  );
}
