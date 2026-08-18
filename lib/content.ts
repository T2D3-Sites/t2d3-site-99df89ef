// Content contract for the generated marketing site.
//
// `content/site.json` is the ENTIRE build spec (website-task/request.json)
// copied verbatim. This module is the single typed door onto it: it loads the
// JSON once, dedupes the authored pages by slug, drops duplicate hero sections,
// wires image briefs to their sections, and exposes clean getters the routes
// and section components consume. Nothing else reads the raw JSON.

import raw from "@/content/site.json";

// ── Raw spec shapes (only the fields we render) ────────────────────────────
export type LinkField = { href?: string; label?: string };

export type SectionFields = {
  brief?: string;
  primary?: LinkField;
  secondary?: LinkField;
  cta_label?: string;
  pillar?: string;
  bullets?: { title?: string; body?: string }[];
  stats?: { label?: string; value?: string }[];
  items?: { q?: string; a?: string; quote?: string; author?: string; role?: string; company?: string }[];
  qa?: { q?: string; a?: string }[];
  tiers?: PricingTier[];
  [k: string]: unknown;
};

export type PricingTier = {
  name?: string;
  price?: string;
  period?: string;
  description?: string;
  features?: string[];
  cta?: string;
  href?: string;
  highlighted?: boolean;
};

export type Section = {
  kind: string;
  heading?: string | null;
  subheading?: string | null;
  body?: string | null;
  image_ref?: string | null;
  fields?: SectionFields | null;
  // injected during normalization:
  imageUrl?: string | null;
};

export type ImageBrief = {
  id?: string;
  purpose?: string;
  public_url?: string | null;
};

export type Page = {
  slug: string;
  page_kind?: string;
  intent?: string | null;
  audience?: string | null;
  title?: string | null;
  meta_description?: string | null;
  sort_order?: number;
  sections: Section[];
  image_briefs?: ImageBrief[];
};

export type BlogPost = {
  slug: string;
  title: string;
  meta_description?: string | null;
  published_at?: string | null;
  reading_time_minutes?: number | null;
  content_type?: string | null;
  hero_image_url?: string | null;
  body_html: string;
};

export type BrandColors = {
  primary?: string | null;
  secondary?: string | null;
  accent?: string | null;
  text?: string | null;
  neutralDark?: string | null;
  neutralLight?: string | null;
};

export type Brand = {
  colors?: BrandColors;
  fonts?: { heading?: string | null; body?: string | null };
  logos?: { color?: string | null; white?: string | null; black?: string | null; icon?: string | null };
  faviconUrl?: string | null;
  styleFragment?: string | null;
};

type Spec = {
  site: {
    title?: string;
    description?: string;
    config?: Record<string, unknown> | null;
    pages: Page[];
    blog_posts?: BlogPost[];
  };
  brand?: Brand;
  ai_artifacts?: {
    llms_txt?: string | null;
    llms_full_txt?: string | null;
    json_ld?: unknown;
    ai_provenance_json?: unknown;
    visible_ai_label?: string | null;
  } | null;
};

const spec = raw as unknown as Spec;

// ── Dead-asset guard ───────────────────────────────────────────────────────
// asset_check.dead[] URLs failed a liveness probe and must never render.
const DEAD: Set<string> = new Set(
  ((raw as { asset_check?: { dead?: { url?: string }[] } }).asset_check?.dead ?? [])
    .map((d) => d.url)
    .filter((u): u is string => typeof u === "string"),
);

function liveUrl(url?: string | null): string | null {
  if (!url || typeof url !== "string") return null;
  if (DEAD.has(url)) return null;
  return url;
}

// ── Page normalization ─────────────────────────────────────────────────────
// Map a section index → the live public_url of its image brief (`img_<idx>_<n>`).
function briefUrlBySectionIndex(page: Page): Map<number, string> {
  const m = new Map<number, string>();
  for (const b of page.image_briefs ?? []) {
    const url = liveUrl(b.public_url);
    if (!url) continue;
    const match = /^img_(\d+)_/.exec(String(b.id ?? ""));
    if (!match) continue;
    const idx = Number(match[1]);
    if (!m.has(idx)) m.set(idx, url);
  }
  return m;
}

// A content section is renderable only if it carries real content for its
// kind. The authoring occasionally emits a heading-only value_props/feature_grid
// with no bullets — those render as tall empty bands, so they are dropped.
function hasRenderableContent(s: Section): boolean {
  const f = s.fields ?? {};
  const body = (s.body ?? "").trim();
  switch (s.kind) {
    case "value_props":
      return (f.bullets?.length ?? 0) > 0;
    case "feature_grid":
      return (f.bullets?.length ?? 0) > 0 || Boolean(s.imageUrl);
    case "social_proof":
      return (f.stats?.length ?? 0) > 0;
    case "rich_text":
      return body.length > 0 || Boolean(s.imageUrl);
    case "testimonial":
      return (f.items ?? []).some((it) => it.quote);
    case "pricing":
      return (f.tiers?.length ?? 0) > 0;
    case "faq":
      return (f.items ?? f.qa ?? []).length > 0;
    // hero + cta always render (headline/CTAs); unknown kinds keep any copy.
    case "hero":
    case "cta":
      return true;
    default:
      return body.length > 0 || Boolean(s.heading) || Boolean(s.subheading);
  }
}

function normalizePage(page: Page): Page {
  const briefs = briefUrlBySectionIndex(page);
  let heroSeen = false;
  const sections: Section[] = [];
  page.sections.forEach((s, i) => {
    // Only the first hero survives — the spec sometimes carries two hero
    // variants back-to-back, which reads as a broken double masthead.
    if (s.kind === "hero") {
      if (heroSeen) return;
      heroSeen = true;
    }
    const withImage: Section = { ...s, imageUrl: briefs.get(i) ?? null };
    if (!hasRenderableContent(withImage)) return; // drop empty bands
    sections.push(withImage);
  });
  return { ...page, sections };
}

// Dedupe authored pages by slug: sort by sort_order, keep the first per slug,
// preferring a copy that carries an explicit SEO title.
function dedupePages(pages: Page[]): Page[] {
  const ordered = [...pages].sort((a, b) => (a.sort_order ?? 0) - (b.sort_order ?? 0));
  const bySlug = new Map<string, Page>();
  for (const p of ordered) {
    const slug = p.slug;
    const existing = bySlug.get(slug);
    if (!existing) {
      bySlug.set(slug, p);
      continue;
    }
    // Prefer the richer copy: one with a real title over "Home"/"About" stubs.
    const better =
      (p.title && p.title.length > (existing.title?.length ?? 0) && p.sections.length >= existing.sections.length);
    if (better) bySlug.set(slug, p);
  }
  return [...bySlug.values()].map(normalizePage);
}

const PAGES = dedupePages(spec.site.pages ?? []);
const PAGE_BY_SLUG = new Map(PAGES.map((p) => [normalizeSlug(p.slug), p]));

function normalizeSlug(slug: string): string {
  let s = (slug || "/").trim();
  if (!s.startsWith("/")) s = `/${s}`;
  if (s.length > 1 && s.endsWith("/")) s = s.slice(0, -1);
  return s;
}

// ── Public API ─────────────────────────────────────────────────────────────
export const siteMeta = {
  title: spec.site.title ?? "T2D3",
  description: spec.site.description ?? "",
};

export const brand: Brand = spec.brand ?? {};

export const aiArtifacts = spec.ai_artifacts ?? null;

export function getPages(): Page[] {
  return PAGES;
}

export function getPage(slug: string): Page | undefined {
  return PAGE_BY_SLUG.get(normalizeSlug(slug));
}

// slugParts: undefined (home) | ["solutions","marketing-mary"] → matched page
export function getPageByParts(parts?: string[]): Page | undefined {
  const slug = !parts || parts.length === 0 ? "/" : `/${parts.join("/")}`;
  return getPage(slug);
}

// All page slugs as catch-all params (home excluded — it's the empty param).
export function allPageParams(): { slug: string[] }[] {
  return PAGES.filter((p) => normalizeSlug(p.slug) !== "/").map((p) => ({
    slug: normalizeSlug(p.slug).slice(1).split("/"),
  }));
}

export function getBlogPosts(): BlogPost[] {
  const posts = spec.site.blog_posts ?? [];
  return [...posts].sort((a, b) => {
    const da = a.published_at ? Date.parse(a.published_at) : 0;
    const db = b.published_at ? Date.parse(b.published_at) : 0;
    return db - da;
  });
}

export function getBlogPost(slug: string): BlogPost | undefined {
  return getBlogPosts().find((p) => p.slug === slug);
}

export function pageTitle(page: Page): string {
  return page.title || siteMeta.title;
}

export function pageDescription(page: Page): string {
  return page.meta_description || page.intent || siteMeta.description;
}
