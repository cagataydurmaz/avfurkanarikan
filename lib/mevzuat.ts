// Resmî mevzuat bağlantıları. Adresler mevzuat.gov.tr üzerinde tek tek doğrulanmıştır
// (PDF başlığı ile kanun adı/numarası eşleşti). Tertip numarası kanuna göre değişir;
// tahmin ederek yeni kayıt eklemeyin, önce adresi açıp başlığı kontrol edin.

export interface Mevzuat {
  key: string;
  name: string;
  /** İngilizce sayfalarda gösterilen ad (resmî çeviri değildir) */
  enName: string;
  number: string;
  url: string;
  /** Makale metninde bu kanunun geçtiğini gösteren desenler */
  patterns: RegExp[];
}

const u = (tertip: number, no: number) =>
  `https://www.mevzuat.gov.tr/MevzuatMetin/1.${tertip}.${no}.pdf`;

const w = (t: string) => new RegExp(`(?<![\\p{L}\\p{N}])${t}(?![\\p{L}\\p{N}])`, "u");

export const MEVZUAT: Mevzuat[] = [
  { key: "tmk", name: "Türk Medeni Kanunu", enName: "Turkish Civil Code", number: "4721", url: u(5, 4721), patterns: [w("TMK"), /Türk Medeni Kanunu/] },
  { key: "tbk", name: "Türk Borçlar Kanunu", enName: "Turkish Code of Obligations", number: "6098", url: u(5, 6098), patterns: [w("TBK"), /Türk Borçlar Kanunu/] },
  { key: "hmk", name: "Hukuk Muhakemeleri Kanunu", enName: "Code of Civil Procedure", number: "6100", url: u(5, 6100), patterns: [w("HMK"), /Hukuk Muhakemeleri Kanunu/] },
  { key: "cmk", name: "Ceza Muhakemesi Kanunu", enName: "Code of Criminal Procedure", number: "5271", url: u(5, 5271), patterns: [w("CMK"), /Ceza Muhakemesi Kanunu/] },
  { key: "tck", name: "Türk Ceza Kanunu", enName: "Turkish Criminal Code", number: "5237", url: u(5, 5237), patterns: [w("TCK"), /Türk Ceza Kanunu/] },
  { key: "isk", name: "İş Kanunu", enName: "Labour Act", number: "4857", url: u(5, 4857), patterns: [w("4857"), /İş Kanunu/, /İş K\./] },
  { key: "iik", name: "İcra ve İflas Kanunu", enName: "Enforcement and Bankruptcy Act", number: "2004", url: u(3, 2004), patterns: [w("İİK"), /İcra ve İflas Kanunu/] },
  { key: "vuk", name: "Vergi Usul Kanunu", enName: "Tax Procedure Act", number: "213", url: u(4, 213), patterns: [w("VUK"), /Vergi Usul Kanunu/] },
  { key: "iyuk", name: "İdari Yargılama Usulü Kanunu", enName: "Administrative Procedure Act", number: "2577", url: u(5, 2577), patterns: [w("İYUK"), /İdari Yargılama Usulü Kanunu/] },
  { key: "kmk", name: "Kat Mülkiyeti Kanunu", enName: "Condominium Act", number: "634", url: u(5, 634), patterns: [w("KMK"), /Kat Mülkiyeti Kanunu/] },
  { key: "ktk", name: "Karayolları Trafik Kanunu", enName: "Road Traffic Act", number: "2918", url: u(5, 2918), patterns: [w("KTK"), /Karayolları Trafik Kanunu/] },
  { key: "ttk", name: "Türk Ticaret Kanunu", enName: "Turkish Commercial Code", number: "6102", url: u(5, 6102), patterns: [w("TTK"), /Türk Ticaret Kanunu/] },
  { key: "arabuluculuk", name: "Hukuk Uyuşmazlıklarında Arabuluculuk Kanunu", enName: "Act on Mediation in Civil Disputes", number: "6325", url: u(5, 6325), patterns: [/6325 sayılı/, /Arabuluculuk Kanunu/] },
  { key: "tvk", name: "Türk Vatandaşlığı Kanunu", enName: "Turkish Citizenship Act", number: "5901", url: u(5, 5901), patterns: [/5901 sayılı/, /Türk Vatandaşlığı Kanunu/] },
  { key: "yukk", name: "Yabancılar ve Uluslararası Koruma Kanunu", enName: "Act on Foreigners and International Protection", number: "6458", url: u(5, 6458), patterns: [w("YUKK"), /Yabancılar ve Uluslararası Koruma Kanunu/] },
  { key: "uik", name: "Uluslararası İşgücü Kanunu", enName: "International Labour Force Act", number: "6735", url: u(5, 6735), patterns: [/6735 sayılı/, /Uluslararası İşgücü Kanunu/] },
  { key: "tapu", name: "Tapu Kanunu", enName: "Land Registry Act", number: "2644", url: u(3, 2644), patterns: [/2644 sayılı/, w("Tapu Kanunu")] },
  { key: "mohuk", name: "Milletlerarası Özel Hukuk ve Usul Hukuku Hakkında Kanun", enName: "Act on Private International and Procedural Law", number: "5718", url: u(5, 5718), patterns: [w("MÖHUK"), /5718 sayılı/] },
  { key: "dyyk", name: "Doğrudan Yabancı Yatırımlar Kanunu", enName: "Foreign Direct Investment Act", number: "4875", url: u(5, 4875), patterns: [/4875 sayılı/, /Doğrudan Yabancı Yatırımlar Kanunu/] },
  { key: "noterlik", name: "Noterlik Kanunu", enName: "Notary Act", number: "1512", url: u(5, 1512), patterns: [/1512 sayılı/, w("Noterlik Kanunu")] },
  { key: "nhk", name: "Nüfus Hizmetleri Kanunu", enName: "Population Services Act", number: "5490", url: u(5, 5490), patterns: [/5490 sayılı/, /Nüfus Hizmetleri Kanunu/] },
  { key: "vivk", name: "Veraset ve İntikal Vergisi Kanunu", enName: "Inheritance and Transfer Tax Act", number: "7338", url: u(3, 7338), patterns: [/7338 sayılı/, /Veraset ve İntikal Vergisi Kanunu/] },
  { key: "harclar", name: "Harçlar Kanunu", enName: "Fees Act", number: "492", url: u(5, 492), patterns: [/492 sayılı/, w("Harçlar Kanunu")] },
  { key: "kvk", name: "Kurumlar Vergisi Kanunu", enName: "Corporate Tax Act", number: "5520", url: u(5, 5520), patterns: [/5520 sayılı/, /Kurumlar Vergisi Kanunu/] },
  { key: "tkhk", name: "Tüketicinin Korunması Hakkında Kanun", enName: "Consumer Protection Act", number: "6502", url: u(5, 6502), patterns: [w("TKHK"), /6502 sayılı/] },
  { key: "sgk", name: "Sosyal Sigortalar ve Genel Sağlık Sigortası Kanunu", enName: "Social Insurance and General Health Insurance Act", number: "5510", url: u(5, 5510), patterns: [/5510 sayılı/] },
];

export function findMevzuat(text: string): Mevzuat[] {
  return MEVZUAT.filter((m) => m.patterns.some((p) => p.test(text)));
}

// İngilizce metinlerde kanunlar "Law No. 6458" ya da kısaltmayla (TMK/TCC, TBK...) geçer.
const EN_ABBR: Record<string, RegExp> = {
  tmk: /\b(TMK|TCC)\b/,
  tbk: /\bTBK\b/,
  hmk: /\bHMK\b/,
  ttk: /\bTTK\b/,
};

/** İngilizce makalede numarasıyla veya kısaltmasıyla anılan kanunlar. */
export function findMevzuatEn(text: string): Mevzuat[] {
  return MEVZUAT.filter(
    (m) => new RegExp(`No\\.? ?${m.number}(?!\\d)`).test(text) || EN_ABBR[m.key]?.test(text)
  );
}
