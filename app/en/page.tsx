import type { Metadata } from "next";
import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import PracticeAreasTicker from "@/components/PracticeAreasTicker";
import About from "@/components/About";
import PracticeAreas from "@/components/PracticeAreas";
import Process from "@/components/Process";
import GoogleReviews from "@/components/GoogleReviews";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";
import FloatingButtons from "@/components/FloatingButtons";
import RevealOnScroll from "@/components/RevealOnScroll";
import EnGuidesPreview from "@/components/EnGuidesPreview";
import { EN_HOME, hreflangPair } from "@/lib/i18n/routes";
import { EN_HOME_DESCRIPTION, EN_HOME_TITLE } from "@/lib/i18n/enSeo";

export const metadata: Metadata = {
  title: { absolute: EN_HOME_TITLE },
  description: EN_HOME_DESCRIPTION,
  alternates: {
    canonical: EN_HOME,
    languages: hreflangPair("/", EN_HOME),
  },
  openGraph: {
    title: EN_HOME_TITLE,
    description: EN_HOME_DESCRIPTION,
    type: "website",
    locale: "en_US",
    alternateLocale: ["tr_TR"],
    siteName: "Av. Furkan Arıkan Law Office",
    url: EN_HOME,
    images: ["/opengraph-image"],
  },
  twitter: {
    card: "summary_large_image",
    title: EN_HOME_TITLE,
    description: EN_HOME_DESCRIPTION,
    images: ["/opengraph-image"],
  },
};

// Makale, araç ve ilçe bölümleri Türkçe içerik olduğu için İngilizce ana sayfada yer almaz.
export default function EnHome() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <PracticeAreasTicker />
        <About />
        <PracticeAreas />
        <Process />
        <GoogleReviews />
        <EnGuidesPreview />
        <Contact />
      </main>
      <Footer />
      <FloatingButtons />
      <RevealOnScroll />
    </>
  );
}
