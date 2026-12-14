import type { CommunicationReport } from "../data/results2026";
import { SectionHeader } from "./ui/SectionHeader";

export function CommunicationResults({ report, year, embedded = false }: { report: CommunicationReport; year: number; embedded?: boolean }) {
  const { social, cards } = report;
  const maximum = Math.max(1, ...social.counts.map(({ value }) => value));

  return (
    <section id="resultados" aria-labelledby="resultados-title" className={embedded ? "text-dhe-text-main" : "bg-[#F1EFEA] py-16 lg:py-20"}>
      <div className={embedded ? undefined : "dhe-container"}>
        <SectionHeader
          id="resultados-title"
          tone={embedded ? "dark" : "light"}
          label={`Resultados de ${year}`}
          title={<span className="text-balance">Redes sociais, site e imprensa</span>}
          className="mb-9"
        />
        <article className="rounded-3xl bg-white p-5 sm:p-8 lg:p-10 border border-dhe-navy/10">
          <h3 className="font-display text-2xl sm:text-3xl">Instagram e LinkedIn</h3>
          <p className="mt-1 text-sm text-dhe-text-muted">Dados das duas redes em conjunto · {social.period}</p>
          <div className="grid lg:grid-cols-2 gap-8 lg:gap-14 mt-6">
            <dl className="space-y-4">
              {social.counts.map(({ label, value }) => (
                <div key={label} className="relative flex items-baseline justify-between gap-2 pb-3">
                  <dt className="font-semibold text-sm sm:text-base">{label}</dt>
                  <dd className="text-dhe-navy font-display font-black tabular-nums text-xl sm:text-2xl">
                    {value.toLocaleString("pt-BR")}
                    <span aria-hidden="true" className="absolute inset-x-0 bottom-0 h-2 rounded-full bg-dhe-navy/10">
                      <span className="block h-full rounded-full bg-dhe-magenta-ink" style={{ width: `${(value / maximum) * 100}%` }} />
                    </span>
                  </dd>
                </div>
              ))}
            </dl>
            <dl className="text-sm sm:text-base">
              <div className="flex items-center justify-between gap-2 px-4 py-3 rounded-2xl bg-dhe-navy text-white mb-3">
                <dt className="font-bold">Taxa de engajamento</dt>
                <dd className="text-2xl sm:text-3xl font-display font-black text-[#84E079]">{social.rate}</dd>
              </div>
              {social.details.map(({ label, value }) => (
                <div key={label} className="flex items-baseline justify-between gap-2 py-1.5 border-b border-dhe-navy/10 last:border-0">
                  <dt>{label}</dt>
                  <dd className="font-bold tabular-nums text-dhe-navy">{value}</dd>
                </div>
              ))}
            </dl>
          </div>
        </article>

        <div className="grid lg:grid-cols-2 gap-5 mt-5">
          {cards.map(card => (
            <article key={card.title} className="relative isolate overflow-hidden rounded-3xl bg-dhe-navy text-white flex flex-col pt-36 sm:pt-48">
              <img className="absolute inset-0 w-full h-80 object-cover object-[50%_15%] -z-10" src={card.image} alt="" loading="lazy" decoding="async" />
              <div className="m-2 sm:m-4 p-4 sm:p-6 grow rounded-2xl border border-white/30 bg-dhe-navy/85 backdrop-blur-xl">
                <h3 className="text-2xl sm:text-3xl" style={{ color: "#FFFFFF" }}>{card.title}</h3>
                <p className="mt-2 font-bold">{card.subtitle}</p>
                <p className="text-white/85 text-sm">{card.context}</p>
                <dl className="grid grid-cols-1 min-[510px]:grid-cols-2 gap-x-4 gap-y-4 my-5">
                  {card.stats.map(({ label, value }) => (
                    <div key={label} className="flex flex-col-reverse justify-end gap-1">
                      <dt className="text-sm leading-snug">{label}</dt>
                      <dd className="font-display font-black tracking-tight text-2xl xl:text-3xl text-[#84E079]">{value}</dd>
                    </div>
                  ))}
                </dl>
                <div className="border-t border-white/25 pt-4 space-y-2 text-sm leading-relaxed">
                  {card.notes.map(note => <p key={note}>{note}</p>)}
                </div>
              </div>
            </article>
          ))}
        </div>
        <p className={`text-xs mt-4 ${embedded ? "text-white/75" : "text-dhe-text-muted"}`}>Fonte: relatório pós-evento do Encontro de {year} e clipping da Boxnet.</p>
      </div>
    </section>
  );
}
