import { Hero } from "../components/Hero";
import { About } from "../components/About";
import { Deliverables } from "../components/Deliverables";
import { LastEdition } from "../components/LastEdition";
import { SpeakersShowcase } from "../components/SpeakersShowcase";
import { EntrepreneurArea } from "../components/EntrepreneurArea";
import { ResultsBento } from "../components/ResultsBento";
import { PactoGlobal } from "../components/PactoGlobal";
import { Organizers } from "../components/Organizers";
import { Gallery } from "../components/Gallery";
import { Social } from "../components/Social";
import { Faq } from "../components/Faq";
import { PartnerBand } from "../components/PartnerBand";
import { Sponsorship } from "../components/Sponsorship";
import { useDocumentMeta } from "../lib/useDocumentMeta";
import { EVENT_BRAND, LATEST_EDITION, NEXT_EDITION, ORGANIZER } from "../data/editions";

/**
 * Home perene — ESTRUTURA CANÔNICA dos sites de evento (definida pela
 * comunicação; ver docs/RUNBOOK-EDICOES.md). A Navbar segue esta mesma ordem.
 */
export function HomePage() {
  useDocumentMeta({
    title: `${EVENT_BRAND} | ${ORGANIZER}`,
    description: `Encontro nacional multiator sobre Empresas e Direitos Humanos, organizado pelo ${ORGANIZER}. A ${NEXT_EDITION.ordinal} está em preparação para ${NEXT_EDITION.year}. Reviva a 1ª edição: palestrantes, números e resultados.`,
    path: "/",
  });

  return (
    <>
      {/* 1 · O que é o evento e o que ele entrega */}
      <Hero />
      <About />
      <Deliverables />

      {/* 2 · Última edição: recap, números, vídeo e resultados de comunicação */}
      <LastEdition />
      {LATEST_EDITION.results && <ResultsBento report={LATEST_EDITION.results} year={LATEST_EDITION.year} />}

      {/* 3 · Palestrantes e empreendedores da última edição */}
      <SpeakersShowcase />
      <EntrepreneurArea />

      {/* 4 · Chamada curta para parceiros → #seja-parceiro */}
      <PartnerBand />

      {/* 5 · Sobre o Pacto + realizadores e correalizadores da 1ª edição */}
      <PactoGlobal />
      <Organizers variant="home" />

      {/* 6 · Galeria (Encontro e Diálogos em blocos separados) */}
      <Gallery />

      {/* 7 · Redes sociais (oculta enquanto SOCIAL_LINKS estiver vazio) */}
      <Social />

      {/* 8 · FAQ */}
      <Faq />

      {/* 9 · Seja parceiro (conversão final) */}
      <Sponsorship />
    </>
  );
}
