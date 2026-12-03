import { motion } from "framer-motion";
import { Handshake, Scale, Globe2, Store, Music } from "lucide-react";
import type { LucideIcon } from "lucide-react";
import { SectionHeader } from "./ui/SectionHeader";

interface Deliverable {
  Icon: LucideIcon;
  title: string;
  text: string;
  accent: string;
}

// Somente o que a 1ª edição de fato apresentou (Concept Note + programação).
const DELIVERABLES: Deliverable[] = [
  {
    Icon: Handshake,
    title: "Diálogo multiator",
    text: "Empresas, poder público, sociedade civil, academia, organismos internacionais e titulares de direitos na mesma mesa — em painéis plenários, painéis setoriais e rodas de conversa.",
    accent: "#E8187A",
  },
  {
    Icon: Scale,
    title: "Conduta empresarial responsável",
    text: "Leitura crítica de como transformações globais e nacionais afetam empresas e cadeias de valor, com espaço para lições aprendidas, dilemas e falhas — não só boas práticas.",
    accent: "#0C2540",
  },
  {
    Icon: Globe2,
    title: "Ponte com o debate internacional",
    text: "O Encontro se propõe a produzir contribuições do debate brasileiro para o Fórum Regional e para o Fórum Global da ONU sobre Empresas e Direitos Humanos, em Genebra.",
    accent: "#4A8C3F",
  },
  {
    Icon: Store,
    title: "Área Empreendedora",
    text: "Vitrine de negócios de impacto — do artesanato indígena a marcas criadas por pessoas refugiadas — comprometidos com inclusão e desenvolvimento sustentável.",
    accent: "#E05A3A",
  },
  {
    Icon: Music,
    title: "Programação cultural",
    text: "Atrações artísticas, intervenções e exibição de filme seguida de debate integram a programação.",
    accent: "#7B2D1E",
  },
];

const listVariants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.08 } },
};

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { type: "spring" as const, stiffness: 80, damping: 16 } },
};

export function Deliverables() {
  return (
    <section id="o-que-entrega" aria-labelledby="entrega-title" className="relative bg-[#FAF9F6] border-t border-[#D8D4C7]/60 py-20 lg:py-24">
      <div className="dhe-container">
        <SectionHeader
          id="entrega-title"
          label="O que o Encontro entrega"
          title="Conteúdo, escuta e encontro entre setores"
          description="O que a 1ª edição reuniu — e o que orienta o desenho das próximas."
          className="mb-12"
        />

        <motion.ul
          variants={listVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.15 }}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-6 gap-5"
        >
          {DELIVERABLES.map(({ Icon, title, text, accent }, index) => (
            <motion.li
              key={title}
              variants={itemVariants}
              className={`dhe-card-editorial p-7 flex flex-col gap-4 ${index < 2 ? "lg:col-span-3" : "lg:col-span-2"}`}
            >
              <span
                className="w-11 h-11 rounded-2xl flex items-center justify-center"
                style={{ background: `${accent}14`, color: accent }}
                aria-hidden="true"
              >
                <Icon className="w-5 h-5" strokeWidth={2} />
              </span>
              <h3 className="text-xl font-display font-black leading-snug">{title}</h3>
              <p className="text-sm text-dhe-text-muted leading-relaxed">{text}</p>
            </motion.li>
          ))}
        </motion.ul>
      </div>
    </section>
  );
}
