import { cn } from "../../lib/cn";
import { useI18n } from "../../i18n/useI18n";
import { site } from "../../site.config";
import { LangSwitch } from "./LangSwitch";

export function SiteHeader({
  stuck,
  contentId,
}: {
  stuck: boolean;
  contentId: string;
}) {
  const { dict } = useI18n();

  return (
    <header
      className={cn(
        "sticky top-0 z-8 flex flex-wrap items-center justify-between gap-x-24 gap-y-16",
        "border-b-line border-ink bg-paper px-18 py-8 max-sm:px-16",
        "transition-[background-color,box-shadow] duration-(--dur-chrome) ease-ink",
        // Al despegarse del inicio la barra se vuelve vidrio, pero no cambia de alto
        stuck && "bg-paper/86 shadow-chrome backdrop-blur-[12px]",
      )}
    >
      <a href={`#${contentId}`} className="flex items-center gap-12">
        <span className="h-67 w-56 shrink-0">
          <img
            src={site.logo}
            alt=""
            className="h-full w-full origin-bottom object-contain animate-hose-idle"
          />
        </span>
        <span className="font-display text-display-xs leading-[1.1] font-normal">
          {dict.brand.short}
        </span>
      </a>

      <LangSwitch />
    </header>
  );
}
