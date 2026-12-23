import type { Metadata } from "next";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import FloatingButtons from "@/components/FloatingButtons";
import { posts } from "@/lib/posts";
import LawyerByline from "@/components/LawyerByline";

export const metadata: Metadata = {
  title: "Hukuk Makaleleri",
  description:
    "Ceza, iş, aile ve gayrimenkul hukuku başlıklarında bilgilendirici makaleler. Av. Furkan Arıkan Hukuk Bürosu.",
  alternates: {
    canonical: "/makaleler",
  },
};

const jsonLd = {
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
  ],
};


export default function MakalelerPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <Navbar />

      {/* Page header */}
      <div className="pt-28 pb-16" style={{ backgroundColor: "#14342B" }}>
        <div className="max-w-6xl mx-auto px-5 md:px-8">
          <div className="flex items-center gap-3 mb-3">
            <div className="h-px w-10" style={{ backgroundColor: "#C5A880" }} aria-hidden="true" />
            <span className="text-xs tracking-widest uppercase font-semibold" style={{ color: "#C5A880" }}>
              Hukuk Makaleleri
            </span>
          </div>
          <h1
            className="text-3xl md:text-5xl font-bold mb-4"
            style={{ color: "#F4EDE4", fontFamily: "var(--font-heading), Georgia, serif" }}
          >
            Hukuki Bilgi ve Kaynaklar
          </h1>
          <p className="text-sm max-w-xl leading-relaxed" style={{ color: "rgba(244,237,228,0.65)" }}>
            Bu makaleler genel bilgilendirme amaçlıdır; hukuki danışmanlık niteliği taşımaz.
            Kendi durumunuza özgü değerlendirme için bir avukata başvurmanız önerilir.
          </p>
          <LawyerByline className="mt-6" />
        </div>
      </div>

      {/* Articles */}
      <main className="py-16 md:py-20 min-h-screen" style={{ backgroundColor: "#F4EDE4" }}>
        <div className="max-w-6xl mx-auto px-5 md:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {posts.map((post) => (
              <Link
                key={post.slug}
                href={`/makaleler/${post.slug}`}
                className="group flex flex-col rounded-xl p-6 border transition-all duration-300 hover:-translate-y-1 hover:shadow-lg"
                style={{ borderColor: "#EBE0D4", backgroundColor: "#fff" }}
              >
                <div className="flex flex-wrap items-center justify-between gap-x-3 gap-y-1.5 mb-4">
                  <span
                    className="text-[11px] font-semibold tracking-wide uppercase px-3 py-1 rounded-full whitespace-nowrap"
                    style={{ color: "#7f5c2c", backgroundColor: "rgba(197,168,128,0.16)" }}
                  >
                    {post.category}
                  </span>
                  <span className="text-xs whitespace-nowrap" style={{ color: "#8A9A93" }}>
                    {post.dateFormatted}
                  </span>
                </div>

                <h2
                  className="text-lg font-bold mb-3 leading-snug group-hover:text-opacity-80 transition-colors"
                  style={{
                    color: "#14342B",
                    fontFamily: "var(--font-heading), Georgia, serif",
                  }}
                >
                  {post.title}
                </h2>

                <p className="text-sm line-clamp-3 mb-5 flex-1" style={{ color: "#3D5A50" }}>
                  {post.excerpt}
                </p>

                <span
                  className="text-xs font-semibold flex items-center gap-1.5"
                  style={{ color: "#C5A880" }}
                >
                  Devamını Oku
                  <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <path d="M5 12h14M12 5l7 7-7 7" />
                  </svg>
                </span>
              </Link>
            ))}
          </div>

          {/* İngilizce rehberler */}
          <div
            className="mt-12 rounded-xl p-6 md:p-8 border flex flex-col md:flex-row md:items-center md:justify-between gap-4"
            style={{ borderColor: "#EBE0D4", backgroundColor: "#fff" }}
          >
            <div>
              <p className="text-xs tracking-widest uppercase font-semibold mb-2" style={{ color: "#C5A880" }}>
                Yabancılar için
              </p>
              <h2
                className="text-xl font-bold mb-1"
                style={{ color: "#14342B", fontFamily: "var(--font-heading), Georgia, serif" }}
              >
                İngilizce hukuk rehberleri
              </h2>
              <p className="text-sm" lang="en" style={{ color: "#3D5A50" }}>
                Citizenship, residence and work permits, property, divorce and more, in English.
              </p>
            </div>
            <Link
              href="/en/articles"
              hrefLang="en"
              className="inline-flex items-center gap-1.5 text-sm font-semibold px-5 py-2.5 rounded-lg whitespace-nowrap self-start md:self-auto"
              style={{ backgroundColor: "#14342B", color: "#F4EDE4" }}
            >
              <span lang="en">Read the guides</span>
              <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="M5 12h14M12 5l7 7-7 7" />
              </svg>
            </Link>
          </div>
        </div>
      </main>

      <Footer />
      <FloatingButtons />
    </>
  );
}
