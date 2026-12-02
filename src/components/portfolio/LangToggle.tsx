import { useLang } from "@/lib/i18n";

export function LangToggle() {
  const { lang, setLang } = useLang();

  return (
    <div
      role="group"
      aria-label="Language"
      className="fixed bottom-6 left-1/2 z-50 flex -translate-x-1/2 rounded-full border border-[#D7E2EA]/40 bg-[#0C0C0C]/80 p-1 backdrop-blur"
    >
      {(["en", "fr"] as const).map((language) => (
        <button
          key={language}
          type="button"
          onClick={() => setLang(language)}
          aria-pressed={lang === language}
          className={`rounded-full px-4 py-1.5 text-xs font-medium uppercase tracking-widest transition-colors ${
            lang === language
              ? "bg-[#D7E2EA] text-[#0C0C0C]"
              : "text-[#D7E2EA] hover:bg-[#D7E2EA]/10"
          }`}
        >
          {language}
        </button>
      ))}
    </div>
  );
}
