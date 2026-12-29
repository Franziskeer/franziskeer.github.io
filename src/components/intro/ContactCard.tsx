import { useI18n } from "../../i18n/useI18n";
import { site } from "../../site.config";
import { Button } from "../ui/Button";
import { MailIcon, PinIcon } from "../ui/icons";
import { Reveal } from "../ui/Reveal";

const row = "flex items-center gap-8 text-base leading-[1.5] [overflow-wrap:anywhere]";

/**
 * Cartulina de contacto con el retrato recortado en la esquina. El texto manda
 * y la foto entra por abajo a la derecha, como una figura pegada sobre el cel.
 */
export function ContactCard({ index }: { index: number }) {
  const { dict } = useI18n();

  return (
    <Reveal
      as="aside"
      index={index}
      id="contacto"
      aria-labelledby="contact-title"
      className="group relative w-[min(352px,100%)] min-h-[25rem] overflow-clip rounded-panel shadow-edge-paper max-sm:shadow-edge-paper-sm transition-tilt rotate-[-1.5deg] hover:rotate-[-0.5deg] hover:-translate-y-6 hover:shadow-edge-paper-lift max-md:mx-auto"
    >
      <div
        aria-hidden="true"
        className="absolute inset-0 z-0 bg-linear-to-b/srgb from-orange to-orange-deep"
      />

      <div className="relative z-2 flex min-h-[25rem] flex-col items-start gap-10 p-22 pb-24 text-ink">
        <p
          id="contact-title"
          className="mb-6 font-display text-display-md leading-[1.18]"
        >
          {dict.contact.title}
        </p>
        <p className={row}>
          <MailIcon className="shrink-0 text-icon" />
          <a
            href={`mailto:${site.email}`}
            className="transition-colors duration-(--dur-tint) ease-ink hover:underline"
          >
            {site.email}
          </a>
        </p>
        <p className={row}>
          <PinIcon className="shrink-0 text-icon" />
          <span>{dict.contact.location}</span>
        </p>

        {/* Se queda pegado al canto inferior; la foto ocupa la mitad derecha */}
        <Button href={`mailto:${site.email}`} className="mt-auto">
          {dict.nav.cta}
        </Button>
      </div>

      <div className="pointer-events-none absolute right-0 bottom-0 z-1 h-[68%]">
        <img
          src={site.portrait.src}
          alt={site.name}
          width={site.portrait.width}
          height={site.portrait.height}
          className="h-full w-auto max-w-none origin-bottom-right transition-[scale] duration-[520ms] ease-ink group-hover:scale-[1.03]"
        />
      </div>
    </Reveal>
  );
}
