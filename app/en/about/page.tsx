import type { Metadata } from "next";
import Link from "next/link";
import LawyerProfile, { profileJsonLd, type ProfileContent } from "@/components/LawyerProfile";
import { EN_AREA_SLUGS, enAreaPath, hreflangPair } from "@/lib/i18n/routes";
import { areaTranslation } from "@/lib/i18n/practiceAreasI18n";
import { enPosts, enPostPath } from "@/lib/posts-en";

const TITLE = "Furkan Arıkan, Lawyer in Istanbul | Bar Reg. No. 72621";
const DESCRIPTION =
  "Furkan Arıkan is a lawyer registered with the Istanbul Bar Association (No. 72621) and a 2019 MEF University law graduate. Practice areas, languages and articles.";

export const metadata: Metadata = {
  title: { absolute: TITLE },
  description: DESCRIPTION,
  alternates: { canonical: "/en/about", languages: hreflangPair("/hakkimda", "/en/about") },
  openGraph: {
    title: TITLE,
    description: DESCRIPTION,
    type: "profile",
    locale: "en_US",
    alternateLocale: ["tr_TR"],
    siteName: "Av. Furkan Arıkan Law Office",
    url: "/en/about",
    images: ["/opengraph-image"],
  },
};

const link = "font-medium underline";

const content: ProfileContent = {
  lang: "en",
  home: { href: "/en", label: "Home" },
  breadcrumb: "Av. Furkan Arıkan",
  role: "Lawyer (Avukat), Istanbul Bar Association",
  intro:
    "Who he is, where he is registered, which languages he works in and what he has written. “Av.” before his name is short for avukat, the Turkish title for a licensed lawyer.",
  factsTitle: "At a glance",
  facts: [
    { label: "Title", value: "Lawyer (Avukat)" },
    { label: "Bar registration", value: "Istanbul Bar Association, No. 72621" },
    { label: "Law degree", value: "MEF University Faculty of Law, 2019" },
    { label: "Consultation languages", value: "Turkish, English" },
    { label: "Office", value: "Sinanpaşa Mh. Şht. Asım Cd. No:37/12, Beşiktaş, Istanbul", href: "https://maps.app.goo.gl/WZaamb3xkA74MTkW6" },
    { label: "Phone", value: "+90 535 487 40 99", href: "tel:+905354874099" },
    { label: "Email", value: "av.furkanarikan1@gmail.com", href: "mailto:av.furkanarikan1@gmail.com" },
    { label: "Office hours", value: "Weekdays 09:00 - 18:00 (Turkey time, UTC+3)" },
    { label: "LinkedIn", value: "Furkan Arıkan", href: "https://www.linkedin.com/in/avfurkanar%C4%B1kan/" },
  ],
  sections: [
    {
      heading: "What he works on",
      paragraphs: [
        "Most files fall into three groups: criminal defence, employment claims, and tenancy or property disputes. The pages below explain each field, with the time limits and court stages that apply in Turkey.",
      ],
      links: Object.keys(EN_AREA_SLUGS).map((slug) => ({
        href: enAreaPath(slug)!,
        label: areaTranslation("en", slug)?.title ?? slug,
      })),
    },
    {
      heading: "If you live outside Turkey",
      paragraphs: [
        <>
          A first consultation can be held online. Court and land registry work then usually requires a power of attorney, which can be signed at a
          Turkish consulate or before a local notary with an apostille; the steps are set out in the guide to{" "}
          <Link href="/en/articles/power-of-attorney-in-turkey-from-abroad" className={link}>
            granting a power of attorney from abroad
          </Link>
          .
        </>,
        "Hearings and official filings are in Turkish, so foreign documents need a sworn translation.",
      ],
    },
    {
      heading: "Checking his registration",
      paragraphs: [
        <>
          Every practising lawyer in Turkey is registered with a provincial bar. You can ask the{" "}
          <a href="https://www.istanbulbarosu.org.tr" target="_blank" rel="noopener noreferrer" className={link}>
            Istanbul Bar Association
          </a>{" "}
          to confirm registration number 72621 before you send documents or money to anyone using his name. The office&apos;s official phone number is
          the one listed on this page.
        </>,
      ],
    },
    {
      heading: "Guides for foreigners",
      paragraphs: [
        "These articles are published under his name, cite the Turkish statute behind each rule and link to the official text. They are general information, not advice on a particular case.",
      ],
      links: enPosts.map((p) => ({ href: enPostPath(p.slug), label: p.title })),
    },
  ],
};

export default function EnAboutPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(profileJsonLd("/en/about", "en", "Av. Furkan Arıkan", "Home")) }}
      />
      <LawyerProfile content={content} />
    </>
  );
}
