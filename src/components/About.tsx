import { motion } from "framer-motion";
import { Users, Target } from "lucide-react";
import { useInView } from "../hooks/useInView";
import { SectionHeader } from "./ui/SectionHeader";
import { AUDIENCE_SECTORS } from "../data/editions";

// Fotos do Encontro de 2026 usadas como textura de fundo (com crédito visível).
import bgEncontroRoda from "../assets/encontro/2026/roda.webp";
import bgEncontroPainel from "../assets/encontro/2026/painel.webp";


const containerVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { type: "spring" as const, stiffness: 60, damping: 15, staggerChildren: 0.1 },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { type: "spring" as const, stiffness: 80, damping: 15 } },
};

function PhotoCredit({ children }: { children: string }) {
  return (
    <span className="absolute bottom-3 right-4 z-10 text-[9px] font-bold uppercase tracking-widest text-white/60">
      {children}
    </span>
  );
}

/** Tese do Encontro: por que existe, o que é e para quem — em tom atemporal. */
export function About() {
  const [ref, inView] = useInView();

  return (
    <section
      id="sobre"
      aria-labelledby="sobre-title"
      ref={ref as React.RefObject<HTMLElement>}
      className="relative overflow-hidden bg-[#F1EFEA] py-20 lg:py-24"
    >
      <div className="dhe-container">
        <SectionHeader
          id="sobre-title"
          label="Sobre o Encontro"
          title={
            <>
              Empresas e Direitos Humanos em um <span style={{ color: "#E8187A" }}>mundo em transformação</span>
            </>
          }
          className="mb-12"
        />

        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate={inView ? "visible" : "hidden"}
          className="grid grid-cols-1 md:grid-cols-3 gap-6"
        >
          {/* Por que existe */}
          <motion.article
            variants={itemVariants}
            className="group md:col-span-2 relative overflow-hidden rounded-3xl p-8 flex flex-col justify-between border border-white/20 min-h-[340px]"
          >
            <div
              className="absolute inset-0 bg-cover bg-center transition-transform duration-700 group-hover:scale-105"
              style={{ backgroundImage: `url(${bgEncontroRoda})` }}
              aria-hidden="true"
            />
            <div className="absolute inset-0 bg-gradient-to-br from-[#0C2540]/92 via-[#0C2540]/80 to-[#0C2540]/65" aria-hidden="true" />
            <PhotoCredit>Foto: Encontro Brasileiro de Direitos Humanos e Empresas 2026</PhotoCredit>
            <div className="relative z-10">
              <span className="inline-flex items-center gap-1.5 text-[10px] font-black uppercase tracking-[0.2em] px-3 py-1 whitespace-nowrap rounded-full bg-white/10 border border-white/15 text-white mb-6">
                <span className="w-1.5 h-1.5 rounded-full bg-dhe-green" aria-hidden="true" />
                Por que existe
              </span>
              <h3 className="text-xl sm:text-2xl font-display font-black mb-5 max-w-xl leading-snug" style={{ color: "#FFFFFF" }}>
                Riscos sistêmicos exigem respostas multiatores e orientadas à ação
              </h3>
              <div className="space-y-4 text-sm sm:text-base leading-relaxed text-white max-w-2xl">
                <p>
                  Sucessivas crises globais — pandemia, conflitos armados, mudanças climáticas e a
                  instrumentalização geopolítica da economia — têm interrompido e revertido avanços no
                  desenvolvimento sustentável.
                </p>
                <p>
                  As empresas não operam em um vácuo. Enfrentar esses riscos deixou de ser questão de
                  conformidade ou reputação e passou a integrar estratégias de resiliência e competitividade.
                  É justamente nas crises que os impactos sobre trabalhadores, comunidades e territórios se
                  intensificam — o que torna a agenda estratégica.
                </p>
              </div>
            </div>
          </motion.article>

          {/* O que é */}
          <motion.article
            variants={itemVariants}
            className="relative overflow-hidden rounded-3xl p-8 bg-dhe-magenta-deep text-white flex flex-col justify-between min-h-[340px] shadow-[0_12px_40px_rgba(232,24,122,0.25)]"
          >
            <div className="absolute inset-0 opacity-[0.08] bg-cover bg-center bg-[url('/identity/kv-sem-fundo.png')]" aria-hidden="true" />
            <div className="relative z-10">
              <div className="w-11 h-11 rounded-2xl bg-white/15 flex items-center justify-center mb-6" aria-hidden="true">
                <Target className="w-5 h-5" />
              </div>
              <span className="text-[10px] font-black uppercase tracking-[0.2em] text-white/90 mb-2 block">O que é</span>
              <h3 className="text-2xl font-display font-black leading-snug mb-4" style={{ color: "#FFFFFF" }}>
                Um espaço nacional de leitura crítica e diálogo
              </h3>
              <p className="text-sm leading-relaxed text-white">
                Empresas e titulares de direitos discutem como prevenir e reparar violações de direitos
                humanos nas atividades empresariais. A primeira edição contou com a correalização
                do Alto Comissariado das Nações Unidas para os Direitos Humanos (ACNUDH) e da
                Organização Internacional do Trabalho (OIT).
              </p>
            </div>
          </motion.article>

          {/* Para quem */}
          <motion.article
            variants={itemVariants}
            className="group md:col-span-3 rounded-3xl p-8 relative overflow-hidden border border-white/20 min-h-[240px]"
          >
            <div
              className="absolute inset-0 bg-cover bg-center transition-transform duration-700 group-hover:scale-105"
              style={{ backgroundImage: `url(${bgEncontroPainel})` }}
              aria-hidden="true"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-[#0C2540]/92 via-[#0C2540]/87 to-[#0C2540]/78" aria-hidden="true" />
            <PhotoCredit>Foto: Encontro Brasileiro de Direitos Humanos e Empresas 2026</PhotoCredit>
            <div className="relative z-10 flex flex-col lg:flex-row lg:items-center justify-between gap-8">
              <div className="flex-1 max-w-xl">
                <div className="w-11 h-11 rounded-2xl bg-white/10 flex items-center justify-center text-dhe-magenta mb-5 border border-white/15" aria-hidden="true">
                  <Users className="w-5 h-5" />
                </div>
                <span className="text-[10px] font-black uppercase tracking-[0.2em] text-[#FF5DAB] mb-2 block">Para quem</span>
                <h3 className="text-2xl font-display font-black leading-snug mb-3" style={{ color: "#FFFFFF" }}>
                  Quem participa do Encontro
                </h3>
                <p className="text-sm text-white font-medium leading-relaxed">
                  Titulares de direitos, empresas, sindicatos, governos e sociedade civil dialogam com especialistas de organismos internacionais, como o ACNUDH e a OIT.
                </p>
              </div>
              <ul className="flex flex-wrap gap-2.5 lg:max-w-md">
                {AUDIENCE_SECTORS.map((tag) => (
                  <li key={tag} className="text-xs font-bold px-3.5 py-2.5 rounded-xl bg-white/10 border border-white/15 text-white">
                    {tag}
                  </li>
                ))}
              </ul>
            </div>
          </motion.article>
        </motion.div>
      </div>
    </section>
  );
}
