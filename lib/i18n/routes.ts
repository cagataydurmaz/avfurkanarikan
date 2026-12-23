/**
 * İngilizce sayfaların adresleri (/en altında) ve Türkçe karşılıklarıyla eşlemesi.
 * Yalnızca ana sayfa, profil, makale listesi ve 12 çalışma alanı İngilizce adrese sahiptir; diğer sayfalar
 * Türkçe kalır ve dil seçici onlarda metni yerinde değiştirmeye devam eder.
 */

/** Türkçe çalışma alanı adresi → İngilizce adres parçası. */
export const EN_AREA_SLUGS: Record<string, string> = {
  "ceza-hukuku": "criminal-law",
  "is-hukuku": "employment-law",
  "gayrimenkul-hukuku": "real-estate-law",
  "miras-hukuku": "inheritance-law",
  "borclar-hukuku": "contract-law",
  "aile-hukuku": "family-law",
  "vergi-hukuku": "tax-law",
  "icra-iflas-hukuku": "debt-enforcement-bankruptcy-law",
  "idare-hukuku": "administrative-law",
  "tazminat-hukuku": "compensation-claims",
  "tahkim-arabuluculuk": "arbitration-mediation",
  "yabancilar-hukuku": "immigration-citizenship-law",
};

const TR_AREA_BY_EN: Record<string, string> = Object.fromEntries(
  Object.entries(EN_AREA_SLUGS).map(([tr, en]) => [en, tr])
);

export const EN_HOME = "/en";
export const EN_AREAS_BASE = "/en/practice-areas";

export function enAreaPath(trSlug: string): string | null {
  const en = EN_AREA_SLUGS[trSlug];
  return en ? `${EN_AREAS_BASE}/${en}` : null;
}

export function trAreaSlugFromEn(enSlug: string): string | undefined {
  return TR_AREA_BY_EN[enSlug];
}

export function isEnPath(pathname: string | null | undefined): boolean {
  return !!pathname && (pathname === EN_HOME || pathname.startsWith(`${EN_HOME}/`));
}

/** Türkçe sayfanın İngilizce karşılığı; yoksa null. */
export function enPathFor(trPath: string): string | null {
  if (trPath === "/") return EN_HOME;
  if (trPath === "/makaleler") return "/en/articles";
  if (trPath === "/hakkimda") return "/en/about";
  const m = trPath.match(/^\/calisma-alanlari\/([^/]+)\/?$/);
  return m ? enAreaPath(m[1]) : null;
}

/** İngilizce sayfanın Türkçe karşılığı (her İngilizce sayfanın bir Türkçesi vardır). */
export function trPathFor(enPath: string): string {
  const m = enPath.match(/^\/en\/practice-areas\/([^/]+)\/?$/);
  if (m) {
    const tr = trAreaSlugFromEn(m[1]);
    if (tr) return `/calisma-alanlari/${tr}`;
  }
  if (/^\/en\/articles(\/|$)/.test(enPath)) return "/makaleler";
  if (enPath === "/en/about") return "/hakkimda";
  return "/";
}

/**
 * İngilizce sayfalardaki iç bağlantıları İngilizce karşılığına çevirir:
 * "/" → "/en", "/#bolum" → "/en#bolum", çalışma alanı → /en/practice-areas/...
 * Karşılığı olmayan adresler olduğu gibi kalır.
 */
export function toEnHref(href: string): string {
  const hashAt = href.indexOf("#");
  const path = hashAt === -1 ? href : href.slice(0, hashAt);
  const hash = hashAt === -1 ? "" : href.slice(hashAt);
  const en = enPathFor(path || "/");
  return en ? `${en}${hash}` : href;
}

/** Bir Türkçe sayfa ile İngilizce karşılığı için hreflang etiketleri. */
export function hreflangPair(trPath: string, enPath: string) {
  return { tr: trPath, en: enPath, "x-default": trPath };
}
