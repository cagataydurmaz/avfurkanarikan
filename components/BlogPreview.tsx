"use client";

import Link from "next/link";
import { Post } from "@/lib/posts";
import { useLanguage } from "@/lib/i18n/LanguageContext";

export default function BlogPreview({ posts }: { posts: Post[] }) {
  const { t } = useLanguage();
  return (
    <section id="makaleler" className="py-10 md:py-16" style={{ backgroundColor: "#F4EDE4" }}>
      <div className="max-w-6xl mx-auto px-5 md:px-8">
        {/* Header */}
        <div className="flex items-center gap-3 mb-3">
          <div className="h-px w-10" style={{ backgroundColor: "#C5A880" }} aria-hidden="true" />
          <span className="text-xs tracking-widest uppercase font-semibold" style={{ color: "#C5A880" }}>
            {t("blog.label")}
          </span>
        </div>

        <div className="mb-7 md:mb-10" data-reveal>
          <h2
            className="text-3xl md:text-4xl font-bold max-w-sm"
            style={{
              color: "#14342B",
              fontFamily: "var(--font-heading), Georgia, serif",
            }}
          >
            {t("blog.heading")}
          </h2>
        </div>

        {/* Cards */}
        <div className="grid md:grid-cols-3 gap-3 md:gap-5">
          {posts.map((post, i) => (
            <Link
              key={post.slug}
              data-reveal
              href={`/makaleler/${post.slug}`}
              className="group flex flex-col rounded-xl p-4 md:p-5 border transition-all duration-300 hover:-translate-y-1 hover:shadow-lg"
              style={{ borderColor: "#EBE0D4", backgroundColor: "#fff", ["--d" as string]: `${i * 80}ms` }}
            >
              <div className="flex flex-wrap items-center justify-between gap-x-3 gap-y-1.5 mb-2.5 md:mb-3">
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

              <h3
                className="text-base md:text-lg font-bold mb-2 leading-snug group-hover:text-opacity-80 transition-colors"
                style={{
                  color: "#14342B",
                  fontFamily: "var(--font-heading), Georgia, serif",
                }}
              >
                {post.title}
              </h3>

              <p className="hidden md:block text-sm line-clamp-2 mb-4 flex-1" style={{ color: "#3D5A50" }}>
                {post.excerpt}
              </p>

              <span
                className="text-xs font-semibold flex items-center gap-1.5"
                style={{ color: "#C5A880" }}
              >
                {t("blog.readMore")}
                <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M5 12h14M12 5l7 7-7 7" />
                </svg>
              </span>
            </Link>
          ))}
        </div>

        {/* Bottom CTA - mirrors the top link, centered for easy reach after scrolling the cards */}
        <div className="mt-7 md:mt-10 flex justify-center">
          <Link
            href="/makaleler"
            className="inline-flex items-center gap-2 text-sm font-medium px-5 py-2.5 rounded-full border transition-all duration-300 text-[#14342B] border-[#14342B] hover:bg-[#14342B] hover:text-[#F4EDE4]"
          >
            {t("blog.viewAll")}
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <path d="M5 12h14M12 5l7 7-7 7" />
            </svg>
          </Link>
        </div>
      </div>
    </section>
  );
}
