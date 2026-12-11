import { EditionHero } from "../components/EditionHero";
import { LastEdition } from "../components/LastEdition";
import { Speakers } from "../components/Speakers";
import { Sponsorship } from "../components/Sponsorship";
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
    description: `${EDITION.fullName}: ${EDITION.date}, ${EDITION.venue.name}, ${EDITION.venue.city}. Palestrantes, Área Empreendedora e os Diálogos que antecederam o Encontro.`,
    path: EDITION.path,
  });

  return (
    <>
      <EditionHero edition={EDITION} />
      <LastEdition edition={EDITION} />
      <Speakers />
      <EntrepreneurArea />
      <Attractions />
      <Dialogues />
      <Venue />
      <Organizers variant="edition" />
      <Sponsorship />
      <NextEditionCta />
    </>
  );
}
