import type { DeepContent, DeepSection } from "./types";
import { besiktasDeep } from "./besiktas";
import { sisliDeep } from "./sisli";
import { kadikoyDeep } from "./kadikoy";
import { uskudarDeep } from "./uskudar";
import { atasehirDeep } from "./atasehir";
import { bakirkoyDeep } from "./bakirkoy";
import { basaksehirDeep } from "./basaksehir";
import { kucukcekmeceDeep } from "./kucukcekmece";
import { avcilarDeep } from "./avcilar";
import { buyukcekmeceDeep } from "./buyukcekmece";
import { sariyerDeep } from "./sariyer";
import { beylikduzuDeep } from "./beylikduzu";
import { bahcelievlerDeep } from "./bahcelievler";
import { beykozDeep } from "./beykoz";

/** Hedef ilçeler için elle yazılmış derin içerik. */
export const DEEP_UPDATED = "2026-11-12";
/** Derin içeriği farklı tarihte eklenen ilçeler */
const DEEP_UPDATED_BY_DISTRICT: Record<string, string> = {
  sariyer: "2026-11-24",
  // Benzerlik denetiminde öne çıkan avukat ve boşanma sayfaları
  beylikduzu: "2026-11-29",
  bahcelievler: "2026-11-29",
  beykoz: "2026-11-29",
};
/** Tüm pSEO sayfalarında SSS cevaplarının genişletildiği tarih (görünür içerik değişikliği). */
export const CONTENT_UPDATED = "2026-11-05";

/** Sayfanın görünür içeriğinin en son değiştiği tarih (şema, site haritası ve sayfadaki künye için). */
/** Görünür içeriği ilçe/servis bazında sonradan yeniden yazılan sayfalar ("ilçe:servis" veya "ilçe:*"). */
const PAGE_UPDATED: Record<string, string> = {
  "silivri:*": "2026-11-25",
  "catalca:*": "2026-11-25",
  "bahcelievler:borclar-hukuku": "2026-11-25", "bahcelievler:ceza": "2026-11-25",
  "bakirkoy:borclar-hukuku": "2026-11-25", "bakirkoy:vergi": "2026-11-25",
  "basaksehir:borclar-hukuku": "2026-11-25", "basaksehir:vergi": "2026-11-25",
  "beykoz:icra": "2026-11-25", "beykoz:kira-tahliye": "2026-11-25",
  "beylikduzu:ceza": "2026-11-25", "beylikduzu:icra": "2026-11-25", "beylikduzu:kira-tahliye": "2026-11-25", "beylikduzu:vergi": "2026-11-25",
  "buyukcekmece:vergi": "2026-11-25",
  "esenler:avukat": "2026-11-25", "esenyurt:avukat": "2026-11-25",
  "eyupsultan:avukat": "2026-11-25", "eyupsultan:kira-tahliye": "2026-11-25",
  "fatih:kira-tahliye": "2026-11-25",
  "kadikoy:borclar-hukuku": "2026-11-25", "kadikoy:icra": "2026-11-25", "kadikoy:idare": "2026-11-25",
  "maltepe:borclar-hukuku": "2026-11-25", "maltepe:icra": "2026-11-25", "maltepe:idare": "2026-11-25",
  "umraniye:icra": "2026-11-25", "umraniye:vergi": "2026-11-25",
  "uskudar:icra": "2026-11-25", "uskudar:vergi": "2026-11-25",
  // Derin içerik eklenen sayfalar
  "kadikoy:is-hukuku": "2026-11-25", "kadikoy:vergi": "2026-11-25",
  "bakirkoy:is-hukuku": "2026-11-25", "bakirkoy:icra": "2026-11-25", "bakirkoy:idare": "2026-11-25",
  // Durum değerlendirme ve süreç çizelgesi pilotu
  "kadikoy:kira-tahliye": "2026-11-25",
};

export function pageModified(districtSlug: string, serviceSlug: string, publishedDate: string): string {
  const explicit = PAGE_UPDATED[`${districtSlug}:${serviceSlug}`] ?? PAGE_UPDATED[`${districtSlug}:*`];
  if (explicit) return explicit;
  if (getDeep(districtSlug, serviceSlug).length > 0) return DEEP_UPDATED_BY_DISTRICT[districtSlug] ?? DEEP_UPDATED;
  return publishedDate > CONTENT_UPDATED ? publishedDate : CONTENT_UPDATED;
}

const DEEP: Record<string, DeepContent> = {
  besiktas: besiktasDeep,
  sisli: sisliDeep,
  kadikoy: kadikoyDeep,
  uskudar: uskudarDeep,
  atasehir: atasehirDeep,
  bakirkoy: bakirkoyDeep,
  basaksehir: basaksehirDeep,
  kucukcekmece: kucukcekmeceDeep,
  avcilar: avcilarDeep,
  buyukcekmece: buyukcekmeceDeep,
  sariyer: sariyerDeep,
  beylikduzu: beylikduzuDeep,
  bahcelievler: bahcelievlerDeep,
  beykoz: beykozDeep,
};

export function getDeep(districtSlug: string, serviceSlug: string): DeepSection[] {
  return DEEP[districtSlug]?.[serviceSlug] ?? [];
}

export const TARGET_DISTRICTS = ["besiktas", "sisli", "kadikoy", "uskudar", "atasehir", "bakirkoy", "basaksehir", "kucukcekmece", "avcilar", "buyukcekmece", "sariyer"];
