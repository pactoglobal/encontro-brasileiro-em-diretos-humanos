import { motion } from "framer-motion";
import { Calendar, Clock, MapPin } from "lucide-react";
import { Link } from "../router";
import { CommunicationResults } from "./CommunicationResults";
import { MemoryVideo } from "./MemoryVideo";
import { AUDIENCE_SECTORS, LATEST_EDITION, type Edition } from "../data/editions";
import { SectionHeader } from "./ui/SectionHeader";

const NUMBER_COLORS = ["#E8187A", "#84E079", "#FF9E85", "#38BDF8"];

function EditionNumbers({ numbers }: { numbers: NonNullable<Edition["numbers"]> }) {
  return (
    <dl className="grid grid-cols-2 md:grid-cols-3 gap-px rounded-3xl overflow-hidden border border-white/10 bg-white/10">
      {numbers.map((item, i) => (
        <div
          key={item.label}
          className={`bg-[#0C2540] justify-end px-2 py-5 min-[400px]:px-4 sm:p-7 flex flex-col-reverse gap-2 ${
            numbers.length % 2 === 1 && i === numbers.length - 1 ? "col-span-2 lg:col-span-1" : ""
          }`}
        >
          <dt className="text-[10px] min-[400px]:text-[11px] font-black uppercase min-[400px]:tracking-wider text-white/75 leading-tight">{item.label}</dt>
          <dd
            className="font-display font-black leading-[1.2] tabular-nums"
            style={{ color: NUMBER_COLORS[i % NUMBER_COLORS.length], fontSize: "clamp(2.25rem, 5vw, 3.5rem)" }}
          >
            {item.value.toLocaleString("pt-BR")}
          </dd>
        </div>
      ))}
    </dl>
  );
}

/** Recap da última edição realizada. Blocos com dado null não aparecem. */
export function LastEdition({ edition = LATEST_EDITION, showResults = false }: { edition?: Edition; showResults?: boolean }) {
  const meta = [
    { Icon: Calendar, text: edition.date },
    { Icon: Clock, text: edition.time },
    ...(edition.venue ? [{ Icon: MapPin, text: `${edition.venue.name} · ${edition.venue.city}` }] : []),
  ];

  return (
    <section
      id="primeira-edicao"
      aria-labelledby="primeira-edicao-title"
      className="dhe-on-dark relative overflow-hidden py-20 lg:py-28 bg-[#071828]"
    >
      <div className="absolute inset-0 pointer-events-none" aria-hidden="true">
        <div className="absolute -top-40 right-0 w-[600px] h-[600px] rounded-full blur-[130px] opacity-20 bg-dhe-magenta" />
        <div className="absolute bottom-0 -left-40 w-[500px] h-[500px] rounded-full blur-[130px] opacity-10 bg-dhe-green" />
      </div>

      <div className="dhe-container relative z-10 flex flex-col gap-12">
        <div className="grid lg:grid-cols-12 gap-10 items-start">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ type: "spring", stiffness: 60, damping: 15 }}
            className="lg:col-span-7"
          >
            <SectionHeader
              id="primeira-edicao-title"
              tone="dark"
              label={`A última edição · ${edition.ordinal}`}
              title={
                <>
                  {edition.name} <span style={{ color: "#E8187A" }}>· {edition.theme}</span>
                </>
              }
              description={edition.summary}
            />

            <ul className="flex flex-wrap gap-3 mt-6">
              {meta.map(({ Icon, text }) => (
                <li key={text} className="inline-flex items-center gap-2 text-xs sm:text-sm font-semibold leading-snug text-white bg-white/10 border border-white/15 px-3.5 sm:px-4 py-2.5 rounded-2xl">
                  <Icon className="w-4 h-4 text-dhe-magenta shrink-0" aria-hidden="true" />
                  {text}
                </li>
              ))}
            </ul>

            <div className="mt-8">
              <h3 className="text-[11px] font-black uppercase tracking-[0.2em] text-white/70 mb-3">Setores reunidos</h3>
              <ul className="flex flex-wrap gap-2">
                {(edition.sectors ?? AUDIENCE_SECTORS).map((sector) => (
                  <li key={sector} className="text-xs font-bold px-3 py-2 rounded-xl bg-white/[0.06] border border-white/10 text-white/90">
                    {sector}
                  </li>
                ))}
              </ul>
            </div>
          </motion.div>

          {edition.coverImage && (
            <Link
              to={edition.path}
              className="lg:col-span-5 group block rounded-3xl overflow-hidden border border-white/10 shadow-2xl"
              aria-label={`Abrir a página da ${edition.ordinal}`}
            >
              <img
                src={edition.coverImage.src}
                alt={edition.coverImage.alt}
                width={1983}
                height={1156}
                loading="lazy"
                className="w-full h-auto scale-[1.075] transition-transform duration-500 group-hover:scale-[1.1]"
              />
            </Link>
          )}
        </div>

        {edition.numbers && edition.numbers.length > 0 && (
          <div>
            <h3 className="sr-only">A {edition.ordinal} em números</h3>
            <EditionNumbers numbers={edition.numbers} />
            <p className="mt-3 text-xs text-white/60">Fonte: relatório pós-evento do Encontro, {edition.year}.</p>
            {edition.results && !showResults && (
              <Link to={`${edition.path}#resultados`} className="inline-flex items-center min-h-11 gap-2 mt-2 text-sm text-white font-bold underline underline-offset-4">
                Ver resultados de comunicação <span aria-hidden="true">→</span>
              </Link>
            )}
          </div>
        )}

        {showResults && edition.results && (
          <CommunicationResults report={edition.results} year={edition.year} embedded />
        )}

        {edition.highlights && edition.highlights.length > 0 && (
          <div>
            <h3 className="text-xl font-display font-black mb-4" style={{ color: "#FFFFFF" }}>
              Temas em debate
            </h3>
            <ul className="grid sm:grid-cols-2 lg:grid-cols-3 gap-3">
              {edition.highlights.map((theme) => (
                <li key={theme} className="rounded-2xl px-5 py-4 text-sm font-semibold leading-snug text-white/90 dhe-glass border-l-2 border-l-dhe-magenta">
                  {theme}
                </li>
              ))}
            </ul>
          </div>
        )}

        <MemoryVideo video={edition.memoryVideo} ordinal={edition.ordinal} />

        <div className="flex flex-col sm:flex-row gap-3">
          <Link
            to={`${edition.path}#atracoes`}
            className="inline-flex items-center justify-center gap-2 min-h-11 whitespace-nowrap px-6 sm:px-8 py-3.5 rounded-full border border-white/30 text-white text-xs font-bold uppercase tracking-[0.1em] transition-colors hover:bg-white/10"
          >
            Ver palestrantes
          </Link>
        </div>
      </div>
    </section>
  );
}
