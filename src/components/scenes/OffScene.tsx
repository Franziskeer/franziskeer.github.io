import { useI18n } from "../../i18n/useI18n";
import { Scene } from "../ui/Scene";
import { SceneHead } from "../ui/SceneHead";

/*
 * Fuera de esto - el reverso del pliego
 *
 * Cierre de la página. Las escenas anteriores son la cara impresa; esta es el
 * dorso, donde el papel se ve sin tinta de color: fondo más hondo, filo de
 * corte arriba y la cápsula del titular teñida de tinta en vez de naranja.
 * El texto va a cuerpo de lectura porque aquí no compite con nada.
 */
export function OffScene() {
  const { dict } = useI18n();

  return (
    <Scene
      id="fuera"
      labelledBy="off-title"
      className="border-t-line border-ink bg-scene-off pt-[calc(var(--scene-pad)*1.6)] pb-[calc(var(--scene-pad)*1.2)]"
    >
      <SceneHead
        id="off-title"
        title={dict.off.title}
        lead={dict.off.body}
        rule="bg-ink border-ink"
        className="mb-0 max-w-[34rem]"
        leadClassName="text-lg leading-[1.6]"
      />
    </Scene>
  );
}
