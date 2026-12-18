import { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import type { CommunicationReport } from "../data/results2026";
import { CommunicationResults } from "./CommunicationResults";
import backdrop from "../assets/encontro/2026/debate.webp";

/**
 * Bento de vidro com os números da edição. O CTA abre um diálogo com todos os
 * indicadores; o diálogo só existe enquanto estiver aberto (sem id duplicado).
 */
export function ResultsBento({ report, year }: { report: CommunicationReport; year: number }) {
  const [open, setOpen] = useState(false);
  const triggerRef = useRef<HTMLButtonElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);
  const wasOpen = useRef(false);

  useEffect(() => {
    if (!open) return;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    closeRef.current?.focus();
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", onKey);
    };
  }, [open]);

  // Devolve o foco ao botão que abriu o diálogo.
  useEffect(() => {
    if (open) wasOpen.current = true;
    else if (wasOpen.current) triggerRef.current?.focus();
  }, [open]);

  return (
    <section id="resultados" aria-labelledby="resultados-title" className="scroll-mt-24 bg-dhe-navy text-white py-16 lg:py-20">
      <div className="dhe-container">
        <div className="dhe-glass-dark relative isolate overflow-hidden rounded-[32px] p-7 sm:p-12 shadow-[0_30px_80px_rgba(0,0,0,0.35)]">
          <img src={backdrop} alt="" aria-hidden="true" loading="lazy" decoding="async" className="absolute inset-0 -z-20 h-full w-full object-cover object-center" />
          <div aria-hidden="true" className="absolute inset-0 -z-10 bg-gradient-to-r from-dhe-navy/95 via-dhe-navy/80 to-dhe-navy/50" />
          <div aria-hidden="true" className="pointer-events-none absolute -right-24 -top-24 -z-10 h-72 w-72 rounded-full bg-[#84E079]/25 blur-3xl" />
          <div aria-hidden="true" className="pointer-events-none absolute -bottom-28 left-1/3 -z-10 h-72 w-72 rounded-full bg-dhe-magenta-ink/30 blur-3xl" />

          <div className="flex flex-col items-start justify-between gap-8 sm:flex-row sm:items-end">
            <div className="max-w-2xl">
              <p className="dhe-section-label mb-3" style={{ color: "#84E079" }}>Resultados de {year}</p>
              <h2 id="resultados-title" className="font-display font-black text-3xl sm:text-5xl leading-[1.05] tracking-tight" style={{ color: "#FFFFFF" }}>
                Conheça nossos números
              </h2>
              <p className="mt-4 text-base leading-relaxed text-white/85 sm:text-lg">
                Alcance nas redes, acessos ao site e cobertura na imprensa do encontro.
              </p>
            </div>
            <button
              ref={triggerRef}
              type="button"
              aria-haspopup="dialog"
              aria-expanded={open}
              onClick={() => setOpen(true)}
              className="inline-flex min-h-11 shrink-0 items-center gap-2 rounded-full bg-white px-7 py-3.5 text-sm font-extrabold uppercase tracking-wider text-dhe-navy transition-colors hover:bg-[#84E079]"
            >
              Veja agora <span aria-hidden="true">→</span>
            </button>
          </div>
        </div>
      </div>

      {open &&
        createPortal(
          <div className="fixed inset-0 z-[300] flex items-start justify-center overflow-y-auto bg-black/80 p-4 backdrop-blur-sm sm:p-8" onClick={() => setOpen(false)}>
            <div
              role="dialog"
              aria-modal="true"
              aria-label="Resultados de comunicação"
              onClick={(event) => event.stopPropagation()}
              className="relative w-full max-w-6xl rounded-[32px] border border-white/15 bg-dhe-navy p-5 shadow-2xl sm:p-8"
            >
              <div className="mb-6 flex justify-end">
                <button
                  ref={closeRef}
                  type="button"
                  onClick={() => setOpen(false)}
                  className="inline-flex min-h-11 items-center gap-2 rounded-full border border-white/25 px-5 py-2.5 text-sm font-bold uppercase tracking-wider text-white hover:bg-white hover:text-dhe-navy"
                >
                  Fechar <span aria-hidden="true">✕</span>
                </button>
              </div>
              <CommunicationResults report={report} year={year} embedded />
            </div>
          </div>,
          document.body,
        )}
    </section>
  );
}
