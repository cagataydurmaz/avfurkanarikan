import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { pseoTitle } from "@/lib/pseo/pseoTitle";
import { practiceAreas, getPracticeAreaBySlug } from "@/lib/practiceAreas";
import { areaTranslation } from "@/lib/i18n/practiceAreasI18n";
import { EN_AREA_SLUGS, EN_HOME, enAreaPath, hreflangPair, trAreaSlugFromEn } from "@/lib/i18n/routes";
import { EN_AREA_TITLES } from "@/lib/i18n/enSeo";
import PracticeAreaContent from "@/components/pra/PracticeAreaContent";
import { enPostsForArea, enPostPath } from "@/lib/posts-en";

const BASE = "https://furkanarikan.av.tr";

interface Props {
  params: Promise<{ slug: string }>;
}

export const dynamicParams = false;

export async function generateStaticParams() {
  return Object.values(EN_AREA_SLUGS).map((slug) => ({ slug }));
}

function load(enSlug: string) {
  const trSlug = trAreaSlugFromEn(enSlug);
  const area = trSlug ? getPracticeAreaBySlug(trSlug) : undefined;
  const en = area ? areaTranslation("en", area.slug) : undefined;
  if (!area || !en) return null;
  return { area, en, path: enAreaPath(area.slug)! };
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const data = load(slug);
  if (!data) return {};
  const { area, en, path } = data;
  const title = EN_AREA_TITLES[area.slug] ?? en.metaTitle;
  return {
    title: pseoTitle(title),
    description: en.metaDescription,
    alternates: {
      canonical: path,
      languages: hreflangPair(`/calisma-alanlari/${area.slug}`, path),
    },
    openGraph: {
      title,
      description: en.metaDescription,
      type: "website",
      locale: "en_US",
      alternateLocale: ["tr_TR"],
      siteName: "Av. Furkan Arıkan Law Office",
      url: path,
      images: ["/opengraph-image"],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description: en.metaDescription,
      images: ["/opengraph-image"],
    },
  };
}

export default async function EnPracticeAreaPage({ params }: Props) {
  const { slug } = await params;
  const data = load(slug);
  if (!data) notFound();
  const { area, en, path } = data;

  const relatedAreas = practiceAreas.filter((a) => area.relatedSlugs.includes(a.slug));
  const url = `${BASE}${path}`;

  const jsonLd = [
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: `${BASE}${EN_HOME}` },
        { "@type": "ListItem", position: 2, name: "Practice Areas", item: `${BASE}${EN_HOME}#calisma-alanlari` },
        { "@type": "ListItem", position: 3, name: en.title, item: url },
      ],
    },
    {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      inLanguage: "en",
      mainEntity: en.faq.map((f) => ({
        "@type": "Question",
        name: f.question,
        acceptedAnswer: { "@type": "Answer", text: f.answer },
      })),
    },
    {
      "@context": "https://schema.org",
      "@type": "Service",
      "@id": `${url}#service`,
      name: en.title,
      url,
      serviceType: en.title,
      inLanguage: "en",
      provider: { "@id": `${BASE}/#legalservice` },
      areaServed: { "@type": "City", name: "Istanbul" },
    },
  ];

  return (
    <>
      {jsonLd.map((ld, i) => (
        <script
          key={i}
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(ld) }}
        />
      ))}
      <PracticeAreaContent
        area={area}
        relatedAreas={relatedAreas}
        enArticles={enPostsForArea(area.slug).map((p) => ({ href: enPostPath(p.slug), title: p.title }))}
      />
    </>
  );
}
