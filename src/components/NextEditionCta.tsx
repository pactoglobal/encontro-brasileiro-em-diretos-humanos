import { ArrowRight, ArrowUpRight } from "lucide-react";
import { Link } from "../router";
import {
  NEXT_EDITION,
  RSVP_EMAIL,
  nextEditionBadge,
  nextEditionCta,
} from "../data/editions";

/** Fecho das páginas de acervo: leva o visitante para a próxima edição. */
export function NextEditionCta() {
  const cta = nextEditionCta();

  return (
    <section aria-labelledby="proxima-edicao-title" className="relative overflow-hidden bg-[#F1EFEA] py-20 lg:py-24">
      <div className="dhe-container">
        <div className="relative overflow-hidden rounded-[32px] bg-dhe-navy text-white p-8 sm:p-12 lg:p-16 dhe-on-dark">
          <div className="absolute -top-24 -right-24 w-80 h-80 rounded-full bg-dhe-magenta/25 blur-3xl pointer-events-none" aria-hidden="true" />
          <div className="relative z-10 max-w-3xl">
            <p className="dhe-section-label">{nextEditionBadge()}</p>
            <h2 id="proxima-edicao-title" className="text-3xl sm:text-4xl lg:text-5xl font-display font-black leading-tight mb-4" style={{ color: "#FFFFFF" }}>
              A {NEXT_EDITION.ordinal} já está em construção
            </h2>
            <p className="text-base sm:text-lg text-white/90 leading-relaxed mb-8">
              Receba em primeira mão a data, o local e a abertura das inscrições do {NEXT_EDITION.name}.
              Dúvidas: <a href={`mailto:${RSVP_EMAIL}`} className="underline underline-offset-2">{RSVP_EMAIL}</a>
            </p>
            <div className="flex flex-col sm:flex-row gap-3">
              <a href={cta.href} target="_blank" rel="noopener noreferrer" className="dhe-btn-primary min-h-11">
                {cta.label}
                <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                <span className="sr-only">(abre em nova aba)</span>
              </a>
              <Link
                to="/#seja-parceiro"
                className="inline-flex items-center justify-center gap-2 min-h-11 whitespace-nowrap px-6 sm:px-8 py-3.5 rounded-full border border-white/30 text-white text-xs font-bold uppercase tracking-[0.1em] hover:bg-white/10"
              >
                Seja parceiro
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
