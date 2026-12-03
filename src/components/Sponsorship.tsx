import { motion } from "framer-motion";
import { ArrowUpRight, Bell, Check, Mail } from "lucide-react";
import { NEXT_EDITION, RSVP_EMAIL, nextEditionCta, partnerMailto } from "../data/editions";

const BENEFITS = [
  {
    title: "Visibilidade institucional",
    text: "Posicionamento da marca em um encontro realizado no âmbito do Pacto Global da ONU, ao lado de organismos internacionais.",
  },
  {
    title: "Relacionamento qualificado",
    text: "Acesso a lideranças do setor privado, do poder público, da sociedade civil, da academia e a titulares de direitos.",
  },
  {
    title: "Associação de impacto",
    text: "Vincular sua organização à construção da agenda de Empresas e Direitos Humanos no Brasil.",
  },
  {
    title: "Rede de parcerias",
    text: "Fortalecimento de parcerias com empresas comprometidas com a Agenda 2030.",
  },
];

/**
 * Bloco final de conversão (estrutura canônica, item 9): por que apoiar +
 * contato de parcerias. "Quero ser avisado(a)" aparece como ação secundária.
 */
export function Sponsorship() {
  const { partnerContact, ordinal, year } = NEXT_EDITION;
  const interest = nextEditionCta();

  return (
    <section
      id="seja-parceiro"
      aria-labelledby="seja-parceiro-title"
      className="dhe-on-dark relative overflow-hidden bg-[#0C2540] py-20 lg:py-24 text-white"
    >
      <div className="absolute inset-0 pointer-events-none opacity-[0.05] overflow-hidden" aria-hidden="true">
        <div className="absolute -bottom-40 -left-40 w-[600px] h-[600px] bg-dhe-magenta rounded-full blur-3xl" />
        <div className="absolute -top-40 -right-40 w-[500px] h-[500px] bg-dhe-green rounded-full blur-3xl" />
      </div>

      <div className="dhe-container relative z-10">
        <div className="grid gap-12 lg:grid-cols-[1.1fr_0.9fr] items-start">
          {/* Por que apoiar */}
          <div>
            <p className="dhe-section-label">Seja parceiro · {year}</p>
            <div className="dhe-stripe-divider" aria-hidden="true">
              <span /><span /><span /><span />
            </div>
            <h2 id="seja-parceiro-title" className="text-3xl sm:text-4xl lg:text-5xl font-display font-black leading-tight mb-6" style={{ color: "#ffffff" }}>
              Seja parceiro da {ordinal}
            </h2>
            <p className="text-base text-white/90 leading-relaxed mb-8 max-w-xl">
              A {ordinal} do Encontro Brasileiro de Direitos Humanos e Empresas está em construção.
              Apoiar a agenda é um posicionamento de liderança e de responsabilidade socioambiental —
              e as cotas de parceria estão abertas para conversa.
            </p>

            <ul className="space-y-5">
              {BENEFITS.map(({ title, text }) => (
                <li key={title} className="flex gap-4">
                  <span className="mt-1 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-dhe-magenta/25 text-dhe-magenta-light" aria-hidden="true">
                    <Check size={12} strokeWidth={3} />
                  </span>
                  <div>
                    <h3 className="font-display font-black text-sm uppercase tracking-wide" style={{ color: "#ffffff" }}>{title}</h3>
                    <p className="mt-1 text-sm text-white/90 leading-relaxed">{text}</p>
                  </div>
                </li>
              ))}
            </ul>
          </div>

          {/* Contato de parcerias + ação secundária */}
          <div className="flex flex-col gap-6 w-full">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.45 }}
              className="rounded-3xl p-8 shadow-[0_12px_40px_rgba(0,0,0,0.15)] relative overflow-hidden flex flex-col justify-between dhe-glass min-h-[320px]"
            >
              <div>
                <div className="mb-6 flex h-12 w-12 items-center justify-center rounded-2xl bg-dhe-magenta/20 border border-dhe-magenta/30 text-dhe-magenta-light" aria-hidden="true">
                  <Mail className="h-6 w-6" strokeWidth={1.8} />
                </div>
                <p className="text-[11px] font-black uppercase tracking-[0.22em] text-dhe-magenta-light mb-2">{partnerContact.role}</p>
                <h3 className="text-2xl font-display font-black leading-tight mb-2" style={{ color: "#ffffff" }}>
                  {partnerContact.name}
                </h3>
                <p className="text-sm text-white/90 leading-relaxed mb-6">
                  Peça o portfólio de cotas da {ordinal} e conheça as contrapartidas de patrocínio e apoio.
                </p>
              </div>
              <div>
                <a
                  href={partnerMailto()}
                  className="inline-flex items-center justify-center gap-2 w-full min-h-11 px-6 py-4 rounded-xl font-bold text-xs uppercase tracking-wider text-[#0C2540] bg-white hover:bg-white/90 transition-colors shadow-lg"
                >
                  Falar com {partnerContact.name.split(" ")[0]}
                </a>
                <p className="mt-3.5 text-[11px] text-center font-bold text-white/80 tracking-wide break-all">
                  {partnerContact.email}
                </p>
              </div>
            </motion.div>

            <div className="rounded-2xl p-6 dhe-glass flex flex-col sm:flex-row sm:items-center gap-4">
              <Bell className="w-5 h-5 text-dhe-magenta-light shrink-0" aria-hidden="true" />
              <div className="flex-1">
                <h3 className="text-sm font-bold" style={{ color: "#ffffff" }}>Quer só acompanhar?</h3>
                <p className="text-xs text-white/85 leading-relaxed mt-0.5">
                  Receba data, local e abertura das inscrições da {ordinal}. Dúvidas:{" "}
                  <a href={`mailto:${RSVP_EMAIL}`} className="underline underline-offset-2 hover:text-white">
                    {RSVP_EMAIL}
                  </a>
                </p>
              </div>
              <a
                href={interest.href}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-1.5 min-h-11 px-5 whitespace-nowrap rounded-full border border-white/30 text-white text-[11px] font-bold uppercase tracking-wider hover:bg-white/10 shrink-0"
              >
                {interest.label}
                <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                <span className="sr-only">(abre em nova aba)</span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
