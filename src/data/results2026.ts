import panel from "../assets/encontro/2026/painel.webp";
import dialogue from "../assets/encontro/2026/dialogo.webp";

// Relatório NPS 2026 do Encontro, slides 39–41, 45 e 48.
// O detalhamento das redes é parcial e não substitui o total de interações.
export const RESULTS_2026 = {
  social: {
    period: "4 e 5 de agosto de 2026",
    rate: "6,75%",
    counts: [
      { label: "Visualizações", value: 37297 },
      { label: "Contas alcançadas", value: 11984 },
      { label: "Interações", value: 1961 },
      { label: "Engajamentos", value: 809 },
    ],
    details: [
      { label: "Curtidas", value: "1.593" },
      { label: "Comentários", value: "34" },
      { label: "Compartilhamentos", value: "128" },
      { label: "Salvamentos", value: "32" },
      { label: "Frequência de posts", value: "3,11" },
      { label: "Clique no link do perfil", value: "1" },
    ],
  },
  cards: [
    {
      title: "Site institucional",
      image: panel,
      subtitle: "Pacto Global da ONU – Rede Brasil",
      context: "De 28 de julho a 10 de agosto de 2026",
      stats: [
        { value: "4,7 mil", label: "Usuários ativos" },
        { value: "3,9 mil", label: "Novos usuários" },
        { value: "45 s", label: "Tempo médio de engajamento por usuário ativo" },
        { value: "49 mil", label: "Eventos registrados no site" },
      ],
      notes: [
        "Cerca de 83% dos usuários eram novos. Os números abrangem todo o site institucional no período.",
      ],
    },
    {
      title: "Cobertura da imprensa",
      image: dialogue,
      subtitle: "39 matérias sobre o Encontro",
      context: "2 impressas e 37 online",
      stats: [
        { value: "35,5 milhões", label: "Pessoas impactadas" },
        { value: "R$ 1,4 milhão", label: "Valoração de mídia" },
      ],
      notes: [
        "Segundo o relatório, 100% das matérias foram positivas e deram destaque ao Encontro.",
        "Dos 9 jornalistas credenciados, 1 compareceu ao evento. A equipe produziu 4 materiais de imprensa, sendo 1 nota e 3 releases.",
      ],
    },
  ],
};

export type CommunicationReport = typeof RESULTS_2026;
