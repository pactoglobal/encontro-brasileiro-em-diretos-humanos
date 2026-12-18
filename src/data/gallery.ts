/**
 * Galeria da home.
 *
 * REGRA: o site mostra só fotos do próprio Encontro. Fotos de etapas
 * preparatórias (Diálogos Regionais e Nacional) não entram aqui nem na página
 * da edição. As fotos do Encontro ficam em EDITIONS[n].gallery (data/editions.ts).
 */
import { LATEST_EDITION } from "./editions";

/** A seção Galeria (e seu item no menu) só existe se houver foto do Encontro. */
export const HAS_GALLERY: boolean = Boolean(LATEST_EDITION.gallery?.length);
