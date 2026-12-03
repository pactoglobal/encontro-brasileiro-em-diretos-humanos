import { EditionHero } from "../components/EditionHero";
import { Agenda } from "../components/Agenda";
import { Speakers } from "../components/Speakers";
import { EntrepreneurArea } from "../components/EntrepreneurArea";
import { Attractions } from "../components/Attractions";
import { Dialogues } from "../components/Dialogues";
import { Venue } from "../components/Venue";
import { Organizers } from "../components/Organizers";
import { NextEditionCta } from "../components/NextEditionCta";
import { useDocumentMeta } from "../lib/useDocumentMeta";
import { ORGANIZER, findEdition, LATEST_EDITION } from "../data/editions";

const EDITION = findEdition("2026") ?? LATEST_EDITION;

/** /2026 — acervo da 1ª edição (realizada em 04/08/2026). */
export function Edition2026Page() {
  useDocumentMeta({
    title: `${EDITION.fullName} (${EDITION.year}) · ${EDITION.theme} | ${ORGANIZER}`,
    description: `${EDITION.fullName}: ${EDITION.date}, ${EDITION.venue.name}, ${EDITION.venue.city}. Programação completa, palestrantes, Área Empreendedora e os Diálogos que antecederam o Encontro.`,
    path: EDITION.path,
  });

  return (
    <>
      <EditionHero edition={EDITION} />
      <Agenda />
      <Speakers />
      <EntrepreneurArea />
      <Attractions />
      <Dialogues />
      <Venue />
      <Organizers variant="edition" />
      <NextEditionCta />
    </>
  );
}
