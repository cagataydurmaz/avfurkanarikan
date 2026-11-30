"use client";

import { useEffect, useRef, useState, useSyncExternalStore } from "react";

const DURATION = 650;
const noopSubscribe = () => () => {};
const REDUCED = "(prefers-reduced-motion: reduce)";
const subscribeReduced = (cb: () => void) => {
  const mq = window.matchMedia(REDUCED);
  mq.addEventListener("change", cb);
  return () => mq.removeEventListener("change", cb);
};

// Hesaplama sonuçlarındaki ana tutar: ilk göründüğünde sıfırdan, sonraki değişikliklerde
// önceki değerden yeni değere doğru sayar. "Hareketi azalt" açıksa doğrudan son değeri gösterir.
export default function AnimatedNumber({
  value,
  format,
}: {
  value: number;
  format: (n: number) => string;
}) {
  // Sunucudan gelen HTML ile aynı kalsın: sayfa yüklenirken ekranda olan tutar canlandırılmaz.
  const hydrating = useSyncExternalStore(noopSubscribe, () => false, () => true);
  const reduced = useSyncExternalStore(subscribeReduced, () => window.matchMedia(REDUCED).matches, () => false);
  const [shown, setShown] = useState(() => (hydrating ? value : 0));
  const current = useRef(shown);

  useEffect(() => {
    if (reduced) {
      current.current = value;
      return;
    }
    const from = current.current;
    if (from === value) return;
    const start = performance.now();
    let frame = 0;
    const tick = (now: number) => {
      const t = Math.min(1, (now - start) / DURATION);
      const eased = 1 - Math.pow(1 - t, 3);
      // Sayarken kuruş hanesi titremesin diye tam liraya yuvarlanır; son karede gerçek değer yazılır.
      const next = t < 1 ? Math.round(from + (value - from) * eased) : value;
      current.current = next;
      setShown(next);
      if (t < 1) frame = requestAnimationFrame(tick);
    };
    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [value, reduced]);

  const final = format(value);
  if (reduced || shown === value) return <>{final}</>;
  return (
    <>
      <span aria-hidden="true">{format(shown)}</span>
      <span className="sr-only">{final}</span>
    </>
  );
}
