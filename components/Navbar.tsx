"use client";

import { useState, useEffect, useRef } from "react";
import Link from "next/link";
import Logo from "@/components/Logo";
import TrackedLink from "./TrackedLink";
import { useLanguage } from "@/lib/i18n/LanguageContext";
import { LANGS, type Lang } from "@/lib/i18n/dictionary";

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const { lang, setLang, t, routed, href } = useLanguage();

  // İngilizce sayfalarda yalnızca İngilizce karşılığı olan bağlantılar gösterilir
  const navLinks = [
    { href: href("/#hakkimda"), label: t("nav.about") },
    { href: href("/#calisma-alanlari"), label: t("nav.practiceAreas") },
    { href: href("/#surec"), label: t("nav.process") },
    ...(routed
      ? [{ href: "/en/articles", label: t("nav.articles") }]
      : [
          { href: "/makaleler", label: t("nav.articles") },
          { href: "/araclar", label: t("nav.tools") },
        ]),
    { href: href("/#iletisim"), label: t("nav.contact") },
  ];

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 60);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (menuOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [menuOpen]);

  return (
    <>
      <nav
        className="fixed top-0 left-0 right-0 z-50 transition-all duration-300"
        style={{
          backgroundColor: scrolled ? "#0d2420" : "#14342B",
          boxShadow: scrolled ? "0 2px 16px rgba(0,0,0,0.25)" : "none",
        }}
      >
        <div className="max-w-6xl mx-auto px-5 md:px-8 flex items-center justify-between h-16 md:h-20">
          {/* Logo */}
          <Link href={href("/")} className="group" aria-label={routed ? "Av. Furkan Arıkan Law Office – Home" : "Av. Furkan Arıkan Hukuk Bürosu – Ana sayfa"}>
            <Logo size="nav" />
          </Link>

          {/* Desktop nav */}
          <div className="hidden lg:flex items-center gap-4 xl:gap-6 whitespace-nowrap">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="text-sm font-medium transition-colors duration-200"
                style={{ color: "#C5C5C5" }}
                onMouseEnter={(e) => (e.currentTarget.style.color = "#C5A880")}
                onMouseLeave={(e) => (e.currentTarget.style.color = "#C5C5C5")}
              >
                {link.label}
              </Link>
            ))}
            <LangToggle lang={lang} setLang={setLang} className="ml-2" />
          </div>

          {/* Mobile: lang toggle + hamburger */}
          <div className="lg:hidden flex items-center gap-1">
            <LangToggle lang={lang} setLang={setLang} />
            <button
              onClick={() => setMenuOpen(!menuOpen)}
              className="flex flex-col gap-1.5 p-2"
              aria-label={menuOpen ? t("nav.menuClose") : t("nav.menuOpen")}
              aria-expanded={menuOpen}
            >
            <span
              className="block w-6 h-0.5 transition-all duration-300 origin-center"
              style={{
                backgroundColor: "#C5A880",
                transform: menuOpen ? "translateY(8px) rotate(45deg)" : "none",
              }}
            />
            <span
              className="block w-6 h-0.5 transition-all duration-300"
              style={{
                backgroundColor: "#C5A880",
                opacity: menuOpen ? 0 : 1,
              }}
            />
            <span
              className="block w-6 h-0.5 transition-all duration-300 origin-center"
              style={{
                backgroundColor: "#C5A880",
                transform: menuOpen ? "translateY(-8px) rotate(-45deg)" : "none",
              }}
            />
            </button>
          </div>
        </div>
      </nav>

      {/* Mobile overlay */}
      <div
        className="fixed inset-0 z-40 flex flex-col pt-20 px-8 transition-all duration-300 lg:hidden"
        style={{
          backgroundColor: "#0d2420",
          opacity: menuOpen ? 1 : 0,
          pointerEvents: menuOpen ? "auto" : "none",
        }}
        aria-hidden={!menuOpen}
      >
        <nav className="flex flex-col gap-2 mt-6">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              onClick={() => setMenuOpen(false)}
              className="text-2xl font-medium py-3 border-b transition-colors"
              style={{
                color: "#F4EDE4",
                borderColor: "rgba(197,168,128,0.2)",
                fontFamily: "var(--font-heading), Georgia, serif",
              }}
            >
              {link.label}
            </Link>
          ))}
        </nav>
        <div className="mt-8 flex gap-4">
          <TrackedLink
            channel="whatsapp"
            label="navbar"
            href="https://wa.me/905354874099"
            className="flex-1 text-center py-3 rounded-xl text-sm font-semibold transition-all duration-300 ease-out hover:opacity-90"
            style={{ backgroundColor: "#25D366", color: "#fff" }}
            onClick={() => setMenuOpen(false)}
          >
            {t("nav.whatsapp")}
          </TrackedLink>
          <TrackedLink
            channel="phone"
            label="navbar"
            href="tel:+905354874099"
            className="flex-1 text-center py-3 rounded-xl text-sm font-semibold border transition-all duration-300 ease-out hover:bg-white/10"
            style={{ color: "#C5A880", borderColor: "#C5A880" }}
            onClick={() => setMenuOpen(false)}
          >
            {t("nav.call")}
          </TrackedLink>
        </div>
      </div>
    </>
  );
}

const LANG_OPTIONS: Record<Lang, { flag: string; label: string }> = {
  tr: { flag: "🇹🇷", label: "Türkçe" },
  en: { flag: "🇬🇧", label: "English" },
  de: { flag: "🇩🇪", label: "Deutsch" },
  ru: { flag: "🇷🇺", label: "Русский" },
  ar: { flag: "🇸🇦", label: "العربية" },
  fa: { flag: "🇮🇷", label: "فارسی" },
};

/** Bayraklı açılır dil seçici. */
function LangToggle({
  lang,
  setLang,
  className = "",
}: {
  lang: Lang;
  setLang: (lang: Lang) => void;
  className?: string;
}) {
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return;
    const onDown = (e: MouseEvent) => {
      if (ref.current && !ref.current.contains(e.target as Node)) setOpen(false);
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    document.addEventListener("mousedown", onDown);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("mousedown", onDown);
      document.removeEventListener("keydown", onKey);
    };
  }, [open]);

  const current = LANG_OPTIONS[lang];

  return (
    <div ref={ref} className={`relative ${className}`}>
      <button
        type="button"
        onClick={() => setOpen((o) => !o)}
        className="flex items-center gap-1.5 rounded border px-2.5 py-1 text-xs font-semibold tracking-wider transition-colors duration-200 hover:bg-white/5"
        style={{ borderColor: "rgba(197,168,128,0.5)", color: "#C5A880" }}
        aria-haspopup="listbox"
        aria-expanded={open}
        aria-label={`Dil / Language: ${current.label}`}
      >
        <span className="text-base leading-none" aria-hidden="true">{current.flag}</span>
        {lang.toUpperCase()}
        <svg
          width="10"
          height="10"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2.5"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
          className={`transition-transform duration-200 ${open ? "rotate-180" : ""}`}
        >
          <path d="M6 9l6 6 6-6" />
        </svg>
      </button>
      {open && (
        <ul
          role="listbox"
          aria-label="Dil / Language"
          className="absolute end-0 mt-2 min-w-[10rem] rounded-lg border py-1 shadow-xl z-50"
          style={{ backgroundColor: "#0d2420", borderColor: "rgba(197,168,128,0.35)" }}
        >
          {LANGS.map((code) => {
            const o = LANG_OPTIONS[code];
            const selected = code === lang;
            return (
              <li key={code} role="option" aria-selected={selected}>
                <button
                  type="button"
                  onClick={() => {
                    setLang(code);
                    setOpen(false);
                  }}
                  className="w-full flex items-center gap-2.5 px-3 py-2 text-sm text-start transition-colors duration-150 hover:bg-white/5"
                  style={{ color: selected ? "#C5A880" : "#F4EDE4" }}
                >
                  <span className="text-base leading-none" aria-hidden="true">{o.flag}</span>
                  <span className="flex-1">{o.label}</span>
                  {selected && (
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                      <path d="M20 6L9 17l-5-5" />
                    </svg>
                  )}
                </button>
              </li>
            );
          })}
        </ul>
      )}
    </div>
  );
}
