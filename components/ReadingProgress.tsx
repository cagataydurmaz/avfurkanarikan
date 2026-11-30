"use client";

import { useEffect, useRef } from "react";

// Makalede sayfanın en üstündeki ince okuma ilerleme çizgisi.
// Sayfa başında boş, makale gövdesinin sonu ekranın ortasına geldiğinde dolu olur.
export default function ReadingProgress({ targetId }: { targetId: string }) {
  const bar = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const target = document.getElementById(targetId);
    const el = bar.current;
    if (!target || !el) return;

    let frame = 0;
    const update = () => {
      frame = 0;
      const y = window.scrollY;
      const end = target.getBoundingClientRect().bottom + y - window.innerHeight * 0.55;
      const progress = Math.min(1, Math.max(0, y / Math.max(end, 1)));
      el.style.transform = `scaleX(${progress})`;
    };
    const onChange = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    window.addEventListener("scroll", onChange, { passive: true });
    window.addEventListener("resize", onChange);
    update();
    return () => {
      window.removeEventListener("scroll", onChange);
      window.removeEventListener("resize", onChange);
      if (frame) cancelAnimationFrame(frame);
    };
  }, [targetId]);

  return (
    <div className="reading-progress" aria-hidden="true">
      <div ref={bar} className="reading-progress-bar" />
    </div>
  );
}
