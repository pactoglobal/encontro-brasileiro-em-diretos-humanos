import { CommunicationResults } from "../components/CommunicationResults";
import { Gallery } from "../components/Gallery";
import { EditionHero } from "../components/EditionHero";
import { LastEdition } from "../components/LastEdition";
import { EntrepreneurArea } from "../components/EntrepreneurArea";
import { Attractions } from "../components/Attractions";
import { Dialogues } from "../components/Dialogues";
import { Venue } from "../components/Venue";
import { Organizers } from "../components/Organizers";
import { Sponsorship } from "../components/Sponsorship";
import { NextEditionCta } from "../components/NextEditionCta";
import { useDocumentMeta } from "../lib/useDocumentMeta";
import { ORGANIZER, type Edition, type EditionBlock } from "../data/editions";

/**
 * Página de uma edição realizada (/<ano>). Um só template para todas as edições:
 * o recap (números, vídeo memória, temas) vem do registro da edição e cada bloco
 * de conteúdo só aparece se a edição o declarar em `blocks`. Para abrir uma nova
 * edição, ver docs/RUNBOOK-EDICOES.md.
 */
export function EditionPage({ edition }: { edition: Edition }) {
  useDocumentMeta({
    title: `${edition.fullName} (${edition.year}) · ${edition.theme} | ${ORGANIZER}`,
    description: `${edition.fullName}: ${edition.date}, ${edition.venue.name}, ${edition.venue.city}. Registro da edição, palestrantes e parceiros.`,
    path: edition.path,
  });

  const has = (block: EditionBlock) => edition.blocks.includes(block);

  return (
    <>
      <EditionHero edition={edition} />
      <LastEdition edition={edition} />
      <Gallery edition={edition} />
      {edition.results && <CommunicationResults report={edition.results} year={edition.year} />}
      {has("entrepreneurs") && <EntrepreneurArea />}
      {has("attractions") && <Attractions />}
      {has("dialogues") && <Dialogues />}
      {has("venue") && <Venue />}
      {has("organizers") && <Organizers variant="edition" />}
      <Sponsorship />
      <NextEditionCta />
    </>
  );
}
