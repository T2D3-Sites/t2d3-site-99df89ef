import type { Metadata } from "next";
import Link from "next/link";
import { getBlogPosts, getPage, siteMeta } from "@/lib/content";
import { Container, Eyebrow } from "@/components/ui";

export const metadata: Metadata = {
  title: "Blog",
  description: `Articles and field notes from ${siteMeta.title}.`,
};

function formatDate(iso?: string | null): string {
  if (!iso) return "";
  const d = new Date(iso);
  if (Number.isNaN(d.getTime())) return "";
  return d.toLocaleDateString("en-US", { year: "numeric", month: "long", day: "numeric" });
}

export default function BlogIndex() {
  const posts = getBlogPosts();
  // Reuse an authored blog_index page's hero copy when one exists.
  const shell = getPage("/blog");
  const heroSection = shell?.sections.find((s) => s.kind === "hero");
  const heading = heroSection?.heading ?? "The T2D3 field notes";
  const sub = heroSection?.subheading ?? "Practitioner writing on GTM, methodology, and building an AI-native practice.";

  return (
    <>
      <section className="brand-ground relative overflow-hidden">
        <div className="brand-arc" style={{ width: 520, height: 520, top: -180, right: -120 }} aria-hidden />
        <Container className="relative py-20 sm:py-24">
          <div className="max-w-2xl">
            <Eyebrow>Blog</Eyebrow>
            <h1 className="mt-3 text-4xl font-extrabold text-white sm:text-5xl">{heading}</h1>
            <p className="mt-4 text-lg text-white/70">{sub}</p>
          </div>
        </Container>
      </section>

      <Container className={`py-16 sm:py-20 ${posts.length === 1 ? "max-w-2xl" : ""}`}>
        <div className={`grid gap-8 ${posts.length === 1 ? "" : "md:grid-cols-2"}`}>
          {posts.map((post) => (
            <Link
              key={post.slug}
              href={`/blog/${post.slug}`}
              className="group flex flex-col overflow-hidden rounded-2xl border border-line bg-white transition-shadow hover:shadow-lg hover:shadow-black/5"
            >
              {post.hero_image_url && (
                <div className="aspect-[16/9] overflow-hidden bg-soft">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={post.hero_image_url}
                    alt={post.title}
                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                </div>
              )}
              <div className="flex flex-1 flex-col p-7">
                <div className="flex items-center gap-3 text-xs font-medium text-muted">
                  <span>{formatDate(post.published_at)}</span>
                  {post.reading_time_minutes ? (
                    <>
                      <span className="h-1 w-1 rounded-full bg-neutral-300" />
                      <span>{post.reading_time_minutes} min read</span>
                    </>
                  ) : null}
                </div>
                <h2 className="mt-3 text-xl font-bold leading-snug text-ink transition-colors group-hover:text-brand">
                  {post.title}
                </h2>
                {post.meta_description && (
                  <p className="mt-3 text-sm leading-relaxed text-muted">{post.meta_description}</p>
                )}
                <span className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-brand">
                  Read article
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M5 12h14M13 6l6 6-6 6" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </span>
              </div>
            </Link>
          ))}
        </div>
      </Container>
    </>
  );
}
