import { useI18n } from "../../i18n/useI18n";
import { site } from "../../site.config";

const linkStyle = "transition-colors duration-(--dur-tint) ease-ink hover:text-orange";

export function SiteFooter() {
  const { dict } = useI18n();

  return (
    <footer className="wrap flex flex-wrap items-baseline justify-between gap-x-24 gap-y-12 pt-28 pb-40 text-sm">
      <p>
        {dict.footer.copy} <span suppressHydrationWarning>{new Date().getFullYear()}</span>{" "}
        {site.name}
      </p>
      <p>
        <a href={`mailto:${site.email}`} className={linkStyle}>
          {site.email}
        </a>
        <span aria-hidden="true"> · </span>
        <a href={site.linkedin} rel="noopener noreferrer" className={linkStyle}>
          LinkedIn
        </a>
      </p>
    </footer>
  );
}
