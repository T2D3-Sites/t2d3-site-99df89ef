import Link from "next/link";
import { siteMeta, brand, getBlogPosts, aiArtifacts } from "@/lib/content";

const COLS: { title: string; links: { href: string; label: string }[] }[] = [
  {
    title: "Product",
    links: [
      { href: "/product", label: "Product" },
      { href: "/features", label: "Features" },
      { href: "/pricing", label: "Pricing" },
    ],
  },
  {
    title: "Who it's for",
    links: [
      { href: "/is-this-for-me", label: "Is this for me?" },
      { href: "/solutions/marketing-mary", label: "For fractional CMOs" },
      { href: "/solutions/cmo-harry", label: "Protect the retainer" },
    ],
  },
  {
    title: "Company",
    links: [
      { href: "/about", label: "About" },
      { href: "/contact", label: "Contact" },
    ],
  },
];

export function SiteFooter() {
  const year = 2026;
  const hasBlog = getBlogPosts().length > 0;
  const logo = brand.logos?.white || brand.logos?.color;
  const cols = hasBlog
    ? COLS.map((c) => (c.title === "Company" ? { ...c, links: [...c.links, { href: "/blog", label: "Blog" }] } : c))
    : COLS;

  return (
    <footer className="brand-ground mt-24 border-t border-white/10">
      <div className="mx-auto max-w-6xl px-5 py-16 sm:px-6">
        <div className="grid gap-10 md:grid-cols-[1.4fr_repeat(3,1fr)]">
          <div>
            <Link href="/" className="inline-flex items-center gap-2">
              {logo ? (
                // eslint-disable-next-line @next/next/no-img-element
                <img src={logo} alt={siteMeta.title} className="h-7 w-auto" />
              ) : (
                <span className="flex items-center gap-2 text-lg font-extrabold text-white">
                  <span className="grid h-7 w-7 place-items-center rounded-md bg-brand text-white">T</span>
                  T2D3
                </span>
              )}
            </Link>
            <p className="mt-4 max-w-xs text-sm leading-relaxed text-white/60">{siteMeta.description}</p>
          </div>

          {cols.map((col) => (
            <div key={col.title}>
              <h4 className="text-xs font-semibold uppercase tracking-wider text-white/50">{col.title}</h4>
              <ul className="mt-4 space-y-2.5">
                {col.links.map((l) => (
                  <li key={l.href + l.label}>
                    <Link href={l.href} className="text-sm text-white/70 transition-colors hover:text-white">
                      {l.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-14 flex flex-col gap-3 border-t border-white/10 pt-7 text-sm text-white/50 sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {year} {siteMeta.title}. All rights reserved.
          </p>
          <p className="text-white/40">Built on the T2D3 methodology.</p>
        </div>

        {aiArtifacts?.visible_ai_label && (
          <p className="mt-4 text-xs text-white/35">{aiArtifacts.visible_ai_label}</p>
        )}
      </div>
    </footer>
  );
}
