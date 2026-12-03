// Palestrantes da 1ª edição (04/08/2026). Acervo — fonte: planilha de
// confirmação. O primeiro item é a keynote (renderizada em destaque).
import camilaImg from "../assets/painelistas/camila-zelezoglo.jpg";
import jandyraImg from "../assets/painelistas/jandyra-uehara.jpg";
import luizImg from "../assets/painelistas/luiz-henrique-ramos.jpg";
import josefaImg from "../assets/painelistas/josefa-camara.jpg";
import gilsonImg from "../assets/painelistas/gilson-camboim.jpg";
import gabrielaImg from "../assets/painelistas/gabriela-almeida.jpg";
import thalitaImg from "../assets/painelistas/thalita-silva.jpg";
import hernanImg from "../assets/painelistas/hernan-coronado.jpg";
import reinaldoImg from "../assets/painelistas/reinaldo-bulgarelli.jpg";
import margarethImg from "../assets/painelistas/margareth-goldenberg.jpg";
import sueImg from "../assets/painelistas/sue-wolter-vianna.jpg";
import miguelImg from "../assets/painelistas/miguel-castro.jpg";
import marcioImg from "../assets/painelistas/marcio-rufino.jpg";
import marianaImg from "../assets/painelistas/mariana-rocha.jpg";
import flaviaImg from "../assets/painelistas/flavia-scabin.jpg";
import fernandaBeckerImg from "../assets/painelistas/fernanda-becker.jpg";
import daniellePamplonaImg from "../assets/painelistas/danielle-pamplona.jpg";
import carolinaIgnarraImg from "../assets/painelistas/carolina-ignarra.jpg";
import lygiaAntheroImg from "../assets/painelistas/lygia-anthero.jpg";
import marianaBrunoImg from "../assets/painelistas/mariana-bruno.jpg";
import joseAlvesImg from "../assets/painelistas/jose-alves.jpg";
import julianaNobreImg from "../assets/painelistas/juliana-nobre.jpg";
import laissaFurilliImg from "../assets/painelistas/laissa-furilli.jpg";
import lunaVitroliraImg from "../assets/painelistas/luna-vitrolira.jpg";
import andreaRissardoImg from "../assets/painelistas/andrea-rissardo.jpg";
import fernandaMonteiroImg from "../assets/painelistas/fernanda-monteiro.jpg";
import isabelleChristinaImg from "../assets/painelistas/isabelle-christina.jpg";
import biaViannaImg from "../assets/painelistas/bia-vianna.jpg";
import danielaReyImg from "../assets/painelistas/daniela-rey.jpg";
import luizGustavoImg from "../assets/painelistas/luiz-gustavo-lo-buono.jpg";
import juliaRosembergImg from "../assets/painelistas/julia-rosemberg.jpg";
import jennyfferTupinambaImg from "../assets/painelistas/jennyffer-tupinamba.jpg";

export type Speaker = {
  name: string;
  role: string;
  org: string;
  accent: string;
  bg: string;
  photo?: string;
};

export const SPEAKERS: Speaker[] = [
  { name: "Fernanda Hopenhaym", role: "Membro", org: "UN Working Group on Business and Human Rights", accent: "#E8187A", bg: "rgba(232,24,122,0.06)" },
  { name: "Vinicius Pinheiro", role: "Diretor", org: "OIT no Brasil", accent: "#4A8C3F", bg: "rgba(74,140,63,0.06)" },
  { name: "Paula Berrutti", role: "Representante", org: "ACNUDH", accent: "#7B2D1E", bg: "rgba(123,45,30,0.06)" },
  { name: "Camila Zelezoglo", role: "Representante", org: "ABIT", accent: "#CC2222", bg: "rgba(204,34,34,0.06)", photo: camilaImg },
  { name: "Jandyra Uehara", role: "Representante", org: "CUT", accent: "#E8187A", bg: "rgba(232,24,122,0.06)", photo: jandyraImg },
  { name: "Julia Neiva", role: "Diretora", org: "Conectas", accent: "#4A8C3F", bg: "rgba(74,140,63,0.06)" },
  { name: "Fernanda Becker", role: "Coordenadora-Geral", org: "MDHC", accent: "#E8187A", bg: "rgba(232,24,122,0.06)", photo: fernandaBeckerImg },
  { name: "Andrea Bolzon", role: "Especialista", org: "PNUD", accent: "#7B2D1E", bg: "rgba(123,45,30,0.06)" },
  { name: "Luiz Henrique Ramos", role: "Secretário de Inspeção do Trabalho", org: "Ministério do Trabalho", accent: "#CC2222", bg: "rgba(204,34,34,0.06)", photo: luizImg },
  { name: "Gabriela Almeida", role: "Gerente", org: "Pacto Global – Rede Brasil", accent: "#E8187A", bg: "rgba(232,24,122,0.06)", photo: gabrielaImg },
  { name: "Ana Paula Brasil", role: "Gerente de Valor Social", org: "Globo", accent: "#4A8C3F", bg: "rgba(74,140,63,0.06)" },
  { name: "Josefa Camara", role: "Representante", org: "Conselho Ribeirinho", accent: "#4A8C3F", bg: "rgba(74,140,63,0.06)", photo: josefaImg },
  { name: "Gilson Camboim", role: "Presidente", org: "Fecomin / OCB", accent: "#7B2D1E", bg: "rgba(123,45,30,0.06)", photo: gilsonImg },
  { name: "Miguel Castro-Riberos", role: "Ponto Focal Latam — Centro CER", org: "OCDE", accent: "#E8187A", bg: "rgba(232,24,122,0.06)", photo: miguelImg },
  { name: "Hernán Coronado", role: "Especialista Regional", org: "OIT", accent: "#4A8C3F", bg: "rgba(74,140,63,0.06)", photo: hernanImg },
  { name: "Andreia Louback", role: "Representante", org: "CBJC", accent: "#CC2222", bg: "rgba(204,34,34,0.06)" },
  { name: "Mariana Rocha", role: "Representante", org: "Vale", accent: "#E05A3A", bg: "rgba(224,90,58,0.06)", photo: marianaImg },
  { name: "Márcio Rufino", role: "Gerente de Sistemas e Dados", org: "Pacto Global – Rede Brasil", accent: "#38BDF8", bg: "rgba(56,189,248,0.06)", photo: marcioImg },
  { name: "Thalita Silva", role: "Defensora Pública", org: "Estado de São Paulo", accent: "#7B2D1E", bg: "rgba(123,45,30,0.06)", photo: thalitaImg },
  { name: "Reinaldo Bulgarelli", role: "Secretário Executivo", org: "Fórum de Empresas e Direitos LGBTI+", accent: "#E8187A", bg: "rgba(232,24,122,0.06)", photo: reinaldoImg },
  { name: "Margareth Goldenberg", role: "Diretora Executiva", org: "Movimento Mulher 360", accent: "#CC2222", bg: "rgba(204,34,34,0.06)", photo: margarethImg },
  { name: "Sue Wolter Vianna", role: "Gerente de Riscos Sociais e DH", org: "Petrobras", accent: "#4A8C3F", bg: "rgba(74,140,63,0.06)", photo: sueImg },
  { name: "Flávia Scabin", role: "Professora e Diretora", org: "FGV CeDHE", accent: "#CC2222", bg: "rgba(204,34,34,0.06)", photo: flaviaImg },
  { name: "Danielle Anne Pamplona", role: "Co-Presidente", org: "GBHRA / PUCPR", accent: "#38BDF8", bg: "rgba(56,189,248,0.06)", photo: daniellePamplonaImg },
  { name: "Carolina Ignarra", role: "CEO e Fundadora", org: "Talento Incluir", accent: "#4A8C3F", bg: "rgba(74,140,63,0.06)", photo: carolinaIgnarraImg },
  { name: "Lygia Anthero", role: "Gerente de Crescimento e Advocacy", org: "Sistema B Brasil", accent: "#E8187A", bg: "rgba(232,24,122,0.06)", photo: lygiaAntheroImg },
  { name: "Mariana Bruno", role: "Gerente Sênior D&I", org: "Globo", accent: "#7B2D1E", bg: "rgba(123,45,30,0.06)", photo: marianaBrunoImg },
  { name: "José Alves Cardoso", role: "Head de Sustentabilidade", org: "Banco do Brasil", accent: "#38BDF8", bg: "rgba(56,189,248,0.06)", photo: joseAlvesImg },
  { name: "Juliana Nobre", role: "Gerente de Sustentabilidade Sênior", org: "Pluxee", accent: "#4A8C3F", bg: "rgba(74,140,63,0.06)", photo: julianaNobreImg },
  { name: "Laíssa Shimabucoro Furilli", role: "Assessora Jurídica", org: "CONAR", accent: "#E8187A", bg: "rgba(232,24,122,0.06)", photo: laissaFurilliImg },
  { name: "Luna Vitrolira", role: "Multiartista", org: "Mulheres de Repente", accent: "#E05A3A", bg: "rgba(224,90,58,0.06)", photo: lunaVitroliraImg },
  { name: "Andréa P. Rissardo", role: "Sócia", org: "Carlotas", accent: "#4A8C3F", bg: "rgba(74,140,63,0.06)", photo: andreaRissardoImg },
  { name: "Fernanda Monteiro", role: "Diretora de Operações", org: "Ecomunica", accent: "#7B2D1E", bg: "rgba(123,45,30,0.06)", photo: fernandaMonteiroImg },
  { name: "Isabelle Christina", role: "Oficial de Educação e IA", org: "UNICEF", accent: "#38BDF8", bg: "rgba(56,189,248,0.06)", photo: isabelleChristinaImg },
  { name: "Bia Vianna", role: "Diretora Executiva", org: "ECOS", accent: "#E8187A", bg: "rgba(232,24,122,0.06)", photo: biaViannaImg },
  { name: "Daniela Rey", role: "Analista Sênior de Valor Social", org: "Globo", accent: "#4A8C3F", bg: "rgba(74,140,63,0.06)", photo: danielaReyImg },
  { name: "Luiz Gustavo Lo-Buono", role: "Sócio-diretor", org: "ECOS", accent: "#7B2D1E", bg: "rgba(123,45,30,0.06)", photo: luizGustavoImg },
  { name: "Júlia Rosemberg", role: "Especialista em Relações Raciais", org: "CEERT", accent: "#E8187A", bg: "rgba(232,24,122,0.06)", photo: juliaRosembergImg },
  { name: "Jennyffer Bekoy Tupinambá", role: "Co-fundadora", org: "Bnd Digital", accent: "#4A8C3F", bg: "rgba(74,140,63,0.06)", photo: jennyfferTupinambaImg },
];
