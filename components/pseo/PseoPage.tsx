import Link from "next/link";
import Logo from "@/components/Logo";
import Image from "next/image";
import type { PseoDistrict, PseoService } from "@/lib/pseo/types";
import { getPostBySlug } from "@/lib/posts";
import { COURTHOUSES, ADLIYE_DISTRICTS } from "@/lib/calculators/adliyeBulucu";
import ContactForm from "@/components/ContactForm";
import MapEmbed from "@/components/MapEmbed";
import MevzuatKaynak from "@/components/MevzuatKaynak";
import { getDeep, pageModified } from "@/lib/pseo/deep";
import { formatTrDate } from "@/lib/postEnrichment";
import FloatingButtons from "@/components/FloatingButtons";
import RevealOnScroll from "@/components/RevealOnScroll";
import TrackedLink from "@/components/TrackedLink";
import SituationGuide from "@/components/pseo/SituationGuide";
import ProcessTimeline from "@/components/pseo/ProcessTimeline";
import { GUIDES, GUIDE_PAGES, fill } from "@/lib/pseo/guides";
import { HERO_TAGLINES } from "@/lib/pseo/heroTaglines";

export default function PseoPage({
  district,
  service,
  allServices,
}: {
  district: PseoDistrict;
  service: PseoService;
  allServices: PseoService[];
}) {
  const otherServices = allServices.filter((s) => s.slug !== service.slug);
  const guide = GUIDE_PAGES.has(`${district.slug}:${service.slug}`) ? GUIDES[service.slug] : undefined;
  const districtInfo = {
    slug: district.slug,
    name: district.name,
    locative: district.locative,
    courthouse: district.courthouse,
  };
  // İlk ekranda kısa cümle; ilçeye özgü uzun giriş metni "{İlçe} Hakkında" bölümüne taşınır.
  const tagline = HERO_TAGLINES[service.slug];
  const relatedPosts = service.relatedPostSlugs
    .map((slug) => getPostBySlug(slug))
    .filter((post): post is NonNullable<typeof post> => Boolean(post));

  return (
    <>
      {/* Minimal top bar - deliberately not the main site nav */}
      <header className="py-5" style={{ backgroundColor: "#14342B" }}>
        <div className="max-w-5xl mx-auto px-5 md:px-8 flex items-center justify-between">
          <Link href="/" className="inline-block" aria-label="Av. Furkan Arıkan Hukuk Bürosu – Ana sayfa">
            <Logo size="nav" />
          </Link>
          <TrackedLink
            channel="phone"
            label={`${district.slug}-${service.slug}-topbar`}
            href="tel:+905354874099"
            className="text-sm font-medium hidden sm:inline-flex items-center gap-2"
            style={{ color: "#C5A880" }}
          >
            +90 535 487 40 99
          </TrackedLink>
        </div>
      </header>

      {/* Breadcrumb */}
      <nav
        aria-label="Breadcrumb"
        className="py-2.5"
        style={{ backgroundColor: "#14342B", borderTop: "1px solid rgba(197,168,128,0.15)" }}
      >
        <div className="max-w-5xl mx-auto px-5 md:px-8">
          <ol className="flex items-center flex-wrap gap-x-2 text-xs">
            <li>
              <Link href="/" className="hover:underline" style={{ color: "rgba(244,237,228,0.5)" }}>
                Ana Sayfa
              </Link>
            </li>
            {service.slug === "avukat" ? (
              <>
                <li aria-hidden="true" style={{ color: "rgba(244,237,228,0.25)" }}>/</li>
                <li style={{ color: "#C5A880" }} aria-current="page">
                  {district.name} Avukat
                </li>
              </>
            ) : (
              <>
                <li aria-hidden="true" style={{ color: "rgba(244,237,228,0.25)" }}>/</li>
                <li>
                  <Link
                    href={`/${district.slug}-avukat`}
                    className="hover:underline"
                    style={{ color: "rgba(244,237,228,0.5)" }}
                  >
                    {district.name} Avukat
                  </Link>
                </li>
                <li aria-hidden="true" style={{ color: "rgba(244,237,228,0.25)" }}>/</li>
                <li style={{ color: "#C5A880" }} aria-current="page">
                  {service.name}
                </li>
              </>
            )}
          </ol>
        </div>
      </nav>

      <main>
        {/* 1. HERO */}
        <section className="py-10 md:py-20" style={{ background: "linear-gradient(135deg, #0d2420 0%, #14342B 60%, #1B3A2F 100%)" }}>
          <div className="max-w-3xl mx-auto px-5 md:px-8 text-center">
            <p className="text-xs tracking-widest uppercase mb-4 font-medium" style={{ color: "#C5A880" }}>
              {district.name} · İstanbul
            </p>
            <h1
              className="text-3xl md:text-5xl font-bold mb-3 md:mb-4 leading-tight"
              style={{ color: "#F4EDE4", fontFamily: "var(--font-heading), Georgia, serif" }}
            >
              {service.heroTitle}
            </h1>
            <p className="text-base md:text-lg leading-relaxed mb-5 max-w-xl mx-auto" style={{ color: "rgba(244,237,228,0.8)" }}>
              {tagline ?? service.heroSubtitle}
            </p>
            {/* Yerel bilgi etiketleri */}
            <ul className="flex flex-wrap justify-center gap-2 mb-7 text-xs" aria-label={`${district.name} bilgileri`}>
              {district.neighborhoods.length > 0 && (
                <li className="pseo-chip">
                  <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="#C5A880" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <path d="M20 10c0 6-8 12-8 12S4 16 4 10a8 8 0 1 1 16 0z" />
                    <circle cx="12" cy="10" r="3" />
                  </svg>
                  {district.neighborhoods.slice(0, 3).join(" · ")}
                </li>
              )}
              <li className="pseo-chip">
                <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="#C5A880" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M12 3v18M5 21h14M3 7h18M6 7l-3 6a3 3 0 0 0 6 0L6 7zM18 7l-3 6a3 3 0 0 0 6 0l-3-6z" />
                </svg>
                {district.courthouse}
              </li>
            </ul>
            <div className="flex flex-col sm:flex-row gap-3 sm:gap-4 justify-center">
              <TrackedLink
                channel="whatsapp"
                label={`${district.slug}-${service.slug}-hero`}
                href="https://wa.me/905354874099?text=Merhaba%2C%20hukuki%20danışmanlık%20almak%20istiyorum."
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2.5 px-7 py-3.5 rounded-xl text-sm font-semibold transition-all duration-300 ease-out hover:opacity-90"
                style={{ backgroundColor: "#25D366", color: "#fff" }}
              >
                WhatsApp ile Yazın
              </TrackedLink>
              <TrackedLink
                channel="phone"
                label={`${district.slug}-${service.slug}-hero`}
                href="tel:+905354874099"
                className="inline-flex items-center justify-center gap-2.5 px-7 py-3.5 rounded-xl text-sm font-semibold border transition-all duration-300 ease-out hover:bg-white/10"
                style={{ color: "#C5A880", borderColor: "#C5A880" }}
              >
                Hemen Arayın
              </TrackedLink>
            </div>
            {/* Avukat kimliği: fotoğraf + baro sicili */}
            <div className="mt-7 pt-5 flex items-center justify-center gap-3" style={{ borderTop: "1px solid rgba(197,168,128,0.2)" }}>
              <div className="relative w-11 h-11 rounded-full overflow-hidden flex-shrink-0" style={{ border: "2px solid #C5A880" }}>
                <Image
                  src="/furkan-arikan-cuppe.jpg"
                  alt="Av. Furkan Arıkan"
                  fill
                  sizes="44px"
                  className="object-cover object-center"
                />
              </div>
              <div className="text-left">
                <p className="text-sm font-medium" style={{ color: "#F4EDE4" }}>Av. Furkan Arıkan</p>
                <p className="text-xs" style={{ color: "rgba(244,237,228,0.6)" }}>
                  İstanbul Barosu · Sicil No: 72621<span className="hidden sm:inline"> · MEF Hukuk (2019)</span>
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* 2. ABOUT */}
        <section className="py-10 md:py-14" style={{ backgroundColor: "#F4EDE4" }}>
          <div data-reveal className="max-w-3xl mx-auto px-5 md:px-8">
            <h2 className="text-2xl font-bold mb-3" style={{ color: "#14342B", fontFamily: "var(--font-heading), Georgia, serif" }}>
              Av. Furkan Arıkan Hakkında
            </h2>
            <p data-speakable className="text-base leading-relaxed" style={{ color: "#2D4A3E" }}>
              {service.aboutParagraph}
            </p>
            <p className="mt-3 text-xs" style={{ color: "#5B6F66" }}>
              Hazırlayan ve inceleyen: Av. Furkan Arıkan, İstanbul Barosu (Sicil No: 72621) · Son güncelleme:{" "}
              {formatTrDate(pageModified(district.slug, service.slug, district.publishedDate))}
            </p>
          </div>
        </section>

        {/* 2b. DURUM DEĞERLENDİRME (pilot sayfalar) */}
        {guide && (
          <SituationGuide
            title={guide.title}
            intro={guide.intro}
            start={guide.start}
            steps={guide.steps}
            district={districtInfo}
            serviceSlug={service.slug}
          />
        )}

        {/* 3. HIGHLIGHTS */}
        <section className="py-10 md:py-16" style={{ backgroundColor: "#14342B" }}>
          <div className="max-w-5xl mx-auto px-5 md:px-8">
            <h2 data-reveal className="text-2xl md:text-3xl font-bold mb-6 md:mb-8 text-center" style={{ color: "#F4EDE4", fontFamily: "var(--font-heading), Georgia, serif" }}>
              Hukuki Hizmetlerimiz
            </h2>
            <div className="grid sm:grid-cols-2 gap-3 md:gap-4">
              {service.highlightCards.map((card, i) => (
                <div key={card.title} data-reveal className="p-4 md:p-5 rounded-lg border" style={{ backgroundColor: "#1B3A2F", borderColor: "rgba(197,168,128,0.2)", ["--d" as string]: `${(i % 4) * 70}ms` }}>
                  <h3 className="text-base font-semibold mb-2" style={{ color: "#F4EDE4", fontFamily: "var(--font-heading), Georgia, serif" }}>
                    {card.title}
                  </h3>
                  <p className="text-sm leading-relaxed" style={{ color: "rgba(244,237,228,0.65)" }}>
                    {card.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* 4. PROCESS (kendi süreç çizelgesi olan pilot sayfalarda gösterilmez) */}
        {!guide && (
          <section className="py-10 md:py-16" style={{ backgroundColor: "#F4EDE4" }}>
            <div className="max-w-5xl mx-auto px-5 md:px-8">
              <h2 data-reveal className="text-2xl md:text-3xl font-bold mb-6 md:mb-8 md:text-center" style={{ color: "#14342B", fontFamily: "var(--font-heading), Georgia, serif" }}>
                Süreci Birlikte Yönetelim
              </h2>
              <ol className="relative grid md:grid-cols-4 gap-5 md:gap-6">
                <span
                  className="hidden md:block absolute top-5 left-[calc(12.5%+1.25rem)] right-[calc(12.5%+1.25rem)] h-px"
                  style={{ backgroundColor: "rgba(197,168,128,0.35)" }}
                  aria-hidden="true"
                />
                {service.processSteps.map((step, i) => (
                  <li key={step.name} data-reveal className="relative flex gap-4 md:flex-col md:items-center md:text-center md:gap-0" style={{ ["--d" as string]: `${i * 90}ms` }}>
                    {i < service.processSteps.length - 1 && (
                      <span
                        className="md:hidden absolute left-[17px] top-9 -bottom-5 w-px"
                        style={{ backgroundColor: "rgba(197,168,128,0.4)" }}
                        aria-hidden="true"
                      />
                    )}
                    <span
                      className="relative z-10 w-9 h-9 md:w-10 md:h-10 flex items-center justify-center rounded-full border-2 md:mb-3 font-bold flex-shrink-0 text-sm"
                      style={{ borderColor: "#C5A880", color: "#14342B", backgroundColor: "#F4EDE4", fontFamily: "var(--font-heading), Georgia, serif" }}
                    >
                      {i + 1}
                    </span>
                    <div className="pt-1.5 md:pt-0">
                      <h3 className="text-sm font-semibold mb-1" style={{ color: "#14342B" }}>{step.name}</h3>
                      <p className="text-sm md:text-xs leading-relaxed" style={{ color: "#3D5A50" }}>{step.text}</p>
                    </div>
                  </li>
                ))}
              </ol>
              <p className="mt-6 md:mt-8 text-xs md:text-center max-w-md md:mx-auto" style={{ color: "#7A9089" }}>
                İlk danışmanlık görüşmesi ücret karşılığı yapılmaktadır.
              </p>
            </div>
          </section>
        )}

        {/* 5. SERVICES LIST */}
        <section className="py-10 md:py-16" style={{ backgroundColor: "#14342B" }}>
          <div data-reveal className="max-w-3xl mx-auto px-5 md:px-8">
            <h2 className="text-2xl font-bold mb-6" style={{ color: "#F4EDE4", fontFamily: "var(--font-heading), Georgia, serif" }}>
              Hizmet Verdiğimiz Alanlar
            </h2>
            <ul className="space-y-3">
              {service.servicesList.map((item) => (
                <li key={item} className="flex items-start gap-3">
                  <span className="flex-shrink-0 w-1.5 h-1.5 rounded-full mt-2" style={{ backgroundColor: "#C5A880" }} />
                  <span className="text-sm leading-relaxed" style={{ color: "rgba(244,237,228,0.75)" }}>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* 6. MID CTA */}
        <section className="py-7 md:py-10" style={{ backgroundColor: "#C5A880" }}>
          <div data-reveal className="max-w-3xl mx-auto px-5 md:px-8 flex flex-col sm:flex-row items-center justify-between gap-4">
            <p className="text-sm font-semibold text-center sm:text-left" style={{ color: "#14342B" }}>
              {guide
                ? `${district.locative} ${guide.topic} konusunda bir sorununuz mu var? Kısaca yazın, durumunuzu birlikte değerlendirelim.`
                : `${district.name} bölgesinde hukuki danışmanlık için iletişime geçebilirsiniz.`}
            </p>
            <TrackedLink
              channel="whatsapp"
              label={`${district.slug}-${service.slug}-midcta`}
              href={
                guide
                  ? `https://wa.me/905354874099?text=${encodeURIComponent(`Merhaba, ${district.locative} ${guide.topic} konusunda danışmak istiyorum.`)}`
                  : "https://wa.me/905354874099?text=Merhaba%2C%20hukuki%20danışmanlık%20almak%20istiyorum."
              }
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center px-6 py-2.5 rounded-xl text-sm font-semibold whitespace-nowrap"
              style={{ backgroundColor: "#14342B", color: "#F4EDE4" }}
            >
              WhatsApp ile Yazın
            </TrackedLink>
          </div>
        </section>

        {/* 7. LOCAL */}
        <section className="py-10 md:py-16" style={{ backgroundColor: "#F4EDE4" }}>
          <div data-reveal className="max-w-3xl mx-auto px-5 md:px-8">
            <h2 className="text-2xl font-bold mb-5" style={{ color: "#14342B", fontFamily: "var(--font-heading), Georgia, serif" }}>
              {district.name} Hakkında
            </h2>
            <div className="space-y-4">
              {tagline && (
                <p className="text-base leading-relaxed font-medium" style={{ color: "#14342B" }}>{service.heroSubtitle}</p>
              )}
              <p className="text-base leading-relaxed" style={{ color: "#2D4A3E" }}>{service.localParagraphs[0]}</p>
              <p className="text-base leading-relaxed" style={{ color: "#2D4A3E" }}>{service.localParagraphs[1]}</p>
            </div>
          </div>
        </section>

        {/* 7b. DEEP (hedef ilçeler için elle yazılmış bölümler) */}
        {getDeep(district.slug, service.slug).length > 0 && (
          <section className="py-10 md:py-16" style={{ backgroundColor: "#fff" }}>
            <div className="max-w-3xl mx-auto px-5 md:px-8 space-y-8 md:space-y-10">
              {getDeep(district.slug, service.slug).map((sec) => (
                <div key={sec.heading} id={sec.id} data-reveal className="scroll-mt-24">
                  <h2 className="text-2xl font-bold mb-4" style={{ color: "#14342B", fontFamily: "var(--font-heading), Georgia, serif" }}>
                    {sec.heading}
                  </h2>
                  <div className="space-y-4">
                    {sec.paragraphs.map((para, i) => (
                      <p key={i} className="text-base leading-relaxed" style={{ color: "#2D4A3E" }}>{para}</p>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </section>
        )}

        {/* 7c. SÜREÇ ÇİZELGESİ (pilot sayfalar) */}
        {guide && (
          <ProcessTimeline
            title={guide.timeline.title}
            steps={guide.timeline.steps.map((st) => ({ title: st.title, text: fill(st.text, districtInfo) }))}
          />
        )}

        {/* 8a. AYNI ADLİYEDEKİ İLÇELER */}
        <SameCourthouseLinks districtSlug={district.slug} urlSlug={service.urlSlug} />

        {/* 8. CROSSLINKS */}
        <section className="py-8 md:py-12" style={{ backgroundColor: "#EBE0D4" }}>
          <div data-reveal className="max-w-5xl mx-auto px-5 md:px-8">
            <p className="text-xs tracking-widest uppercase font-semibold mb-5" style={{ color: "#14342B" }}>
              Diğer Hizmet Alanlarımız
            </p>
            <div className="flex flex-wrap gap-2">
              {service.slug !== "avukat" && (
                <Link
                  href={`/${district.slug}-avukat`}
                  className="text-xs font-medium px-3 py-1.5 rounded-full border transition-colors"
                  style={{ color: "#14342B", borderColor: "#C5A880" }}
                >
                  {district.name} Avukat (Genel)
                </Link>
              )}
              {otherServices.map((s) => (
                <Link
                  key={s.slug}
                  href={`/${s.urlSlug}`}
                  className="text-xs font-medium px-3 py-1.5 rounded-full border transition-colors"
                  style={{ color: "#14342B", borderColor: "#C5A880" }}
                >
                  {s.crosslinkLabel}
                </Link>
              ))}
            </div>
            <div className="mt-6">
              <Link href="/#calisma-alanlari" className="text-xs font-medium underline" style={{ color: "#14342B" }}>
                Tüm çalışma alanlarını inceleyin
              </Link>
            </div>
          </div>
        </section>

        {/* 8b. LOCAL INSTITUTIONS */}
        <LocalInfo district={district} />

        <div className="max-w-3xl mx-auto px-5 md:px-8 pb-2" style={{ backgroundColor: "#F4EDE4" }}>
          <MevzuatKaynak text={JSON.stringify(service) + JSON.stringify(getDeep(district.slug, service.slug))} />
        </div>

        {/* 9. FAQ */}
        <section className="py-10 md:py-16" style={{ backgroundColor: "#F4EDE4" }}>
          <div data-reveal className="max-w-3xl mx-auto px-5 md:px-8">
            <h2 className="text-2xl font-bold mb-5 md:mb-6" style={{ color: "#14342B", fontFamily: "var(--font-heading), Georgia, serif" }}>
              Sık Sorulan Sorular
            </h2>
            <div className="space-y-2.5">
              {service.faqs.map((faq) => (
                <details key={faq.question} className="pseo-faq group rounded-xl border" style={{ backgroundColor: "#fff", borderColor: "#E5D9CC" }}>
                  <summary className="flex items-start justify-between gap-3 p-4 md:p-5 cursor-pointer list-none">
                    <h3 className="text-base font-semibold" style={{ color: "#14342B", fontFamily: "var(--font-heading), Georgia, serif" }}>
                      {faq.question}
                    </h3>
                    <svg
                      width="16"
                      height="16"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="#C5A880"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      className="flex-shrink-0 mt-1 transition-transform duration-200 group-open:rotate-180"
                      aria-hidden="true"
                    >
                      <path d="M6 9l6 6 6-6" />
                    </svg>
                  </summary>
                  <p className="px-4 md:px-5 pb-4 md:pb-5 -mt-1 text-sm leading-relaxed" style={{ color: "#3D5A50" }}>{faq.answer}</p>
                </details>
              ))}
            </div>
          </div>
        </section>

        {/* 9b. RELATED ARTICLES */}
        {relatedPosts.length > 0 && (
          <section className="py-10 md:py-16" style={{ backgroundColor: "#EBE0D4" }}>
            <div data-reveal className="max-w-3xl mx-auto px-5 md:px-8">
              <h2 className="text-2xl font-bold mb-6" style={{ color: "#14342B", fontFamily: "var(--font-heading), Georgia, serif" }}>
                İlgili Makaleler
              </h2>
              <ul className="space-y-3">
                {relatedPosts.map((post) => (
                  <li key={post.slug}>
                    <Link
                      href={`/makaleler/${post.slug}`}
                      className="text-sm font-medium underline"
                      style={{ color: "#14342B" }}
                    >
                      {post.title}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </section>
        )}

        {/* 10. CONTACT */}
        <section className="py-10 md:py-16" style={{ backgroundColor: "#14342B" }}>
          <div className="max-w-5xl mx-auto px-5 md:px-8">
            <h2 data-reveal className="text-2xl md:text-3xl font-bold mb-6 md:mb-8 text-center" style={{ color: "#F4EDE4", fontFamily: "var(--font-heading), Georgia, serif" }}>
              İletişime Geçin
            </h2>
            <div className="grid lg:grid-cols-5 gap-6 lg:gap-10 items-start">
              <div
                data-reveal
                className="lg:col-span-3 p-5 md:p-7 rounded-2xl border"
                style={{ borderColor: "rgba(197,168,128,0.25)", backgroundColor: "rgba(255,255,255,0.03)" }}
              >
                <ContactForm />
              </div>
              <div data-reveal className="lg:col-span-2 flex flex-col gap-4" style={{ ["--d" as string]: "120ms" }}>
                <div className="rounded-lg overflow-hidden border h-[170px] md:h-[200px]" style={{ borderColor: "rgba(197,168,128,0.25)" }}>
                  <MapEmbed />
                </div>
                <ul
                  className="rounded-lg border divide-y divide-[rgba(197,168,128,0.18)]"
                  style={{ borderColor: "rgba(197,168,128,0.25)", backgroundColor: "rgba(255,255,255,0.04)" }}
                >
                  <li className="px-4 py-3">
                    <p className="text-[11px] font-semibold uppercase tracking-wide" style={{ color: "#C5A880" }}>Ofis Adresi</p>
                    <p className="text-sm mt-0.5" style={{ color: "rgba(244,237,228,0.8)" }}>Sinanpaşa Mh. Şht. Asım Cd. No:37/12, Beşiktaş/İstanbul</p>
                  </li>
                  <li>
                    <TrackedLink channel="phone" label={`${district.slug}-${service.slug}-contact`} href="tel:+905354874099" className="contact-row-link">
                      <span className="text-[11px] font-semibold uppercase tracking-wide w-16 flex-shrink-0" style={{ color: "#C5A880" }}>Telefon</span>
                      <span className="text-base font-medium" style={{ color: "#F4EDE4" }}>+90 535 487 40 99</span>
                    </TrackedLink>
                  </li>
                </ul>
                <p className="text-xs leading-relaxed" style={{ color: "rgba(244,237,228,0.6)" }}>
                  Büro adına farklı numaralardan arayıp ödeme isteyen kişilere itibar etmeyiniz. Resmi numara: +90 535 487 40 99{" "}
                  <Link href="/dolandiricilik-uyarisi" className="underline">Dolandırıcılık uyarısı</Link>
                  {" · "}
                  <a
                    href="https://www.google.com/search?q=Av.+Furkan+Arıkan+Beşiktaş"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="underline"
                    style={{ color: "#C5A880" }}
                  >
                    Google Yorumlarını Görün
                  </a>
                </p>
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* 11. FOOTER */}
      <footer className="pt-8 pb-24 md:pb-8" style={{ backgroundColor: "#0d2420" }}>
        <div className="max-w-5xl mx-auto px-5 md:px-8 text-center">
          <p className="text-xs" style={{ color: "rgba(244,237,228,0.5)" }}>
            Av. Furkan Arıkan Hukuk Bürosu · İstanbul Barosu, Sicil No: 72621
          </p>
          <p className="mt-2 text-xs max-w-lg mx-auto" style={{ color: "rgba(244,237,228,0.35)" }}>
            Bu sayfadaki bilgiler genel bilgilendirme amaçlıdır ve hukuki tavsiye niteliği taşımaz.
          </p>
          <p className="mt-2 text-xs">
            <Link href="/dolandiricilik-uyarisi" className="underline" style={{ color: "rgba(244,237,228,0.45)" }}>
              Dolandırıcılık uyarısı
            </Link>
          </p>
          <p className="mt-4 text-[11px] tracking-wide" style={{ color: "rgba(197,168,128,0.5)" }}>
            Site tasarımı ve geliştirmesi:{" "}
            <a
              href="https://ramsesdigital.com/"
              target="_blank"
              rel="noopener noreferrer nofollow sponsored"
              className="underline transition-opacity hover:opacity-70"
              style={{ color: "rgba(197,168,128,0.65)" }}
            >
              Ramses Dijital
            </a>
          </p>
        </div>
      </footer>

      <FloatingButtons />
      <RevealOnScroll />
    </>
  );
}

const UNVERIFIED_TAX_OFFICE = new Set(["sile", "tuzla", "sultanbeyli", "adalar", "cekmekoy"]);

function LocalInfo({ district }: { district: PseoDistrict }) {
  const court = COURTHOUSES[district.courthouse];
  const showTax = !UNVERIFIED_TAX_OFFICE.has(district.slug);
  const rows: { label: string; value: string }[] = [
    {
      label: "Bağlı adliye",
      value: court ? `${court.name} — ${court.address}; tel: ${court.phone}` : district.courthouse,
    },
  ];
  if (showTax) rows.push({ label: "Vergi dairesi", value: district.taxOffice });
  rows.push({ label: `${district.name} mahalleleri`, value: district.neighborhoods.join(", ") });
  return (
    <section className="py-8 md:py-12" style={{ backgroundColor: "#fff" }}>
      <div data-reveal className="max-w-3xl mx-auto px-5 md:px-8">
        <h2 className="text-xl font-bold mb-5" style={{ color: "#14342B", fontFamily: "var(--font-heading), Georgia, serif" }}>
          {district.name} İçin Başvuru Yerleri ve Kurum Bilgileri
        </h2>
        <dl className="divide-y" style={{ borderColor: "#EBE0D4" }}>
          {rows.map((r) => (
            <div key={r.label} className="py-3 grid sm:grid-cols-3 gap-1 sm:gap-4" style={{ borderColor: "#EBE0D4" }}>
              <dt className="text-xs font-semibold uppercase tracking-wide" style={{ color: "#C5A880" }}>{r.label}</dt>
              <dd className="sm:col-span-2 text-sm leading-relaxed" style={{ color: "#2D4A3E" }}>{r.value}</dd>
            </div>
          ))}
        </dl>
        <p className="text-xs mt-4 leading-relaxed" style={{ color: "#8A9A93" }}>
          Kurum bilgileri resmi kaynaklardan derlenmiştir; başvuru öncesinde güncel adres ve telefonu ilgili kurumdan teyit ediniz.
        </p>
      </div>
    </section>
  );
}

/** Aynı adliyeye bağlı diğer ilçelerde aynı hizmet sayfasına bağlantılar. */
function SameCourthouseLinks({ districtSlug, urlSlug }: { districtSlug: string; urlSlug: string }) {
  const me = ADLIYE_DISTRICTS.find((d) => d.slug === districtSlug);
  if (!me) return null;
  const suffix = urlSlug.slice(districtSlug.length + 1); // ör. "bosanma-avukati" veya "avukat"
  const peers = ADLIYE_DISTRICTS.filter((d) => d.courthouse === me.courthouse && d.slug !== districtSlug);
  if (peers.length === 0) return null;
  return (
    <section className="py-8 md:py-10" style={{ backgroundColor: "#F4EDE4" }}>
      <div data-reveal className="max-w-5xl mx-auto px-5 md:px-8">
        <p className="text-xs tracking-widest uppercase font-semibold mb-2" style={{ color: "#14342B" }}>
          Aynı Adliyedeki Diğer İlçeler
        </p>
        <p className="text-xs mb-4" style={{ color: "#3D5A50" }}>
          {me.courthouse} yargı çevresindeki ilçeler
        </p>
        <div className="flex flex-wrap gap-2">
          {peers.map((d) => (
            <Link
              key={d.slug}
              href={`/${d.slug}-${suffix}`}
              className="text-xs font-medium px-3 py-1.5 rounded-full border transition-colors"
              style={{ color: "#14342B", borderColor: "#C5A880" }}
            >
              {d.name}
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
