import { ArrowUpRight } from "lucide-react";
import { SectionHeader } from "./ui/SectionHeader";


/** Seção dedicada ao Pacto Global da ONU – Rede Brasil, organizador do Encontro. */
export function PactoGlobal() {
  return (
    <section
      id="pacto-global"
      aria-labelledby="pacto-global-title"
      className="dhe-on-dark relative overflow-hidden bg-dhe-navy py-20 lg:py-24"
    >
      <div className="absolute inset-0 pointer-events-none" aria-hidden="true">
        <div className="absolute -bottom-40 -left-40 w-[520px] h-[520px] bg-dhe-magenta/10 rounded-full blur-3xl" />
        <div className="absolute -top-24 -right-24 w-[360px] h-[360px] bg-dhe-green/10 rounded-full blur-3xl" />
      </div>

      <div className="dhe-container relative z-10 grid lg:grid-cols-12 gap-10 items-center">
        <div className="lg:col-span-7">
          <SectionHeader
            id="pacto-global-title"
            tone="dark"
            label="Sobre o Pacto"
            title="Pacto Global da ONU – Rede Brasil"
            description="O Pacto Global da ONU é a maior iniciativa de sustentabilidade corporativa do mundo. Convoca empresas a alinhar estratégias e operações aos 10 Princípios universais e a impulsionar os 17 Objetivos de Desenvolvimento Sustentável."
          />
          <p className="text-base text-white/85 leading-relaxed mt-4 max-w-2xl">
            A Rede Brasil organiza o Encontro Brasileiro de Direitos Humanos e Empresas para conectar o setor
            privado aos demais atores da agenda e transformar compromisso em prática.
          </p>
          <a
            href="https://www.pactoglobal.org.br"
            target="_blank"
            rel="noopener noreferrer"
            className="mt-8 inline-flex items-center gap-2 min-h-11 px-7 py-3 whitespace-nowrap rounded-full border border-white/30 text-white text-xs font-bold uppercase tracking-[0.1em] transition-colors hover:bg-white/10"
          >
            Conheça o Pacto Global
            <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
            <span className="sr-only">(abre em nova aba)</span>
          </a>
        </div>

        <figure className="lg:col-span-5 relative overflow-hidden rounded-[28px] p-8 sm:p-10 dhe-glass transition-colors duration-300 hover:border-white/25">
          <div aria-hidden="true" className="pointer-events-none absolute -right-16 -top-16 h-48 w-48 rounded-full bg-[#84E079]/15 blur-3xl" />
          <figcaption className="text-[11px] font-mono font-bold uppercase tracking-[0.25em] text-[#84E079]">
            Organizador do Encontro
          </figcaption>
          <img
            src="/identity/logo-pacto-global.png"
            alt="Pacto Global da ONU – Rede Brasil"
            loading="lazy"
            className="mt-6 h-16 sm:h-20 w-auto object-contain brightness-0 invert"
          />
          <dl className="mt-8 grid grid-cols-2 gap-px overflow-hidden rounded-2xl border border-white/10 bg-white/10">
            <div className="bg-dhe-navy/60 p-5">
              <dt className="text-xs font-semibold uppercase tracking-wider text-white/70">Princípios universais</dt>
              <dd className="mt-1 font-display text-4xl font-black text-white">10</dd>
            </div>
            <div className="bg-dhe-navy/60 p-5">
              <dt className="text-xs font-semibold uppercase tracking-wider text-white/70">Objetivos de desenvolvimento</dt>
              <dd className="mt-1 font-display text-4xl font-black text-[#84E079]">17</dd>
            </div>
          </dl>
        </figure>
      </div>
    </section>
  );
}
