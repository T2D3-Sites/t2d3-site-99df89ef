import type { Section } from "@/lib/content";
import { Container, Eyebrow } from "@/components/ui";

export function Faq({ section }: { section: Section }) {
  // FAQ items live under either `items` or `qa` depending on the source.
  const raw = section.fields?.items ?? section.fields?.qa ?? [];
  const items = raw.filter((it) => it.q && it.a);
  if (items.length === 0) return null;

  return (
    <section className="py-20 sm:py-24">
      <Container className="max-w-3xl">
        <div className="text-center">
          <Eyebrow>FAQ</Eyebrow>
          {section.heading && <h2 className="mt-3 text-3xl font-bold text-ink sm:text-4xl">{section.heading}</h2>}
          {section.subheading && <p className="mt-4 text-lg text-muted">{section.subheading}</p>}
        </div>

        <div className="mt-12 divide-y divide-line rounded-2xl border border-line bg-white">
          {items.map((it, i) => (
            <details key={i} className="group px-6 py-5 [&_summary]:list-none">
              <summary className="flex cursor-pointer items-center justify-between gap-4 text-base font-semibold text-ink">
                {it.q}
                <span className="grid h-6 w-6 shrink-0 place-items-center rounded-full bg-soft text-muted transition-transform group-open:rotate-45">
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                    <path d="M12 5v14M5 12h14" strokeLinecap="round" />
                  </svg>
                </span>
              </summary>
              <p className="mt-3 text-sm leading-relaxed text-muted">{it.a}</p>
            </details>
          ))}
        </div>
      </Container>
    </section>
  );
}
