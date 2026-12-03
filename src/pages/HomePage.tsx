import { Hero } from "../components/Hero";
import { About } from "../components/About";
import { Deliverables } from "../components/Deliverables";
import { LastEdition } from "../components/LastEdition";
import { SpeakersShowcase } from "../components/SpeakersShowcase";
import { PartnerBand } from "../components/PartnerBand";
import { Context } from "../components/Context";
import { PactoGlobal } from "../components/PactoGlobal";
import { Organizers } from "../components/Organizers";
import { Gallery } from "../components/Gallery";
import { Social } from "../components/Social";
import { Faq } from "../components/Faq";
import { Sponsorship } from "../components/Sponsorship";
import { useDocumentMeta } from "../lib/useDocumentMeta";
import { EVENT_BRAND, NEXT_EDITION, ORGANIZER } from "../data/editions";

/**
 * Home perene — ESTRUTURA CANÔNICA dos sites de evento (definida pela
 * comunicação; ver docs/RUNBOOK-EDICOES.md). A Navbar segue esta mesma ordem.
 */
export function HomePage() {
  useDocumentMeta({
    title: `${EVENT_BRAND} | ${ORGANIZER}`,
    description: `Encontro nacional multiator sobre Empresas e Direitos Humanos, organizado pelo ${ORGANIZER}. A ${NEXT_EDITION.ordinal} está em preparação para ${NEXT_EDITION.year}. Reviva a 1ª edição: programação, palestrantes e parceiros.`,
    path: "/",
  });

  return (
    <>
      {/* 1 · O que é o evento e o que ele entrega */}
      <Hero />
      <About />
      <Deliverables />

      {/* 2 · Sobre a última edição (recap, números, vídeo, speakers, acervo) */}
      <LastEdition />
      <SpeakersShowcase />

      {/* 3 · Chamada curta para parceiros → #seja-parceiro */}
      <PartnerBand />

      {/* 4 · Contexto: marcos internacionais + Diálogos */}
      <Context />

      {/* 5 · Sobre o Pacto + realizadores e patrocinadores da 1ª edição */}
      <PactoGlobal />
      <Organizers variant="home" />

      {/* 6 · Galeria (fotos do Encontro atrás de config null; Diálogos rotulados) */}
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
