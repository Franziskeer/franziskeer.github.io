import { useI18n } from "../../i18n/useI18n";

/** Fuera de cuadro hasta que alguien tabula: entonces baja a su sitio */
export function SkipLink({ target }: { target: string }) {
  const { dict } = useI18n();

  return (
    <a
      href={`#${target}`}
      className="absolute top-16 left-16 z-20 -translate-y-[200%] bg-paper-light px-[0.6rem] py-[0.35rem] focus:translate-y-0"
    >
      {dict.a11y.skip}
    </a>
  );
}
