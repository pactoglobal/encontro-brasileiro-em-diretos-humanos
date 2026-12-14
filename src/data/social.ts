import participantes from "../assets/encontro/2026/participantes.webp";
import debate from "../assets/encontro/2026/debate.webp";
import musica from "../assets/encontro/2026/musica.webp";

// Perfis institucionais publicados pelo Fórum Ambição 2030.
export interface SocialLink {
  network: string;
  handle: string;
  url: string;
  image: string;
  position: string;
}

export const SOCIAL_LINKS: SocialLink[] = [
  {
    network: "Instagram",
    handle: "@pactoglobalonubr",
    url: "https://www.instagram.com/pactoglobalonubr/",
    image: participantes,
    position: "50% 34%",
  },
  {
    network: "LinkedIn",
    handle: "Pacto Global da ONU – Rede Brasil",
    url: "https://www.linkedin.com/company/pactoglobalonubr/",
    image: debate,
    position: "50% 20%",
  },
  {
    network: "YouTube",
    handle: "@pactoglobalonubr",
    url: "https://www.youtube.com/@pactoglobalonubr",
    image: musica,
    position: "50% 20%",
  },
];

export const HAS_SOCIAL: boolean = SOCIAL_LINKS.length > 0;
