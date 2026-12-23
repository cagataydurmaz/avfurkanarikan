import type { Lang } from "./dictionary";
import { homepageBulletsEn, practiceAreasEn, type PracticeAreaHomepageBullets, type PracticeAreaTranslation } from "./practiceAreasEn";

type AreaPack = {
  areas: Record<string, PracticeAreaTranslation>;
  bullets: Record<string, PracticeAreaHomepageBullets>;
};

// İngilizce sunucuda da çizildiği için hazır gelir; diğer diller yalnızca seçilince indirilir.
const packs: Partial<Record<Lang, AreaPack>> = {
  en: { areas: practiceAreasEn, bullets: homepageBulletsEn },
};

const loaders: Partial<Record<Lang, () => Promise<AreaPack>>> = {
  de: () => import("./practiceAreasDe").then((m) => ({ areas: m.practiceAreasDe, bullets: m.homepageBulletsDe })),
  ru: () => import("./practiceAreasRu").then((m) => ({ areas: m.practiceAreasRu, bullets: m.homepageBulletsRu })),
  ar: () => import("./practiceAreasAr").then((m) => ({ areas: m.practiceAreasAr, bullets: m.homepageBulletsAr })),
  fa: () => import("./practiceAreasFa").then((m) => ({ areas: m.practiceAreasFa, bullets: m.homepageBulletsFa })),
};

/** Dilin çalışma alanı çevirilerini indirir. İndirilemezse o bölümler Türkçe kalır. */
export async function loadAreaTranslations(lang: Lang): Promise<void> {
  const load = loaders[lang];
  if (!load || packs[lang]) return;
  try {
    packs[lang] = await load();
  } catch {
    // Bağlantı hatası: çeviri yoksa Türkçe metin gösterilir
  }
}

/** Seçili dildeki çalışma alanı çevirisi (yoksa undefined → Türkçe gösterilir). */
export function areaTranslation(lang: Lang, slug: string): PracticeAreaTranslation | undefined {
  return packs[lang]?.areas[slug];
}

/** Ana sayfa çalışma alanı başlık/madde çevirisi. */
export function areaBullets(lang: Lang, slug: string): PracticeAreaHomepageBullets | undefined {
  return packs[lang]?.bullets[slug];
}
