/**
 * ─────────────────────────────────────────────────────────────────────────────
 * FONTE ÚNICA DAS EDIÇÕES DO ENCONTRO
 * ─────────────────────────────────────────────────────────────────────────────
 * Tudo o que muda de uma edição para outra mora aqui: Hero, Navbar, recap,
 * acervo, FAQ, Sponsorship, Contact e metadados leem deste arquivo.
 *
 * Regra de ouro: campo sem dado confirmado pela comunicação = null.
 * A UI esconde automaticamente qualquer bloco cujo dado seja null —
 * nunca preencha com estimativa, "previsto" ou número arredondado.
 *
 * Passo a passo para virar cada fase: docs/RUNBOOK-EDICOES.md
 */

import { AGENDA_STATS, SESSION_THEMES } from "./agenda";

// ─── Tipos ────────────────────────────────────────────────────────────────────

/**
 * Fases da próxima edição (em ordem):
 * - "em-preparacao":      sem data nem local. CTA = "Quero ser avisado(a)".
 * - "data-confirmada":    `date` e `startsAt` preenchidos (local pode seguir null).
 *                         A contagem regressiva liga sozinha.
 * - "inscricoes-abertas": `interestUrl` aponta para o formulário de inscrição.
 *                         CTA = "Inscreva-se".
 * No dia seguinte ao evento, a edição sai daqui e entra em EDITIONS com
 * status "realizada" (ver runbook).
 */
export type NextEditionStatus = "em-preparacao" | "data-confirmada" | "inscricoes-abertas";

export type EditionStatus = "realizada";

export interface Venue {
  name: string;
  city: string;
  address: string | null;
}

export interface PartnerContact {
  name: string;
  role: string;
  email: string;
}

export interface NextEdition {
  /** "2ª edição" — usado em selos e CTAs. */
  ordinal: string;
  /** "II Encontro" — forma curta com numeral romano. */
  name: string;
  year: number;
  /** Data por extenso confirmada pela comunicação (ex.: "12 de agosto de 2027"). */
  date: string | null;
  venue: Venue | null;
  /**
   * Início do evento com fuso de Brasília (ex.: "2027-08-12T09:00:00-03:00").
   * Alimenta a contagem regressiva; só aparece se existir E estiver no futuro.
   */
  startsAt: string | null;
  status: NextEditionStatus;
  /** Formulário de interesse (fase 1–2) ou de inscrição (fase 3). */
  interestUrl: string;
  partnerContact: PartnerContact;
}

export interface EditionNumber {
  value: number;
  label: string;
  /** De onde o número foi derivado — obrigatório, para auditoria. */
  source: string;
}

export interface GalleryImage {
  src: string;
  alt: string;
  /** Crédito do fotógrafo/agência, quando houver. */
  credit: string | null;
}

/** Blocos de conteúdo do acervo. Só aparecem na página da edição os listados em `blocks`. */
export type EditionBlock = "speakers" | "entrepreneurs" | "attractions" | "dialogues" | "venue" | "organizers";

export interface Edition {
  /** Segmento da URL: "/2026". */
  slug: string;
  path: string;
  ordinal: string;
  name: string;
  fullName: string;
  year: number;
  theme: string;
  date: string;
  /** ISO com fuso — usado no JSON-LD e para ordenação. */
  startsAt: string;
  endsAt: string;
  time: string;
  venue: Venue;
  status: EditionStatus;
  summary: string;
  /** Blocos de conteúdo desta edição (palestrantes, diálogos etc.). Edição nova começa vazia. */
  blocks: EditionBlock[];
  /** Números derivados de dados reais; null = bloco oculto. */
  numbers: EditionNumber[] | null;
  /** Temas que estiveram em debate; null = bloco oculto. */
  highlights: string[] | null;
  /** Fotos do Encontro realizado (NÃO usar fotos dos Diálogos aqui). */
  gallery: GalleryImage[] | null;
  /** Vídeo memória no YouTube: só o ID (trecho depois de "v="). */
  memoryVideo: { youtubeId: string; title: string } | null;
  /** Imagem de capa do card no acervo. */
  coverImage: { src: string; alt: string } | null;
}

// ─── Próxima edição ──────────────────────────────────────────────────────────

export const NEXT_EDITION: NextEdition = {
  ordinal: "2ª edição",
  name: "II Encontro",
  year: 2027,
  date: null, // UI: "Data a anunciar"
  venue: null, // UI: "Local a anunciar"
  startsAt: null,
  status: "em-preparacao",
  // TODO(comunicação): pedir o formulário de interesse da 2ª edição.
  // Enquanto não chega, mantemos o formulário da 1ª edição, que continua ativo.
  interestUrl: "https://go.pactoglobal.org.br/interesse-encontrobrasileiro-dhempresas2026",
  partnerContact: {
    name: "Rafael Carmo",
    role: "Parcerias e Apoio",
    email: "rafael.carmo@pactoglobal.org.br",
  },
};

// ─── Acervo de edições realizadas (mais recente primeiro) ───────────────────

export const EDITIONS: Edition[] = [
  {
    slug: "2026",
    path: "/2026",
    ordinal: "1ª edição",
    name: "I Encontro",
    fullName: "I Encontro Brasileiro de Direitos Humanos e Empresas",
    year: 2026,
    theme: "Pluralidade que Constrói",
    date: "04 de agosto de 2026",
    startsAt: "2026-08-04T09:00:00-03:00",
    endsAt: "2026-08-04T20:00:00-03:00",
    time: "09h00 às 20h00",
    venue: {
      name: "Cinemateca Brasileira",
      city: "São Paulo – SP",
      address: "Largo Senador Raul Cardoso, 207 – Vila Clementino",
    },
    status: "realizada",
    summary:
      "A primeira edição reuniu empresas, sociedade civil, poder público, academia, organismos internacionais e titulares de direitos na Cinemateca Brasileira para debater conduta empresarial responsável a partir do tema Pluralidade que Constrói.",
    // Números da programação são calculados em data/agenda.ts.
    // Público presentes: "669 pessoas presentes" (relatório pós-evento, slide 15 e base
    // do NPS). O "público de 500" do material prévio era estimativa e não entra.
    blocks: ["speakers", "entrepreneurs", "attractions", "dialogues", "venue", "organizers"],
    numbers: [
      { value: AGENDA_STATS.sessions, label: "sessões de conteúdo", source: "data/agenda.ts — abertura, painéis, rodas e bate-papo" },
      { value: AGENDA_STATS.people, label: "pessoas na programação", source: "data/agenda.ts — palestrantes e mediação, sem repetição" },
      { value: AGENDA_STATS.panels, label: "painéis", source: "data/agenda.ts — itens do tipo painel" },
      { value: AGENDA_STATS.roundtables, label: "rodas de conversa", source: "data/agenda.ts — itens do tipo roda" },
      { value: 669, label: "pessoas presentes", source: "Relatório pós-evento DH&E 2026 (slide 15: pessoas presentes)" },
    ],
    highlights: SESSION_THEMES,
    gallery: null, // TODO(comunicação): fotos oficiais do Encontro de 04/08/2026
    memoryVideo: { youtubeId: "-CV4FkhapVQ", title: "Vídeo memória · I Encontro Brasileiro de Direitos Humanos e Empresas" },
    coverImage: {
      src: "/identity/kv.png",
      alt: "Key visual da 1ª edição — Pluralidade que Constrói",
    },
  },
];

// ─── Helpers de leitura (a UI nunca formata datas por conta própria) ────────

export const LATEST_EDITION: Edition = EDITIONS[0];

const STATUS_LABEL: Record<NextEditionStatus, string> = {
  "em-preparacao": "Em preparação",
  "data-confirmada": "Data confirmada",
  "inscricoes-abertas": "Inscrições abertas",
};

export function nextEditionStatusLabel(edition: NextEdition = NEXT_EDITION): string {
  return STATUS_LABEL[edition.status];
}

export function nextEditionDateLabel(edition: NextEdition = NEXT_EDITION): string {
  return edition.date ?? "Data a anunciar";
}

export function nextEditionVenueLabel(edition: NextEdition = NEXT_EDITION): string {
  if (!edition.venue) return "Local a anunciar";
  return `${edition.venue.name} · ${edition.venue.city}`;
}

/** Selo curto: "2ª edição · 2027 · data a anunciar". */
export function nextEditionBadge(edition: NextEdition = NEXT_EDITION): string {
  const date = edition.date ?? "data a anunciar";
  return `${edition.ordinal} · ${edition.year} · ${date}`;
}

export interface PhaseCta {
  label: string;
  href: string;
}

/** CTA principal do site conforme a fase da próxima edição. */
export function nextEditionCta(edition: NextEdition = NEXT_EDITION): PhaseCta {
  const label = edition.status === "inscricoes-abertas" ? "Inscreva-se" : "Quero ser avisado(a)";
  return { label, href: edition.interestUrl };
}

/**
 * Anti-obsolescência: só devolve a data de início se ela existir E estiver no
 * futuro. Contador zerado ou expirado nunca deve ser renderizado.
 */
export function upcomingStart(startsAt: string | null, now: number = Date.now()): Date | null {
  if (!startsAt) return null;
  const date = new Date(startsAt);
  if (Number.isNaN(date.getTime())) return null;
  return date.getTime() > now ? date : null;
}

export function findEdition(slug: string): Edition | undefined {
  return EDITIONS.find((edition) => edition.slug === slug);
}

export function partnerMailto(edition: NextEdition = NEXT_EDITION): string {
  const subject = encodeURIComponent(
    `Parceria — ${edition.ordinal} do Encontro Brasileiro de DH e Empresas (${edition.year})`,
  );
  return `mailto:${edition.partnerContact.email}?subject=${subject}`;
}

export const SITE_URL = "https://encontrobrasileirodedireitoshumanos.pactoglobal.org.br";
export const EVENT_BRAND = "Encontro Brasileiro de Direitos Humanos e Empresas";
export const ORGANIZER = "Pacto Global da ONU – Rede Brasil";
export const RSVP_EMAIL = "rsvp@pactoglobal.org.br";

/** Públicos do Encontro (Concept Note da 1ª edição). Usado em Sobre e no recap. */
export const AUDIENCE_SECTORS: string[] = [
  "Lideranças empresariais",
  "Poder público",
  "Sociedade civil e movimentos sociais",
  "Titulares de direitos",
  "Academia e centros de pesquisa",
  "Organismos internacionais",
];
