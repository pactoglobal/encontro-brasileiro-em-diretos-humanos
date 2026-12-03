import { ArrowDown } from "lucide-react";
import { Link } from "../router";
import { NEXT_EDITION } from "../data/editions";

/** Faixa curta de CTA que leva ao bloco final #seja-parceiro. */
export function PartnerBand() {
  return (
    <aside aria-label="Chamada para parceiros" className="relative overflow-hidden bg-dhe-magenta-deep dhe-on-dark">
      <div className="absolute inset-0 opacity-[0.1] bg-cover bg-center bg-[url('/identity/kv-sem-fundo.png')] pointer-events-none" aria-hidden="true" />
      <div className="dhe-container relative z-10 py-10 flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div>
          <p className="text-[11px] font-black uppercase tracking-[0.22em] text-white/90 mb-2">Parcerias · {NEXT_EDITION.year}</p>
          <p className="font-display font-black text-2xl sm:text-3xl leading-tight text-white max-w-2xl">
            Construa a {NEXT_EDITION.ordinal} com a gente.
          </p>
        </div>
        <Link
          to="/#seja-parceiro"
          className="inline-flex items-center justify-center gap-2 min-h-11 whitespace-nowrap px-6 sm:px-8 py-3.5 rounded-full bg-white text-dhe-navy text-xs font-black uppercase tracking-[0.1em] shadow-lg transition-transform hover:-translate-y-0.5 shrink-0"
        >
          Quero ser parceiro
          <ArrowDown className="w-4 h-4" aria-hidden="true" />
        </Link>
      </div>
    </aside>
  );
}
