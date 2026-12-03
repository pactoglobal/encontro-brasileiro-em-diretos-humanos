/**
 * Galeria da home.
 *
 * REGRA: cada foto é rotulada pelo que ela realmente mostra. As fotos abaixo
 * são das ETAPAS PREPARATÓRIAS (Diálogos Regionais e Nacional) — nunca as
 * apresente como "fotos do Encontro". As fotos do Encontro de 04/08/2026
 * entram em EDITIONS[0].gallery (data/editions.ts) quando a comunicação enviar.
 */
import { LATEST_EDITION, type GalleryImage } from "./editions";

import nacional4 from "../assets/dialogos/nacional/foto-4.jpg";
import nacional3 from "../assets/dialogos/nacional/foto-3.jpg";
import sudeste2 from "../assets/dialogos/sudeste/foto-2.jpg";
import centroOeste1 from "../assets/dialogos/centro-oeste/foto-1.jpg";
import sul1 from "../assets/dialogos/sul/foto-1.jpg";
import norte1 from "../assets/dialogos/norte/foto-1.jpg";
import nordeste1 from "../assets/dialogos/nordeste/foto-1.jpg";

export const DIALOGUES_GALLERY: GalleryImage[] = [
  { src: nacional4, alt: "Diálogo Nacional — São Paulo", credit: null },
  { src: nacional3, alt: "Diálogo Nacional — São Paulo", credit: null },
  { src: sudeste2, alt: "Diálogo Regional Sudeste — São Paulo", credit: null },
  { src: centroOeste1, alt: "Diálogo Regional Centro-Oeste — Brasília", credit: null },
  { src: sul1, alt: "Diálogo Regional Sul — Curitiba", credit: null },
  { src: norte1, alt: "Diálogo Regional Norte — Manaus", credit: null },
  { src: nordeste1, alt: "Diálogo Regional Nordeste — Recife", credit: null },
];

/** A seção Galeria (e seu item no menu) só existe se houver alguma foto. */
export const HAS_GALLERY: boolean = Boolean(LATEST_EDITION.gallery?.length) || DIALOGUES_GALLERY.length > 0;
