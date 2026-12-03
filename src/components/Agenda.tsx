import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useInView } from "../hooks/useInView";
import {
  Sun,
  Mic2,
  Leaf,
  Film,
  Music,
  Coffee,
  MessageCircle,
  Megaphone,
  Globe,
  Clapperboard,
  ChevronDown,
  MapPin,
} from "lucide-react";
import { TABS, photoFor, type AgendaItem, type ItemType, type TabKey } from "../data/agenda";

// ─── Icon helper type ─────────────────────────────────────────────────────────
type IconComponent = React.FC<{ className?: string; style?: React.CSSProperties }>;


// ─── Mapa de ícones e metadados por tipo ─────────────────────────────────────

const TYPE_META: Record<
  ItemType,
  { label: string; color: string; bg: string; Icon: IconComponent }
> = {
  abertura:     { label: "Abertura",        color: "#E8187A", bg: "rgba(232,24,122,0.10)", Icon: Megaphone },
  painel:       { label: "Painel",          color: "#0C2540", bg: "rgba(12,37,64,0.07)",   Icon: Mic2 },
  roda:         { label: "Roda de Conversa",color: "#7B2D1E", bg: "rgba(123,45,30,0.09)", Icon: MessageCircle },
  artistica:    { label: "Atração Artística",color:"#4A8C3F", bg: "rgba(74,140,63,0.09)", Icon: Music },
  intervalo:    { label: "Intervalo",       color: "#596168", bg: "rgba(89,97,104,0.07)", Icon: Coffee },
  encerramento: { label: "Encerramento",    color: "#7B2D1E", bg: "rgba(123,45,30,0.09)", Icon: Globe },
  filme:        { label: "Exibição de Filme",color:"#E05A3A", bg: "rgba(224,90,58,0.09)", Icon: Clapperboard },
  batepapo:     { label: "Bate Papo",       color: "#E8187A", bg: "rgba(232,24,122,0.10)", Icon: MessageCircle },
};

// ─── Grupos de tabs por período ───────────────────────────────────────────────

const PERIODS = [
  { label: "Manhã", keys: ["manha-grande", "manha-foyer"] as TabKey[], Icon: Sun },
  { label: "Tarde", keys: ["tarde-grande", "tarde-oscarito", "tarde-foyer"] as TabKey[], Icon: Leaf },
  { label: "Encerramento", keys: ["encerramento"] as TabKey[], Icon: Film },
];

// ─── Speaker Avatar Helper ───────────────────────────────────────────────────

function SpeakerAvatar({ name, avatar, accent }: { name: string; avatar?: string; accent: string }) {
  if (avatar) {
    return (
      <img
        src={avatar}
        alt={name}
        className="w-11 h-11 rounded-full object-cover shrink-0 border-2"
        style={{ borderColor: "rgba(255,255,255,0.12)" }}
      />
    );
  }
  const initials = name
    .split(" ")
    .map((n) => n[0])
    .slice(0, 2)
    .join("")
    .toUpperCase();
  return (
    <div
      className="w-11 h-11 rounded-full flex items-center justify-center font-display font-black text-xs text-white shrink-0 border-2"
      style={{
        background: `linear-gradient(135deg, ${accent}dd, ${accent}77)`,
        borderColor: "rgba(255,255,255,0.12)",
      }}
    >
      {initials}
    </div>
  );
}

// ─── Timeline Item ────────────────────────────────────────────────────────────

function TimelineItem({
  item,
  index,
  accent,
  isLast,
}: {
  item: AgendaItem;
  index: number;
  accent: string;
  isLast: boolean;
}) {
  const [open, setOpen] = useState(false);
  const meta = TYPE_META[item.type];
  const hasSpeakers = item.speakers && item.speakers.length > 0;
  const isBreak = item.type === "intervalo";
  const isClosing = item.type === "encerramento";

  // ── Evento especial (intervalo / encerramento) — linha discreta
  if (isBreak || isClosing) {
    return (
      <motion.div
        initial={{ opacity: 0, x: -8 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ delay: index * 0.05 }}
        className="flex items-center gap-4 py-3"
      >
        {/* Dot na linha do tempo */}
        <div className="relative flex-shrink-0 w-5 flex flex-col items-center">
          <div
            className="w-2 h-2 rounded-full border border-white/20"
            style={{ background: "rgba(255,255,255,0.12)" }}
          />
          {!isLast && (
            <div className="absolute top-3 left-1/2 -translate-x-1/2 w-px h-10 bg-white/8" />
          )}
        </div>
        <div className="flex items-center gap-3 flex-1 py-2 px-4 rounded-xl" style={{ background: "rgba(255,255,255,0.06)" }}>
          <meta.Icon className="w-3.5 h-3.5 shrink-0" style={{ color: accent }} />
          <span className="text-[10px] font-black tabular-nums" style={{ color: accent }}>{item.time}</span>
          <span className="text-xs text-white font-black">{item.title}</span>
          {item.description && (
            <span className="text-[10px] text-white/60 italic font-medium">{item.description}</span>
          )}
        </div>
      </motion.div>
    );
  }

  // ── Card principal ──
  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ type: "spring", stiffness: 70, damping: 16, delay: index * 0.07 }}
      className="flex gap-4 group"
    >
      {/* Coluna da timeline */}
      <div className="relative flex-shrink-0 w-5 flex flex-col items-center pt-5">
        <motion.div
          className="w-2.5 h-2.5 rounded-full shrink-0 z-10"
          style={{
            background: accent,
            outline: `2px solid ${accent}`,
            outlineOffset: "2px",
          }}
          whileHover={{ scale: 1.4 }}
        />
        {!isLast && (
          <div
            className="absolute top-8 left-1/2 -translate-x-1/2 w-px flex-1 bottom-0"
            style={{ background: `linear-gradient(to bottom, ${accent}40, transparent)` }}
          />
        )}
      </div>

      {/* Card */}
      <div
        className="flex-1 mb-6 rounded-2xl overflow-hidden border border-white/8 transition-all duration-300 group-hover:border-white/15"
        style={{
          background: "rgba(255,255,255,0.04)",
          backdropFilter: "blur(12px)",
          WebkitBackdropFilter: "blur(12px)",
          boxShadow: "0 4px 24px rgba(0,0,0,0.2)",
        }}
      >
        {/* Header do card */}
        <div className="p-5 pb-4">
          {/* Badge + hora */}
          <div className="flex items-center justify-between gap-3 mb-3">
            <span
              className="inline-flex shrink-0 items-center gap-1.5 whitespace-nowrap text-[8px] font-black uppercase tracking-[0.2em] px-2.5 py-1 rounded-full border"
              style={{
                background: `${accent}18`,
                color: accent,
                borderColor: `${accent}30`,
              }}
            >
              <meta.Icon className="w-2.5 h-2.5" />
              {meta.label}
            </span>
            <span className="shrink-0 whitespace-nowrap text-[11px] font-black tabular-nums" style={{ color: accent }}>
              {item.time}
            </span>
          </div>

          {/* Título */}
          <h3 className="text-sm font-display font-black leading-snug mb-2" style={{ color: "#ffffff" }}>
            {item.title}
          </h3>
          
          {/* Mediação Rápida (Sempre Visível) */}
          {item.mediator && (
            <div className="flex items-center flex-wrap gap-1.5 mb-3 mt-1.5">
              <span className="text-[8px] font-black uppercase tracking-[0.15em] px-2 py-0.5 rounded bg-white/5 border border-white/10 text-white/90">
                🎤 Mediação
              </span>
              <span className="text-xs font-bold text-white leading-none">
                {item.mediator.name}
              </span>
              <span className="text-[10px] text-white/55 truncate">
                ({item.mediator.role})
              </span>
            </div>
          )}

          {/* Descrição */}
          {item.description && item.type !== "artistica" && item.type !== "filme" && (
            <p className="text-xs leading-relaxed text-white/85">{item.description}</p>
          )}

          {/* Foto/Perfil da atração artística diretamente no corpo do card */}
          {(item.type === "artistica" || item.type === "filme") && item.avatar && (
            <div className="flex items-center gap-3.5 p-2.5 rounded-xl bg-white/[0.02] border border-white/[0.04] mt-3.5 max-w-xs hover:bg-white/[0.04] transition-all duration-200">
              <SpeakerAvatar name={item.description || item.title} avatar={item.avatar} accent={accent} />
              <div className="min-w-0">
                <span className="text-xs font-bold text-white block leading-snug truncate">
                  {item.description || "Atração Convidada"}
                </span>
                <span className="text-[10px] text-white/60 font-medium leading-normal block mt-0.5">
                  {item.type === "filme" ? "Exibição Cinematográfica" : "Apresentação Cultural"}
                </span>
              </div>
            </div>
          )}

          {/* Palestrantes — expandível */}
          <AnimatePresence>
            {open && hasSpeakers && (
              <motion.div
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: "auto" }}
                exit={{ opacity: 0, height: 0 }}
                transition={{ duration: 0.3, ease: "easeInOut" }}
                className="overflow-hidden"
              >
                <motion.div
                  variants={{
                    hidden: { opacity: 0 },
                    visible: { opacity: 1, transition: { staggerChildren: 0.05, delayChildren: 0.05 } }
                  }}
                  initial="hidden"
                  animate="visible"
                  className="grid grid-cols-1 sm:grid-cols-2 gap-3 mt-4 pt-4 border-t border-white/8"
                >
                  {item.speakers!.map((s, si) => (
                    <motion.div
                      key={si}
                      variants={{
                        hidden: { opacity: 0, y: 8 },
                        visible: { opacity: 1, y: 0, transition: { type: "spring", stiffness: 100, damping: 15 } }
                      }}
                      className="flex items-center gap-3.5 p-2.5 rounded-xl bg-white/[0.02] border border-white/[0.04] hover:bg-white/[0.04] transition-all duration-200"
                    >
                      <SpeakerAvatar name={s.name} avatar={photoFor(s.name)} accent={accent} />
                      <div className="min-w-0">
                        <span className="text-xs font-bold text-white block leading-snug truncate">{s.name}</span>
                        <span className="text-[10px] text-white/60 font-medium leading-normal block mt-0.5 line-clamp-2">{s.role}</span>
                      </div>
                    </motion.div>
                  ))}
                </motion.div>

                {/* Mediação */}
                {item.mediator && (
                  <motion.div
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ type: "spring", stiffness: 100, damping: 15, delay: item.speakers!.length * 0.05 + 0.1 }}
                    className="mt-4 pt-4 border-t border-white/8"
                  >
                    <span className="text-[8px] font-black uppercase tracking-widest text-white/60 block mb-2">Mediação</span>
                    <div className="flex items-center gap-3.5 p-2.5 rounded-xl bg-white/[0.02] border border-white/[0.04] max-w-sm hover:bg-white/[0.04] transition-all duration-200">
                      <SpeakerAvatar name={item.mediator.name} avatar={photoFor(item.mediator.name)} accent={accent} />
                      <div className="min-w-0">
                        <span className="text-xs font-bold text-white block leading-snug truncate">{item.mediator.name}</span>
                        <span className="text-[10px] text-white/60 font-medium leading-normal block mt-0.5 line-clamp-2">{item.mediator.role}</span>
                      </div>
                    </div>
                  </motion.div>
                )}
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* Footer — expand button */}
        {hasSpeakers && (
          <button
            onClick={() => setOpen((v) => !v)}
            className="w-full flex items-center justify-between px-5 py-3 cursor-pointer transition-all duration-300 group/btn hover:bg-white/[0.02]"
            style={{
              borderTop: "1px solid rgba(255,255,255,0.06)",
              background: open ? "rgba(255,255,255,0.03)" : "transparent",
            }}
          >
            <div className="flex items-center gap-2">
              {/* Stack de Avatares preview */}
              <div className="flex -space-x-1.5 mr-1.5">
                {item.speakers!.slice(0, 3).map((s, idx) => (
                  <div
                    key={idx}
                    className="w-5.5 h-5.5 rounded-full border overflow-hidden shrink-0"
                    style={{ borderColor: "#071828" }}
                  >
                    {photoFor(s.name) ? (
                      <img src={photoFor(s.name)} alt={s.name} className="w-full h-full object-cover" />
                    ) : (
                      <div className="w-full h-full flex items-center justify-center text-[6px] font-black text-white" style={{ background: accent }}>
                        {s.name.split(" ").map(n => n[0]).slice(0,2).join("").toUpperCase()}
                      </div>
                    )}
                  </div>
                ))}
                {item.speakers!.length > 3 && (
                  <div
                    className="w-5.5 h-5.5 rounded-full border flex items-center justify-center text-[7px] font-black text-white bg-white/10 shrink-0"
                    style={{ borderColor: "#071828" }}
                  >
                    +{item.speakers!.length - 3}
                  </div>
                )}
              </div>

              <span className="text-[9px] font-black uppercase tracking-[0.15em] text-white/70 group-hover/btn:text-white transition-colors duration-200">
                {open ? "Ocultar painelistas" : `Ver ${item.speakers!.length} painelistas`}
              </span>
            </div>

            <motion.div
              animate={{ rotate: open ? 180 : 0 }}
              transition={{ duration: 0.2 }}
              className="p-1 rounded-full bg-white/5 border border-white/10 group-hover/btn:border-white/20 group-hover/btn:bg-white/10 transition-all duration-200"
            >
              <ChevronDown className="w-3 h-3 text-white/70" />
            </motion.div>
          </button>
        )}
      </div>
    </motion.div>
  );
}

// ─── Componente principal ─────────────────────────────────────────────────────

export function Agenda() {
  const [active, setActive] = useState<TabKey>("manha-grande");
  const [ref, inView] = useInView();

  const activeTab = TABS.find((t) => t.key === active)!;

  return (
    <section
      id="programacao"
      aria-labelledby="programacao-title"
      className="dhe-on-dark relative overflow-hidden py-20 lg:py-28"
      style={{ background: "#071828" }}
    >
      {/* Gradientes de fundo */}
      <div className="absolute inset-0 pointer-events-none">
        <div
          className="absolute top-0 right-0 w-[600px] h-[600px] rounded-full blur-[120px] opacity-20"
          style={{ background: "radial-gradient(circle, #E8187A 0%, transparent 70%)" }}
        />
        <div
          className="absolute bottom-0 left-0 w-[500px] h-[500px] rounded-full blur-[120px] opacity-10"
          style={{ background: "radial-gradient(circle, #4A8C3F 0%, transparent 70%)" }}
        />
        {/* Grade sutil */}
        <div
          className="absolute inset-0 opacity-[0.02]"
          style={{
            backgroundImage: "linear-gradient(rgba(255,255,255,0.5) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.5) 1px, transparent 1px)",
            backgroundSize: "48px 48px",
          }}
        />
      </div>

      <div className="dhe-container relative z-10">
        <motion.div
          ref={ref as React.RefObject<HTMLDivElement>}
          initial={{ opacity: 0, y: 24 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ type: "spring", stiffness: 60, damping: 15 }}
        >
          {/* ── Header ── */}
          <div className="mb-12">
            <p className="dhe-section-label" style={{ color: "#ffffff", opacity: 0.85 }}>
              Programação da 1ª edição
            </p>
            <div className="dhe-stripe-divider">
              <span /><span /><span /><span />
            </div>
            <div className="flex items-end justify-between flex-wrap gap-6">
              <div>
                <h2 id="programacao-title" className="text-4xl sm:text-5xl font-display font-black leading-none mb-4" style={{ color: "#ffffff" }}>
                  Como foi<br />
                  <span style={{ color: "#E8187A" }}>a programação</span>
                </h2>
                <div className="flex flex-wrap items-center gap-5">
                  <div className="flex items-center gap-2">
                    <Sun className="w-4 h-4 text-white/30" />
                    <span className="text-sm text-white/75">Realizada em 04 de agosto de 2026 · 09h00 às 20h00</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <MapPin className="w-4 h-4 text-white/30" />
                    <span className="text-sm text-white/75">Cinemateca Brasileira, São Paulo</span>
                  </div>
                </div>
              </div>
              {/* Pill de data em destaque */}
              <div
                className="hidden lg:flex flex-col items-center justify-center px-8 py-4 rounded-2xl border border-white/10"
                style={{ background: "rgba(255,255,255,0.04)" }}
              >
                <span className="text-3xl font-display font-black text-white leading-none">04</span>
                <span className="text-[10px] font-black uppercase tracking-widest text-white/40">AGO 2026</span>
              </div>
            </div>
          </div>

          {/* ── Layout em duas colunas: nav esquerda + timeline direita ── */}
          <div className="flex flex-col lg:flex-row gap-10">

            {/* ── Sidebar de Navegação ── */}
            <aside className="lg:w-56 xl:w-64 flex-shrink-0">
              <div className="lg:sticky lg:top-24 space-y-6">
                {PERIODS.map(({ label, keys, Icon: PIcon }) => {
                  const periodTabs = TABS.filter((t) => keys.includes(t.key));
                  const isPeriodActive = keys.includes(active);
                  return (
                    <div key={label}>
                      {/* Cabeçalho do período */}
                      <div className="flex items-center gap-2 mb-3">
                        <PIcon
                          className="w-3.5 h-3.5"
                          style={{ color: isPeriodActive ? "#E8187A" : "rgba(255,255,255,0.45)" }}
                        />
                        <span
                          className="text-[9px] font-black uppercase tracking-[0.25em]"
                          style={{ color: isPeriodActive ? "rgba(255,255,255,0.85)" : "rgba(255,255,255,0.45)" }}
                        >
                          {label}
                        </span>
                      </div>

                      {/* Botões de sala */}
                      <div className="space-y-1.5 pl-5">
                        {periodTabs.map((tab) => {
                          const isActive = active === tab.key;
                          return (
                            <button
                              key={tab.key}
                              type="button"
                              onClick={() => setActive(tab.key)}
                              className="w-full text-left px-3.5 py-3 rounded-xl transition-all duration-200 cursor-pointer border"
                              style={{
                                background: isActive ? `${tab.accent}18` : "transparent",
                                borderColor: isActive ? `${tab.accent}40` : "transparent",
                              }}
                            >
                              <div
                                className="text-xs font-bold leading-tight block mb-0.5"
                                style={{ color: isActive ? "white" : "rgba(255,255,255,0.65)" }}
                              >
                                {tab.label}
                              </div>
                              <div className="flex items-center gap-1.5">
                                <span
                                  className="text-[9px] font-medium"
                                  style={{ color: isActive ? tab.textAccent : "rgba(255,255,255,0.45)" }}
                                >
                                  {tab.sala}
                                </span>
                                <span className="text-[8px] text-white/30">·</span>
                                <span className="text-[9px] text-white/50">{tab.time}</span>
                              </div>
                            </button>
                          );
                        })}
                      </div>
                    </div>
                  );
                })}
              </div>
            </aside>

            {/* ── Timeline de Itens ── */}
            <div className="flex-1 min-w-0">
              {/* Cabeçalho da aba ativa */}
              <AnimatePresence mode="wait">
                <motion.div
                  key={active}
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -12 }}
                  transition={{ duration: 0.2 }}
                >
                  {/* Indicador de contexto */}
                  <div className="flex items-center gap-3 mb-8">
                    <div className="w-6 h-px" style={{ background: activeTab.textAccent }} />
                    <span
                      className="text-[9px] font-black uppercase tracking-[0.25em]"
                      style={{ color: activeTab.textAccent }}
                    >
                      {activeTab.period}
                    </span>
                    <span className="text-[9px] text-white/70 font-black uppercase tracking-widest">
                      {activeTab.label}
                    </span>
                    <span className="text-[9px] text-white/30">·</span>
                    <span className="text-[9px] text-white/60">{activeTab.time}</span>
                  </div>

                  {/* Lista de itens em timeline */}
                  <div>
                    {activeTab.items.map((item, i) => (
                      <TimelineItem
                        key={i}
                        item={item}
                        index={i}
                        accent={activeTab.textAccent}
                        isLast={i === activeTab.items.length - 1}
                      />
                    ))}
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
