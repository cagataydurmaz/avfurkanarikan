import type { Metadata } from "next";
import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import PracticeAreasTicker from "@/components/PracticeAreasTicker";
import About from "@/components/About";
import PracticeAreas from "@/components/PracticeAreas";
import Process from "@/components/Process";
import ToolsPreview from "@/components/ToolsPreview";
import BlogPreview from "@/components/BlogPreview";
import GoogleReviews from "@/components/GoogleReviews";
import Contact from "@/components/Contact";
import ServiceRegionsSection from "@/components/ServiceRegionsSection";
import Footer from "@/components/Footer";
import FloatingButtons from "@/components/FloatingButtons";
import RevealOnScroll from "@/components/RevealOnScroll";
import { posts } from "@/lib/posts";
import { EN_HOME, hreflangPair } from "@/lib/i18n/routes";

// Kök düzenin başlık/açıklaması geçerli; yalnızca İngilizce karşılık bildirilir
export const metadata: Metadata = {
  alternates: {
    canonical: "/",
    languages: hreflangPair("/", EN_HOME),
  },
};

export default function Home() {
  const recentPosts = posts.slice(0, 3);

  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <PracticeAreasTicker />
        <About />
        <PracticeAreas />
        <Process />
        <ToolsPreview />
        <BlogPreview posts={recentPosts} />
        <GoogleReviews />
        <ServiceRegionsSection />
        <Contact />
      </main>
      <Footer />
      <FloatingButtons />
      <RevealOnScroll />
    </>
  );
}
