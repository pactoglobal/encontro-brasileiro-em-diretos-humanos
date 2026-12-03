/**
 * Perfis oficiais nas redes sociais.
 *
 * TODO(comunicação): enviar as URLs oficiais (Pacto Global – Rede Brasil e/ou
 * do Encontro). Nenhuma URL de rede social existia no código do site, então a
 * lista está vazia de propósito — NÃO preencher com URLs supostas.
 * Enquanto estiver vazia, a seção "Redes sociais" e seu item de menu ficam ocultos.
 *
 * Exemplo de item:
 *   { network: "Instagram", handle: "@usuario", url: "https://www.instagram.com/usuario/" }
 */
export interface SocialLink {
  network: string;
  handle: string;
  url: string;
}

export const SOCIAL_LINKS: SocialLink[] = [];

export const HAS_SOCIAL: boolean = SOCIAL_LINKS.length > 0;
