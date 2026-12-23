import type { Metadata } from "next";
import Link from "next/link";
import LawyerProfile, { profileJsonLd, type ProfileContent } from "@/components/LawyerProfile";
import { practiceAreas } from "@/lib/practiceAreas";
import { posts } from "@/lib/posts";
import { hreflangPair } from "@/lib/i18n/routes";

const TITLE = "Av. Furkan Arıkan Kimdir? | İstanbul Barosu 72621";
const DESCRIPTION =
  "Av. Furkan Arıkan: İstanbul Barosu'na 72621 sicil numarasıyla kayıtlı avukat, MEF Üniversitesi Hukuk Fakültesi 2019 mezunu. Eğitim, çalışma alanları ve yazıları.";

export const metadata: Metadata = {
  title: { absolute: TITLE },
  description: DESCRIPTION,
  alternates: { canonical: "/hakkimda", languages: hreflangPair("/hakkimda", "/en/about") },
  openGraph: {
    title: TITLE,
    description: DESCRIPTION,
    type: "profile",
    locale: "tr_TR",
    url: "/hakkimda",
    images: ["/opengraph-image"],
  },
};

const latest = [...posts].sort((a, b) => b.date.localeCompare(a.date)).slice(0, 8);
const link = "font-medium underline";

const content: ProfileContent = {
  lang: "tr",
  home: { href: "/", label: "Ana Sayfa" },
  breadcrumb: "Av. Furkan Arıkan",
  role: "Avukat, İstanbul Barosu",
  intro:
    "Bu sayfa, bir avukatla görüşmeden önce merak edilen bilgileri bir araya getirir: kayıtlı olduğu baro, eğitimi, baktığı dosyalar, kullandığı diller ve yayımladığı yazılar.",
  factsTitle: "Kısa bilgi",
  facts: [
    { label: "Unvan", value: "Avukat" },
    { label: "Baro ve sicil", value: "İstanbul Barosu, 72621" },
    { label: "Mezuniyet", value: "MEF Üniversitesi Hukuk Fakültesi, 2019" },
    { label: "Görüşme dilleri", value: "Türkçe, İngilizce" },
    { label: "Büro", value: "Sinanpaşa Mh. Şht. Asım Cd. No:37/12, Beşiktaş", href: "https://maps.app.goo.gl/WZaamb3xkA74MTkW6" },
    { label: "Telefon", value: "+90 535 487 40 99", href: "tel:+905354874099" },
    { label: "E-posta", value: "av.furkanarikan1@gmail.com", href: "mailto:av.furkanarikan1@gmail.com" },
    { label: "Çalışma saatleri", value: "Hafta içi 09:00 - 18:00" },
    { label: "LinkedIn", value: "Furkan Arıkan", href: "https://www.linkedin.com/in/avfurkanar%C4%B1kan/" },
  ],
  sections: [
    {
      heading: "Hangi dosyalarla ilgileniyor?",
      paragraphs: [
        "Dosyaların ağırlığı üç alanda toplanır: soruşturma ve kovuşturmada müdafilik, işçi ile işveren arasındaki alacak ve işe iade uyuşmazlıkları, kira ve taşınmaz davaları. Aşağıdaki sayfalarda her alanın süreci, süreleri ve sık sorulan soruları yer alır.",
      ],
      links: practiceAreas.map((a) => ({ href: `/calisma-alanlari/${a.slug}`, label: a.title })),
    },
    {
      heading: "Baro kaydı nasıl teyit edilir?",
      paragraphs: [
        <>
          Bir kişinin avukat olup olmadığı, bağlı olduğu barodan öğrenilebilir. Av. Furkan Arıkan için{" "}
          <a href="https://www.istanbulbarosu.org.tr" target="_blank" rel="noopener noreferrer" className={link}>
            İstanbul Barosu
          </a>
          &apos;na 72621 sicil numarası sorulabilir.
        </>,
        <>
          Adını kullanarak para ya da kişisel bilgi isteyen kişiler olduğu bildirilmiştir. Şüpheli bir arama aldıysanız{" "}
          <Link href="/dolandiricilik-uyarisi" className={link}>
            dolandırıcılık uyarısı
          </Link>{" "}
          sayfasındaki resmî iletişim kanallarını kullanın.
        </>,
      ],
    },
    {
      heading: "Yazıları",
      paragraphs: [
        "Makaleler kendi imzasıyla yayımlanır. Metinlerde dayanılan kanun maddesi gösterilir ve mevzuat.gov.tr bağlantısı verilir. Yazılar genel bilgi içindir; somut bir dosya hakkında görüş yerine geçmez.",
      ],
      links: [
        ...latest.map((p) => ({ href: `/makaleler/${p.slug}`, label: p.title })),
        { href: "/makaleler", label: "Tüm makaleler" },
      ],
    },
    {
      heading: "Görüşme talebi",
      paragraphs: [
        "Randevu için telefon veya WhatsApp kullanılabilir. Görüşme büroda ya da çevrim içi yapılır ve ücrete tabidir. Randevuya elinizdeki sözleşme, tebligat veya karar örneğiyle gelmeniz değerlendirmeyi kolaylaştırır; tebliğ tarihini ayrıca not edin, çünkü birçok süre bu tarihten işler.",
      ],
      links: [{ href: "/#iletisim", label: "İletişim bölümü" }],
    },
  ],
};

export default function HakkimdaPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(profileJsonLd("/hakkimda", "tr", "Av. Furkan Arıkan", "Ana Sayfa")) }}
      />
      <LawyerProfile content={content} />
    </>
  );
}
