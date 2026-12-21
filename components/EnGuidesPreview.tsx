import Link from "next/link";
import { enPosts, enPostPath, EN_ARTICLES_BASE } from "@/lib/posts-en";

// İngilizce ana sayfada yabancılara yönelik rehberler (sunucu bileşeni).
export default function EnGuidesPreview() {
  return (
    <section className="py-20 md:py-24" style={{ backgroundColor: "#F4EDE4" }} aria-labelledby="en-guides-heading">
      <div className="max-w-6xl mx-auto px-5 md:px-8">
        <div className="flex items-center gap-3 mb-3">
          <div className="h-px w-10" style={{ backgroundColor: "#C5A880" }} aria-hidden="true" />
          <span className="text-xs tracking-widest uppercase font-semibold" style={{ color: "#C5A880" }}>
            Legal Guides
          </span>
        </div>
        <div className="flex flex-wrap items-end justify-between gap-4 mb-10">
          <h2
            id="en-guides-heading"
            className="text-3xl md:text-4xl font-bold"
            style={{ color: "#14342B", fontFamily: "var(--font-heading), Georgia, serif" }}
          >
            Turkish Law for Foreigners
          </h2>
          <Link href={EN_ARTICLES_BASE} className="text-sm font-semibold underline" style={{ color: "#14342B" }}>
            All guides
          </Link>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {enPosts.map((p) => (
            <Link
              key={p.slug}
              href={enPostPath(p.slug)}
              data-reveal
              className="group block rounded-xl p-6 border transition-all duration-300 hover:-translate-y-1 hover:shadow-lg"
              style={{ borderColor: "#EBE0D4", backgroundColor: "#fff" }}
            >
              <span className="text-[11px] font-semibold tracking-wide uppercase" style={{ color: "#7f5c2c" }}>
                {p.category}
              </span>
              <h3
                className="mt-2 text-lg font-bold leading-snug"
                style={{ color: "#14342B", fontFamily: "var(--font-heading), Georgia, serif" }}
              >
                {p.title}
              </h3>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
