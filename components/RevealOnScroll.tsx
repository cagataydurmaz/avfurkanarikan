"use client";

import { useEffect } from "react";

// Sayfadaki [data-reveal] / [data-reveal-line] öğelerini görünür olduklarında bir kez canlandırır.
// İçerik HTML'de baştan görünür; yalnızca JS çalışır ve "hareketi azalt" kapalıysa gizlenip belirir.
export default function RevealOnScroll() {
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches || !("IntersectionObserver" in window)) return;
    const root = document.documentElement;
    const SELECTOR = "[data-reveal],[data-reveal-line]";

    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          // Ekrandan uzun bloklar %12 görünürlüğe hiç ulaşamayabilir; onlar ekrana girer girmez belirir.
          const tall = e.boundingClientRect.height > window.innerHeight * 0.8;
          if (e.isIntersecting && (tall || e.intersectionRatio >= 0.12)) {
            e.target.classList.add("is-visible");
            io.unobserve(e.target);
          }
        }
      },
      { rootMargin: "0px 0px -8% 0px", threshold: [0, 0.12] },
    );

    const track = (el: Element) => {
      if (el.classList.contains("is-visible") || el.classList.contains("is-shown")) return;
      io.observe(el);
    };

    // Yüklenirken ekranda olanlar ve (sayfa ortasına bağlantıyla gelindiyse) yukarıda kalanlar
    // animasyonsuz kalsın (yanıp sönme olmasın).
    document.querySelectorAll(SELECTOR).forEach((el) => {
      const r = el.getBoundingClientRect();
      if (r.top < window.innerHeight) el.classList.add("is-shown");
      else track(el);
    });
    root.classList.add("reveal-ready");

    // Sonradan eklenen öğeler (ör. "Tümünü gör" kartları)
    const mo = new MutationObserver((muts) => {
      for (const m of muts) {
        m.addedNodes.forEach((n) => {
          if (!(n instanceof Element)) return;
          if (n.matches(SELECTOR)) track(n);
          n.querySelectorAll(SELECTOR).forEach(track);
        });
      }
    });
    mo.observe(document.body, { childList: true, subtree: true });

    return () => {
      io.disconnect();
      mo.disconnect();
      root.classList.remove("reveal-ready");
    };
  }, []);

  return null;
}
