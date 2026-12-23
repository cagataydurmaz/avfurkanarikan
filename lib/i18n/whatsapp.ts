import type { Lang } from "./dictionary";

const WA = "https://wa.me/905354874099?text=";
const TEXT: Record<Lang, string> = {
  tr: "Merhaba, hukuki danışmanlık almak istiyorum.",
  en: "Hello, I would like to get legal advice.",
  de: "Guten Tag, ich möchte eine Rechtsberatung in Anspruch nehmen.",
  ru: "Здравствуйте, я хотел(а) бы получить юридическую консультацию.",
  ar: "مرحبًا، أودّ الحصول على استشارة قانونية.",
  fa: "سلام، مایل به دریافت مشاوره حقوقی هستم.",
};

/** Hazır mesajlı WhatsApp bağlantısı (seçili dilde). */
export function waHref(lang: Lang): string {
  return WA + encodeURIComponent(TEXT[lang]);
}
