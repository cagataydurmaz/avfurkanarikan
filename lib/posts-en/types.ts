// İngilizce makaleler (/en/articles/...). Türkçe karşılığı olmayan, yabancıların aradığı konular.
export interface EnPost {
  slug: string;
  /** H1 title */
  title: string;
  /** <title> tag, max ~60 chars, absolute */
  metaTitle: string;
  /** meta description, 140–160 chars */
  description: string;
  /** ISO date, e.g. "2026-12-21" */
  date: string;
  /** e.g. "21 December 2026" */
  dateFormatted: string;
  /** Turkish practice-area slug this article belongs to (see lib/i18n/routes.ts EN_AREA_SLUGS keys) */
  area: string;
  /** Display category, e.g. "Immigration & Citizenship" */
  category: string;
  readingTime: number;
  /** 2–3 sentence direct answer shown in the "Short answer" box */
  summary: string;
  faq: Array<{ question: string; answer: string }>;
  /** HTML body: <h2>/<h3>/<p>/<ul>/<ol>/<table>, plus .note-box, .highlight-box, .stat-grid/.stat-box/.stat-number/.stat-label, .law-ref */
  content: string;
}
