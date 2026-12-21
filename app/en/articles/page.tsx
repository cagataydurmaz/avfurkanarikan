import type { Metadata } from "next";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import FloatingButtons from "@/components/FloatingButtons";
import LawyerByline from "@/components/LawyerByline";
import { enPosts, enPostPath, EN_ARTICLES_BASE } from "@/lib/posts-en";

const BASE = "https://furkanarikan.av.tr";
const TITLE = "Turkish Law Guides for Foreigners | Av. Furkan Arıkan";
const DESCRIPTION =
  "English guides on Turkish law for foreigners: citizenship by investment, buying property, residence and work permits, deportation and divorce in Turkey.";

export const metadata: Metadata = {
  title: { absolute: TITLE },
  description: DESCRIPTION,
  alternates: { canonical: EN_ARTICLES_BASE },
  openGraph: {
    title: TITLE,
    description: DESCRIPTION,
    type: "website",
    locale: "en_US",
    siteName: "Av. Furkan Arıkan Law Office",
    url: EN_ARTICLES_BASE,
    images: ["/opengraph-image"],
  },
};

const jsonLd = [
  {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: `${BASE}/en` },
      { "@type": "ListItem", position: 2, name: "Articles", item: `${BASE}${EN_ARTICLES_BASE}` },
    ],
  },
  {
    "@context": "https://schema.org",
    "@type": "ItemList",
    itemListElement: enPosts.map((p, i) => ({
      "@type": "ListItem",
      position: i + 1,
      url: `${BASE}${enPostPath(p.slug)}`,
      name: p.title,
    })),
  },
];

export default function EnArticlesPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <Navbar />

      <div className="pt-28 pb-16" style={{ backgroundColor: "#14342B" }}>
        <div className="max-w-6xl mx-auto px-5 md:px-8">
          <div className="flex items-center gap-3 mb-3">
            <div className="h-px w-10" style={{ backgroundColor: "#C5A880" }} aria-hidden="true" />
            <span className="text-xs tracking-widest uppercase font-semibold" style={{ color: "#C5A880" }}>
              Legal Guides
            </span>
          </div>
          <h1
            className="text-3xl md:text-5xl font-bold mb-4"
            style={{ color: "#F4EDE4", fontFamily: "var(--font-heading), Georgia, serif" }}
          >
            Turkish Law for Foreigners
          </h1>
          <p className="text-sm max-w-xl leading-relaxed" style={{ color: "rgba(244,237,228,0.65)" }}>
            Practical guides in English on the legal questions foreigners most often face in Turkey. They are for
            general information only and are not legal advice; for your own situation, please consult a lawyer.
          </p>
          <LawyerByline className="mt-6" en />
        </div>
      </div>

      <main className="py-16 md:py-20 min-h-screen" style={{ backgroundColor: "#F4EDE4" }}>
        <div className="max-w-6xl mx-auto px-5 md:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {enPosts.map((post) => (
              <Link
                key={post.slug}
                href={enPostPath(post.slug)}
                className="group flex flex-col rounded-xl p-6 border transition-all duration-300 hover:-translate-y-1 hover:shadow-lg"
                style={{ borderColor: "#EBE0D4", backgroundColor: "#fff" }}
              >
                <div className="flex items-center justify-between gap-3 mb-4">
                  <span
                    className="text-[11px] font-semibold tracking-wide uppercase px-3 py-1 rounded-full whitespace-nowrap"
                    style={{ color: "#7f5c2c", backgroundColor: "rgba(197,168,128,0.16)" }}
                  >
                    {post.category}
                  </span>
                  <span className="text-xs whitespace-nowrap" style={{ color: "#8A9A93" }}>
                    {post.readingTime} min read
                  </span>
                </div>
                <h2
                  className="text-lg font-bold mb-3 leading-snug"
                  style={{ color: "#14342B", fontFamily: "var(--font-heading), Georgia, serif" }}
                >
                  {post.title}
                </h2>
                <p className="text-sm line-clamp-3 mb-5 flex-1" style={{ color: "#3D5A50" }}>
                  {post.description}
                </p>
                <span className="text-xs font-semibold flex items-center gap-1.5" style={{ color: "#C5A880" }}>
                  Read more
                  <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <path d="M5 12h14M12 5l7 7-7 7" />
                  </svg>
                </span>
              </Link>
            ))}
          </div>
        </div>
      </main>

      <Footer />
      <FloatingButtons />
    </>
  );
}
