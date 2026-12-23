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
import { kartalDeep } from "./kartal";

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
  "bahcelievler:borclar-hukuku": "2026-11-25", "bahcelievler:ceza": "2026-12-24",
  "bakirkoy:borclar-hukuku": "2026-11-25", "bakirkoy:vergi": "2026-11-25",
  "basaksehir:borclar-hukuku": "2026-11-25", "basaksehir:vergi": "2026-11-25",
  "beykoz:icra": "2026-11-25", "beykoz:kira-tahliye": "2026-11-25",
  "beylikduzu:ceza": "2026-12-24", "beylikduzu:icra": "2026-11-25", "beylikduzu:kira-tahliye": "2026-11-25", "beylikduzu:vergi": "2026-11-25",
  "buyukcekmece:vergi": "2026-11-25",
  "esenler:avukat": "2026-12-24", "esenyurt:avukat": "2026-11-25",
  "eyupsultan:avukat": "2026-11-25", "eyupsultan:kira-tahliye": "2026-11-25",
  "fatih:kira-tahliye": "2026-11-25",
  "kadikoy:borclar-hukuku": "2026-11-25", "kadikoy:icra": "2026-11-25",
  "maltepe:borclar-hukuku": "2026-11-25", "maltepe:icra": "2026-11-25",
  "umraniye:icra": "2026-11-25", "umraniye:vergi": "2026-11-25",
  "uskudar:icra": "2026-11-25", "uskudar:vergi": "2026-11-25",
  // Derin içerik eklenen sayfalar
  "kadikoy:is-hukuku": "2026-11-25", "kadikoy:vergi": "2026-11-25",
  "bakirkoy:is-hukuku": "2026-11-25", "bakirkoy:icra": "2026-11-25",
  // Durum değerlendirme ve süreç çizelgesi pilotu
  "kadikoy:kira-tahliye": "2026-11-25",
  // İdari para cezası (5326 m.27, 2872 m.25) ve riskli yapı (6306 m.3, m.6/9) süreleri kanun metnine göre düzeltildi
  "atasehir:idare": "2026-12-24", "avcilar:idare": "2026-12-24", "bagcilar:idare": "2026-12-24", "bahcelievler:idare": "2026-12-24",
  "bakirkoy:idare": "2026-12-24", "basaksehir:idare": "2026-12-24", "bayrampasa:idare": "2026-12-24", "besiktas:idare": "2026-12-24",
  "beykoz:idare": "2026-12-24", "beylikduzu:idare": "2026-12-24", "beyoglu:idare": "2026-12-24", "buyukcekmece:idare": "2026-12-24",
  "catalca:idare": "2026-12-24", "esenler:idare": "2026-12-24", "esenyurt:idare": "2026-12-24", "eyupsultan:idare": "2026-12-24",
  "fatih:idare": "2026-12-24", "gaziosmanpasa:idare": "2026-12-24", "gungoren:idare": "2026-12-24", "kadikoy:idare": "2026-12-24",
  "kagithane:idare": "2026-12-24", "kartal:idare": "2026-12-24", "kucukcekmece:idare": "2026-12-24", "maltepe:idare": "2026-12-24",
  "pendik:idare": "2026-12-24", "sile:idare": "2026-12-24", "silivri:idare": "2026-12-24", "sisli:idare": "2026-12-24",
  "sultanbeyli:idare": "2026-12-24", "sultangazi:idare": "2026-12-24", "tuzla:idare": "2026-12-24", "umraniye:idare": "2026-12-24",
  "uskudar:idare": "2026-12-24", "zeytinburnu:idare": "2026-12-24", "avcilar:avukat": "2026-12-24", "avcilar:gayrimenkul": "2026-12-24",
  "bagcilar:gayrimenkul": "2026-12-24", "bayrampasa:avukat": "2026-12-24", "eyupsultan:gayrimenkul": "2026-12-24", "gaziosmanpasa:gayrimenkul": "2026-12-24",
  "gungoren:avukat": "2026-12-24", "kagithane:gayrimenkul": "2026-12-24",
  // Aramada ilk sayfaya yakın sayfalar: içerik genişletildi, süreler güncel kanun metnine göre yazıldı
  "beykoz:ceza": "2026-12-24",
  "kartal:kira-tahliye": "2026-12-24", "avcilar:ceza": "2026-12-24", "besiktas:kira-tahliye": "2026-12-24",
  // Tutuklamaya (CMK m.268) ve takipsizliğe (m.173) itiraz süresi 7499 sayılı Kanun'la iki hafta oldu
  "adalar:ceza": "2026-12-24", "arnavutkoy:ceza": "2026-12-24", "atasehir:avukat": "2026-12-24", "atasehir:ceza": "2026-12-24",
  "bagcilar:ceza": "2026-12-24", "bakirkoy:ceza": "2026-12-24", "basaksehir:ceza": "2026-12-24", "bayrampasa:ceza": "2026-12-24",
  "besiktas:ceza": "2026-12-24", "beyoglu:ceza": "2026-12-24", "buyukcekmece:ceza": "2026-12-24", "catalca:ceza": "2026-12-24",
  "cekmekoy:ceza": "2026-12-24", "esenler:ceza": "2026-12-24", "esenyurt:ceza": "2026-12-24", "fatih:ceza": "2026-12-24",
  "gaziosmanpasa:ceza": "2026-12-24", "gungoren:ceza": "2026-12-24", "kadikoy:ceza": "2026-12-24", "kagithane:ceza": "2026-12-24",
  "kartal:ceza": "2026-12-24", "kucukcekmece:ceza": "2026-12-24", "maltepe:ceza": "2026-12-24", "pendik:avukat": "2026-12-24",
  "pendik:ceza": "2026-12-24", "sancaktepe:avukat": "2026-12-24", "sancaktepe:ceza": "2026-12-24", "sariyer:avukat": "2026-12-24",
  "sariyer:ceza": "2026-12-24", "sile:ceza": "2026-12-24", "silivri:avukat": "2026-12-24", "sisli:avukat": "2026-12-24",
  "sisli:ceza": "2026-12-24", "sultanbeyli:avukat": "2026-12-24", "sultanbeyli:ceza": "2026-12-24", "sultangazi:avukat": "2026-12-24",
  "sultangazi:ceza": "2026-12-24", "tuzla:avukat": "2026-12-24", "tuzla:ceza": "2026-12-24", "umraniye:avukat": "2026-12-24",
  "umraniye:ceza": "2026-12-24", "uskudar:avukat": "2026-12-24", "uskudar:ceza": "2026-12-24", "zeytinburnu:avukat": "2026-12-24",
  "zeytinburnu:ceza": "2026-12-24",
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
  kartal: kartalDeep,
};

export function getDeep(districtSlug: string, serviceSlug: string): DeepSection[] {
  return DEEP[districtSlug]?.[serviceSlug] ?? [];
}

export const TARGET_DISTRICTS = ["besiktas", "sisli", "kadikoy", "uskudar", "atasehir", "bakirkoy", "basaksehir", "kucukcekmece", "avcilar", "buyukcekmece", "sariyer"];
