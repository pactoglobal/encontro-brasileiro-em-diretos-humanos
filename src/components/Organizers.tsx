import { motion } from "framer-motion";
import { useInView } from "../hooks/useInView";

const itemVariants = {
  hidden: { opacity: 0, y: 24, scale: 0.97 },
  visible: { opacity: 1, y: 0, scale: 1, transition: { type: "spring" as const, stiffness: 90, damping: 16 } },
};

interface OrganizersProps {
  /** "home" = bloco "Sobre o Pacto"; "edition" = acervo da página /2026. */
  variant?: "home" | "edition";
}

const COPY = {
  home: {
    id: "realizacao",
    label: "Realização e parceiros",
    title: "Quem tornou a 1ª edição possível",
    description: "Co-realizadores, patrocinadores, apoiadores e parceiros da 1ª edição (2026).",
    sponsorLabel: "Patrocinadores da 1ª edição",
  },
  edition: {
    id: "organizadores",
    label: "Realizadores",
    title: "Organizadores e parceiros",
    description: "Instituições que tornaram a 1ª edição possível.",
    sponsorLabel: "Patrocínio",
  },
} as const;

export function Organizers({ variant = "edition" }: OrganizersProps) {
  const [ref, inView] = useInView();
  const copy = COPY[variant];

  return (
    <section id={copy.id} aria-labelledby={`${copy.id}-title`} className="dhe-section-alt relative overflow-hidden">
      <div className="absolute bottom-0 left-0 w-[400px] h-[400px] bg-dhe-green/5 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute top-0 right-0 w-[300px] h-[300px] bg-dhe-magenta/4 rounded-full blur-3xl pointer-events-none" />

      <div className="dhe-container">
        <motion.div
          ref={ref as React.RefObject<HTMLDivElement>}
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ type: "spring", stiffness: 60, damping: 15 }}
        >
          <p className="dhe-section-label">{copy.label}</p>
          <div className="dhe-stripe-divider">
            <span /><span /><span /><span />
          </div>
          <h2 id={`${copy.id}-title`} className="text-3xl sm:text-4xl font-display font-black text-dhe-navy mb-3">
            {copy.title}
          </h2>
          <p className="text-base text-dhe-text-muted mb-10">{copy.description}</p>

          {inView && (
            <motion.div
              variants={itemVariants}
              initial="hidden"
              animate="visible"
              className="w-full relative overflow-hidden rounded-[32px] p-8 sm:p-10 lg:p-12"
              style={{
                background: "#FFFFFF",
                boxShadow: "0 16px 48px rgba(12,37,64,0.08)",
                border: "1px solid #D8D4C7",
              }}
            >


              {/* Responsive Layout: grid on mobile, flex on desktop for organic flow */}
              <div className="relative z-10 flex flex-col lg:flex-row items-stretch gap-8 lg:gap-0 divide-y lg:divide-y-0 lg:divide-x divide-[#D8D4C7]/60">
                
                {/* 1. REALIZAÇÃO */}
                <div className="flex flex-col gap-3 pb-6 lg:pb-0 lg:pr-8 lg:w-[22%]">
                  <span className="text-[9px] font-black uppercase tracking-[0.25em] text-dhe-magenta-ink">
                    Realização
                  </span>
                  <div className="h-12 flex items-center justify-start mt-2">
                    <img
                      src="/identity/adhe-logo.png"
                      alt="ADHE"
                      className="h-10 w-auto object-contain"
                    />
                  </div>
                </div>

                {/* 2. CORREALIZAÇÃO */}
                <div className="flex flex-col gap-3 pt-6 lg:pt-0 lg:px-8 lg:w-[38%]">
                  <span className="text-[9px] font-black uppercase tracking-[0.25em] text-[#2F6B27]">
                    Correalização
                  </span>
                  <div className="flex flex-wrap items-center gap-x-6 gap-y-5 mt-2">
                    <img
                      src="/identity/logo-pacto-global.png"
                      alt="Pacto Global"
                      className="h-7 w-auto object-contain"
                    />
                    <div className="flex items-center gap-1.5 h-7 w-auto" title="Global Gateway">
                      <img src="/identity/global-gateway-1.png" alt="Global Gateway" className="h-full w-auto object-contain" />
                      <img src="/identity/global-gateway-2.png" alt="União Europeia" className="h-full w-auto object-contain" />
                    </div>
                    <img
                      src="/identity/direitos-humanos-onu.png"
                      alt="Direitos Humanos ONU"
                      className="h-8 w-auto object-contain"
                    />
                    <img
                      src="/identity/oit-logo-new.png"
                      alt="OIT"
                      className="h-8 w-auto object-contain"
                    />
                    <img
                      src="/identity/ocde-logo-new.png"
                      alt="OCDE"
                      className="h-7 w-auto object-contain"
                    />
                  </div>
                </div>

                {/* 3. PATROCÍNIO */}
                <div className="flex flex-col gap-3 pt-6 lg:pt-0 lg:px-8 lg:w-[15%]">
                  <span className="text-[9px] font-black uppercase tracking-[0.25em] text-dhe-navy">
                    {copy.sponsorLabel}
                  </span>
                  <div className="flex flex-col items-start justify-center gap-2 mt-1">
                    <img
                      src="/identity/petrobras-logo-new.png"
                      alt="Petrobras"
                      className="h-6 sm:h-7 w-auto object-contain"
                    />
                    <img
                      src="/identity/globo-logo.png"
                      alt="Globo"
                      className="h-5 sm:h-6 w-auto object-contain"
                    />
                  </div>
                </div>

                {/* 4. APOIO */}
                <div className="flex flex-col gap-3 pt-6 lg:pt-0 lg:px-8 lg:w-[15%]">
                  <span className="text-[9px] font-black uppercase tracking-[0.25em] text-dhe-magenta-ink">
                    Apoio
                  </span>
                  <div className="flex flex-wrap items-center gap-5 mt-2">
                    <img
                      src="/identity/rede-mulher.png"
                      alt="Rede Mulher Empreendedora"
                      className="h-7 w-auto object-contain"
                    />
                    <img
                      src="/identity/refugiados.png"
                      alt="Fórum Empresas com Refugiados"
                      className="h-7 w-auto object-contain"
                    />
                  </div>
                </div>

                {/* 5. PARCEIRO */}
                <div className="flex flex-col gap-3 pt-6 lg:pt-0 lg:pl-8 lg:w-[15%]">
                  <span className="text-[9px] font-black uppercase tracking-[0.25em] text-dhe-maroon">
                    Parceiro
                  </span>
                  <div className="h-12 flex items-center justify-start mt-2">
                    <img
                      src="/identity/parceiro-cinemateca.png"
                      alt="Cinemateca Brasileira"
                      className="h-11 w-auto object-contain"
                    />
                  </div>
                </div>

              </div>
            </motion.div>
          )}
        </motion.div>
      </div>
    </section>
  );
}
