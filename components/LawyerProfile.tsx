import Image from "next/image";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import FloatingButtons from "@/components/FloatingButtons";

export interface ProfileContent {
  lang: "tr" | "en";
  home: { href: string; label: string };
  breadcrumb: string;
  role: string;
  intro: string;
  factsTitle: string;
  facts: { label: string; value: string; href?: string }[];
  sections: { heading: string; paragraphs: React.ReactNode[]; links?: { href: string; label: string }[] }[];
}

/** Avukat profil sayfası (Türkçe /hakkimda, İngilizce /en/about). Sunucu bileşeni. */
export default function LawyerProfile({ content }: { content: ProfileContent }) {
  const heading = { color: "#14342B", fontFamily: "var(--font-heading), Georgia, serif" };
  return (
    <>
      <Navbar />

      <div className="pt-28 pb-12" style={{ backgroundColor: "#14342B" }}>
        <div className="max-w-5xl mx-auto px-5 md:px-8">
          <nav className="flex items-center gap-2 mb-8 text-xs" aria-label={content.lang === "en" ? "Breadcrumb" : "Konum"}>
            <Link href={content.home.href} style={{ color: "rgba(197,168,128,0.7)" }}>
              {content.home.label}
            </Link>
            <span style={{ color: "rgba(197,168,128,0.4)" }}>/</span>
            <span style={{ color: "#C5A880" }}>{content.breadcrumb}</span>
          </nav>
          <div className="flex flex-col sm:flex-row gap-7 sm:items-center">
            <div className="relative w-36 h-36 md:w-44 md:h-44 rounded-full overflow-hidden flex-shrink-0" style={{ border: "4px solid #C5A880" }}>
              <Image src="/furkan-arikan-cuppe.jpg" alt="Av. Furkan Arıkan" fill sizes="176px" priority className="object-cover object-center" />
            </div>
            <div>
              <h1 className="text-3xl md:text-5xl font-bold leading-tight" style={{ color: "#F4EDE4", fontFamily: "var(--font-heading), Georgia, serif" }}>
                Av. Furkan Arıkan
              </h1>
              <p className="mt-2 text-sm font-medium" style={{ color: "#C5A880" }}>
                {content.role}
              </p>
              <p className="mt-4 text-base leading-relaxed max-w-2xl" style={{ color: "rgba(244,237,228,0.8)" }}>
                {content.intro}
              </p>
            </div>
          </div>
        </div>
      </div>

      <main className="py-12 md:py-16" style={{ backgroundColor: "#F4EDE4" }}>
        <div className="max-w-5xl mx-auto px-5 md:px-8 lg:grid lg:grid-cols-[19rem_minmax(0,1fr)] lg:gap-14">
          <aside className="mb-10 lg:mb-0">
            <div className="rounded-lg border p-6 lg:sticky lg:top-28" style={{ borderColor: "#C5A880", backgroundColor: "#FFFAF5" }}>
              <h2 className="text-xl font-bold mb-4" style={heading}>
                {content.factsTitle}
              </h2>
              <dl className="grid gap-x-6 gap-y-3.5 sm:grid-cols-2 lg:grid-cols-1">
                {content.facts.map((f) => (
                  <div key={f.label}>
                    {/* Türkçe büyük harf kuralı "LinkedIn"i "LİNKEDIN" yapmasın */}
                    <dt
                      lang={f.label === "LinkedIn" ? "en" : undefined}
                      className="text-xs font-semibold uppercase tracking-wide"
                      style={{ color: "#8A6D42" }}
                    >
                      {f.label}
                    </dt>
                    <dd className="text-sm mt-0.5 break-words" style={{ color: "#14342B" }}>
                      {f.href ? (
                        <a
                          href={f.href}
                          className="underline"
                          {...(f.href.startsWith("http") ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                        >
                          {f.value}
                        </a>
                      ) : (
                        f.value
                      )}
                    </dd>
                  </div>
                ))}
              </dl>
            </div>
          </aside>

          <div className="min-w-0 space-y-10">
            {content.sections.map((s) => (
              <section key={s.heading}>
                <h2 className="text-2xl md:text-3xl font-bold mb-4" style={heading}>
                  {s.heading}
                </h2>
                <div className="space-y-3 text-base leading-relaxed" style={{ color: "#2D4A3E" }}>
                  {s.paragraphs.map((p, i) => (
                    <p key={i}>{p}</p>
                  ))}
                </div>
                {s.links && (
                  <ul className="mt-4 grid sm:grid-cols-2 gap-x-6 gap-y-2.5">
                    {s.links.map((l) => (
                      <li key={l.href}>
                        <Link href={l.href} className="text-sm font-medium underline" style={{ color: "#14342B" }}>
                          {l.label}
                        </Link>
                      </li>
                    ))}
                  </ul>
                )}
              </section>
            ))}
          </div>
        </div>
      </main>

      <Footer />
      <FloatingButtons />
    </>
  );
}

/** Profil sayfası yapısal verisi; kişi bilgisi kök düzendeki #person kaydına bağlanır. */
export function profileJsonLd(path: string, lang: "tr" | "en", name: string, home: string) {
  const base = "https://furkanarikan.av.tr";
  return [
    {
      "@context": "https://schema.org",
      "@type": "ProfilePage",
      "@id": `${base}${path}#profilepage`,
      url: `${base}${path}`,
      name,
      inLanguage: lang,
      mainEntity: { "@id": `${base}/#person` },
    },
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: home, item: lang === "en" ? `${base}/en` : base },
        { "@type": "ListItem", position: 2, name, item: `${base}${path}` },
      ],
    },
  ];
}
