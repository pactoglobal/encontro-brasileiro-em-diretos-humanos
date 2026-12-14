import { motion } from "framer-motion";
import { Calendar, CheckCircle2, Clock, MapPin } from "lucide-react";
import { Link } from "../router";
import type { Edition, EditionBlock } from "../data/editions";
import { Breadcrumb } from "./ui/Breadcrumb";

/** Atalhos para as seções de acervo da página da edição. */
const SECTION_LINKS: { id: string; label: string; block: EditionBlock }[] = [
  { id: "atracoes", label: "Palestrantes", block: "attractions" },
  { id: "empreendedores", label: "Empreendedores", block: "entrepreneurs" },
  { id: "dialogos", label: "Diálogos", block: "dialogues" },
  { id: "local", label: "Local", block: "venue" },
];

/** Abertura da página de uma edição realizada: selo, trilha e tema. */
export function EditionHero({ edition }: { edition: Edition }) {
  const meta = [
    { Icon: Calendar, text: edition.date },
    { Icon: Clock, text: edition.time },
    { Icon: MapPin, text: `${edition.venue.name} · ${edition.venue.address ?? edition.venue.city}` },
  ];

  return (
    <section
      id="edicao"
      aria-labelledby="edicao-title"
      className="dhe-on-dark relative overflow-hidden bg-gradient-to-br from-[#0C2540] via-[#071828] to-[#401817] pt-32 lg:pt-36 pb-16 lg:pb-20"
    >
      <div className="absolute inset-0 pointer-events-none" aria-hidden="true">
        <div className="absolute -top-32 -left-20 w-[600px] h-[600px] rounded-full blur-[130px] opacity-30 bg-dhe-coral" />
        <div className="absolute -bottom-40 -right-20 w-[600px] h-[600px] rounded-full blur-[150px] opacity-25 bg-dhe-magenta" />
        <div
          className="absolute inset-y-0 right-0 w-1/3 opacity-[0.07] hidden lg:block"
          style={{ backgroundImage: 'url("/identity/kv-sem-fundo.png")', backgroundSize: "contain", backgroundRepeat: "no-repeat", backgroundPosition: "right center" }}
        />
      </div>

      <div className="dhe-container relative z-10">
        <Breadcrumb items={[{ label: "Início", to: "/" }, { label: "Edições", to: "/edicoes" }, { label: String(edition.year) }]} />

        <motion.p
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          className="inline-flex flex-wrap items-center gap-x-2 gap-y-1 text-[11px] sm:text-xs font-bold uppercase tracking-[0.14em] px-4 py-2 rounded-2xl sm:rounded-full bg-white/10 border border-white/20 text-white mb-7"
        >
          <CheckCircle2 className="w-4 h-4 shrink-0 text-[#84E079]" aria-hidden="true" />
          {/* O separador fica preso ao bloco anterior, nunca no início de uma linha */}
          <span className="whitespace-nowrap">
            Edição realizada <span aria-hidden="true" className="text-white/50">·</span>
          </span>
          <span className="whitespace-nowrap">
            {edition.date} <span aria-hidden="true" className="text-white/50">·</span>
          </span>
          <span className="whitespace-nowrap">{edition.venue.name}</span>
        </motion.p>

        <motion.h1
          id="edicao-title"
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.08 }}
          className="font-display font-black uppercase leading-[0.95] tracking-tight mb-6"
          style={{ color: "#FFFFFF" }}
        >
          <span className="block text-base sm:text-lg tracking-[0.08em] text-white/85 mb-3 normal-case font-bold">
            {edition.fullName} · {edition.year}
          </span>{" "}
          <span className="block" style={{ fontSize: "clamp(2rem, min(10.5vw, 2.5rem + 3vw), 5.5rem)" }}>
            {edition.theme.split(" ")[0]}
            <br />{" "}
            <span style={{ color: "#E8187A" }}>{edition.theme.split(" ").slice(1).join(" ")}</span>
          </span>
        </motion.h1>

        <p className="text-base sm:text-lg text-white/90 leading-relaxed max-w-2xl mb-8">{edition.summary}</p>

        <ul className="flex flex-wrap gap-3 mb-10">
          {meta.map(({ Icon, text }) => (
            <li key={text} className="inline-flex items-center gap-2 text-sm font-semibold text-white bg-white/10 border border-white/20 px-4 py-2.5 rounded-full">
              <Icon className="w-4 h-4 text-dhe-magenta-light shrink-0" aria-hidden="true" />
              {text}
            </li>
          ))}
        </ul>

        <nav aria-label={`Seções da ${edition.ordinal}`}>
          <ul className="flex flex-wrap gap-2">
            {edition.gallery?.length ? (
              <li>
                <Link to={`${edition.path}#galeria`} className="inline-flex items-center min-h-11 px-5 rounded-full bg-white text-dhe-navy text-xs font-bold uppercase tracking-wider">
                  Ver fotos
                </Link>
              </li>
            ) : null}
            {edition.results && (
              <li>
                <Link to={`${edition.path}#resultados`} className="inline-flex items-center min-h-11 px-5 rounded-full border border-white/25 bg-white/[0.04] text-white text-xs font-bold uppercase tracking-wider hover:bg-white/15">
                  Resultados
                </Link>
              </li>
            )}
            {SECTION_LINKS.filter(({ block }) => edition.blocks.includes(block)).map(({ id, label }) => (
              <li key={id}>
                <Link
                  to={`${edition.path}#${id}`}
                  className="inline-flex items-center min-h-11 px-5 whitespace-nowrap rounded-full border border-white/25 bg-white/[0.04] text-white text-xs font-bold uppercase tracking-wider hover:bg-white/15 transition-colors"
                >
                  {label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </section>
  );
}
