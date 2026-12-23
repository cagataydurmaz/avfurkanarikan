"use client";

import Link from "next/link";
import Image from "next/image";
import Logo from "@/components/Logo";
import TrackedLink from "./TrackedLink";
import { useLanguage } from "@/lib/i18n/LanguageContext";

export default function Footer() {
  const year = new Date().getFullYear();
  const { t, routed, href, lang } = useLanguage();

  // İngilizce sayfalarda yalnızca İngilizce karşılığı olan bağlantılar gösterilir
  const navLinks = [
    // Profil sayfası yalnızca Türkçe ve İngilizce; diğer dillerde ana sayfadaki çevrilen bölüme gidilir
    { href: href(lang === "tr" || lang === "en" ? "/hakkimda" : "/#hakkimda"), label: t("nav.about") },
    { href: href("/#calisma-alanlari"), label: t("nav.practiceAreas") },
    { href: href("/#surec"), label: t("nav.process") },
    ...(routed
      ? [{ href: "/en/articles", label: t("nav.articles") }]
      : [
          { href: "/makaleler", label: t("nav.articles") },
          { href: "/araclar", label: t("nav.tools") },
          { href: "/ilceler", label: t("nav.districts") },
        ]),
    { href: href("/#iletisim"), label: t("nav.contact") },
  ];

  return (
    <footer style={{ backgroundColor: "#0d2420" }}>
      <div className="h-px" style={{ backgroundColor: "rgba(197,168,128,0.2)" }} aria-hidden="true" />

      <div className="relative max-w-6xl mx-auto px-5 md:px-8 pt-12 pb-28 md:pt-16 md:pb-16">
        <div className="grid md:grid-cols-3 gap-10 md:gap-8">
          {/* Brand */}
          <div>
            <Link href={href("/")} className="inline-block mb-3" aria-label={routed ? "Av. Furkan Arıkan Law Office – Home" : "Av. Furkan Arıkan Hukuk Bürosu – Ana sayfa"}>
              <Logo size="footer" />
            </Link>
            <p className="text-sm leading-relaxed mt-3" style={{ color: "rgba(244,237,228,0.55)" }}>
              {t("footer.tagline")}
            </p>
            <div className="flex items-center gap-3 mt-4">
              <div
                className="relative w-10 h-10 rounded-full overflow-hidden flex-shrink-0"
                style={{ border: "2px solid rgba(197,168,128,0.7)" }}
              >
                <Image
                  src="/furkan-arikan-cuppe.jpg"
                  alt="Av. Furkan Arıkan"
                  fill
                  sizes="40px"
                  className="object-cover object-center"
                />
              </div>
              <p className="text-xs" style={{ color: "rgba(197,168,128,0.6)" }}>
                {t("footer.bar")}
              </p>
            </div>
          </div>

          {/* Navigation */}
          <div>
            <p
              className="text-xs font-semibold tracking-widest uppercase mb-5"
              style={{ color: "#C5A880" }}
            >
              {t("footer.links")}
            </p>
            <nav className="flex flex-col gap-2.5">
              {navLinks.map((link) => (
                <Link key={link.href} href={link.href} className="footer-link">
                  {link.label}
                </Link>
              ))}
            </nav>
          </div>

          {/* Contact */}
          <div>
            <p
              className="text-xs font-semibold tracking-widest uppercase mb-5"
              style={{ color: "#C5A880" }}
            >
              {t("footer.contact")}
            </p>
            <address className="not-italic space-y-2" style={{ color: "rgba(244,237,228,0.65)" }}>
              <p className="text-sm">Sinanpaşa Mh. Şht. Asım Cd. No:37/12</p>
              <p className="text-sm">Beşiktaş/İstanbul</p>
              <div className="h-px my-3" style={{ backgroundColor: "rgba(197,168,128,0.15)" }} aria-hidden="true" />
              <TrackedLink channel="phone" label="footer" href="tel:+905354874099" className="footer-address-link">
                +90 535 487 40 99
              </TrackedLink>
              <TrackedLink channel="email" label="footer" href="mailto:av.furkanarikan1@gmail.com" className="footer-address-link">
                av.furkanarikan1@gmail.com
              </TrackedLink>
            </address>
          </div>
        </div>

        {/* Bottom bar */}
        <div
          className="mt-12 pt-6 flex flex-col md:flex-row md:items-center md:justify-between gap-3"
          style={{ borderTop: "1px solid rgba(197,168,128,0.15)" }}
        >
          <div className="flex flex-col md:flex-row md:items-center gap-1.5 md:gap-4">
            <p className="text-xs" style={{ color: "rgba(244,237,228,0.6)" }}>
              &copy; {year} Av. Furkan Arıkan Hukuk Bürosu. {t("footer.rights")}
            </p>
            <Link
              href="/gizlilik-politikasi"
              className="text-xs underline transition-colors"
              style={{ color: "rgba(244,237,228,0.6)" }}
            >
              {t("footer.privacy")}
            </Link>
            <Link
              href="/dolandiricilik-uyarisi"
              className="text-xs underline transition-colors"
              style={{ color: "rgba(244,237,228,0.6)" }}
            >
              {t("footer.fraud")}
            </Link>
          </div>
          <p className="text-xs" style={{ color: "rgba(244,237,228,0.6)" }}>
            {t("footer.disclaimer")}
          </p>
        </div>

        {/* Dev credit - subtle, aligned with floating action buttons (fixed bottom-6) */}
        <div className="absolute bottom-6 inset-x-0 text-center">
          <p className="text-[11px] tracking-wide" style={{ color: "rgba(197,168,128,0.5)" }}>
            <span className="hidden min-[375px]:inline">
              {routed ? "Website design and development:" : "Site tasarımı ve geliştirmesi:"}{" "}
            </span>
            <a
              href="https://ramsesdigital.com/"
              target="_blank"
              rel="noopener noreferrer nofollow sponsored"
              className="underline transition-opacity hover:opacity-70"
              style={{ color: "rgba(197,168,128,0.65)" }}
            >
              Ramses Dijital
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}
