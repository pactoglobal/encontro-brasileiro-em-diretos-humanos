import { ArrowRight } from "lucide-react";
import { Link } from "../router";
import { Attractions } from "./Attractions";
import { EditionsTimeline } from "./EditionsTimeline";

export function SpeakersShowcase() {
  return (
    <>
      <Attractions id="quem-passou" />
      <section className="bg-[#F1EFEA] pb-16" aria-labelledby="acervo-title">
        <div className="dhe-container pt-10 border-t border-[#D8D4C7]">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-6">
            <div>
              <p className="dhe-section-label">Acervo</p>
              <h2 id="acervo-title" className="text-2xl sm:text-3xl font-display font-black">Edições do Encontro</h2>
            </div>
            <Link
              to="/edicoes"
              className="inline-flex items-center gap-1.5 min-h-11 text-xs font-black uppercase tracking-wider text-[#B0105C] hover:text-dhe-navy"
            >
              Ver acervo completo
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </Link>
          </div>
          <EditionsTimeline variant="compact" cardHeading="h3" />
        </div>
      </section>
    </>
  );
}
