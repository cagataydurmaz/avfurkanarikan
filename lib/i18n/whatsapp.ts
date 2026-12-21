import type { Lang } from "./dictionary";

const WA = "https://wa.me/905354874099?text=";
const TEXT_TR = "Merhaba, hukuki danışmanlık almak istiyorum.";
const TEXT_EN = "Hello, I would like to get legal advice.";

/** Hazır mesajlı WhatsApp bağlantısı (İngilizce sayfada İngilizce mesaj). */
export function waHref(lang: Lang): string {
  return WA + encodeURIComponent(lang === "en" ? TEXT_EN : TEXT_TR);
}
