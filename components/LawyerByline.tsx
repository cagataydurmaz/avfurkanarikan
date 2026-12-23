import Image from "next/image";
import Link from "next/link";

// Av. Furkan Arıkan'ın küçük yuvarlak fotoğrafı + adı + baro sicili.
// tone="dark": koyu yeşil zemin (sayfa başlıkları), tone="light": krem zemin (makale gövdesi).
export default function LawyerByline({
  tone = "dark",
  label,
  size = 40,
  className = "",
  en = false,
}: {
  tone?: "dark" | "light";
  label?: string;
  size?: number;
  className?: string;
  /** İngilizce sayfalar için baro satırı */
  en?: boolean;
}) {
  const dark = tone === "dark";
  return (
    <div className={`flex items-center gap-3 ${className}`}>
      <div
        className="relative rounded-full overflow-hidden flex-shrink-0"
        style={{ width: size, height: size, border: "2px solid #C5A880" }}
      >
        <Image
          src="/furkan-arikan-cuppe.jpg"
          alt="Av. Furkan Arıkan"
          fill
          sizes={`${size}px`}
          className="object-cover object-center"
        />
      </div>
      <div className="leading-tight">
        <p className="text-sm font-medium" style={{ color: dark ? "#F4EDE4" : "#14342B" }}>
          {label && (
            <span className="font-normal" style={{ color: dark ? "rgba(244,237,228,0.6)" : "#3D5A50" }}>
              {label}:{" "}
            </span>
          )}
          <Link href={en ? "/en/about" : "/hakkimda"} rel="author" className="hover:underline">
            Av. Furkan Arıkan
          </Link>
        </p>
        <p className="text-xs mt-0.5" style={{ color: dark ? "rgba(244,237,228,0.6)" : "#6B7F76" }}>
          {en ? "Istanbul Bar Association · Reg. No. 72621" : "İstanbul Barosu · Sicil No: 72621"}
        </p>
      </div>
    </div>
  );
}
