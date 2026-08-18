"use client";

import Link from "next/link";
import { useState } from "react";
import { brand, getBlogPosts } from "@/lib/content";

const NAV_LINKS = [
  { href: "/product", label: "Product" },
  { href: "/features", label: "Features" },
  { href: "/pricing", label: "Pricing" },
  { href: "/is-this-for-me", label: "Is this for me?" },
  { href: "/about", label: "About" },
];

function Wordmark() {
  const logo = brand.logos?.color || brand.logos?.black;
  if (logo) {
    // eslint-disable-next-line @next/next/no-img-element
    return <img src={logo} alt="T2D3" className="h-7 w-auto" />;
  }
  return (
    <span className="flex items-center gap-2 text-lg font-extrabold tracking-tight text-ink">
      <span className="grid h-7 w-7 place-items-center rounded-md bg-brand text-white">T</span>
      T2D3
    </span>
  );
}

export function SiteNav() {
  const [open, setOpen] = useState(false);
  const hasBlog = getBlogPosts().length > 0;
  const links = hasBlog ? [...NAV_LINKS, { href: "/blog", label: "Blog" }] : NAV_LINKS;

  return (
    <header className="sticky top-0 z-50 border-b border-line/70 bg-white/85 backdrop-blur-md">
      <nav className="mx-auto flex h-16 max-w-6xl items-center justify-between px-5 sm:px-6">
        <Link href="/" className="shrink-0" onClick={() => setOpen(false)}>
          <Wordmark />
        </Link>

        <div className="hidden items-center gap-7 md:flex">
          {links.map((l) => (
            <Link
              key={l.href}
              href={l.href}
              className="text-sm font-medium text-muted transition-colors hover:text-ink"
            >
              {l.label}
            </Link>
          ))}
        </div>

        <div className="hidden items-center gap-3 md:flex">
          <Link href="/contact" className="text-sm font-medium text-muted transition-colors hover:text-ink">
            Contact
          </Link>
          <Link
            href="/pricing"
            className="rounded-full bg-brand px-4 py-2 text-sm font-semibold text-white shadow-sm transition-transform hover:-translate-y-0.5 hover:bg-brand-600"
          >
            Start free
          </Link>
        </div>

        <button
          type="button"
          aria-label="Toggle menu"
          aria-expanded={open}
          onClick={() => setOpen((v) => !v)}
          className="flex h-10 w-10 items-center justify-center rounded-lg text-ink md:hidden"
        >
          <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            {open ? <path d="M6 6l12 12M18 6L6 18" /> : <path d="M4 7h16M4 12h16M4 17h16" />}
          </svg>
        </button>
      </nav>

      {open && (
        <div className="border-t border-line bg-white md:hidden">
          <div className="mx-auto flex max-w-6xl flex-col px-5 py-3">
            {[...links, { href: "/contact", label: "Contact" }].map((l) => (
              <Link
                key={l.href}
                href={l.href}
                onClick={() => setOpen(false)}
                className="rounded-lg px-2 py-3 text-base font-medium text-ink hover:bg-soft"
              >
                {l.label}
              </Link>
            ))}
            <Link
              href="/pricing"
              onClick={() => setOpen(false)}
              className="mt-2 rounded-full bg-brand px-4 py-3 text-center text-base font-semibold text-white"
            >
              Start free
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}
