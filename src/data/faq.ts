/**
 * Perguntas frequentes. As respostas leem a fase atual de data/editions.ts.
 *
 * ATENÇÃO: o FAQPage do JSON-LD em index.html é estático. Ao mudar perguntas
 * ou a fase da edição, atualize o index.html também (ver runbook).
 */
import {
  LATEST_EDITION,
  NEXT_EDITION,
  ORGANIZER,
  RSVP_EMAIL,
  nextEditionDateLabel,
  nextEditionVenueLabel,
} from "./editions";

export interface FaqLink {
  label: string;
  href: string;
  /** true = link externo / mailto (abre fora do roteador). */
  external: boolean;
}

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
  link: FaqLink | null;
}

function nextEditionAnswer(): string {
  const base = `A ${NEXT_EDITION.ordinal} está em preparação para ${NEXT_EDITION.year}.`;
  if (!NEXT_EDITION.date) {
    return `${base} Data e local ainda serão anunciados. Deixe seu contato para ser avisado(a) assim que forem confirmados.`;
  }
  return `${base} Data: ${nextEditionDateLabel()}. Local: ${nextEditionVenueLabel()}.`;
}

function participationAnswer(): string {
  if (NEXT_EDITION.status === "inscricoes-abertas") {
    return `As inscrições para a ${NEXT_EDITION.ordinal} estão abertas no formulário oficial.`;
  }
  return `A ${LATEST_EDITION.ordinal} foi gratuita e realizada para convidados — representantes de empresas, movimentos sociais, poder público, academia e organismos internacionais. O formato de participação da ${NEXT_EDITION.ordinal} será divulgado junto com a abertura das inscrições; registre seu interesse para receber o aviso.`;
}

export const FAQ_ITEMS: FaqItem[] = [
  {
    id: "o-que-e",
    question: "O que é o Encontro Brasileiro de Direitos Humanos e Empresas?",
    answer:
      "É um encontro nacional multiator sobre Empresas e Direitos Humanos e conduta empresarial responsável. Reúne empresas, sociedade civil, poder público, academia, organismos internacionais e titulares de direitos para debater a agenda de forma crítica e orientada à ação.",
    link: null,
  },
  {
    id: "quem-organiza",
    question: "Quem organiza o Encontro?",
    answer: `O Encontro é organizado pelo ${ORGANIZER}. Na ${LATEST_EDITION.ordinal}, a realização foi da ADHE, com co-realização de OIT, OCDE, ACNUDH e Global Gateway/União Europeia, entre outros parceiros.`,
    link: { label: "Ver realização e parceiros", href: "/#realizacao", external: false },
  },
  {
    id: "proxima-edicao",
    question: `Quando e onde será a ${NEXT_EDITION.ordinal}?`,
    answer: nextEditionAnswer(),
    link: { label: "Quero ser avisado(a)", href: NEXT_EDITION.interestUrl, external: true },
  },
  {
    id: "como-participar",
    question: "Como faço para participar?",
    answer: participationAnswer(),
    link: { label: "Registrar interesse", href: NEXT_EDITION.interestUrl, external: true },
  },
  {
    id: "parceria",
    question: "Como minha organização pode apoiar ou patrocinar o Encontro?",
    answer: `Fale com ${NEXT_EDITION.partnerContact.name}, da área de ${NEXT_EDITION.partnerContact.role} do Pacto Global – Rede Brasil, pelo e-mail ${NEXT_EDITION.partnerContact.email}, para conhecer as cotas e contrapartidas da ${NEXT_EDITION.ordinal}.`,
    link: { label: "Ver como ser parceiro", href: "/#seja-parceiro", external: false },
  },
  {
    id: "programacao-1a-edicao",
    question: `Onde vejo a programação e os palestrantes da ${LATEST_EDITION.ordinal}?`,
    answer: `A página da ${LATEST_EDITION.ordinal} (${LATEST_EDITION.date}, ${LATEST_EDITION.venue.name}) reúne a programação completa por sala, os palestrantes, a Área Empreendedora e os Diálogos que antecederam o Encontro.`,
    link: { label: `Abrir a página da ${LATEST_EDITION.ordinal}`, href: LATEST_EDITION.path, external: false },
  },
  {
    id: "imprensa",
    question: "Sou da imprensa. Com quem falo?",
    // TODO(comunicação): confirmar um contato de imprensa dedicado.
    answer: `Por enquanto, o canal oficial de contato do Encontro é ${RSVP_EMAIL}. Indique "Imprensa" no assunto da mensagem.`,
    link: { label: RSVP_EMAIL, href: `mailto:${RSVP_EMAIL}?subject=${encodeURIComponent("Imprensa — Encontro Brasileiro de DH e Empresas")}`, external: true },
  },
];
