import { useTranslation } from "react-i18next";

const LANGUAGES = [
  { code: "pt", label: "PT" },
  { code: "en", label: "EN" },
  { code: "es", label: "ES" },
  { code: "fr", label: "FR" },
  { code: "it", label: "IT" },
  { code: "zh", label: "ZH" },
];

function LanguageSwitcher() {
  const { i18n } = useTranslation();
  const current = i18n.language?.split("-")[0] || "en";

  return (
    <select
      value={current}
      onChange={(e) => i18n.changeLanguage(e.target.value)}
      aria-label="Idioma"
      className="glass fixed bottom-5 right-20 z-50 h-11 px-3 rounded-full text-sm bg-transparent"
    >
      {LANGUAGES.map((lang) => (
        <option key={lang.code} value={lang.code} className="bg-zinc-900 text-white">
          {lang.label}
        </option>
      ))}
    </select>
  );
}

export default LanguageSwitcher;