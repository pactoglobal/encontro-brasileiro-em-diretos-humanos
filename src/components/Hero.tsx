import { motion } from "framer-motion";
import { ArrowRight, ArrowUpRight, Calendar, MapPin } from "lucide-react";
import { Countdown } from "./Countdown";
import { Link } from "../router";
import {
  LATEST_EDITION,
  NEXT_EDITION,
  nextEditionBadge,
  nextEditionCta,
  nextEditionStatusLabel,
} from "../data/editions";

const spring = (delay: number) => ({ delay, type: "spring" as const, stiffness: 80 });

/**
 * Hero perene da home: a marca do evento é o H1 (não a edição). O selo e o
 * CTA mudam sozinhos conforme NEXT_EDITION (data/editions.ts).
 */
export function Hero() {
  const cta = nextEditionCta();
  const countdownLabel = `Faltam para a ${NEXT_EDITION.ordinal}`;

  return (
    <section
      id="hero"
      aria-labelledby="hero-title"
      className="dhe-on-dark relative min-h-[92vh] overflow-hidden flex flex-col bg-gradient-to-br from-[#0C2540] via-[#071828] to-[#190B24]"
    >
      {/* Atmosfera do KV — esferas de cor (respeitam prefers-reduced-motion via MotionConfig) */}
      <div className="absolute inset-0 z-0 overflow-hidden pointer-events-none" aria-hidden="true">
        <motion.div
          className="absolute -top-32 -left-20 w-[520px] h-[520px] sm:w-[650px] sm:h-[650px] rounded-full blur-[130px] opacity-40 bg-dhe-magenta"
          initial={{ scale: 0.85, x: -30, y: -20 }}
          animate={{ scale: 1.1, x: 25, y: 30 }}
          transition={{ duration: 7, ease: "easeInOut", repeat: Infinity, repeatType: "reverse" }}
        />
        <motion.div
          className="absolute -bottom-40 -right-20 w-[520px] h-[520px] sm:w-[650px] sm:h-[650px] rounded-full blur-[150px] opacity-30 bg-dhe-green"
          initial={{ scale: 1.1, x: 30, y: 20 }}
          animate={{ scale: 0.85, x: -25, y: -30 }}
          transition={{ duration: 7, ease: "easeInOut", repeat: Infinity, repeatType: "reverse" }}
        />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_0%,rgba(7,24,40,0.65)_100%)]" />
        <div
          className="absolute inset-y-0 left-0 w-1/4 opacity-[0.07] hidden xl:block"
          style={{ backgroundImage: 'url("/identity/kv-sem-fundo.png")', backgroundSize: "cover", backgroundPosition: "left center" }}
        />
      </div>

      <div className="relative z-10 flex-1 dhe-container pt-36 lg:pt-40 pb-16 grid lg:grid-cols-12 gap-10 lg:gap-12 items-center">
        {/* ── Texto + CTAs ── */}
        <div className="lg:col-span-7">
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={spring(0.1)}
            className="inline-flex flex-wrap items-center gap-2 text-[11px] sm:text-xs font-bold uppercase tracking-[0.14em] px-4 py-2 rounded-full bg-white/10 backdrop-blur-md border border-white/20 text-white mb-7"
          >
            <span className="w-2 h-2 rounded-full shrink-0 bg-dhe-magenta animate-pulse" aria-hidden="true" />
            <span>{nextEditionBadge()}</span>
            <span className="text-white/60" aria-hidden="true">·</span>
            <span className="text-dhe-magenta-light">{nextEditionStatusLabel()}</span>
          </motion.p>

          <motion.h1
            id="hero-title"
            initial={{ opacity: 0, y: 28 }}
            animate={{ opacity: 1, y: 0 }}
            transition={spring(0.15)}
            className="font-display font-black uppercase leading-[0.95] tracking-tight mb-6"
            style={{ fontSize: "clamp(2.1rem, 5.4vw, 4.6rem)", color: "#FFFFFF" }}
          >
            Encontro Brasileiro de{" "}
            <span style={{ color: "#E8187A" }}>Direitos Humanos</span> e Empresas
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={spring(0.25)}
            className="text-base sm:text-lg text-white/95 leading-relaxed mb-9 max-w-xl"
          >
            O espaço nacional que reúne empresas, sociedade civil, poder público, academia e titulares
            de direitos para transformar a agenda de Empresas e Direitos Humanos em ação.
            Uma iniciativa do Pacto Global da ONU – Rede Brasil.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={spring(0.35)}
            className="flex flex-col sm:flex-row sm:flex-wrap gap-3"
          >
            <a href={cta.href} target="_blank" rel="noopener noreferrer" className="dhe-btn-primary min-h-11">
              {cta.label}
              <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
              <span className="sr-only">(abre em nova aba)</span>
            </a>
            <Link
              to={LATEST_EDITION.path}
              className="inline-flex items-center justify-center gap-2 min-h-11 whitespace-nowrap px-6 sm:px-8 py-3.5 rounded-full border border-white/30 bg-white/10 backdrop-blur-md text-white text-xs font-bold uppercase tracking-[0.1em] transition-colors duration-300 hover:bg-white/20 hover:border-white/50"
            >
              Reviver a {LATEST_EDITION.ordinal}
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </Link>
          </motion.div>
        </div>

        {/* ── Contagem (só com data futura) + card da última edição ── */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={spring(0.45)}
          className="lg:col-span-5 flex flex-col gap-5"
        >
          <Countdown startsAt={NEXT_EDITION.startsAt} label={countdownLabel} />

          <Link
            to={LATEST_EDITION.path}
            className="group block rounded-3xl overflow-hidden shadow-xl border border-white/15 bg-[#F8F6F2]/90 backdrop-blur-md transition-transform duration-300 hover:-translate-y-1"
          >
            {LATEST_EDITION.coverImage && (
              <div className="relative aspect-[1983/1156] overflow-hidden border-b border-[#D8D4C7]/60">
                <img
                  src={LATEST_EDITION.coverImage.src}
                  alt={LATEST_EDITION.coverImage.alt}
                  width={1983}
                  height={1156}
                  className="w-full h-full object-cover scale-[1.075] transition-transform duration-500 group-hover:scale-[1.1]"
                />
              </div>
            )}
            <div className="p-5 text-dhe-navy">
              <p className="text-[10px] font-black uppercase tracking-[0.2em] text-dhe-magenta mb-1">
                {LATEST_EDITION.ordinal} · edição realizada
              </p>
              <p className="font-display font-black text-xl leading-tight mb-3">{LATEST_EDITION.theme}</p>
              <ul className="flex flex-wrap gap-x-4 gap-y-1.5 text-xs font-semibold text-dhe-text-muted">
                <li className="inline-flex items-center gap-1.5">
                  <Calendar className="w-3.5 h-3.5 text-dhe-magenta" aria-hidden="true" />
                  {LATEST_EDITION.date}
                </li>
                <li className="inline-flex items-center gap-1.5">
                  <MapPin className="w-3.5 h-3.5 text-dhe-magenta" aria-hidden="true" />
                  {LATEST_EDITION.venue.name}
                </li>
              </ul>
              <span className="mt-4 inline-flex items-center gap-1.5 text-xs font-black uppercase tracking-wider text-dhe-magenta">
                Ver a 1ª edição e palestrantes
                <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-1" aria-hidden="true" />
              </span>
            </div>
          </Link>
        </motion.div>
      </div>
    </section>
  );
}
