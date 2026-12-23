import type { MetadataRoute } from "next";
import { posts } from "@/lib/posts";
import { pageModified } from "@/lib/pseo/deep";
import { postEnrichment } from "@/lib/postEnrichment";
import { practiceAreas } from "@/lib/practiceAreas";
import { EN_HOME, enAreaPath } from "@/lib/i18n/routes";
import { enPosts, enPostPath, EN_ARTICLES_BASE } from "@/lib/posts-en";
import { tools } from "@/lib/calculators/tools";
import { besiktas } from "@/lib/pseo/besiktas";
import { besiktasServices } from "@/lib/pseo/besiktasServices";
import { sisli } from "@/lib/pseo/sisli";
import { sisliServices } from "@/lib/pseo/sisliServices";
import { beyoglu } from "@/lib/pseo/beyoglu";
import { beyogluServices } from "@/lib/pseo/beyogluServices";
import { kagithane } from "@/lib/pseo/kagithane";
import { kagithaneServices } from "@/lib/pseo/kagithaneServices";
import { fatih } from "@/lib/pseo/fatih";
import { fatihServices } from "@/lib/pseo/fatihServices";
import { sariyer } from "@/lib/pseo/sariyer";
import { sariyerServices } from "@/lib/pseo/sariyerServices";
import { eyupsultan } from "@/lib/pseo/eyupsultan";
import { eyupsultanServices } from "@/lib/pseo/eyupsultanServices";
import { bayrampasa } from "@/lib/pseo/bayrampasa";
import { bayrampasaServices } from "@/lib/pseo/bayrampasaServices";
import { arnavutkoy } from "@/lib/pseo/arnavutkoy";
import { arnavutkoyServices } from "@/lib/pseo/arnavutkoyServices";
import { bagcilar } from "@/lib/pseo/bagcilar";
import { bagcilarServices } from "@/lib/pseo/bagcilarServices";
import { bahcelievler } from "@/lib/pseo/bahcelievler";
import { bahcelievlerServices } from "@/lib/pseo/bahcelievlerServices";
import { esenler } from "@/lib/pseo/esenler";
import { esenlerServices } from "@/lib/pseo/esenlerServices";
import { zeytinburnu } from "@/lib/pseo/zeytinburnu";
import { zeytinburnuServices } from "@/lib/pseo/zeytinburnuServices";
import { gungoren } from "@/lib/pseo/gungoren";
import { gungorenServices } from "@/lib/pseo/gungorenServices";
import { bakirkoy } from "@/lib/pseo/bakirkoy";
import { bakirkoyServices } from "@/lib/pseo/bakirkoyServices";
import { esenyurt } from "@/lib/pseo/esenyurt";
import { esenyurtServices } from "@/lib/pseo/esenyurtServices";
import { beylikduzu } from "@/lib/pseo/beylikduzu";
import { beylikduzuServices } from "@/lib/pseo/beylikduzuServices";
import { buyukcekmece } from "@/lib/pseo/buyukcekmece";
import { buyukcekmeceServices } from "@/lib/pseo/buyukcekmeceServices";
import { silivri } from "@/lib/pseo/silivri";
import { silivriServices } from "@/lib/pseo/silivriServices";
import { catalca } from "@/lib/pseo/catalca";
import { catalcaServices } from "@/lib/pseo/catalcaServices";
import { kucukcekmece } from "@/lib/pseo/kucukcekmece";
import { kucukcekmeceServices } from "@/lib/pseo/kucukcekmeceServices";
import { basaksehir } from "@/lib/pseo/basaksehir";
import { basaksehirServices } from "@/lib/pseo/basaksehirServices";
import { avcilar } from "@/lib/pseo/avcilar";
import { avcilarServices } from "@/lib/pseo/avcilarServices";
import { beykoz } from "@/lib/pseo/beykoz";
import { beykozServices } from "@/lib/pseo/beykozServices";
import { gaziosmanpasa } from "@/lib/pseo/gaziosmanpasa";
import { gaziosmanpasaServices } from "@/lib/pseo/gaziosmanpasaServices";
import { sultangazi } from "@/lib/pseo/sultangazi";
import { sultangaziServices } from "@/lib/pseo/sultangaziServices";
import { uskudar } from "@/lib/pseo/uskudar";
import { uskudarServices } from "@/lib/pseo/uskudarServices";
import { kadikoy } from "@/lib/pseo/kadikoy";
import { kadikoyServices } from "@/lib/pseo/kadikoyServices";
import { atasehir } from "@/lib/pseo/atasehir";
import { atasehirServices } from "@/lib/pseo/atasehirServices";
import { umraniye } from "@/lib/pseo/umraniye";
import { umraniyeServices } from "@/lib/pseo/umraniyeServices";
import { maltepe } from "@/lib/pseo/maltepe";
import { maltepeServices } from "@/lib/pseo/maltepeServices";
import { kartal } from "@/lib/pseo/kartal";
import { kartalServices } from "@/lib/pseo/kartalServices";
import { pendik } from "@/lib/pseo/pendik";
import { pendikServices } from "@/lib/pseo/pendikServices";
import { sancaktepe } from "@/lib/pseo/sancaktepe";
import { sancaktepeServices } from "@/lib/pseo/sancaktepeServices";
import { sultanbeyli } from "@/lib/pseo/sultanbeyli";
import { sultanbeyliServices } from "@/lib/pseo/sultanbeyliServices";
import { cekmekoy } from "@/lib/pseo/cekmekoy";
import { cekmekoyServices } from "@/lib/pseo/cekmekoyServices";
import { sile } from "@/lib/pseo/sile";
import { sileServices } from "@/lib/pseo/sileServices";
import { tuzla } from "@/lib/pseo/tuzla";
import { tuzlaServices } from "@/lib/pseo/tuzlaServices";
import { adalar } from "@/lib/pseo/adalar";
import { adalarServices } from "@/lib/pseo/adalarServices";
import type { PseoDistrict, PseoService } from "@/lib/pseo/types";

const BASE_URL = "https://furkanarikan.av.tr";

const pseoGroups: { district: PseoDistrict; services: PseoService[] }[] = [
  { district: besiktas, services: besiktasServices },
  { district: sisli, services: sisliServices },
  { district: beyoglu, services: beyogluServices },
  { district: kagithane, services: kagithaneServices },
  { district: fatih, services: fatihServices },
  { district: sariyer, services: sariyerServices },
  { district: eyupsultan, services: eyupsultanServices },
  { district: bayrampasa, services: bayrampasaServices },
  { district: arnavutkoy, services: arnavutkoyServices },
  { district: bagcilar, services: bagcilarServices },
  { district: bahcelievler, services: bahcelievlerServices },
  { district: esenler, services: esenlerServices },
  { district: zeytinburnu, services: zeytinburnuServices },
  { district: gungoren, services: gungorenServices },
  { district: bakirkoy, services: bakirkoyServices },
  { district: esenyurt, services: esenyurtServices },
  { district: beylikduzu, services: beylikduzuServices },
  { district: buyukcekmece, services: buyukcekmeceServices },
  { district: silivri, services: silivriServices },
  { district: catalca, services: catalcaServices },
  { district: kucukcekmece, services: kucukcekmeceServices },
  { district: basaksehir, services: basaksehirServices },
  { district: avcilar, services: avcilarServices },
  { district: beykoz, services: beykozServices },
  { district: gaziosmanpasa, services: gaziosmanpasaServices },
  { district: sultangazi, services: sultangaziServices },
  { district: uskudar, services: uskudarServices },
  { district: kadikoy, services: kadikoyServices },
  { district: atasehir, services: atasehirServices },
  { district: umraniye, services: umraniyeServices },
  { district: maltepe, services: maltepeServices },
  { district: kartal, services: kartalServices },
  { district: pendik, services: pendikServices },
  { district: sancaktepe, services: sancaktepeServices },
  { district: sultanbeyli, services: sultanbeyliServices },
  { district: cekmekoy, services: cekmekoyServices },
  { district: sile, services: sileServices },
  { district: tuzla, services: tuzlaServices },
  { district: adalar, services: adalarServices },
];

const allPseoServices = pseoGroups.flatMap((g) =>
  g.services.map((service) => ({ service, lastModified: new Date(pageModified(g.district.slug, service.slug, g.district.publishedDate)) }))
);

// lastmod gerçek içerik değişikliğini yansıtmalı; build zamanı kullanılmaz.
const HOME_UPDATED = new Date("2026-09-30");
const TOOLS_INDEX_UPDATED = new Date("2026-09-30");
const PRIVACY_UPDATED = new Date("2026-07-11");
const PRACTICE_AREAS_UPDATED = new Date("2026-07-19");
const TOOL_UPDATED: Record<string, Date> = {
  "kira-artisi-hesaplama": new Date("2026-12-24"),
  "nafaka-artisi-hesaplama": new Date("2026-12-24"),
  "vekalet-ucreti-hesaplama": new Date("2026-12-24"),
};
const TOOL_DEFAULT_UPDATED = new Date("2026-07-18");
const EN_PAGES_UPDATED = new Date("2026-12-21");
const PROFILE_UPDATED = new Date("2026-12-24");
// 24.12.2026: süre ve haciz sınırı ifadeleri kanun metnine göre düzeltilen alanlar
const AREA_UPDATED: Record<string, Date> = Object.fromEntries(
  ["ceza-hukuku", "miras-hukuku", "borclar-hukuku", "icra-iflas-hukuku"].map((slug) => [slug, new Date("2026-12-24")])
);

export default function sitemap(): MetadataRoute.Sitemap {
  const latestPostDate = new Date(
    Math.max(...posts.map((p) => new Date(p.date).getTime()))
  );

  // Türkçe sayfa ile İngilizce karşılığı için hreflang
  const langs = (tr: string, en: string) => ({
    languages: { tr: `${BASE_URL}${tr}`, en: `${BASE_URL}${en}`, "x-default": `${BASE_URL}${tr}` },
  });

  const staticPages: MetadataRoute.Sitemap = [
    {
      url: BASE_URL,
      lastModified: HOME_UPDATED,
      changeFrequency: "monthly",
      priority: 1.0,
      alternates: langs("", EN_HOME),
    },
    {
      url: `${BASE_URL}/makaleler`,
      lastModified: latestPostDate,
      changeFrequency: "weekly",
      priority: 0.8,
    },
    {
      url: `${BASE_URL}/araclar`,
      lastModified: TOOLS_INDEX_UPDATED,
      changeFrequency: "weekly",
      priority: 0.8,
    },
    {
      url: `${BASE_URL}/hakkimda`,
      lastModified: PROFILE_UPDATED,
      changeFrequency: "monthly",
      priority: 0.8,
      alternates: langs("/hakkimda", "/en/about"),
    },
    {
      url: `${BASE_URL}/ilceler`,
      lastModified: HOME_UPDATED,
      changeFrequency: "monthly",
      priority: 0.8,
    },
    {
      url: `${BASE_URL}/gizlilik-politikasi`,
      lastModified: PRIVACY_UPDATED,
      changeFrequency: "yearly",
      priority: 0.3,
    },
    {
      url: `${BASE_URL}/dolandiricilik-uyarisi`,
      lastModified: new Date("2026-11-17"),
      changeFrequency: "yearly",
      priority: 0.3,
    },
  ];

  const practiceAreaPages: MetadataRoute.Sitemap = practiceAreas.map((area) => ({
    url: `${BASE_URL}/calisma-alanlari/${area.slug}`,
    lastModified: AREA_UPDATED[area.slug] ?? PRACTICE_AREAS_UPDATED,
    changeFrequency: "monthly" as const,
    priority: 0.9,
    ...(enAreaPath(area.slug) && {
      alternates: langs(`/calisma-alanlari/${area.slug}`, enAreaPath(area.slug)!),
    }),
  }));

  // İngilizce sayfalar (ana sayfa + çalışma alanları), Türkçe karşılıklarıyla
  const englishPages: MetadataRoute.Sitemap = [
    {
      url: `${BASE_URL}${EN_HOME}`,
      lastModified: EN_PAGES_UPDATED,
      changeFrequency: "monthly" as const,
      priority: 0.7,
      alternates: langs("", EN_HOME),
    },
    ...practiceAreas.flatMap((area) => {
      const en = enAreaPath(area.slug);
      return en
        ? [
            {
              url: `${BASE_URL}${en}`,
              // Vergi sayfasında yalnızca İngilizce çeviri düzeltildi
              lastModified: area.slug === "vergi-hukuku" ? new Date("2026-12-24") : AREA_UPDATED[area.slug] ?? EN_PAGES_UPDATED,
              changeFrequency: "monthly" as const,
              priority: 0.6,
              alternates: langs(`/calisma-alanlari/${area.slug}`, en),
            },
          ]
        : [];
    }),
    {
      url: `${BASE_URL}/en/about`,
      lastModified: PROFILE_UPDATED,
      changeFrequency: "monthly" as const,
      priority: 0.6,
      alternates: langs("/hakkimda", "/en/about"),
    },
    {
      url: `${BASE_URL}${EN_ARTICLES_BASE}`,
      lastModified: EN_PAGES_UPDATED,
      changeFrequency: "weekly" as const,
      priority: 0.6,
    },
    ...enPosts.map((p) => ({
      url: `${BASE_URL}${enPostPath(p.slug)}`,
      lastModified: new Date(p.date),
      changeFrequency: "monthly" as const,
      priority: 0.6,
    })),
  ];

  const postPages: MetadataRoute.Sitemap = posts.map((post) => ({
    url: `${BASE_URL}/makaleler/${post.slug}`,
    lastModified: new Date(postEnrichment[post.slug]?.updated ?? post.date),
    changeFrequency: "monthly" as const,
    priority: 0.7,
  }));

  const pseoPages: MetadataRoute.Sitemap = allPseoServices.map(({ service, lastModified }) => ({
    url: `${BASE_URL}/${service.urlSlug}`,
    lastModified,
    changeFrequency: "monthly" as const,
    priority: service.slug === "avukat" ? 0.8 : 0.6,
  }));

  const toolPages: MetadataRoute.Sitemap = tools.map((tool) => ({
    url: `${BASE_URL}/${tool.slug}`,
    lastModified: TOOL_UPDATED[tool.slug] ?? TOOL_DEFAULT_UPDATED,
    changeFrequency: "monthly" as const,
    priority: 0.7,
  }));

  return [...staticPages, ...practiceAreaPages, ...englishPages, ...postPages, ...pseoPages, ...toolPages];
}
