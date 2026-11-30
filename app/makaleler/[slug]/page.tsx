import type { Metadata } from "next";
import { findMevzuat } from "@/lib/mevzuat";
import { postEnrichment, TOOL_LABELS, formatTrDate } from "@/lib/postEnrichment";
import { notFound } from "next/navigation";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import FloatingButtons from "@/components/FloatingButtons";
import { posts, getPostBySlug } from "@/lib/posts";
import { practiceAreas } from "@/lib/practiceAreas";
import { postMetaTitles } from "@/lib/postMetaTitles";
import { postMetaDescriptions } from "@/lib/postMetaDescriptions";
import { TARGET_DISTRICTS } from "@/lib/pseo/deep";
import { ADLIYE_DISTRICTS } from "@/lib/calculators/adliyeBulucu";
import { withHeadingIds } from "@/lib/articleToc";
import ArticleToc from "@/components/ArticleToc";
import TrackedLink from "@/components/TrackedLink";
import LawyerByline from "@/components/LawyerByline";
import ReadingProgress from "@/components/ReadingProgress";
import RevealOnScroll from "@/components/RevealOnScroll";
import Image from "next/image";

// Masaüstünde makale sütunu + sağda sabit yan sütun; dar ekranlarda tek sütun.
const WRAP = "max-w-3xl lg:max-w-6xl mx-auto px-5 md:px-8";
const GRID = "lg:grid lg:grid-cols-[minmax(0,1fr)_16.5rem] lg:gap-14";

// Makale konusu → pSEO hizmet adresi eki
const CATEGORY_SERVICE: Record<string, string> = {
  "Aile Hukuku": "bosanma-avukati",
  "Borçlar Hukuku": "borclar-hukuku-avukati",
  "Ceza Hukuku": "ceza-avukati",
  "Gayrimenkul Hukuku": "gayrimenkul-avukati",
  "Miras Hukuku": "miras-avukati",
  "Vergi Hukuku": "vergi-avukati",
  "İdare Hukuku": "idare-avukati",
  "İş Hukuku": "is-hukuku-avukati",
  "Ticaret Hukuku": "borclar-hukuku-avukati",
};
function serviceSuffix(slug: string, category: string): string | undefined {
  if (/kira|tahliye/.test(slug)) return "kira-tahliye-avukati";
  return CATEGORY_SERVICE[category];
}

interface Props {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return posts.map((post) => ({ slug: post.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const post = getPostBySlug(slug);
  if (!post) return {};

  const metaTitle = postMetaTitles[post.slug];

  return {
    title: metaTitle ? { absolute: metaTitle } : post.title,
    description: postMetaDescriptions[post.slug] ?? post.excerpt,
    authors: [{ name: "Av. Furkan Arıkan" }],
    alternates: {
      canonical: `/makaleler/${post.slug}`,
    },
    openGraph: {
      title: post.title,
      description: postMetaDescriptions[post.slug] ?? post.excerpt,
      type: "article",
      publishedTime: post.date,
      modifiedTime: postEnrichment[post.slug]?.updated ?? post.date,
      authors: ["Av. Furkan Arıkan"],
      locale: "tr_TR",
      siteName: "Av. Furkan Arıkan Hukuk Bürosu",
      url: `/makaleler/${post.slug}`,
    },
  };
}

export default async function MakalePage({ params }: Props) {
  const { slug } = await params;
  const post = getPostBySlug(slug);

  if (!post) notFound();

  const relatedPracticeArea = practiceAreas.find((area) => area.title === post.category);
  const relatedPosts = posts
    .filter((p) => p.category === post.category && p.slug !== post.slug)
    .slice(0, 3);
  const { html: contentHtml, toc } = withHeadingIds(post.content);
  const tools = (postEnrichment[post.slug]?.tools ?? []).filter((t) => TOOL_LABELS[t]);

  const jsonLd: object[] = [
    {
      "@context": "https://schema.org",
      "@type": "Article",
      headline: post.title,
      description: postMetaDescriptions[post.slug] ?? post.excerpt,
      datePublished: post.date,
      dateModified: postEnrichment[post.slug]?.updated ?? post.date,
      image: "https://furkanarikan.av.tr/opengraph-image",
      inLanguage: "tr-TR",
      mainEntityOfPage: `https://furkanarikan.av.tr/makaleler/${post.slug}`,
      author: { "@id": "https://furkanarikan.av.tr/#person" },
      publisher: {
        "@type": "Organization",
        "@id": "https://furkanarikan.av.tr/#legalservice",
        name: "Av. Furkan Arıkan Hukuk Bürosu",
        url: "https://furkanarikan.av.tr",
      },
      url: `https://furkanarikan.av.tr/makaleler/${post.slug}`,
    },
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        {
          "@type": "ListItem",
          position: 1,
          name: "Ana Sayfa",
          item: "https://furkanarikan.av.tr",
        },
        {
          "@type": "ListItem",
          position: 2,
          name: "Makaleler",
          item: "https://furkanarikan.av.tr/makaleler",
        },
        {
          "@type": "ListItem",
          position: 3,
          name: post.title,
          item: `https://furkanarikan.av.tr/makaleler/${post.slug}`,
        },
      ],
    },
  ];

  if (post.faq && post.faq.length > 0) {
    jsonLd.push({
      "@context": "https://schema.org",
      "@type": "FAQPage",
      mainEntity: post.faq.map((f) => ({
        "@type": "Question",
        name: f.question,
        acceptedAnswer: { "@type": "Answer", text: f.answer },
      })),
    });
  }

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <Navbar />
      <ReadingProgress targetId="makale-govdesi" />
      <RevealOnScroll />

      {/* Article header */}
      <div className="pt-28 pb-12" style={{ backgroundColor: "#14342B" }}>
        <div className={`${WRAP} ${GRID}`}>
         <div className="min-w-0">
          {/* Breadcrumb */}
          <nav className="flex items-center gap-2 mb-6 text-xs" aria-label="Konum">
            <Link
              href="/"
              className="transition-colors"
              style={{ color: "rgba(197,168,128,0.7)" }}
            >
              Ana Sayfa
            </Link>
            <span style={{ color: "rgba(197,168,128,0.4)" }}>/</span>
            <Link
              href="/makaleler"
              className="transition-colors"
              style={{ color: "rgba(197,168,128,0.7)" }}
            >
              Makaleler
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
            style={{
              color: "#F4EDE4",
              fontFamily: "var(--font-heading), Georgia, serif",
            }}
          >
            {post.title}
          </h1>

          {/* Meta */}
          <div className="flex flex-wrap items-center gap-4 text-xs" style={{ color: "rgba(244,237,228,0.6)" }}>
            <span className="flex items-center gap-1.5">
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" />
                <circle cx="12" cy="7" r="4" />
              </svg>
              Av. Furkan Arıkan
            </span>
            <span className="flex items-center gap-1.5">
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <rect width="18" height="18" x="3" y="4" rx="2" ry="2" />
                <line x1="16" x2="16" y1="2" y2="6" />
                <line x1="8" x2="8" y1="2" y2="6" />
                <line x1="3" x2="21" y1="10" y2="10" />
              </svg>
              {post.dateFormatted}
              {postEnrichment[post.slug]?.updated && (
                <> · Son güncelleme: {formatTrDate(postEnrichment[post.slug]!.updated!)}</>
              )}
            </span>
            <span className="flex items-center gap-1.5">
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <circle cx="12" cy="12" r="10" />
                <polyline points="12 6 12 12 16 14" />
              </svg>
              {post.readingTime} dk okuma
            </span>
          </div>
         </div>
        </div>
      </div>

      {/* Article body */}
      <main className="py-12 md:py-16" style={{ backgroundColor: "#F4EDE4" }}>
        <div className={`${WRAP} ${GRID}`}>
         <div className="min-w-0">
          {/* Disclaimer */}
          <div
            className="mb-8 p-4 rounded border text-sm"
            style={{
              borderColor: "#C5A880",
              backgroundColor: "rgba(197,168,128,0.07)",
              color: "#3D5A50",
            }}
          >
            Bu makale genel bilgilendirme amaçlıdır ve hukuki danışmanlık niteliği taşımaz.
            Kendi durumunuza özgü hukuki destek için lütfen bir avukata başvurun.
          </div>

          {/* Yazar: mini fotoğraf + baro sicili */}
          <LawyerByline tone="light" label="Yazan" className="mb-5" />

          {/* Kısa cevap (AEO) */}
          {postEnrichment[post.slug]?.summary && (
            <section
              className="mb-8 p-5 rounded-lg border-l-4"
              style={{ borderColor: "#14342B", backgroundColor: "#fff" }}
              aria-label="Kısa cevap"
            >
              <p className="text-xs font-semibold uppercase tracking-wide mb-2" style={{ color: "#C5A880" }}>
                Kısa cevap
              </p>
              <p className="text-base leading-relaxed" style={{ color: "#14342B" }}>
                {postEnrichment[post.slug]!.summary}
              </p>
            </section>
          )}

          {/* Content */}
          <article
            id="makale-govdesi"
            className="prose-law"
            dangerouslySetInnerHTML={{ __html: contentHtml }}
          />

          {/* İlgili hesaplama araçları */}
          {tools.length > 0 && (
            <aside data-reveal className="mt-10 p-5 rounded border text-sm" style={{ borderColor: "#EBE0D4", backgroundColor: "#fff", color: "#3D5A50" }}>
              <p className="font-semibold mb-2" style={{ color: "#14342B" }}>İlgili hesaplama araçları</p>
              <ul className="space-y-1">
                {tools.map((t) => (
                  <li key={t}>
                    <Link href={`/${t}`} className="underline" style={{ color: "#14342B" }}>
                      {TOOL_LABELS[t]}
                    </Link>
                  </li>
                ))}
              </ul>
            </aside>
          )}

          {/* Dayanak mevzuat (mevzuat.gov.tr) */}
          {(() => {
            const laws = findMevzuat(post.content);
            if (laws.length === 0) return null;
            return (
              <aside
                data-reveal
                className="mt-10 p-5 rounded border text-sm"
                style={{ borderColor: "#EBE0D4", backgroundColor: "#fff", color: "#3D5A50" }}
              >
                <p className="font-semibold mb-2" style={{ color: "#14342B" }}>
                  Dayanak mevzuat
                </p>
                <ul className="space-y-1">
                  {laws.map((l) => (
                    <li key={l.key}>
                      <a
                        href={l.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="underline"
                        style={{ color: "#14342B" }}
                      >
                        {l.name} (Kanun No. {l.number})
                      </a>
                    </li>
                  ))}
                </ul>
                <p className="mt-2 text-xs">Kaynak: mevzuat.gov.tr. Kanun metinleri değişebilir; işlem yapmadan önce güncel hâlini kontrol ediniz.</p>
              </aside>
            );
          })()}

          {/* Author card */}
          <div
            data-reveal
            className="mt-12 p-6 rounded-lg border flex gap-4 items-start"
            style={{ borderColor: "#EBE0D4", backgroundColor: "#fff" }}
          >
            <div
              className="relative w-14 h-14 rounded-full overflow-hidden flex-shrink-0"
              style={{ border: "2px solid #C5A880" }}
            >
              <Image
                src="/furkan-arikan-cuppe.jpg"
                alt="Av. Furkan Arıkan"
                fill
                sizes="56px"
                className="object-cover object-center"
              />
            </div>
            <div>
              <p
                className="font-semibold mb-0.5"
                style={{
                  color: "#14342B",
                  fontFamily: "var(--font-heading), Georgia, serif",
                }}
              >
                Av. Furkan Arıkan
              </p>
              <p className="text-xs mb-2" style={{ color: "#C5A880" }}>
                İstanbul Barosu - Sicil No: 72621 | MEF Üniversitesi Hukuk Fakültesi (2019)
              </p>
              <p className="text-sm" style={{ color: "#3D5A50" }}>
                Bu makale Av. Furkan Arıkan tarafından hazırlanmıştır.
                Hukuki danışmanlık için{" "}
                <Link
                  href="/#iletisim"
                  className="font-medium underline"
                  style={{ color: "#14342B" }}
                >
                  iletişim sayfasını
                </Link>{" "}
                ziyaret edebilirsiniz.
              </p>
            </div>
          </div>

          {/* Related practice area + articles */}
          {(relatedPracticeArea || relatedPosts.length > 0 || serviceSuffix(post.slug, post.category)) && (
            <div data-reveal className="mt-10 pt-8" style={{ borderTop: "1px solid #EBE0D4" }}>
              {relatedPracticeArea && (
                <p className="text-sm mb-4" style={{ color: "#3D5A50" }}>
                  Bu konu{" "}
                  <Link
                    href={`/calisma-alanlari/${relatedPracticeArea.slug}`}
                    className="font-medium underline"
                    style={{ color: "#14342B" }}
                  >
                    {relatedPracticeArea.title}
                  </Link>{" "}
                  çalışma alanı kapsamındadır.
                </p>
              )}
              {serviceSuffix(post.slug, post.category) && (
                <div className="mb-6">
                  <p className="text-xs font-semibold uppercase tracking-wide mb-3" style={{ color: "#C5A880" }}>
                    Bu Konuda İlçe Sayfaları
                  </p>
                  <ul className="flex flex-wrap gap-2">
                    {TARGET_DISTRICTS.map((slug) => {
                      const d = ADLIYE_DISTRICTS.find((x) => x.slug === slug);
                      if (!d) return null;
                      return (
                        <li key={slug}>
                          <Link
                            href={`/${slug}-${serviceSuffix(post.slug, post.category)}`}
                            className="inline-block text-xs px-3 py-1.5 rounded-full border"
                            style={{ color: "#14342B", borderColor: "#D9CBB8" }}
                          >
                            {d.name}
                          </Link>
                        </li>
                      );
                    })}
                  </ul>
                </div>
              )}
              {relatedPosts.length > 0 && (
                <>
                  <p
                    className="text-xs font-semibold uppercase tracking-wide mb-3"
                    style={{ color: "#C5A880" }}
                  >
                    İlgili Makaleler
                  </p>
                  <ul className="space-y-2">
                    {relatedPosts.map((p) => (
                      <li key={p.slug}>
                        <Link
                          href={`/makaleler/${p.slug}`}
                          className="text-sm font-medium underline"
                          style={{ color: "#14342B" }}
                        >
                          {p.title}
                        </Link>
                      </li>
                    ))}
                  </ul>
                </>
              )}
            </div>
          )}

          {/* Back button */}
          <div className="mt-8">
            <Link
              href="/makaleler"
              className="inline-flex items-center gap-2 text-sm font-medium transition-colors"
              style={{ color: "#14342B" }}
            >
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="M19 12H5M12 19l-7-7 7-7" />
              </svg>
              Tüm Makaleler
            </Link>
          </div>
         </div>

          {/* Masaüstü yan sütun: içindekiler, iletişim, ilgili araç/makaleler */}
          <aside className="hidden lg:block" aria-label="Makale yan sütunu">
            <div className="article-sidebar sticky top-28 space-y-6">
              {toc.length >= 2 && <ArticleToc items={toc} />}

              <div className="rounded-lg p-5" style={{ backgroundColor: "#14342B" }}>
                <p className="font-semibold" style={{ color: "#F4EDE4", fontFamily: "var(--font-heading), Georgia, serif", fontSize: "1.15rem" }}>
                  Av. Furkan Arıkan
                </p>
                <p className="text-xs mt-0.5 mb-4" style={{ color: "rgba(197,168,128,0.85)" }}>
                  İstanbul Barosu · Sicil No: 72621
                </p>
                <div className="space-y-2">
                  <TrackedLink
                    channel="phone"
                    label="article-sidebar"
                    href="tel:+905354874099"
                    className="sidebar-contact-link"
                  >
                    <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                      <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6A19.79 19.79 0 0 1 2.12 4.18 2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.13.96.36 1.9.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.91.34 1.85.57 2.81.7A2 2 0 0 1 22 16.92z" />
                    </svg>
                    +90 535 487 40 99
                  </TrackedLink>
                  <TrackedLink
                    channel="whatsapp"
                    label="article-sidebar"
                    href="https://wa.me/905354874099?text=Merhaba%2C%20hukuki%20danışmanlık%20almak%20istiyorum."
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

              {(tools.length > 0 || relatedPosts.length > 0) && (
                <div>
                  <p className="text-xs font-semibold uppercase tracking-wide mb-3" style={{ color: "#C5A880" }}>
                    {tools.length > 0 ? "İlgili hesaplama araçları" : "İlgili makaleler"}
                  </p>
                  <ul className="article-toc">
                    {tools.length > 0
                      ? tools.map((t) => (
                          <li key={t}>
                            <Link href={`/${t}`}>{TOOL_LABELS[t]}</Link>
                          </li>
                        ))
                      : relatedPosts.map((p) => (
                          <li key={p.slug}>
                            <Link href={`/makaleler/${p.slug}`}>{postMetaTitles[p.slug] ?? p.title}</Link>
                          </li>
                        ))}
                  </ul>
                </div>
              )}
            </div>
          </aside>
        </div>
      </main>

      <Footer />
      <FloatingButtons />
    </>
  );
}
