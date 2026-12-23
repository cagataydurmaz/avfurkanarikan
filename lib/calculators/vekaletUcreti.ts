// Kaynak: 2026-2027 Avukatlık Asgari Ücret Tarifesi (AAÜT), Resmi Gazete 3 Kasım 2026/33419,
// ek cetvel: ikinci kısım ikinci bölüm sıra 10 (asliye mahkemeleri, 62.000 TL) ve üçüncü kısım
// (resmigazete.gov.tr/eskiler/2026/11/20261103-3-1.pdf, birincil kaynaktan doğrulandı, 2026-12-24).
export const MAKTU_ASGARI_UCRET = 62000;

export const DILIMLER = [
  { ustSinir: 800_000, oran: 0.16 },
  { ustSinir: 1_600_000, oran: 0.15 },
  { ustSinir: 3_200_000, oran: 0.14 },
  { ustSinir: 4_800_000, oran: 0.13 },
  { ustSinir: 7_200_000, oran: 0.11 },
  { ustSinir: 10_400_000, oran: 0.08 },
  { ustSinir: 14_400_000, oran: 0.05 },
  { ustSinir: 19_200_000, oran: 0.03 },
  { ustSinir: 24_800_000, oran: 0.02 },
  { ustSinir: Infinity, oran: 0.01 },
];

export function calculateVekaletUcreti(davaDegeri: number) {
  let kalan = davaDegeri;
  let oncekiSinir = 0;
  let nispiUcret = 0;

  for (const dilim of DILIMLER) {
    if (kalan <= 0) break;
    const dilimGenisligi = dilim.ustSinir - oncekiSinir;
    const buDilimdeKullanilan = Math.min(kalan, dilimGenisligi);
    nispiUcret += buDilimdeKullanilan * dilim.oran;
    kalan -= buDilimdeKullanilan;
    oncekiSinir = dilim.ustSinir;
  }

  nispiUcret = Math.round(nispiUcret * 100) / 100;
  const sonuc = Math.max(nispiUcret, MAKTU_ASGARI_UCRET);

  return { nispiUcret, sonuc };
}
