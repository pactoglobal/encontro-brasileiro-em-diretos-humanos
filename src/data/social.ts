// Perfis institucionais publicados pelo Fórum Ambição 2030.
export interface SocialLink {
  network: string;
  handle: string;
  url: string;
}

export const SOCIAL_LINKS: SocialLink[] = [
  { network: "Instagram", handle: "@pactoglobalonubr", url: "https://www.instagram.com/pactoglobalonubr/" },
  { network: "LinkedIn", handle: "Pacto Global da ONU – Rede Brasil", url: "https://www.linkedin.com/company/pactoglobalonubr/" },
  { network: "YouTube", handle: "@pactoglobalonubr", url: "https://www.youtube.com/@pactoglobalonubr" },
];

export const HAS_SOCIAL: boolean = SOCIAL_LINKS.length > 0;
