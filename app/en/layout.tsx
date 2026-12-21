// İngilizce sayfalar: içerik sunucuda İngilizce çizilir (dil, adresten gelir).
// Kök <html lang="tr"> sabit olduğu için içerik kapsayıcısı lang="en" taşır;
// tarayıcıda LanguageProvider belge dilini de "en" yapar.
export default function EnLayout({ children }: { children: React.ReactNode }) {
  return <div lang="en">{children}</div>;
}
