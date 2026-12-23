"use client";

import { createContext, useCallback, useContext, useEffect, useRef, useState } from "react";
import { usePathname, useRouter } from "next/navigation";
import { dictionary, LANGS, RTL_LANGS, type Lang } from "./dictionary";
import { loadAreaTranslations } from "./practiceAreasI18n";
import { enPathFor, isEnPath, toEnHref, trPathFor } from "./routes";

const STORAGE_KEY = "site_lang";

type LanguageContextValue = {
  lang: Lang;
  setLang: (lang: Lang) => void;
  t: (key: keyof typeof dictionary.tr) => string;
  /** Sayfa /en altında mı (dil adresten gelir, sunucuda da İngilizce çizilir). */
  routed: boolean;
  /** İç bağlantıyı bulunulan dile göre çevirir (İngilizce sayfada /en karşılığı). */
  href: (path: string) => string;
};

const LanguageContext = createContext<LanguageContextValue | null>(null);

export function LanguageProvider({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const router = useRouter();
  const routed = isEnPath(pathname);
  const [storedLang, setStoredLang] = useState<Lang>("tr");
  const lang: Lang = routed ? "en" : storedLang;

  // Çeviriler indikten sonra dili değiştirir; arada başka dil seçilirse eski seçim uygulanmaz
  const requested = useRef<Lang>("tr");
  const applyLang = useCallback((next: Lang) => {
    requested.current = next;
    loadAreaTranslations(next).then(() => {
      if (requested.current === next) setStoredLang(next);
    });
  }, []);

  useEffect(() => {
    const stored = window.localStorage.getItem(STORAGE_KEY);
    if (stored && (LANGS as string[]).includes(stored)) {
      applyLang(stored as Lang);
    }
  }, [applyLang]);

  // Belge dilini ve yazı yönünü seçili dile göre ayarla (Arapça ve Farsça sağdan sola)
  useEffect(() => {
    document.documentElement.lang = lang;
    document.documentElement.dir = RTL_LANGS.includes(lang) ? "rtl" : "ltr";
  }, [lang]);

  const setLang = useCallback(
    (next: Lang) => {
      window.localStorage.setItem(STORAGE_KEY, next);
      applyLang(next);
      const hash = window.location.hash;
      if (routed) {
        // İngilizce sayfadan başka dile: Türkçe karşılığına git (diğer diller orada yerinde çevrilir)
        if (next !== "en") router.push(trPathFor(pathname) + hash);
        return;
      }
      if (next === "en") {
        // Türkçe sayfanın İngilizce adresi varsa oraya git; yoksa yerinde çevir
        const en = enPathFor(pathname);
        if (en) router.push(en + hash);
      }
    },
    [routed, pathname, router, applyLang]
  );

  const t = useCallback(
    (key: keyof typeof dictionary.tr) => dictionary[lang][key] ?? dictionary.tr[key] ?? key,
    [lang]
  );

  const href = useCallback((path: string) => (routed ? toEnHref(path) : path), [routed]);

  return (
    <LanguageContext.Provider value={{ lang, setLang, t, routed, href }}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  const ctx = useContext(LanguageContext);
  if (!ctx) {
    throw new Error("useLanguage must be used within a LanguageProvider");
  }
  return ctx;
}
