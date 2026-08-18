import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getPageByParts, allPageParams, pageTitle, pageDescription } from "@/lib/content";
import { PageSections } from "@/components/sections/renderer";

export const dynamicParams = false;

export function generateStaticParams() {
  // Home (empty param) + every deduped content page slug.
  return [{ slug: [] as string[] }, ...allPageParams()];
}

type Params = { slug?: string[] };

export async function generateMetadata({ params }: { params: Promise<Params> }): Promise<Metadata> {
  const { slug } = await params;
  const page = getPageByParts(slug);
  if (!page) return {};
  const title = pageTitle(page);
  const description = pageDescription(page);
  return {
    title,
    description,
    openGraph: { title, description, type: "website" },
  };
}

export default async function ContentPage({ params }: { params: Promise<Params> }) {
  const { slug } = await params;
  const page = getPageByParts(slug);
  if (!page) notFound();
  return <PageSections page={page} />;
}
