import { useI18n } from "../../i18n/useI18n";
import { langs } from "../../i18n/types";

export function LangSwitch() {
  const { lang, dict, setLang } = useI18n();

  return (
    <div
      role="group"
      aria-labelledby="lang-label"
      className="flex gap-6 rounded-full border-line border-ink bg-paper-light px-10 py-4"
    >
      <span id="lang-label" className="sr-only">
        {dict.lang.label}
      </span>
      {langs.map((code) => (
        <button
          key={code}
          type="button"
          aria-pressed={lang === code}
          onClick={() => setLang(code)}
          className="cursor-pointer text-xs leading-[1.5] font-normal text-ink transition-colors duration-(--dur-tint) ease-ink hover:text-orange aria-pressed:font-semibold"
        >
          {code.toUpperCase()}
        </button>
      ))}
    </div>
  );
}
