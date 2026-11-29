import type { Metadata } from "next";
import { pseoTitle } from "@/lib/pseo/pseoTitle";
import ToolRelated from "@/components/calculators/ToolRelated";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import FloatingButtons from "@/components/FloatingButtons";
import DavaHarciForm from "@/components/calculators/DavaHarciForm";
import ToolBreadcrumb from "@/components/calculators/ToolBreadcrumb";
import Link from "next/link";
import ToolExplainer, { formatTL } from "@/components/calculators/ToolExplainer";
import { BASVURMA_HARCI, NISPI_HARC_ORANI, calculateDavaHarci } from "@/lib/calculators/davaHarci";
import LawyerByline from "@/components/LawyerByline";

export const metadata: Metadata = {
  title: pseoTitle("Dava Harcı Hesaplama 2026 (Peşin ve Başvurma Harcı)"),
  description:
    "Mahkeme türü ve dava değerine göre dava açılışında ödenecek başvurma harcı ve peşin harcı hesaplayın.",
  alternates: {
    canonical: "/dava-harci-hesaplama",
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebApplication",
      "@id": "https://furkanarikan.av.tr/dava-harci-hesaplama#tool",
      name: "Dava Harcı Hesaplama",
      url: "https://furkanarikan.av.tr/dava-harci-hesaplama",
      description: "Mahkeme türü ve dava değerine göre başvurma harcı ve peşin harcı hesaplayan ücretsiz araç.",
      applicationCategory: "UtilitiesApplication",
      operatingSystem: "Web",
      isAccessibleForFree: true,
      offers: { "@type": "Offer", price: "0", priceCurrency: "TRY" },
      author: { "@id": "https://furkanarikan.av.tr/#person" },
    },
    {
      "@type": "FAQPage",
      mainEntity: [
        {
          "@type": "Question",
          name: "Dava açarken hangi harçlar ödenir?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Dava açılışında maktu (sabit) başvurma harcı ve konusu para olan davalarda ayrıca dava değerinin binde 68,31'i oranındaki nispi harcın 1/4'ü olan peşin harç ödenir. Nispi harcın kalan 3/4'ü karar kesinleştiğinde tahsil edilir.",
          },
        },
        {
          "@type": "Question",
          name: "Başvurma harcı mahkeme türüne göre değişir mi?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Evet. 2026 itibarıyla Sulh Hukuk Mahkemesi'nde 335,20 TL, Asliye Hukuk/Ticaret/Aile/İdare Mahkemelerinde 732,00 TL, Bölge Adliye Mahkemesi ve Yargıtay'da 1.124,50 TL maktu başvurma harcı uygulanır.",
          },
        },
      ],
    },
    {
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Ana Sayfa", item: "https://furkanarikan.av.tr" },
        { "@type": "ListItem", position: 2, name: "Araçlar", item: "https://furkanarikan.av.tr/araclar" },
        { "@type": "ListItem", position: 3, name: "Dava Harcı Hesaplama", item: "https://furkanarikan.av.tr/dava-harci-hesaplama" },
      ],
    },
  ],
};

const ORNEK_DEGER = 100000;
const ORNEK = calculateDavaHarci("asliyeHukuk", ORNEK_DEGER);
const NISPI_BINDE = (NISPI_HARC_ORANI * 1000).toLocaleString("tr-TR", { maximumFractionDigits: 2 });

export default function DavaHarciHesaplamaPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <Navbar />

      <div className="pt-28 pb-16" style={{ backgroundColor: "#14342B" }}>
        <div className="max-w-3xl mx-auto px-5 md:px-8">
          <div className="flex items-center gap-3 mb-3">
            <div className="h-px w-10" style={{ backgroundColor: "#C5A880" }} aria-hidden="true" />
            <span className="text-xs tracking-widest uppercase font-semibold" style={{ color: "#C5A880" }}>
              Ücretsiz Araç · Yargılama Giderleri
            </span>
          </div>
          <h1 className="text-3xl md:text-5xl font-bold mb-4" style={{ color: "#F4EDE4", fontFamily: "var(--font-heading), Georgia, serif" }}>
            Dava Harcı Hesaplama
          </h1>
          <p className="text-sm max-w-xl leading-relaxed" style={{ color: "rgba(244,237,228,0.65)" }}>
            Mahkeme türü ve dava değerine göre dava açılışında ödenecek harçları hesaplayın.
          </p>
          <LawyerByline className="mt-6" />
        </div>
      </div>

      <ToolBreadcrumb current="Dava Harcı Hesaplama" />

      <main className="py-16 md:py-20 min-h-screen" style={{ backgroundColor: "#F4EDE4" }}>
        <div className="max-w-3xl mx-auto px-5 md:px-8">
          <DavaHarciForm />

          <ToolExplainer
            title="Dava harcı nasıl hesaplanır?"
            sections={[
              {
                heading: "Nasıl hesaplanır?",
                body: (
                  <>
                    <p>
                      Dava açılışında iki kalem birlikte ödenir. Birincisi mahkeme türüne göre sabit
                      olan başvurma harcıdır: Sulh Hukuk Mahkemesi&apos;nde{" "}
                      {formatTL(BASVURMA_HARCI.sulhHukuk)}, Asliye Hukuk/Ticaret/Aile/İdare
                      mahkemelerinde {formatTL(BASVURMA_HARCI.asliyeHukuk)}, Bölge Adliye
                      Mahkemesi ve Yargıtay&apos;da {formatTL(BASVURMA_HARCI.bolgeYargitay)}.
                    </p>
                    <p>
                      İkincisi, konusu para olan davalarda alınan nispi harçtır. Nispi harcın
                      tamamı dava değerinin binde {NISPI_BINDE}&apos;idir; ancak açılışta bunun
                      yalnızca dörtte biri (peşin harç) yatırılır, kalan dörtte üç davanın
                      sonunda tahsil edilir. Örneğin {formatTL(ORNEK_DEGER, 0)} değerli bir
                      alacak davasında Asliye Hukuk Mahkemesi&apos;nde peşin harç{" "}
                      {formatTL(ORNEK.pesinHarc)}, başvurma harcıyla birlikte açılış toplamı{" "}
                      {formatTL(ORNEK.acilisToplami)} olur.
                    </p>
                  </>
                ),
              },
              {
                heading: "Hangi bilgiler gerekir?",
                body: (
                  <ul>
                    <li>Davanın görüleceği mahkeme türü</li>
                    <li>
                      Dava değeri: talep edilen para miktarı ya da dava konusu şeyin değeri.
                      Konusu para olmayan davalarda (ör. boşanma) bu alan boş bırakılır.
                    </li>
                    <li>
                      Dava tarihine kadar işlemiş faizi de talep ediyorsanız bu tutar dava
                      değerine eklenir; dava tarihinden sonra işleyecek faiz ise eklenmez.
                    </li>
                  </ul>
                ),
              },
              {
                heading: "Dikkat edilmesi gerekenler",
                body: (
                  <ul>
                    <li>
                      Harç dışında tebligat, bilirkişi, keşif ve tanık giderleri için ayrıca gider
                      avansı yatırılır; bunlar sonuca dahil değildir.
                    </li>
                    <li>
                      Konusu para olmayan davalarda ayrıca maktu harç kalemleri doğabilir; araç bu
                      durumda yalnızca başvurma harcını gösterir.
                    </li>
                    <li>
                      Dava değeri sonradan artırılırsa artan kısım için ek harç ödenir; bunun için{" "}
                      <Link href="/islah-harci-hesaplama" className="underline font-medium" style={{ color: "#14342B" }}>
                        Islah Harcı Hesaplama
                      </Link>{" "}
                      aracını kullanabilirsiniz.
                    </li>
                    <li>
                      Sonuç bilgilendirme amaçlıdır; kesin tutar dava açılışında mahkeme
                      veznesince hesaplanır.
                    </li>
                  </ul>
                ),
              },
            ]}
          />

          <p className="text-xs leading-relaxed mt-8" style={{ color: "#8A9A93" }}>
            Bu araç bilgilendirme amaçlıdır, hukuki tavsiye niteliği taşımaz. Harç tutarları her
            yıl Ocak ayında yeniden değerleme oranıyla güncellenir.
          </p>

          <ToolRelated links={[{ href: "/islah-harci-hesaplama", label: "Islah Harcı Hesaplama" }, { href: "/vekalet-ucreti-hesaplama", label: "Vekalet Ücreti Hesaplama" }, { href: "/calisma-alanlari/borclar-hukuku", label: "Borçlar Hukuku: alacak davaları ve zamanaşımı" }]} />
        </div>
      </main>

      <Footer />
      <FloatingButtons />
    </>
  );
}
