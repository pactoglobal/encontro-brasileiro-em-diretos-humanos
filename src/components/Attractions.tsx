import { useEffect, useRef, useState, useCallback } from "react";
import { motion, useInView, useReducedMotion } from "framer-motion";
import { ChevronLeft, ChevronRight, Pause, Play } from "lucide-react";


import guilherme from "../assets/painelistas/guilherme-xavier.jpg";
import camila from "../assets/painelistas/camila-zelezoglo.jpg";
import jandyra from "../assets/painelistas/jandyra-uehara.jpg";
import josefa from "../assets/painelistas/josefa-camara.jpg";
import uine from "../assets/painelistas/uine-lopes.jpg";
import maryellen from "../assets/painelistas/maryellen-crisostomo.jpg";
import gilson from "../assets/painelistas/gilson-camboim.jpg";
import pedro from "../assets/painelistas/pedro-villela.jpg";
import thalita from "../assets/painelistas/thalita-silva.jpg";
import luiz from "../assets/painelistas/luiz-henrique-ramos.jpg";
import simone from "../assets/painelistas/simone-rocha.jpg";
import gabriel from "../assets/painelistas/gabriel-bezerra.jpg";
import irina from "../assets/painelistas/irina-bacci.jpg";
import marcos from "../assets/painelistas/marcos-antonio-matos.jpg";
import joao from "../assets/painelistas/joao-marcos-pires-camargo.jpg";
import victoriana from "../assets/painelistas/victoriana-leonora-c-gonzaga.jpg";
import gabriela from "../assets/painelistas/gabriela-almeida.jpg";
import hernan from "../assets/painelistas/hernan-coronado.jpg";
import reinaldo from "../assets/painelistas/reinaldo-bulgarelli.jpg";
import margareth from "../assets/painelistas/margareth-goldenberg.jpg";
import sue from "../assets/painelistas/sue-wolter-vianna.jpg";
import marcio from "../assets/painelistas/marcio-rufino.jpg";
import mariana from "../assets/painelistas/mariana-rocha.jpg";
import flavia from "../assets/painelistas/flavia-scabin.jpg";
import fernandaBecker from "../assets/painelistas/fernanda-becker.jpg";
import daniellePamplona from "../assets/painelistas/danielle-pamplona.jpg";
import carolinaIgnarra from "../assets/painelistas/carolina-ignarra.jpg";
import lygiaAnthero from "../assets/painelistas/lygia-anthero.jpg";
import marianaBruno from "../assets/painelistas/mariana-bruno.jpg";
import joseAlves from "../assets/painelistas/jose-alves.jpg";
import julianaNobre from "../assets/painelistas/juliana-nobre.jpg";
import laissaFurilli from "../assets/painelistas/laissa-furilli.jpg";
import lunaVitrolira from "../assets/painelistas/luna-vitrolira.jpg";
import andreaRissardo from "../assets/painelistas/andrea-rissardo.jpg";
import fernandaMonteiro from "../assets/painelistas/fernanda-monteiro.jpg";
import isabelleChristina from "../assets/painelistas/isabelle-christina.jpg";
import biaVianna from "../assets/painelistas/bia-vianna.jpg";
import danielaRey from "../assets/painelistas/daniela-rey.jpg";
import luizGustavo from "../assets/painelistas/luiz-gustavo-lo-buono.jpg";
import juliaRosemberg from "../assets/painelistas/julia-rosemberg.jpg";
import jennyfferTupinamba from "../assets/painelistas/jennyffer-tupinamba.jpg";

type Confirmado = {
  name: string;
  role: string;
  org: string;
  photo: string;
  accent: string;
};

// Cores da paleta da marca (com contraste alto sobre o card escuro)
const MAGENTA = "#E8187A";
const GREEN = "#4A8C3F";
const CORAL = "#E05A3A";
const BLUE = "#38BDF8";

// Palestrantes da 1ª edição (fonte: formulário oficial / planilha de confirmação).
const CONFIRMADOS: Confirmado[] = [
  { name: "Guilherme Xavier", role: "Diretor Executivo", org: "Pacto Global da ONU — Rede Brasil", photo: guilherme, accent: MAGENTA },
  { name: "Jandyra Uehara", role: "Secretária de Políticas Sociais e Direitos Humanos", org: "CUT Nacional", photo: jandyra, accent: GREEN },
  { name: "Maryellen Crisóstomo", role: "Coletivo de Mulheres", org: "CONAQ", photo: maryellen, accent: CORAL },
  { name: "Camila Zelezoglo", role: "Gerente de Sustentabilidade e Inovação", org: "ABIT", photo: camila, accent: BLUE },
  { name: "Uine Lopes", role: "Pescador e Professor", org: "Mov. dos Pescadores e Pescadoras Artesanais", photo: uine, accent: MAGENTA },
  { name: "Josefa Camara", role: "Educadora Popular Beiradeira", org: "Conselho Ribeirinho", photo: josefa, accent: GREEN },
  { name: "Simone Rocha", role: "Sócia — Direitos Humanos e Impacto Social", org: "ERM América Latina", photo: simone, accent: CORAL },
  { name: "Pedro Villela", role: "Gerente Executivo de Impacto Social", org: "Axia Energia", photo: pedro, accent: MAGENTA },
  { name: "Thalita Silva", role: "Defensora Pública", org: "Defensoria Pública do Estado de SP", photo: thalita, accent: GREEN },
  { name: "Gilson Camboim", role: "Coordenador Nacional do Cooperativismo", org: "Fecomin", photo: gilson, accent: CORAL },
  { name: "Irina Bacci", role: "Diretora Técnica", org: "PADF", photo: irina, accent: BLUE },
  { name: "Luiz Henrique Ramos", role: "Secretário de Inspeção do Trabalho", org: "Ministério do Trabalho e Emprego", photo: luiz, accent: MAGENTA },
  { name: "Gabriel Bezerra", role: "Presidente", org: "CONTAR", photo: gabriel, accent: GREEN },
  { name: "Marcos Matos", role: "Diretor Geral", org: "CECAFÉ", photo: marcos, accent: CORAL },
  { name: "João Marcos Pires Camargo", role: "Diretor de Política e Planejamento Mineral", org: "Ministério de Minas e Energia", photo: joao, accent: BLUE },
  { name: "Victoriana Leonora C. Gonzaga", role: "Diretora Executiva", org: "ESG Novas Gerações", photo: victoriana, accent: MAGENTA },
  { name: "Gabriela Almeida", role: "Gerente", org: "Pacto Global da ONU — Rede Brasil", photo: gabriela, accent: GREEN },
  { name: "Hernán Coronado", role: "Especialista Regional Pueblos Indígenas", org: "OIT", photo: hernan, accent: BLUE },
  { name: "Reinaldo Bulgarelli", role: "Secretário Executivo", org: "Fórum de Empresas e Direitos LGBTI+", photo: reinaldo, accent: MAGENTA },
  { name: "Margareth Goldenberg", role: "Diretora Executiva", org: "Movimento Mulher 360", photo: margareth, accent: GREEN },
  { name: "Sue Wolter Vianna", role: "Gerente de Riscos Sociais e Direitos Humanos", org: "Petrobras", photo: sue, accent: CORAL },
  { name: "Mariana Rocha", role: "Representante", org: "Vale", photo: mariana, accent: MAGENTA },
  { name: "Márcio Rufino", role: "Gerente de Sistemas e Dados", org: "Pacto Global da ONU — Rede Brasil", photo: marcio, accent: BLUE },
  { name: "Flávia Scabin", role: "Professora e Diretora", org: "FGV CeDHE", photo: flavia, accent: GREEN },
  { name: "Fernanda Becker", role: "Coordenadora-Geral", org: "MDHC", photo: fernandaBecker, accent: CORAL },
  { name: "Danielle Anne Pamplona", role: "Co-Presidente", org: "GBHRA / PUCPR", photo: daniellePamplona, accent: BLUE },
  { name: "Carolina Ignarra", role: "CEO e Fundadora", org: "Talento Incluir", photo: carolinaIgnarra, accent: MAGENTA },
  { name: "Lygia Anthero", role: "Gerente de Crescimento e Advocacy", org: "Sistema B Brasil", photo: lygiaAnthero, accent: GREEN },
  { name: "Mariana Bruno", role: "Gerente Sênior D&I", org: "Globo", photo: marianaBruno, accent: CORAL },
  { name: "José Alves Cardoso", role: "Head de Sustentabilidade", org: "Banco do Brasil", photo: joseAlves, accent: BLUE },
  { name: "Juliana Nobre", role: "Gerente de Sustentabilidade Sênior", org: "Pluxee", photo: julianaNobre, accent: MAGENTA },
  { name: "Laíssa Shimabucoro Furilli", role: "Assessora Jurídica", org: "CONAR", photo: laissaFurilli, accent: GREEN },
  { name: "Luna Vitrolira", role: "Multiartista", org: "Mulheres de Repente", photo: lunaVitrolira, accent: CORAL },
  { name: "Andréa P. Rissardo", role: "Sócia", org: "Carlotas", photo: andreaRissardo, accent: BLUE },
  { name: "Fernanda Monteiro", role: "Diretora de Operações", org: "Ecomunica", photo: fernandaMonteiro, accent: MAGENTA },
  { name: "Isabelle Christina", role: "Oficial de Educação e IA", org: "UNICEF", photo: isabelleChristina, accent: GREEN },
  { name: "Bia Vianna", role: "Diretora Executiva", org: "ECOS", photo: biaVianna, accent: CORAL },
  { name: "Daniela Rey", role: "Analista Sênior de Valor Social", org: "Globo", photo: danielaRey, accent: BLUE },
  { name: "Luiz Gustavo Lo-Buono", role: "Sócio-diretor", org: "ECOS", photo: luizGustavo, accent: MAGENTA },
  { name: "Júlia Rosemberg", role: "Especialista em Relações Raciais", org: "CEERT", photo: juliaRosemberg, accent: GREEN },
  { name: "Jennyffer Bekoy Tupinambá", role: "Co-fundadora", org: "Bnd Digital", photo: jennyfferTupinamba, accent: CORAL },
];

function ConfirmadoCard({ person, index }: { person: Confirmado; index: number }) {
  return (
    <motion.div
      initial={{ opacity: 0, x: 40 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ type: "spring", stiffness: 80, damping: 16, delay: Math.min(index, 4) * 0.05 }}
      whileHover={{ y: -6, transition: { type: "spring", stiffness: 300, damping: 18 } }}
      className="group relative overflow-hidden rounded-[22px] flex-shrink-0 select-none w-[248px] sm:w-[280px] shadow-[0_16px_36px_rgba(0,0,0,0.35)] border border-white/5"
      style={{ minHeight: "372px" }}
    >
      {/* Foto de rosto — quadro cheio */}
      <img
        src={person.photo}
        alt=""
        loading="lazy"
        className="absolute inset-0 w-full h-full object-cover object-top transition-transform duration-700 group-hover:scale-[1.04]"
      />
      {/* Gradiente para leitura do texto */}
      <div
        className="absolute inset-0"
        style={{
          background:
            "linear-gradient(to top, rgba(7,24,40,0.97) 0%, rgba(7,24,40,0.78) 28%, rgba(7,24,40,0.18) 58%, transparent 100%)",
        }}
      />
      {/* Tint sutil no topo */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{ background: `linear-gradient(to bottom, ${person.accent}14 0%, transparent 30%)` }}
      />

      <div className="relative z-10 h-full flex flex-col justify-between p-5">
        <div>
          <span
            className="inline-flex shrink-0 items-center gap-1.5 whitespace-nowrap text-[8px] font-black uppercase tracking-[0.2em] px-2.5 py-1 rounded-full dhe-glass"
            style={{ color: "#fff", backgroundColor: `${person.accent}59`, border: `1px solid ${person.accent}80` }}
          >
            <span className="w-1 h-1 rounded-full" style={{ background: "#fff" }} />
            1ª edição
          </span>
        </div>

        <div>
          <h3 className="font-display font-black leading-tight text-lg mb-1" style={{ color: "#ffffff" }}>
            {person.name}
          </h3>
          <p className="text-[13px] font-bold leading-snug mb-1" style={{ color: "#fff" }}>
            {person.role}
          </p>
          <p className="text-[11px] text-white/85 leading-snug">{person.org}</p>
          <div className="mt-3.5 pt-3 border-t border-white/10 flex items-center justify-between">
            <span className="text-[8px] font-black uppercase tracking-widest text-white/85">04 AGO 2026</span>
            <div className="w-1.5 h-1.5 rounded-full" style={{ background: person.accent }} />
          </div>
        </div>
      </div>
    </motion.div>
  );
}

export function Attractions({ id = "atracoes" }: { id?: string }) {
  const scrollRef = useRef<HTMLDivElement>(null);
  const visible = useInView(scrollRef, { amount: 0.2 });
  const reducedMotion = useReducedMotion();
  const [playing, setPlaying] = useState<boolean | null>(null);
  const [hovered, setHovered] = useState(false);
  const running = playing ?? !reducedMotion;

  const move = useCallback((direction: number) => {
    const el = scrollRef.current;
    if (!el || el.children.length < 2) return;
    const step = el.children[1].getBoundingClientRect().left - el.children[0].getBoundingClientRect().left;
    const end = el.scrollWidth - el.clientWidth;
    const wrap = direction > 0 ? el.scrollLeft >= end - 2 : el.scrollLeft <= 2;
    const left = wrap ? (direction > 0 ? 0 : end) : el.scrollLeft + direction * step;
    el.scrollTo({ left, behavior: reducedMotion || wrap ? "instant" : "smooth" });
  }, [reducedMotion]);

  useEffect(() => {
    if (!visible || !running || hovered) return;
    const timer = window.setInterval(() => {
      if (!document.hidden) move(1);
    }, 4500);
    return () => window.clearInterval(timer);
  }, [visible, running, hovered, move]);

  function step(direction: number) {
    setPlaying(false);
    move(direction);
  }

  const control = "inline-flex items-center justify-center size-11 rounded-full border border-dhe-navy/25 text-dhe-navy bg-white hover:bg-dhe-navy hover:text-white";

  return (
    <section id={id} aria-labelledby={`${id}-title`} aria-roledescription="carrossel" className="bg-[#F1EFEA] py-16 lg:py-20">
      <div className="dhe-container">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between mb-6 gap-5">
          <div>
            <p className="dhe-section-label">1ª edição · 2026</p>
            <div className="dhe-stripe-divider" aria-hidden="true"><span /><span /><span /><span /></div>
            <h2 id={`${id}-title`} className="text-3xl sm:text-4xl font-display font-black text-dhe-navy">
              Palestrantes do Encontro
            </h2>
            <p className="text-base text-dhe-text-muted mt-2 max-w-2xl">
              Conheça algumas das vozes que participaram dos debates na Cinemateca Brasileira.
            </p>
          </div>
          <div className="flex gap-3 shrink-0">
            <button type="button" className={control} aria-label={running ? "Pausar rolagem" : "Iniciar rolagem"}
              aria-controls={`${id}-lista`} onClick={() => setPlaying(!running)}>
              {running ? <Pause size={18} /> : <Play size={18} />}
            </button>
            <button type="button" className={control} aria-label="Palestrante anterior" aria-controls={`${id}-lista`} onClick={() => step(-1)}>
              <ChevronLeft size={20} />
            </button>
            <button type="button" className={control} aria-label="Próximo palestrante" aria-controls={`${id}-lista`} onClick={() => step(1)}>
              <ChevronRight size={20} />
            </button>
          </div>
        </div>
        <div
          id={`${id}-lista`}
          ref={scrollRef}
          tabIndex={0}
          role="group"
          aria-label="Palestrantes da primeira edição"
          className="flex gap-4 overflow-x-auto pt-2 pb-7 dhe-scroll-snap"
          onMouseEnter={() => setHovered(true)}
          onMouseLeave={() => setHovered(false)}
          onPointerDown={() => setPlaying(false)}
          onFocus={() => setPlaying(false)}
          onWheel={(event) => { if (event.deltaX) setPlaying(false); }}
          onKeyDown={(event) => {
            if (event.key === "ArrowLeft" || event.key === "ArrowRight") {
              event.preventDefault();
              step(event.key === "ArrowLeft" ? -1 : 1);
            }
          }}
        >
          {CONFIRMADOS.map((p, i) => (
            <ConfirmadoCard key={p.name} person={p} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}
