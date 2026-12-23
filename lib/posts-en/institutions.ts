// İngilizce makalelerin altında gösterilen resmî kurum siteleri (adresler açılarak kontrol edildi).
type Institution = { name: string; url: string };

const MIGRATION: Institution = { name: "Presidency of Migration Management", url: "https://en.goc.gov.tr" };
const E_IKAMET: Institution = { name: "e-İkamet, online residence permit applications", url: "https://e-ikamet.goc.gov.tr" };
const POPULATION: Institution = { name: "General Directorate of Population and Citizenship Affairs (NVİ)", url: "https://www.nvi.gov.tr" };
const LAND: Institution = { name: "General Directorate of Land Registry and Cadastre (TKGM)", url: "https://www.tkgm.gov.tr" };
const TAX: Institution = { name: "Revenue Administration (GİB)", url: "https://www.gib.gov.tr" };
const LABOUR: Institution = { name: "Ministry of Labour and Social Security", url: "https://www.csgb.gov.tr" };
const MERSIS: Institution = { name: "MERSİS, Central Trade Registry System", url: "https://mersis.ticaret.gov.tr" };
const INVEST: Institution = { name: "Investment and Finance Office of the Presidency", url: "https://www.invest.gov.tr/en" };
const CONSULATE: Institution = { name: "Turkish consular services", url: "https://www.konsolosluk.gov.tr" };
const APOSTILLE: Institution = { name: "HCCH list of apostille authorities by country", url: "https://www.hcch.net/en/instruments/conventions/authorities1/?cid=41" };
const TUIK: Institution = { name: "Turkish Statistical Institute (TÜİK), consumer price data", url: "https://veriportali.tuik.gov.tr" };

export const enPostInstitutions: Record<string, Institution[]> = {
  "turkish-citizenship-by-investment": [POPULATION, LAND, INVEST],
  "buying-property-in-turkey-as-a-foreigner": [LAND, TAX],
  "residence-permit-in-turkey": [MIGRATION, E_IKAMET],
  "work-permit-in-turkey": [LABOUR],
  "deportation-and-entry-ban-in-turkey": [MIGRATION],
  "divorce-in-turkey-for-foreigners": [POPULATION, APOSTILLE],
  "renting-in-turkey-tenant-rights-and-eviction": [TUIK],
  "inheritance-in-turkey-for-foreigners": [TAX, LAND],
  "company-formation-in-turkey-for-foreigners": [MERSIS, INVEST],
  "power-of-attorney-in-turkey-from-abroad": [CONSULATE, APOSTILLE],
};
