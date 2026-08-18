import type { Section } from "@/lib/content";
import { Container, CtaRow, Eyebrow, paragraphs } from "@/components/ui";

function Heading({
  eyebrow,
  heading,
  subheading,
  center = true,
  dark = false,
}: {
  eyebrow?: string;
  heading?: string | null;
  subheading?: string | null;
  center?: boolean;
  dark?: boolean;
}) {
  if (!heading && !subheading) return null;
  return (
    <div className={`${center ? "mx-auto max-w-2xl text-center" : "max-w-2xl"}`}>
      {eyebrow && <Eyebrow>{eyebrow}</Eyebrow>}
      {heading && (
        <h2 className={`mt-3 text-3xl font-bold sm:text-4xl ${dark ? "text-white" : "text-ink"}`}>{heading}</h2>
      )}
      {subheading && (
        <p className={`mt-4 text-lg ${dark ? "text-white/65" : "text-muted"}`}>{subheading}</p>
      )}
    </div>
  );
}

// A section whose only content is a heading (the authoring sometimes emits a
// heading-only value_props/feature_grid). Render it as a compact centered
// intro so it reads as a divider — never as a tall empty panel.
function CompactHeading({ section, eyebrow }: { section: Section; eyebrow?: string }) {
  if (!section.heading && !section.subheading) return null;
  return (
    <section className="py-12 sm:py-14">
      <Container>
        <div className="mx-auto max-w-3xl text-center">
          {eyebrow && <Eyebrow>{eyebrow}</Eyebrow>}
          {section.heading && (
            <h2 className="mt-3 text-2xl font-bold text-ink sm:text-3xl">{section.heading}</h2>
          )}
          {section.subheading && <p className="mt-3 text-lg text-muted">{section.subheading}</p>}
          <span className="mx-auto mt-6 block h-1 w-12 rounded-full bg-brand/70" />
        </div>
      </Container>
    </section>
  );
}

// ── value_props: outcome bullets ───────────────────────────────────────────
export function ValueProps({ section }: { section: Section }) {
  const bullets = section.fields?.bullets ?? [];
  if (bullets.length === 0) return <CompactHeading section={section} eyebrow="Why it works" />;
  return (
    <section className="py-20 sm:py-24">
      <Container>
        <Heading eyebrow="Why it works" heading={section.heading} subheading={section.subheading} />
        {bullets.length > 0 && (
          <div className="mt-14 grid gap-6 md:grid-cols-3">
            {bullets.map((b, i) => (
              <div
                key={i}
                className="group rounded-2xl border border-line bg-white p-7 transition-shadow hover:shadow-lg hover:shadow-black/5"
              >
                <div className="mb-5 grid h-11 w-11 place-items-center rounded-xl bg-brand/10 text-lg font-bold text-brand">
                  {String(i + 1).padStart(2, "0")}
                </div>
                {b.title && <h3 className="text-lg font-semibold text-ink">{b.title}</h3>}
                {b.body && <p className="mt-2.5 text-sm leading-relaxed text-muted">{b.body}</p>}
              </div>
            ))}
          </div>
        )}
      </Container>
    </section>
  );
}

// ── feature_grid: capability cards (optional supporting image) ─────────────
// Balanced column count for a card grid so an odd card never floats alone.
function gridCols(n: number): string {
  if (n <= 1) return "";
  if (n === 2) return "sm:grid-cols-2";
  if (n === 4) return "sm:grid-cols-2 lg:grid-cols-4";
  return "sm:grid-cols-2 lg:grid-cols-3";
}

export function FeatureGrid({ section }: { section: Section }) {
  const bullets = section.fields?.bullets ?? [];
  const hasImage = Boolean(section.imageUrl);
  if (bullets.length === 0 && !hasImage) return <CompactHeading section={section} eyebrow="Inside the system" />;
  return (
    <section className="bg-soft py-20 sm:py-24">
      <Container>
        <Heading eyebrow="Inside the system" heading={section.heading} subheading={section.subheading} />
        <div className={`mt-14 grid items-start gap-10 ${hasImage ? "lg:grid-cols-[1fr_0.9fr]" : ""}`}>
          {bullets.length > 0 && (
            <div className={`grid gap-5 ${hasImage ? "sm:grid-cols-2" : gridCols(bullets.length)}`}>
              {bullets.map((b, i) => (
                <div key={i} className="rounded-2xl border border-line bg-white p-6">
                  <div className="mb-4 grid h-10 w-10 place-items-center rounded-lg bg-ink text-white">
                    <CheckIcon />
                  </div>
                  {b.title && <h3 className="text-base font-semibold text-ink">{b.title}</h3>}
                  {b.body && <p className="mt-2 text-sm leading-relaxed text-muted">{b.body}</p>}
                </div>
              ))}
            </div>
          )}
          {hasImage && (
            <div className="overflow-hidden rounded-2xl border border-line bg-white shadow-sm">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={section.imageUrl!} alt={section.heading ?? ""} className="h-full w-full object-contain" />
            </div>
          )}
        </div>
      </Container>
    </section>
  );
}

// ── rich_text: narrative prose (optional supporting image split) ───────────
export function RichText({ section }: { section: Section }) {
  const paras = paragraphs(section.body);
  const hasImage = Boolean(section.imageUrl);
  return (
    <section className="py-20 sm:py-24">
      <Container>
        <div className={hasImage ? "grid items-center gap-12 lg:grid-cols-2" : "mx-auto max-w-3xl"}>
          <div>
            <Heading heading={section.heading} subheading={section.subheading} center={false} />
            <div className="mt-6 space-y-4">
              {paras.map((p, i) => (
                <p key={i} className="text-base leading-relaxed text-muted">
                  {p}
                </p>
              ))}
            </div>
          </div>
          {hasImage && (
            <div className="overflow-hidden rounded-2xl border border-line shadow-sm">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={section.imageUrl!} alt={section.heading ?? ""} className="h-full w-full object-cover" />
            </div>
          )}
        </div>
      </Container>
    </section>
  );
}

// ── social_proof: stat band + optional supporting copy ─────────────────────
export function SocialProof({ section }: { section: Section }) {
  const stats = section.fields?.stats ?? [];
  if (stats.length === 0) return <CompactHeading section={section} />;
  return (
    <section className="py-20 sm:py-24">
      <Container>
        <Heading heading={section.heading} subheading={section.subheading} />
        {stats.length > 0 && (
          <div className={`mt-14 grid gap-6 ${gridCols(stats.length)}`}>
            {stats.map((s, i) => (
              <div key={i} className="rounded-2xl border border-line bg-white p-8 text-center">
                <div className="text-4xl font-extrabold text-brand">{s.value}</div>
                <div className="mt-2 text-sm font-medium text-muted">{s.label}</div>
              </div>
            ))}
          </div>
        )}
      </Container>
    </section>
  );
}

// ── testimonial: quote cards ───────────────────────────────────────────────
export function Testimonial({ section }: { section: Section }) {
  const items = (section.fields?.items ?? []).filter((it) => it.quote);
  if (items.length === 0 && !section.heading) return null;
  return (
    <section className="bg-soft py-20 sm:py-24">
      <Container>
        {section.heading && <Heading heading={section.heading} subheading={section.subheading} />}
        <div className={`mt-12 grid gap-6 ${items.length > 1 ? "md:grid-cols-2" : "mx-auto max-w-3xl"}`}>
          {items.map((it, i) => (
            <figure key={i} className="rounded-2xl border border-line bg-white p-8">
              <div className="mb-4 text-5xl leading-none text-brand/30">&ldquo;</div>
              <blockquote className="text-lg leading-relaxed text-ink">{it.quote}</blockquote>
              <figcaption className="mt-6 flex items-center gap-3">
                <div className="grid h-11 w-11 place-items-center rounded-full bg-ink text-sm font-bold text-white">
                  {(it.author ?? "?").slice(0, 1)}
                </div>
                <div>
                  {it.author && <div className="text-sm font-semibold text-ink">{it.author}</div>}
                  {(it.role || it.company) && (
                    <div className="text-sm text-muted">
                      {[it.role, it.company].filter(Boolean).join(" · ")}
                    </div>
                  )}
                </div>
              </figcaption>
            </figure>
          ))}
        </div>
      </Container>
    </section>
  );
}

// ── cta: closing dark band ─────────────────────────────────────────────────
export function Cta({ section }: { section: Section }) {
  const f = section.fields ?? {};
  return (
    <section className="py-10 sm:py-16">
      <Container>
        <div className="brand-ground relative overflow-hidden rounded-3xl px-8 py-16 text-center sm:px-12 sm:py-20">
          <div className="brand-arc" style={{ width: 360, height: 360, top: -140, right: -80 }} aria-hidden />
          <div className="relative mx-auto max-w-2xl">
            {section.heading && <h2 className="text-3xl font-bold text-white sm:text-4xl">{section.heading}</h2>}
            {section.subheading && <p className="mt-4 text-lg text-white/70">{section.subheading}</p>}
            <CtaRow primary={f.primary} secondary={f.secondary} onDark className="mt-9 justify-center" />
          </div>
        </div>
      </Container>
    </section>
  );
}

function CheckIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
      <path d="M20 6L9 17l-5-5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}
