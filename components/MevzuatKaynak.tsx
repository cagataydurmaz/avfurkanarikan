import { findMevzuat, findMevzuatEn } from "@/lib/mevzuat";

/** Sayfa metninde geçen kanunlar için mevzuat.gov.tr bağlantıları (doğrulanmış adresler). */
export default function MevzuatKaynak({
  text,
  lang = "tr",
  enText = false,
  institutions = [],
}: {
  text: string;
  lang?: "tr" | "en";
  /** Taranan metin İngilizceyse kanunlar "Law No. ..." biçiminden bulunur */
  enText?: boolean;
  /** Konuyla ilgili resmî kurum siteleri */
  institutions?: { name: string; url: string }[];
}) {
  const en = lang === "en";
  const laws = enText ? findMevzuatEn(text) : findMevzuat(text);
  if (laws.length === 0 && institutions.length === 0) return null;
  return (
    <aside
      className="mt-8 p-5 rounded border text-sm"
      style={{ borderColor: "#EBE0D4", backgroundColor: "#fff", color: "#3D5A50" }}
    >
      <p className="font-semibold mb-2" style={{ color: "#14342B" }}>
        {en ? (institutions.length > 0 ? "Official sources" : "Legal basis") : "Dayanak mevzuat"}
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
              {en ? `${l.enName} (${l.name}, Law No. ${l.number})` : `${l.name} (Kanun No. ${l.number})`}
            </a>
          </li>
        ))}
        {institutions.map((i) => (
          <li key={i.url}>
            <a href={i.url} target="_blank" rel="noopener noreferrer" className="underline" style={{ color: "#14342B" }}>
              {i.name}
            </a>
          </li>
        ))}
      </ul>
      <p className="mt-2 text-xs">
        {en
          ? "Legislation links open the official Turkish texts on mevzuat.gov.tr. Laws may change; check the current text before acting."
          : "Kaynak: mevzuat.gov.tr. Kanun metinleri değişebilir; işlem yapmadan önce güncel hâlini kontrol ediniz."}
      </p>
    </aside>
  );
}
