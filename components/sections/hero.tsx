import type { Section } from "@/lib/content";
import { Container, CtaRow, paragraphs } from "@/components/ui";

export function Hero({ section, isHome }: { section: Section; isHome?: boolean }) {
  const f = section.fields ?? {};
  const body = paragraphs(section.body)[0];
  const hasImage = Boolean(section.imageUrl);

  return (
    <section className="brand-ground relative overflow-hidden">
      {/* geometric arc decorations (style fragment) */}
      <div className="brand-arc" style={{ width: 520, height: 520, top: -180, right: -140 }} aria-hidden />
      <div className="brand-arc" style={{ width: 760, height: 760, top: -320, right: -260 }} aria-hidden />

      <Container className="relative py-24 sm:py-28 lg:py-32">
        <div
          className={
            hasImage
              ? "grid items-center gap-12 lg:grid-cols-2"
              : "mx-auto max-w-3xl text-center"
          }
        >
          <div className={hasImage ? "" : "fade-up"}>
            {section.subheading && (
              <p
                className={`mb-6 inline-block rounded-full border border-amber/30 bg-amber/10 px-4 py-2 text-sm font-medium leading-relaxed text-amber ${
                  hasImage ? "" : "max-w-2xl"
                }`}
              >
                {section.subheading}
              </p>
            )}
            <h1
              className={`font-extrabold text-white ${
                isHome ? "text-4xl sm:text-5xl lg:text-6xl" : "text-4xl sm:text-5xl"
              }`}
            >
              {section.heading}
            </h1>
            {body && (
              <p
                className={`mt-6 text-lg leading-relaxed text-white/70 ${
                  hasImage ? "" : "mx-auto max-w-2xl"
                }`}
              >
                {body}
              </p>
            )}
            <CtaRow
              primary={f.primary}
              secondary={f.secondary}
              onDark
              className={hasImage ? "mt-9" : "mt-9 justify-center"}
            />
          </div>

          {hasImage && (
            <div className="relative">
              <div className="overflow-hidden rounded-2xl border border-white/10 shadow-2xl shadow-black/40">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={section.imageUrl!}
                  alt={section.heading ?? ""}
                  className="h-full w-full object-cover"
                  loading="eager"
                />
              </div>
            </div>
          )}
        </div>
      </Container>
    </section>
  );
}
