import type { Page, Section } from "@/lib/content";
import { Container } from "@/components/ui";
import { Hero } from "./hero";
import { ValueProps, FeatureGrid, RichText, SocialProof, Testimonial, Cta } from "./blocks";
import { Pricing } from "./pricing";
import { Faq } from "./faq";

// Fallback for section kinds with no bespoke renderer (metrics_band,
// comparison, role_router, code_block, trust_security …): render the authored
// copy in a clean, on-brand text block rather than dropping it.
function GenericSection({ section }: { section: Section }) {
  const paras = (section.body ?? "")
    .split(/\n\s*\n/)
    .map((p) => p.trim())
    .filter(Boolean);
  if (!section.heading && !section.subheading && paras.length === 0) return null;
  return (
    <section className="py-16 sm:py-20">
      <Container className="max-w-3xl">
        {section.heading && <h2 className="text-2xl font-bold text-ink sm:text-3xl">{section.heading}</h2>}
        {section.subheading && <p className="mt-3 text-lg text-muted">{section.subheading}</p>}
        <div className="mt-5 space-y-4">
          {paras.map((p, i) => (
            <p key={i} className="text-base leading-relaxed text-muted">
              {p}
            </p>
          ))}
        </div>
      </Container>
    </section>
  );
}

export function SectionRenderer({
  section,
  index,
  isHome,
}: {
  section: Section;
  index: number;
  isHome: boolean;
}) {
  switch (section.kind) {
    case "hero":
      return <Hero section={section} isHome={isHome && index === 0} />;
    case "value_props":
      return <ValueProps section={section} />;
    case "feature_grid":
      return <FeatureGrid section={section} />;
    case "rich_text":
      return <RichText section={section} />;
    case "social_proof":
      return <SocialProof section={section} />;
    case "testimonial":
      return <Testimonial section={section} />;
    case "pricing":
      return <Pricing section={section} />;
    case "faq":
      return <Faq section={section} />;
    case "cta":
      return <Cta section={section} />;
    default:
      return <GenericSection section={section} />;
  }
}

export function PageSections({ page }: { page: Page }) {
  const isHome = page.slug === "/" || page.slug === "home";
  return (
    <>
      {page.sections.map((s, i) => (
        <SectionRenderer key={`${s.kind}-${i}`} section={s} index={i} isHome={isHome} />
      ))}
    </>
  );
}
