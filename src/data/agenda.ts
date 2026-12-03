// ─────────────────────────────────────────────────────────────────────────────
// Programação da 1ª edição (04/08/2026) — dados extraídos de Agenda.tsx.
// Fonte: Concept Note + planilha de confirmação. ACERVO: não editar o conteúdo
// das sessões sem validação da comunicação. A UI fica em components/Agenda.tsx.
// ─────────────────────────────────────────────────────────────────────────────
// Fotos oficiais dos palestrantes confirmados (planilha de confirmação + acervo).
import pGuilherme from "../assets/painelistas/guilherme-xavier.jpg";
import pCamila from "../assets/painelistas/camila-zelezoglo.jpg";
import pJandyra from "../assets/painelistas/jandyra-uehara.jpg";
import pJosefa from "../assets/painelistas/josefa-camara.jpg";
import pUine from "../assets/painelistas/uine-lopes.jpg";
import pMaryellen from "../assets/painelistas/maryellen-crisostomo.jpg";
import pGilson from "../assets/painelistas/gilson-camboim.jpg";
import pPedro from "../assets/painelistas/pedro-villela.jpg";
import pThalita from "../assets/painelistas/thalita-silva.jpg";
import pLuiz from "../assets/painelistas/luiz-henrique-ramos.jpg";
import pSimone from "../assets/painelistas/simone-rocha.jpg";
import pGabriel from "../assets/painelistas/gabriel-bezerra.jpg";
import pIrina from "../assets/painelistas/irina-bacci.jpg";
import pMarcos from "../assets/painelistas/marcos-antonio-matos.jpg";
import pJoao from "../assets/painelistas/joao-marcos-pires-camargo.jpg";
import pHeloisa from "../assets/painelistas/heloisa-perisse.png";
import pSeuJorge from "../assets/painelistas/seu-jorge.jpg";
import pVictoriana from "../assets/painelistas/victoriana-leonora-c-gonzaga.jpg";
import pSue from "../assets/painelistas/sue-wolter-vianna.jpg";
import pAdriana from "../assets/painelistas/adriana-marcolino.jpg";
import pReinaldo from "../assets/painelistas/reinaldo-bulgarelli.jpg";
import pMargareth from "../assets/painelistas/margareth-goldenberg.jpg";
import pHernan from "../assets/painelistas/hernan-coronado.jpg";
import pGabriela from "../assets/painelistas/gabriela-almeida.jpg";
import pMiguel from "../assets/painelistas/miguel-castro.jpg";
import pMarcio from "../assets/painelistas/marcio-rufino.jpg";
import pMariana from "../assets/painelistas/mariana-rocha.jpg";
import pLuizGustavo from "../assets/painelistas/luiz-gustavo-lo-buono.jpg";
import pDaniellePamplona from "../assets/painelistas/danielle-pamplona.jpg";
import pFlaviaScabin from "../assets/painelistas/flavia-scabin.jpg";
import pJennyfferTupinamba from "../assets/painelistas/jennyffer-tupinamba.jpg";
import pFernandaBecker from "../assets/painelistas/fernanda-becker.jpg";
import pJuliaRosemberg from "../assets/painelistas/julia-rosemberg.jpg";
import pCarolinaIgnarra from "../assets/painelistas/carolina-ignarra.jpg";
import pLygiaAnthero from "../assets/painelistas/lygia-anthero.jpg";
import pMarianaBruno from "../assets/painelistas/mariana-bruno.jpg";
import pJoseAlves from "../assets/painelistas/jose-alves.jpg";
import pJulianaNobre from "../assets/painelistas/juliana-nobre.jpg";
import pLaissaFurilli from "../assets/painelistas/laissa-furilli.jpg";
import pLunaVitrolira from "../assets/painelistas/luna-vitrolira.jpg";
import pAndreaRissardo from "../assets/painelistas/andrea-rissardo.jpg";
import pFernandaMonteiro from "../assets/painelistas/fernanda-monteiro.jpg";
import pIsabelleChristina from "../assets/painelistas/isabelle-christina.jpg";
import pBiaVianna from "../assets/painelistas/bia-vianna.jpg";
import pDanielaRey from "../assets/painelistas/daniela-rey.jpg";

// Atrações Artísticas e Culturais
import pCurumins from "../assets/atracoes/banda-dos-curumins.jpg";
import pFilme from "../assets/atracoes/a-melhor-mae-do-mundo.jpg";

// Normaliza nomes (minúsculo, sem acentos, espaços colapsados) para casar
// variações de grafia entre a agenda e os nomes de arquivo.
function normalizeName(name: string): string {
  return name
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .replace(/\s+/g, " ")
    .trim();
}

const SPEAKER_PHOTOS: Record<string, string> = {
  "guilherme xavier": pGuilherme,
  "camila zelezoglo": pCamila,
  "jandyra uehara": pJandyra,
  "josefa camara": pJosefa,
  "uine lopes": pUine,
  "maryellen crisostomo": pMaryellen,
  "gilson camboim": pGilson,
  "pedro villela": pPedro,
  "thalita silva": pThalita,
  "luiz henrique ramos": pLuiz,
  "simone rocha": pSimone,
  "gabriel bezerra": pGabriel,
  "irina bacci": pIrina,
  "marcos antonio matos": pMarcos,
  "joao marcos pires camargo": pJoao,
  "heloisa perisse": pHeloisa,
  "seu jorge": pSeuJorge,
  "victoriana leonora": pVictoriana,
  "victoriana leonora c gonzaga": pVictoriana,
  "sue wolter": pSue,
  "sue wolter vianna": pSue,
  "adriana marcolino": pAdriana,
  "reinaldo bulgarelli": pReinaldo,
  "margareth goldenberg": pMargareth,
  "hernan coronado": pHernan,
  "gabriela almeida": pGabriela,
  "miguel castro": pMiguel,
  "miguel castro riberos": pMiguel,
  "miguel castro-riberos": pMiguel,
  "marcio rufino": pMarcio,
  "mariana rocha": pMariana,
  "luiz gustavo lo-buono": pLuizGustavo,
  "luiz gustavo lo buono": pLuizGustavo,
  "danielle anne pamplona": pDaniellePamplona,
  "danielle pamplona": pDaniellePamplona,
  "flavia scabin": pFlaviaScabin,
  "jennyffer bekoy tupinamba": pJennyfferTupinamba,
  "jennyffer tupinamba": pJennyfferTupinamba,
  "fernanda becker": pFernandaBecker,
  "julia rosemberg": pJuliaRosemberg,
  "carolina ignarra": pCarolinaIgnarra,
  "lygia anthero": pLygiaAnthero,
  "mariana bruno": pMarianaBruno,
  "jose alves": pJoseAlves,
  "jose alves cardoso": pJoseAlves,
  "juliana nobre": pJulianaNobre,
  "laissa shimabucoro furilli": pLaissaFurilli,
  "laissa furilli": pLaissaFurilli,
  "luna vitrolira": pLunaVitrolira,
  "andrea rissardo": pAndreaRissardo,
  "andrea p rissardo": pAndreaRissardo,
  "fernanda monteiro": pFernandaMonteiro,
  "isabelle christina": pIsabelleChristina,
  "bia vianna": pBiaVianna,
  "daniela rey": pDanielaRey,
};

export function photoFor(name: string): string | undefined {
  return SPEAKER_PHOTOS[normalizeName(name)];
}

// ─── Tipos ────────────────────────────────────────────────────────────────────

export type ItemType =
  | "abertura"
  | "painel"
  | "roda"
  | "artistica"
  | "intervalo"
  | "encerramento"
  | "filme"
  | "batepapo";

export type AgendaSpeaker = { name: string; role: string; avatar?: string };

export type AgendaItem = {
  time: string;
  title: string;
  description?: string;
  speakers?: AgendaSpeaker[];
  mediator?: AgendaSpeaker;
  avatar?: string;
  type: ItemType;
};

// ─── Dados da Concept Note ────────────────────────────────────────────────────

const MANHA_GRANDE_OTELO: AgendaItem[] = [
  {
    time: "09h00",
    title: "Atração Artística",
    description: "Banda dos Curumins",
    type: "artistica",
    avatar: pCurumins,
  },
  {
    time: "09h15",
    title: "Abertura Institucional e Boas-vindas",
    type: "abertura",
    speakers: [
      { name: "Guilherme Xavier", role: "Diretor Executivo — Pacto Global - Rede Brasil" },
      { name: "Miguel Castro-Riberos", role: "Ponto Focal Latam, Centro CER — OCDE" },
      { name: "Paula Berrutti", role: "ACNUDH (vídeo)" },
      { name: "Vinicius Pinheiro", role: "Diretor da OIT no Brasil" },
      { name: "Igor Garafulic", role: "Coordenador Residente da ONU no Brasil (vídeo)" },
    ],
  },
  {
    time: "10h15",
    title: "Empresas e Direitos Humanos em um mundo em profunda transformação",
    type: "painel",
    speakers: [
      { name: "Fernanda Hopenhaym", role: "Membro do UN Working Group on Business and Human Rights (Vídeo)" },
      { name: "Flavia Scabin", role: "Diretora do FGV CeDHE" },
      { name: "Camila Zelezoglo", role: "Gerente de Sustentabilidade e Inovação — ABIT" },
    ],
    mediator: { name: "Edilene Lopes", role: "Jornalista CNN" },
  },
  {
    time: "11h15",
    title: "O que a agenda significa hoje, para quem faz sentido e como vem sendo implementada",
    type: "painel",
    speakers: [
      { name: "Victoriana Leonora", role: "Diretora Executiva — ESG Novas Gerações" },
      { name: "Sue Wolter", role: "Gerente de Riscos Sociais e DH — Petrobras" },
      { name: "Jandyra Uehara", role: "Secretária de Políticas Sociais e Direitos Humanos — CUT Nacional" },
      { name: "Julia Neiva", role: "Diretora de Fortalecimento do Movimento de DH — Conectas" },
      { name: "Fernanda Becker", role: "Coordenadora-Geral de Promoção dos Direitos das Pessoas Migrantes, Refugiadas e Apátridas — MDHC" },
    ],
    mediator: { name: "Vinicius Pinheiro", role: "Diretor da OIT no Brasil" },
  },
  {
    time: "12h30 – 14h00",
    title: "Almoço",
    type: "intervalo",
  },
];

const MANHA_FOYER: AgendaItem[] = [
  {
    time: "10h00 – 10h50",
    title: "Diversidade, Equidade e Inclusão (DEI)",
    description:
      "O futuro da agenda de Diversidade, Equidade e Inclusão no Brasil: desaceleração ou transformação em um novo contexto geopolítico?",
    type: "roda",
    speakers: [
      { name: "Reinaldo Bulgarelli", role: "Secretário Executivo — Fórum de Empresas e Direitos LGBTI+" },
      { name: "Margareth Goldenberg", role: "Diretora Executiva — Movimento Mulher 360" },
      { name: "Lygia Anthero", role: "Gerente de Crescimento e Advocacy — Sistema B Brasil" },
      { name: "Júlia Rosemberg", role: "Especialista em Relações Raciais — CEERT" },
    ],
    mediator: { name: "Bia Vianna & Luiz Gustavo Lo-Buono", role: "Ecos Consultoria / Sócio-Diretor" },
  },
  {
    time: "11h10 – 12h00",
    title: "Justiça Climática para Povos Indígenas e Comunidades Tradicionais",
    description:
      "O que as experiências e perspectivas de povos indígenas e comunidades tradicionais nos ensinam sobre resiliência e ações de enfrentamento à crise climática de forma justa e equitativa?",
    type: "roda",
    speakers: [
      { name: "Lucimara Patte", role: "Assessora Técnica da Deputada Federal Sonia Guajajara" },
      { name: "Carolina Ignarra", role: "CEO e Fundadora — Talento Incluir" },
    ],
    mediator: { name: "Jennyffer Bekoy Tupinambá", role: "Co-fundadora e Estrategista — Bnd Digital" },
  },
];

const TARDE_GRANDE_OTELO: AgendaItem[] = [
  {
    time: "14h00",
    title: "Intervenção Artística",
    description: "Apresentação Cultural",
    type: "artistica",
  },
  {
    time: "14h15",
    title: "Consentimento Livre, Prévio e Informado (CLPI) na prática",
    type: "painel",
    speakers: [
      { name: "Hernan Coronado", role: "Especialista Regional Pueblos Indígenas — OIT" },
      { name: "Uine Lopes", role: "Pescador e Professor — Movimento dos Pescadores Artesanais" },
      { name: "Pedro Villela", role: "Gerente Executivo de Impacto Social — Axia Energia" },
      { name: "Thalita Silva", role: "Defensora Pública do Estado de São Paulo" },
      { name: "Josefa Camara", role: "Educadora Popular Beiradeira — Conselho Ribeirinho" },
    ],
    mediator: { name: "Rodrigo Deodato", role: "ACNUDH" },
  },
  {
    time: "15h30",
    title: "Mineração para a transição energética: terras raras, minerais críticos e responsabilidade",
    type: "painel",
    speakers: [
      { name: "Maryellen Crisóstomo", role: "Coletivo de Mulheres Quilombolas — CONAQ (Set Setting)" },
      { name: "João Marcos Pires Camargo", role: "Diretor de Política e Planejamento Mineral — MME" },
      { name: "Gilson Camboim", role: "Coordenador Nacional de Cooperativismo Mineral OCB / Presidente Fecomin-MT" },
      { name: "Andreia Louback", role: "CBJC — Centro Brasileiro de Justiça Climática" },
      { name: "Mariana Rocha", role: "Vale" },
      { name: "Miguel Castro-Riberos", role: "Ponto Focal Latam, Centro CER — OCDE" },
    ],
    mediator: { name: "Simone Rocha", role: "Sócia da ERM América Latina — Direitos Humanos e Impacto Social" },
  },
  {
    time: "17h00",
    title: "Encerramento das palestras",
    type: "encerramento",
  },
];

const TARDE_OSCARITO: AgendaItem[] = [
  {
    time: "14h15",
    title: "Com quais instrumentos a agenda responde (ou não) ao contexto atual?",
    type: "painel",
    speakers: [
      { name: "Andrea Bolzon", role: "Especialista de Programa — PNUD Brasil" },
      { name: "Luiz Henrique Ramos", role: "Secretário de Inspeção do Trabalho — MTE" },
      { name: "Gabriela Almeida", role: "Pacto Global da ONU – Rede Brasil / BHR Gap Analysis" },
      { name: "Ana Paula Brasil", role: "Gerente de Valor Social — Globo" },
    ],
    mediator: { name: "Flávia Scabin", role: "Professora e Diretora do FGV CeDHE" },
  },
  {
    time: "15h30",
    title: "Agroindústria, direitos humanos e cadeias de valor: responsabilidade e desafios",
    type: "painel",
    speakers: [
      { name: "Gabriel Bezerra", role: "Presidente da CONTAR (Set Setting)" },
      { name: "Irina Bacci", role: "Diretora Técnica — PADF" },
      { name: "Marcos Antônio Matos", role: "Diretor Geral — CECAFÉ" },
      { name: "Danielle Anne Pamplona", role: "Co-Presidente da Global Business and Human Rights Scholars Association — PUCPR" },
    ],
    mediator: { name: "Juliana Ramalho", role: "Mattos Filho / Pacto Global da ONU - Rede Brasil" },
  },
  {
    time: "17h00",
    title: "Encerramento das palestras",
    type: "encerramento",
  },
];

const TARDE_FOYER: AgendaItem[] = [
  {
    time: "13h00 – 13h50",
    title: "Para além do Discurso: Como evitar o Social Washing?",
    type: "roda",
    speakers: [
      { name: "Mariana Bruno", role: "Gerente Sênior de Diversidade e Inclusão — Globo" },
      { name: "Juliana Nobre", role: "Gerente de Sustentabilidade Sênior — Pluxee" },
      { name: "Fernanda Monteiro", role: "Diretora de Operações — Ecomunica" },
      { name: "Laíssa Shimabucoro Furilli", role: "Assessora Jurídica — CONAR" },
    ],
    mediator: { name: "Patrícia Cortez", role: "Mediação" },
  },
  {
    time: "14h30 – 15h10",
    title: "Empresas, Primeira Infância e Juventudes",
    description:
      "Como as empresas podem contribuir para o desenvolvimento integral de crianças, adolescentes e jovens, gerando impactos positivos para as famílias, comunidades e para o futuro do trabalho?",
    type: "roda",
    speakers: [
      { name: "Andrea Rissardo", role: "Carlotas" },
      { name: "Daniela Rey", role: "Globo" },
    ],
    mediator: { name: "Mariana Mecchi", role: "Diretora do Laboratório Alana" },
  },
  {
    time: "15h30 – 16h20",
    title: "IA e Direitos Humanos",
    description:
      "Como garantir que a inovação em inteligência artificial seja compatível com a proteção e promoção dos direitos humanos?",
    type: "roda",
    speakers: [
      { name: "Márcio Rufino", role: "Gerente de Sistemas e Dados — Pacto Global da ONU - Rede Brasil" },
    ],
    mediator: { name: "Isabelle Christina", role: "UNICEF" },
  },
];

const ENCERRAMENTO: AgendaItem[] = [
  {
    time: "17h20 – 19h20",
    title: "Exibição do Filme",
    description: '"A Melhor Mãe do Mundo"',
    type: "filme",
    avatar: pFilme,
  },
  {
    time: "19h20 – 20h00",
    title: "Bate Papo: Economia Circular, Direitos Humanos e Autonomia das Mulheres",
    description: "Construindo cadeias produtivas livres de violência e exclusão",
    type: "batepapo",
    speakers: [
      { name: "José Alves Cardoso", role: "Head de Sustentabilidade do Banco do Brasil" },
      { name: "Dona Carmen Silva", role: "Liderança do MSTC, Ocupação 9 de Julho e Casa Verbo" },
      { name: "Shirley Cruz", role: "Artista e liderança" },
    ],
    mediator: { name: "Luna Vitrolira", role: "Artista" },
  },
];

// ─── Configuração das Tabs ────────────────────────────────────────────────────

export type TabKey =
  | "manha-grande"
  | "manha-foyer"
  | "tarde-grande"
  | "tarde-oscarito"
  | "tarde-foyer"
  | "encerramento";

export type Tab = {
  key: TabKey;
  label: string;
  sala: string;
  period: "Manhã" | "Tarde" | "Encerramento";
  time: string;
  accent: string;
  textAccent: string;
  items: AgendaItem[];
};

export const TABS: Tab[] = [
  {
    key: "manha-grande",
    label: "Sala Grande Otelo",
    sala: "Plenária",
    period: "Manhã",
    time: "09h00 – 12h30",
    accent: "#E8187A",
    textAccent: "#FF5DAB",
    items: MANHA_GRANDE_OTELO,
  },
  {
    key: "manha-foyer",
    label: "Foyer Grande Otelo",
    sala: "Rodas de Conversa",
    period: "Manhã",
    time: "10h00 – 12h00",
    accent: "#7B2D1E",
    textAccent: "#FF8A71",
    items: MANHA_FOYER,
  },
  {
    key: "tarde-grande",
    label: "Sala Grande Otelo",
    sala: "Painéis Simultâneos",
    period: "Tarde",
    time: "14h00 – 17h00",
    accent: "#4A8C3F",
    textAccent: "#84E079",
    items: TARDE_GRANDE_OTELO,
  },
  {
    key: "tarde-oscarito",
    label: "Sala Oscarito",
    sala: "Painéis Simultâneos",
    period: "Tarde",
    time: "14h15 – 17h00",
    accent: "#0C2540",
    textAccent: "#38BDF8",
    items: TARDE_OSCARITO,
  },
  {
    key: "tarde-foyer",
    label: "Foyer Grande Otelo",
    sala: "Rodas de Conversa",
    period: "Tarde",
    time: "13h00 – 16h20",
    accent: "#E05A3A",
    textAccent: "#FF9E85",
    items: TARDE_FOYER,
  },
  {
    key: "encerramento",
    label: "Encerramento",
    sala: "Filme e Debate",
    period: "Encerramento",
    time: "17h20 – 20h00",
    accent: "#596168",
    textAccent: "#CBD5E1",
    items: ENCERRAMENTO,
  },
];

// ─── Números derivados (nunca digitar à mão) ─────────────────────────────────
// Contados a partir dos próprios dados da programação acima, para que o recap
// da edição nunca divulgue um número que não esteja documentado.

const CONTENT_TYPES: ItemType[] = ["abertura", "painel", "roda", "batepapo"];

const ALL_ITEMS: AgendaItem[] = TABS.flatMap((tab) => tab.items);

export interface AgendaStats {
  /** Sessões de conteúdo: abertura, painéis, rodas de conversa e bate-papo. */
  sessions: number;
  panels: number;
  roundtables: number;
  /** Espaços da Cinemateca usados na programação (salas e foyer). */
  spaces: number;
  /** Pessoas únicas listadas na programação (palestrantes e mediação). */
  people: number;
}

export const AGENDA_STATS: AgendaStats = {
  sessions: ALL_ITEMS.filter((i) => CONTENT_TYPES.includes(i.type)).length,
  panels: ALL_ITEMS.filter((i) => i.type === "painel").length,
  roundtables: ALL_ITEMS.filter((i) => i.type === "roda").length,
  spaces: new Set(TABS.filter((t) => t.key !== "encerramento").map((t) => t.label)).size,
  people: new Set(
    ALL_ITEMS.flatMap((i) => [...(i.speakers ?? []), ...(i.mediator ? [i.mediator] : [])]).map((p) =>
      normalizeName(p.name),
    ),
  ).size,
};

/** Títulos de painéis, rodas e bate-papo — os "temas em debate" do recap da edição. */
export const SESSION_THEMES: string[] = ALL_ITEMS.filter((i) =>
  (["painel", "roda", "batepapo"] as ItemType[]).includes(i.type),
).map((i) => i.title.replace(/^Bate Papo:\s*/, ""));
