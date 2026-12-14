import { motion } from "framer-motion";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import background from "../assets/encontro/2026/roda.webp";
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
      className="dhe-on-dark relative isolate min-h-[92svh] overflow-hidden flex flex-col bg-[#071828]"
    >
      <img
        src={background}
        alt=""
        width={1364}
        height={832}
        fetchPriority="high"
        className="absolute inset-0 -z-20 h-[56%] w-full object-cover object-[69%_center] lg:h-full lg:object-center"
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 -z-10 bg-[linear-gradient(180deg,rgba(5,15,29,0.76),rgba(5,15,29,0.05)_23%,rgba(5,15,29,0.82)_39%,#071828_56%)] lg:bg-[linear-gradient(90deg,rgba(5,15,29,0.97)_0%,rgba(5,15,29,0.88)_41%,rgba(5,15,29,0.16)_72%),linear-gradient(180deg,rgba(5,15,29,0.84),transparent_32%,transparent_66%,rgba(5,15,29,0.76))]"
      />
      <div className="dhe-container flex flex-1 flex-col justify-end pt-[clamp(13rem,32svh,25rem)] pb-12 lg:justify-center lg:pt-36 lg:pb-16">
        <div className="max-w-3xl">
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={spring(0.1)}
            className="inline-flex flex-wrap items-center gap-2 text-[10px] sm:text-xs font-bold uppercase tracking-[0.1em] px-3 sm:px-4 py-2 rounded-2xl sm:rounded-full bg-white/10 backdrop-blur-md border border-white/20 text-white mb-7"
          >
            <span className="w-2 h-2 rounded-full shrink-0 bg-dhe-magenta animate-pulse" aria-hidden="true" />
            <span>{NEXT_EDITION.date ? nextEditionBadge() : `${NEXT_EDITION.ordinal} · ${NEXT_EDITION.year}`}</span>
            <span className="text-white/60" aria-hidden="true">·</span>
            <span className="text-[#FF93C4]">{nextEditionStatusLabel()}</span>
          </motion.p>

          <motion.h1
            id="hero-title"
            initial={{ opacity: 0, y: 28 }}
            animate={{ opacity: 1, y: 0 }}
            transition={spring(0.15)}
            className="font-display font-black uppercase mb-6 text-[clamp(1.65rem,8.6vw,4.25rem)] lg:text-[clamp(3rem,5.3vw,4.6rem)]"
            style={{ color: "#FFFFFF", lineHeight: 0.99, letterSpacing: "-0.025em" }}
          >
            Encontro{" "}
            <span className="block">Brasileiro de</span>{" "}
            <span className="block text-[#FF4D9E]">Direitos Humanos</span>{" "}
            e Empresas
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

        {NEXT_EDITION.startsAt && (
          <div className="max-w-lg mt-6">
            <Countdown startsAt={NEXT_EDITION.startsAt} label={countdownLabel} />
          </div>
        )}
      </div>
    </section>
  );
}
