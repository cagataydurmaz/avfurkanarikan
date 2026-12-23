import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import Image from "next/image";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import FloatingButtons from "@/components/FloatingButtons";
import ArticleToc from "@/components/ArticleToc";
import TrackedLink from "@/components/TrackedLink";
import LawyerByline from "@/components/LawyerByline";
import MevzuatKaynak from "@/components/MevzuatKaynak";
import ReadingProgress from "@/components/ReadingProgress";
import RevealOnScroll from "@/components/RevealOnScroll";
import { withHeadingIds } from "@/lib/articleToc";
import { enPosts, getEnPost, enPostPath, EN_ARTICLES_BASE } from "@/lib/posts-en";
import { enPostInstitutions } from "@/lib/posts-en/institutions";
import { enAreaPath } from "@/lib/i18n/routes";
import { EN_AREA_TITLES } from "@/lib/i18n/enSeo";
import { areaTranslation } from "@/lib/i18n/practiceAreasI18n";
import { waHref } from "@/lib/i18n/whatsapp";

const BASE = "https://furkanarikan.av.tr";
const WRAP = "max-w-3xl lg:max-w-6xl mx-auto px-5 md:px-8";
const GRID = "lg:grid lg:grid-cols-[minmax(0,1fr)_16.5rem] lg:gap-14";

interface Props {
  params: Promise<{ slug: string }>;
}

export const dynamicParams = false;

export async function generateStaticParams() {
  return enPosts.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const post = getEnPost(slug);
  if (!post) return {};
  const path = enPostPath(post.slug);
  return {
    title: { absolute: post.metaTitle },
    description: post.description,
    authors: [{ name: "Av. Furkan Arıkan" }],
    alternates: { canonical: path },
    openGraph: {
      title: post.title,
      description: post.description,
      type: "article",
      publishedTime: post.date,
      authors: ["Av. Furkan Arıkan"],
      locale: "en_US",
      siteName: "Av. Furkan Arıkan Law Office",
      url: path,
      images: ["/opengraph-image"],
    },
    twitter: {
      card: "summary_large_image",
      title: post.title,
      description: post.description,
      images: ["/opengraph-image"],
    },
  };
}

export default async function EnArticlePage({ params }: Props) {
  const { slug } = await params;
  const post = getEnPost(slug);
  if (!post) notFound();

  const path = enPostPath(post.slug);
  const { html: contentHtml, toc } = withHeadingIds(post.content);
  const areaHref = enAreaPath(post.area);
  const areaTitle = areaTranslation("en", post.area)?.title ?? EN_AREA_TITLES[post.area];
  const related = enPosts.filter((p) => p.slug !== post.slug).slice(0, 4);

  const jsonLd: object[] = [
    {
      "@context": "https://schema.org",
      "@type": "Article",
      headline: post.title,
      description: post.description,
      datePublished: post.date,
      dateModified: post.date,
      image: `${BASE}/opengraph-image`,
      inLanguage: "en",
      mainEntityOfPage: `${BASE}${path}`,
      author: { "@id": `${BASE}/#person` },
      publisher: {
        "@type": "Organization",
        "@id": `${BASE}/#legalservice`,
        name: "Av. Furkan Arıkan Law Office",
        url: `${BASE}/en`,
      },
      url: `${BASE}${path}`,
    },
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: `${BASE}/en` },
        { "@type": "ListItem", position: 2, name: "Articles", item: `${BASE}${EN_ARTICLES_BASE}` },
        { "@type": "ListItem", position: 3, name: post.title, item: `${BASE}${path}` },
      ],
    },
    {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      mainEntity: post.faq.map((f) => ({
        "@type": "Question",
        name: f.question,
        acceptedAnswer: { "@type": "Answer", text: f.answer },
      })),
    },
  ];

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <Navbar />
      <ReadingProgress targetId="article-body" />
      <RevealOnScroll />

      <div className="pt-28 pb-12" style={{ backgroundColor: "#14342B" }}>
        <div className={`${WRAP} ${GRID}`}>
          <div className="min-w-0">
            <nav className="flex items-center gap-2 mb-6 text-xs" aria-label="Breadcrumb">
              <Link href="/en" style={{ color: "rgba(197,168,128,0.7)" }}>
                Home
              </Link>
              <span style={{ color: "rgba(197,168,128,0.4)" }}>/</span>
              <Link href={EN_ARTICLES_BASE} style={{ color: "rgba(197,168,128,0.7)" }}>
                Articles
              </Link>
              <span style={{ color: "rgba(197,168,128,0.4)" }}>/</span>
              <span style={{ color: "#C5A880" }} className="truncate max-w-[200px]">
                {post.category}
              </span>
            </nav>

            <span
              className="inline-block text-xs font-semibold tracking-widest uppercase mb-4 px-2.5 py-1 rounded"
              style={{ backgroundColor: "rgba(197,168,128,0.15)", color: "#C5A880" }}
            >
              {post.category}
            </span>

            <h1
              className="text-2xl md:text-3xl lg:text-4xl font-bold mb-4 leading-snug"
              style={{ color: "#F4EDE4", fontFamily: "var(--font-heading), Georgia, serif" }}
            >
              {post.title}
            </h1>

            <div className="flex flex-wrap items-center gap-4 text-xs" style={{ color: "rgba(244,237,228,0.6)" }}>
              <span>Av. Furkan Arıkan</span>
              <span>{post.dateFormatted}</span>
              <span>{post.readingTime} min read</span>
            </div>
          </div>
        </div>
      </div>

      <main className="py-12 md:py-16" style={{ backgroundColor: "#F4EDE4" }}>
        <div className={`${WRAP} ${GRID}`}>
          <div className="min-w-0">
            <div
              className="mb-8 p-4 rounded border text-sm"
              style={{ borderColor: "#C5A880", backgroundColor: "rgba(197,168,128,0.07)", color: "#3D5A50" }}
            >
              This article is for general information only and is not legal advice. Laws, fees and administrative
              practice in Turkey change; please seek advice on your own situation before acting.
            </div>

            <LawyerByline tone="light" label="Written by" className="mb-5" en />

            <section
              className="mb-8 p-5 rounded-lg border-l-4"
              style={{ borderColor: "#14342B", backgroundColor: "#fff" }}
              aria-label="Short answer"
            >
              <p className="text-xs font-semibold uppercase tracking-wide mb-2" style={{ color: "#C5A880" }}>
                Short answer
              </p>
              <p className="text-base leading-relaxed" style={{ color: "#14342B" }}>
                {post.summary}
              </p>
            </section>

            <article id="article-body" className="prose-law" dangerouslySetInnerHTML={{ __html: contentHtml }} />

            {/* FAQ */}
            <section data-reveal className="mt-12" aria-labelledby="faq-heading">
              <h2
                id="faq-heading"
                className="text-2xl font-bold mb-6"
                style={{ color: "#14342B", fontFamily: "var(--font-heading), Georgia, serif" }}
              >
                Frequently asked questions
              </h2>
              <div className="space-y-4">
                {post.faq.map((f) => (
                  <div key={f.question} className="p-5 rounded-lg border" style={{ borderColor: "#EBE0D4", backgroundColor: "#fff" }}>
                    <h3 className="font-semibold mb-2" style={{ color: "#14342B" }}>
                      {f.question}
                    </h3>
                    <p className="text-sm leading-relaxed" style={{ color: "#3D5A50" }}>
                      {f.answer}
                    </p>
                  </div>
                ))}
              </div>
            </section>

            <MevzuatKaynak
              lang="en"
              enText
              text={[post.summary, post.content, ...post.faq.map((f) => f.answer)].join(" ")}
              institutions={enPostInstitutions[post.slug]}
            />

            {/* Author card */}
            <div
              data-reveal
              className="mt-12 p-6 rounded-lg border flex gap-4 items-start"
              style={{ borderColor: "#EBE0D4", backgroundColor: "#fff" }}
            >
              <div className="relative w-14 h-14 rounded-full overflow-hidden flex-shrink-0" style={{ border: "2px solid #C5A880" }}>
                <Image src="/furkan-arikan-cuppe.jpg" alt="Av. Furkan Arıkan" fill sizes="56px" className="object-cover object-center" />
              </div>
              <div>
                <p className="font-semibold mb-0.5" style={{ color: "#14342B", fontFamily: "var(--font-heading), Georgia, serif" }}>
                  Av. Furkan Arıkan
                </p>
                <p className="text-xs mb-2" style={{ color: "#C5A880" }}>
                  Istanbul Bar Association · Reg. No. 72621 | MEF University Faculty of Law (2019)
                </p>
                <p className="text-sm" style={{ color: "#3D5A50" }}>
                  Written by{" "}
                  <Link href="/en/about" className="font-medium underline" style={{ color: "#14342B" }}>
                    Av. Furkan Arıkan
                  </Link>
                  . To discuss your matter in English, see the{" "}
                  <Link href="/en#iletisim" className="font-medium underline" style={{ color: "#14342B" }}>
                    contact section
                  </Link>
                  .
                </p>
              </div>
            </div>

            <div data-reveal className="mt-10 pt-8" style={{ borderTop: "1px solid #EBE0D4" }}>
              {areaHref && areaTitle && (
                <p className="text-sm mb-6" style={{ color: "#3D5A50" }}>
                  This topic falls under{" "}
                  <Link href={areaHref} className="font-medium underline" style={{ color: "#14342B" }}>
                    {areaTitle}
                  </Link>
                  .
                </p>
              )}
              <p className="text-xs font-semibold uppercase tracking-wide mb-3" style={{ color: "#C5A880" }}>
                More guides for foreigners
              </p>
              <ul className="space-y-2">
                {related.map((p) => (
                  <li key={p.slug}>
                    <Link href={enPostPath(p.slug)} className="text-sm font-medium underline" style={{ color: "#14342B" }}>
                      {p.title}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-8">
              <Link href={EN_ARTICLES_BASE} className="inline-flex items-center gap-2 text-sm font-medium" style={{ color: "#14342B" }}>
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M19 12H5M12 19l-7-7 7-7" />
                </svg>
                All articles
              </Link>
            </div>
          </div>

          <aside className="hidden lg:block" aria-label="Article sidebar">
            <div className="article-sidebar sticky top-28 space-y-6">
              {toc.length >= 2 && <ArticleToc items={toc} label="In this article" />}

              <div className="rounded-lg p-5" style={{ backgroundColor: "#14342B" }}>
                <p className="font-semibold" style={{ color: "#F4EDE4", fontFamily: "var(--font-heading), Georgia, serif", fontSize: "1.15rem" }}>
                  Av. Furkan Arıkan
                </p>
                <p className="text-xs mt-0.5 mb-4" style={{ color: "rgba(197,168,128,0.85)" }}>
                  Istanbul Bar · Reg. No. 72621
                </p>
                <div className="space-y-2">
                  <TrackedLink channel="phone" label="article-sidebar-en" href="tel:+905354874099" className="sidebar-contact-link">
                    <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                      <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6A19.79 19.79 0 0 1 2.12 4.18 2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.13.96.36 1.9.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.91.34 1.85.57 2.81.7A2 2 0 0 1 22 16.92z" />
                    </svg>
                    +90 535 487 40 99
                  </TrackedLink>
                  <TrackedLink
                    channel="whatsapp"
                    label="article-sidebar-en"
                    href={waHref("en")}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="sidebar-contact-link"
                  >
                    <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                      <path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z" />
                    </svg>
                    WhatsApp
                  </TrackedLink>
                </div>
              </div>
            </div>
          </aside>
        </div>
      </main>

      <Footer />
      <FloatingButtons />
    </>
  );
}
