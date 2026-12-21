import type { EnPost } from "./types";
import { post as citizenship } from "./turkish-citizenship-by-investment";
import { post as property } from "./buying-property-in-turkey-as-a-foreigner";
import { post as residence } from "./residence-permit-in-turkey";
import { post as divorce } from "./divorce-in-turkey-for-foreigners";
import { post as deportation } from "./deportation-and-entry-ban-in-turkey";
import { post as workPermit } from "./work-permit-in-turkey";

export type { EnPost };

export const EN_ARTICLES_BASE = "/en/articles";

// Sıra: liste sayfasında gösterim sırası
export const enPosts: EnPost[] = [citizenship, property, residence, workPermit, deportation, divorce];

export function getEnPost(slug: string): EnPost | undefined {
  return enPosts.find((p) => p.slug === slug);
}

export function enPostPath(slug: string): string {
  return `${EN_ARTICLES_BASE}/${slug}`;
}

export function enPostsForArea(trAreaSlug: string): EnPost[] {
  return enPosts.filter((p) => p.area === trAreaSlug);
}
