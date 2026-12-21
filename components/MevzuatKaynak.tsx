import { findMevzuat } from "@/lib/mevzuat";

/** Sayfa metninde geçen kanunlar için mevzuat.gov.tr bağlantıları (doğrulanmış adresler). */
export default function MevzuatKaynak({ text, lang = "tr" }: { text: string; lang?: "tr" | "en" }) {
  const en = lang === "en";
  const laws = findMevzuat(text);
  if (laws.length === 0) return null;
  return (
    <aside
      className="mt-8 p-5 rounded border text-sm"
      style={{ borderColor: "#EBE0D4", backgroundColor: "#fff", color: "#3D5A50" }}
    >
      <p className="font-semibold mb-2" style={{ color: "#14342B" }}>
        {en ? "Legal basis" : "Dayanak mevzuat"}
      </p>
      <ul className="space-y-1">
        {laws.map((l) => (
          <li key={l.key}>
            <a
              href={l.url}
              target="_blank"
              rel="noopener noreferrer"
              className="underline"
              style={{ color: "#14342B" }}
            >
              {l.name} ({en ? "Law No." : "Kanun No."} {l.number})
            </a>
          </li>
        ))}
      </ul>
      <p className="mt-2 text-xs">
        {en
          ? "Source: mevzuat.gov.tr (official Turkish legislation). Laws may change; check the current text before acting."
          : "Kaynak: mevzuat.gov.tr. Kanun metinleri değişebilir; işlem yapmadan önce güncel hâlini kontrol ediniz."}
      </p>
    </aside>
  );
}
