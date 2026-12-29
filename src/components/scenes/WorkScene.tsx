import { workPieces } from "../../data/work";
import { useI18n } from "../../i18n/useI18n";
import { cn } from "../../lib/cn";
import { Reveal } from "../ui/Reveal";
import { Scene } from "../ui/Scene";
import { SceneHead } from "../ui/SceneHead";
import { surface } from "../ui/surface";

const CASCADE_OFFSET = 2;

const kicker =
  "text-2xs font-semibold tracking-caps-wide uppercase text-orange";
const heading =
  "font-display text-display-sm leading-[1.28] tracking-title text-balance";
const body = "max-w-[40rem] text-base leading-[1.55] text-pretty";
const craft =
  "mt-16 max-w-[40rem] text-xs leading-[1.45] font-semibold tracking-caps-soft";

/** Trabajo - cels on paper */
export function WorkScene() {
  const { dict } = useI18n();

  return (
    <Scene
      id="trabajo"
      labelledBy="work-title"
      className="bg-scene-work py-(--scene-pad)"
    >
      <SceneHead
        id="work-title"
        title={dict.work.title}
        lead={dict.work.lead}
      />

      <ul className="grid grid-cols-2 gap-20 max-md:grid-cols-1">
        {workPieces.map((piece, index) => (
          <Reveal
            key={piece.key}
            as="li"
            index={index + CASCADE_OFFSET}
            className={piece.variant === "cel" ? undefined : "col-span-full"}
          >
            {piece.variant === "note" ? (
              <NoteCel copy={dict.work[piece.key]} />
            ) : piece.variant === "lead" ? (
              <LeadCel index={piece.index} copy={dict.work[piece.key]} />
            ) : (
              <Cel index={piece.index} copy={dict.work[piece.key]} />
            )}
          </Reveal>
        ))}
      </ul>
    </Scene>
  );
}

type Copy = { title: string; body: string; craft: string };

function Cel({ index, copy }: { index: string; copy: Copy }) {
  return (
    <article className={surface("paper", "rise", "h-full px-28 pt-28 pb-32")}>
      <p className={cn(kicker, "mb-10")}>{index}</p>
      <h3 className={cn(heading, "mb-[1em]")}>{copy.title}</h3>
      <p className={body}>{copy.body}</p>
      <p className={craft}>{copy.craft}</p>
    </article>
  );
}

/** El primer cel ocupa el ancho y respira más que el resto */
function LeadCel({ index, copy }: { index: string; copy: Copy }) {
  return (
    <article
      className={surface(
        "cel",
        "rise",
        cn(
          "grid h-full grid-cols-[minmax(0,1.05fr)_minmax(0,1fr)] items-end gap-x-48 gap-y-28",
          "px-40 pt-36 pb-40",
          "max-md:grid-cols-1 max-md:gap-20 max-md:p-28",
        ),
      )}
    >
      <header>
        <p className={cn(kicker, "mb-10")}>{index}</p>
        <h3 className={cn(heading, "max-w-[16ch] text-display-md")}>
          {copy.title}
        </h3>
      </header>
      <div>
        <p className={body}>{copy.body}</p>
        <p className={craft}>{copy.craft}</p>
      </div>
    </article>
  );
}

/** El TFG es una nota al margen: mismo trazo, sin relleno ni relieve */
function NoteCel({ copy }: { copy: { kicker: string; title: string; body: string } }) {
  return (
    <article
      className={surface(
        "ghost",
        "none",
        cn(
          "grid h-full grid-cols-[minmax(12rem,20rem)_minmax(0,1fr)] items-end gap-x-40 gap-y-20",
          "px-28 pt-28 pb-32 max-md:grid-cols-1",
        ),
      )}
    >
      <header>
        <p className={cn(kicker, "mb-10")}>{copy.kicker}</p>
        <h3 className={heading}>{copy.title}</h3>
      </header>
      <p className={body}>{copy.body}</p>
    </article>
  );
}
