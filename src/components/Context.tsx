import { ArrowRight, BookOpen, Landmark, HardHat, Scale, Globe2 } from "lucide-react";
import type { LucideIcon } from "lucide-react";
import { Link } from "../router";
import { LATEST_EDITION } from "../data/editions";
import { SectionHeader } from "./ui/SectionHeader";

import dialogoNacionalImg from "../assets/hero/hero-slide-1.jpg";

interface Reference {
  Icon: LucideIcon;
  title: string;
  text: string;
}

// Somente referências já citadas no site e na Concept Note da 1ª edição.
const REFERENCES: Reference[] = [
  {
    Icon: BookOpen,
    title: "Princípios Orientadores da ONU",
    text: "Referência internacional da agenda de Empresas e Direitos Humanos. Avançar em sua implementação no Brasil é um dos eixos do Encontro.",
  },
  {
    Icon: Scale,
    title: "OCDE · Conduta Empresarial Responsável",
    text: "Co-realizadora da 1ª edição, a OCDE leva ao debate a agenda de Conduta Empresarial Responsável e a perspectiva latino-americana.",
  },
  {
    Icon: HardHat,
    title: "OIT · Trabalho decente",
    text: "Co-realizadora da 1ª edição, a Organização Internacional do Trabalho traz a perspectiva dos direitos de trabalhadoras e trabalhadores nas cadeias de valor.",
  },
  {
    Icon: Landmark,
    title: "ACNUDH",
    text: "O Escritório do Alto Comissariado da ONU para os Direitos Humanos, co-realizador da 1ª edição, ancora o debate nos padrões internacionais de direitos humanos.",
  },
];

interface Step {
  tag: string;
  title: string;
  text: string;
}

const JOURNEY: Step[] = [
  {
    tag: "Ponto de partida",
    title: "69ª CSW da ONU",
    text: "A jornada da Rede Brasil começou na Comissão sobre a Situação da Mulher, em Nova York.",
  },
  {
    tag: "5 etapas",
    title: "Diálogos Regionais",
    text: "São Paulo, Brasília, Curitiba, Manaus e Recife, em formato world café, sob a lente de Diversidade, Equidade e Inclusão.",
  },
  {
    tag: "Síntese",
    title: "Diálogo Nacional",
    text: "As contribuições das cinco regiões reunidas em um só palco, em São Paulo.",
  },
  {
    tag: "Agenda nacional",
    title: "Encontro Brasileiro",
    text: "O espaço multiator que conecta essa construção ao debate nacional — a 1ª edição aconteceu em agosto de 2026.",
  },
];

/** Ecossistema em que o Encontro se insere + a jornada dos Diálogos (resumo). */
export function Context() {
  return (
    <section id="contexto" aria-labelledby="contexto-title" className="relative overflow-hidden bg-[#F1EFEA] py-20 lg:py-24">
      <div className="dhe-container">
        <SectionHeader
          id="contexto-title"
          label="Contexto"
          title="Uma agenda global, construída a partir dos territórios"
          description="O Encontro se apoia nos marcos internacionais de Empresas e Direitos Humanos e em um processo de escuta que percorreu as cinco regiões do país."
          className="mb-12"
        />

        <ul className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5 mb-16">
          {REFERENCES.map(({ Icon, title, text }) => (
            <li key={title} className="dhe-card-editorial p-6 flex flex-col gap-3">
              <span className="w-10 h-10 rounded-xl bg-dhe-navy/5 text-dhe-navy flex items-center justify-center" aria-hidden="true">
                <Icon className="w-5 h-5" />
              </span>
              <h3 className="text-lg font-display font-black leading-snug">{title}</h3>
              <p className="text-sm text-dhe-text-muted leading-relaxed">{text}</p>
            </li>
          ))}
        </ul>

        <div className="grid lg:grid-cols-12 gap-10 items-start">
          <div className="lg:col-span-7">
            <h3 className="text-2xl sm:text-3xl font-display font-black mb-6">Como o Encontro é construído</h3>
            <ol className="relative border-l-2 border-[#D8D4C7] ml-3 space-y-8">
              {JOURNEY.map((step, i) => (
                <li key={step.title} className="pl-8 relative">
                  <span
                    className="absolute -left-[13px] top-0.5 w-6 h-6 rounded-full flex items-center justify-center text-[11px] font-black text-white"
                    style={{ background: i === JOURNEY.length - 1 ? "#C8115F" : "#0C2540" }}
                    aria-hidden="true"
                  >
                    {i + 1}
                  </span>
                  <p className="text-[10px] font-black uppercase tracking-[0.2em] text-dhe-magenta-ink mb-1">{step.tag}</p>
                  <h4 className="text-lg font-display font-black leading-snug">{step.title}</h4>
                  <p className="text-sm text-dhe-text-muted leading-relaxed mt-1 max-w-xl">{step.text}</p>
                </li>
              ))}
            </ol>

            <div className="mt-10 rounded-2xl p-6 bg-dhe-navy text-white flex gap-4 items-start">
              <Globe2 className="w-6 h-6 text-dhe-magenta-light shrink-0 mt-0.5" aria-hidden="true" />
              <div>
                <h4 className="font-display font-black text-lg" style={{ color: "#FFFFFF" }}>Conexão internacional</h4>
                <p className="text-sm text-white/85 leading-relaxed mt-1">
                  A jornada se conecta ao Fórum Regional de Empresas e Direitos Humanos, co-realizado por OIT, ACNUDH e
                  OCDE, e ao Fórum Global da ONU sobre Empresas e Direitos Humanos, em Genebra.
                </p>
              </div>
            </div>
          </div>

          <figure className="lg:col-span-5 lg:sticky lg:top-28">
            <img
              src={dialogoNacionalImg}
              alt="Plateia do Diálogo Nacional de Direitos Humanos e DEI durante a abertura institucional"
              loading="lazy"
              className="w-full aspect-[4/3] object-cover rounded-3xl shadow-xl"
            />
            <figcaption className="mt-3 text-xs text-dhe-text-muted">
              Diálogo Nacional de DH e DEI — etapa preparatória, não o Encontro.
            </figcaption>
            <Link
              to={`${LATEST_EDITION.path}#dialogos`}
              className="mt-4 inline-flex items-center gap-1.5 min-h-11 text-xs font-black uppercase tracking-wider text-dhe-magenta-ink hover:text-dhe-navy"
            >
              Ver fotos de todas as etapas dos Diálogos
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </Link>
          </figure>
        </div>
      </div>
    </section>
  );
}
