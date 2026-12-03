import { EditionsTimeline } from "../components/EditionsTimeline";
import { NextEditionCta } from "../components/NextEditionCta";
import { Breadcrumb } from "../components/ui/Breadcrumb";
import { useDocumentMeta } from "../lib/useDocumentMeta";
import { EDITIONS, EVENT_BRAND, ORGANIZER } from "../data/editions";

/** /edicoes — índice do acervo (próxima edição + edições realizadas). */
export function EditionsPage() {
  useDocumentMeta({
    title: `Edições | ${EVENT_BRAND}`,
    description: `Acervo do ${EVENT_BRAND}, organizado pelo ${ORGANIZER}: programação, palestrantes e registros de cada edição, e o que vem na próxima.`,
    path: "/edicoes",
  });

  return (
    <>
      <section
        aria-labelledby="edicoes-title"
        className="dhe-on-dark relative overflow-hidden bg-gradient-to-br from-[#0C2540] via-[#071828] to-[#190B24] pt-32 lg:pt-36 pb-14"
      >
        <div className="absolute -top-32 -left-20 w-[520px] h-[520px] rounded-full blur-[130px] opacity-30 bg-dhe-magenta pointer-events-none" aria-hidden="true" />
        <div className="dhe-container relative z-10">
          <Breadcrumb items={[{ label: "Início", to: "/" }, { label: "Edições" }]} />
          <p className="dhe-section-label">Acervo</p>
          <h1
            id="edicoes-title"
            className="font-display font-black uppercase leading-[0.95] tracking-tight mb-5"
            style={{ color: "#FFFFFF", fontSize: "clamp(2.4rem, 6vw, 4.5rem)" }}
          >
            Edições do Encontro
          </h1>
          <p className="text-base sm:text-lg text-white/90 leading-relaxed max-w-2xl">
            {EDITIONS.length === 1 ? "Uma edição realizada" : `${EDITIONS.length} edições realizadas`} e a próxima em
            preparação. Cada página de edição guarda a programação, os palestrantes e os registros daquele ano.
          </p>
        </div>
      </section>

      <section aria-label="Lista de edições" className="bg-[#F1EFEA] py-16 lg:py-20">
        <div className="dhe-container">
          <EditionsTimeline variant="full" cardHeading="h2" />
        </div>
      </section>

      <NextEditionCta />
    </>
  );
}
