import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { Link } from "../router";
import { SPEAKERS } from "../data/speakers";
import { LATEST_EDITION } from "../data/editions";
import { SectionHeader } from "./ui/SectionHeader";
import { NoBreakHyphens } from "./ui/NoBreakHyphens";
import { EditionsTimeline } from "./EditionsTimeline";

const SHOWCASE_SIZE = 12;

// Vitrine compacta: só quem tem foto oficial, na ordem da curadoria original.
const SHOWCASE = SPEAKERS.filter((s) => s.photo).slice(0, SHOWCASE_SIZE);
const REMAINING = SPEAKERS.length - SHOWCASE.length;

const listVariants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.035 } },
};

const itemVariants = {
  hidden: { opacity: 0, y: 16 },
  visible: { opacity: 1, y: 0, transition: { type: "spring" as const, stiffness: 90, damping: 16 } },
};

/**
 * "Quem passou pela 1ª edição" + acesso ao acervo de edições — ambos fazem
 * parte do bloco "Sobre a última edição" da estrutura canônica.
 */
export function SpeakersShowcase() {
  return (
    <section id="quem-passou" aria-labelledby="quem-passou-title" className="relative overflow-hidden bg-[#F1EFEA] py-20 lg:py-24">
      <div className="dhe-container">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
          <SectionHeader
            id="quem-passou-title"
            label={`Palestrantes da ${LATEST_EDITION.ordinal}`}
            title={`Quem passou pela ${LATEST_EDITION.ordinal}`}
            description="Vozes do setor privado, organismos internacionais, poder público, sociedade civil, academia e titulares de direitos que integraram a programação."
          />
          <Link
            to={`${LATEST_EDITION.path}#palestrantes`}
            className="dhe-btn-outline min-h-11 shrink-0 self-start md:self-auto"
          >
            Ver todos os palestrantes
            <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </Link>
        </div>

        <motion.ul
          variants={listVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.1 }}
          className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4"
        >
          {SHOWCASE.map((speaker) => (
            <motion.li key={speaker.name} variants={itemVariants} className="dhe-card-editorial p-4 flex flex-col items-center text-center gap-3">
              <img
                src={speaker.photo}
                alt=""
                width={96}
                height={96}
                loading="lazy"
                className="w-20 h-20 rounded-full object-cover border-2"
                style={{ borderColor: speaker.accent }}
              />
              <div>
                <h3 className="text-sm font-bold text-dhe-navy leading-snug font-sans"><NoBreakHyphens text={speaker.name} /></h3>
                <p className="text-xs text-dhe-text-muted mt-1 leading-snug">{speaker.org}</p>
              </div>
            </motion.li>
          ))}
          {REMAINING > 0 && (
            <motion.li variants={itemVariants} className="rounded-2xl bg-dhe-navy text-white p-4 flex flex-col items-center justify-center text-center gap-1">
              <Link
                to={`${LATEST_EDITION.path}#palestrantes`}
                className="flex flex-col items-center justify-center w-full h-full min-h-11"
              >
                <span className="font-display font-black text-3xl leading-none">+{REMAINING}</span>
                <span className="text-xs font-bold text-white/85 mt-2">palestrantes</span>
                <span className="mt-1 inline-flex items-center gap-1 whitespace-nowrap text-[11px] font-black uppercase tracking-wider text-dhe-magenta-light">
                  Ver todos <ArrowRight className="w-3 h-3" aria-hidden="true" />
                </span>
              </Link>
            </motion.li>
          )}
        </motion.ul>

        {/* Acervo de edições — faixa compacta dentro do bloco da última edição */}
        <div className="mt-16 pt-10 border-t border-[#D8D4C7]">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-6">
            <div>
              <p className="dhe-section-label">Acervo</p>
              <h3 className="text-2xl sm:text-3xl font-display font-black">Edições do Encontro</h3>
            </div>
            <Link
              to="/edicoes"
              className="inline-flex items-center gap-1.5 min-h-11 text-xs font-black uppercase tracking-wider text-[#B0105C] hover:text-dhe-navy"
            >
              Ver acervo completo
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </Link>
          </div>
          <EditionsTimeline variant="compact" cardHeading="h4" />
        </div>
      </div>
    </section>
  );
}
