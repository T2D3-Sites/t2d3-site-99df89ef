import type { Section } from "@/lib/content";
import { Container, Eyebrow, Button } from "@/components/ui";

export function Pricing({ section }: { section: Section }) {
  const tiers = section.fields?.tiers ?? [];
  return (
    <section className="py-20 sm:py-24">
      <Container>
        {(section.heading || section.subheading) && (
          <div className="mx-auto max-w-2xl text-center">
            <Eyebrow>Pricing</Eyebrow>
            {section.heading && <h2 className="mt-3 text-3xl font-bold text-ink sm:text-4xl">{section.heading}</h2>}
            {section.subheading && <p className="mt-4 text-lg text-muted">{section.subheading}</p>}
          </div>
        )}

        <div className="mt-14 grid gap-6 lg:grid-cols-3">
          {tiers.map((t, i) => {
            const featured = Boolean(t.highlighted);
            return (
              <div
                key={i}
                className={`relative flex flex-col rounded-2xl border p-8 ${
                  featured
                    ? "border-brand bg-ink text-white shadow-xl shadow-black/10"
                    : "border-line bg-white text-ink"
                }`}
              >
                {featured && (
                  <span className="absolute -top-3 left-8 rounded-full bg-brand px-3 py-1 text-xs font-semibold text-white">
                    Most popular
                  </span>
                )}
                <h3 className={`text-lg font-semibold ${featured ? "text-white" : "text-ink"}`}>{t.name}</h3>
                <div className="mt-4 flex items-baseline gap-1">
                  <span className="text-4xl font-extrabold">{t.price}</span>
                  {t.period && (
                    <span className={`text-sm ${featured ? "text-white/60" : "text-muted"}`}>/{t.period}</span>
                  )}
                </div>
                {t.description && (
                  <p className={`mt-3 text-sm leading-relaxed ${featured ? "text-white/70" : "text-muted"}`}>
                    {t.description}
                  </p>
                )}
                {t.features && t.features.length > 0 && (
                  <ul className="mt-6 space-y-3">
                    {t.features.map((feat, fi) => (
                      <li key={fi} className="flex items-start gap-2.5 text-sm">
                        <svg
                          width="18"
                          height="18"
                          viewBox="0 0 24 24"
                          fill="none"
                          stroke={featured ? "#faea61" : "#e83b2a"}
                          strokeWidth="2.5"
                          className="mt-0.5 shrink-0"
                        >
                          <path d="M20 6L9 17l-5-5" strokeLinecap="round" strokeLinejoin="round" />
                        </svg>
                        <span className={featured ? "text-white/85" : "text-ink/80"}>{feat}</span>
                      </li>
                    ))}
                  </ul>
                )}
                <div className="mt-auto pt-8">
                  <Button
                    href={t.href || "/contact"}
                    variant={featured ? "onDark" : "secondary"}
                    className="w-full"
                  >
                    {t.cta || "Get started"}
                  </Button>
                </div>
              </div>
            );
          })}
        </div>
      </Container>
    </section>
  );
}
