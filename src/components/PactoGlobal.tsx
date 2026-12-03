import { ArrowUpRight } from "lucide-react";
import { SectionHeader } from "./ui/SectionHeader";

const PILLARS = ["Direitos Humanos", "Trabalho", "Meio Ambiente", "Anticorrupção"];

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

        <div className="lg:col-span-5 rounded-3xl p-8 dhe-glass">
          <img
            src="/identity/logo-pacto-global.png"
            alt="Pacto Global da ONU – Rede Brasil"
            loading="lazy"
            className="h-12 w-auto object-contain brightness-0 invert mb-8"
          />
          <h3 className="text-[11px] font-black uppercase tracking-[0.2em] text-white/75 mb-4">Os 10 Princípios cobrem</h3>
          <ul className="grid grid-cols-2 gap-3">
            {PILLARS.map((pillar) => (
              <li key={pillar} className="rounded-xl px-4 py-3 bg-white/[0.06] border border-white/10 text-sm font-bold text-white">
                {pillar}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
