"use client";

import { useEffect, useState } from "react";
import type { TocItem } from "@/lib/articleToc";

// Masaüstü yan sütunundaki içindekiler; okunan bölümü vurgular.
export default function ArticleToc({ items, label = "Bu makalede" }: { items: TocItem[]; label?: string }) {
  const [active, setActive] = useState<string>(items[0]?.id ?? "");

  useEffect(() => {
    const headings = items
      .map((i) => document.getElementById(i.id))
      .filter((el): el is HTMLElement => el !== null);
    if (headings.length === 0) return;

    // Ekranın üst kısmını geçen son başlık "okunan bölüm" sayılır.
    let frame = 0;
    const update = () => {
      frame = 0;
      let current = headings[0].id;
      for (const h of headings) {
        if (h.getBoundingClientRect().top < 160) current = h.id;
        else break;
      }
      setActive(current);
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    update();
    return () => {
      window.removeEventListener("scroll", onScroll);
      if (frame) cancelAnimationFrame(frame);
    };
  }, [items]);

  return (
    <nav aria-label={label}>
      <p className="text-xs font-semibold uppercase tracking-wide mb-3" style={{ color: "#C5A880" }}>
        {label}
      </p>
      <ol className="article-toc">
        {items.map((item) => (
          <li key={item.id}>
            <a
              href={`#${item.id}`}
              className={item.id === active ? "is-active" : undefined}
              aria-current={item.id === active ? "location" : undefined}
            >
              {item.text}
            </a>
          </li>
        ))}
      </ol>
    </nav>
  );
}
