import { ArrowRight, ArrowUpRight, Calendar, CheckCircle2, Hourglass, MapPin } from "lucide-react";
import { Link } from "../router";
import {
  EDITIONS,
  NEXT_EDITION,
  nextEditionCta,
  nextEditionDateLabel,
  nextEditionStatusLabel,
  nextEditionVenueLabel,
  type Edition,
} from "../data/editions";

type HeadingTag = "h2" | "h3" | "h4";

interface EditionsTimelineProps {
  /** "compact" = faixa dentro do bloco da última edição; "full" = página /edicoes. */
  variant?: "compact" | "full";
  /** Nível do título de cada card (h4 na home, h2 na página /edicoes). */
  cardHeading?: HeadingTag;
}

function StatusPill({ done, label }: { done: boolean; label: string }) {
  const Icon = done ? CheckCircle2 : Hourglass;
  return (
    <span
      className={`inline-flex items-center gap-1.5 text-[10px] font-black uppercase tracking-[0.16em] px-3 py-1 whitespace-nowrap rounded-full ${
        done ? "bg-dhe-green/12 text-[#2F6B27]" : "bg-dhe-magenta/10 text-[#B0105C]"
      }`}
    >
      <Icon className="w-3 h-3" aria-hidden="true" />
      {label}
    </span>
  );
}

function PastEditionCard({ edition, Heading, full }: { edition: Edition; Heading: HeadingTag; full: boolean }) {
  return (
    <li className="dhe-card-editorial overflow-hidden flex flex-col">
      {full && edition.coverImage && (
        <img
          src={edition.coverImage.src}
          alt={edition.coverImage.alt}
          width={1983}
          height={1156}
          loading="lazy"
          className="w-full aspect-[1983/1156] object-cover"
        />
      )}
      <div className="p-6 flex flex-col gap-3 flex-1">
        <div className="flex items-center justify-between gap-3 flex-wrap">
          <span className="font-display font-black text-3xl text-dhe-navy leading-none">{edition.year}</span>
          <StatusPill done label="Edição realizada" />
        </div>
        <Heading className="text-xl font-display font-black leading-snug">
          {edition.name} · {edition.theme}
        </Heading>
        <ul className="text-sm text-dhe-text-muted space-y-1.5">
          <li className="inline-flex items-center gap-2">
            <Calendar className="w-4 h-4 text-dhe-magenta" aria-hidden="true" /> {edition.date}
          </li>
          {edition.venue && (
            <li className="flex items-center gap-2">
              <MapPin className="w-4 h-4 text-dhe-magenta" aria-hidden="true" /> {edition.venue.name} · {edition.venue.city}
            </li>
          )}
        </ul>
        {full && <p className="text-sm text-dhe-text-muted leading-relaxed">{edition.summary}</p>}
        <Link
          to={edition.path}
          className="mt-auto pt-2 inline-flex items-center gap-1.5 min-h-11 text-xs font-black uppercase tracking-wider text-[#B0105C] hover:text-dhe-navy"
        >
          Ver a {edition.ordinal}
          <ArrowRight className="w-4 h-4" aria-hidden="true" />
        </Link>
      </div>
    </li>
  );
}

function NextEditionCard({ Heading, full }: { Heading: HeadingTag; full: boolean }) {
  const cta = nextEditionCta();
  return (
    <li className="rounded-2xl border-2 border-dashed border-dhe-magenta/40 bg-white/60 p-6 flex flex-col gap-3">
      <div className="flex items-center justify-between gap-3 flex-wrap">
        <span className="font-display font-black text-3xl text-dhe-navy leading-none">{NEXT_EDITION.year}</span>
        <StatusPill done={false} label={nextEditionStatusLabel()} />
      </div>
      <Heading className="text-xl font-display font-black leading-snug">
        {NEXT_EDITION.name} · {NEXT_EDITION.ordinal}
      </Heading>
      <ul className="text-sm text-dhe-text-muted space-y-1.5">
        <li className="flex items-center gap-2">
          <Calendar className="w-4 h-4 text-dhe-magenta" aria-hidden="true" /> {nextEditionDateLabel()}
        </li>
        <li className="flex items-center gap-2">
          <MapPin className="w-4 h-4 text-dhe-magenta" aria-hidden="true" /> {nextEditionVenueLabel()}
        </li>
      </ul>
      {full && (
        <p className="text-sm text-dhe-text-muted leading-relaxed">
          A programação da próxima edição será divulgada neste site.
          Deixe seu contato para receber a data e o local assim que forem anunciados.
        </p>
      )}
      <a
        href={cta.href}
        target="_blank"
        rel="noopener noreferrer"
        className="mt-auto pt-2 inline-flex items-center gap-1.5 min-h-11 text-xs font-black uppercase tracking-wider text-[#B0105C] hover:text-dhe-navy"
      >
        {cta.label}
        <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
        <span className="sr-only">(abre em nova aba)</span>
      </a>
    </li>
  );
}

/** Linha do tempo do acervo: próxima edição + edições realizadas. */
export function EditionsTimeline({ variant = "compact", cardHeading = "h3" }: EditionsTimelineProps) {
  const full = variant === "full";
  return (
    <ol className={`grid gap-5 ${full ? "md:grid-cols-2" : "sm:grid-cols-2 lg:grid-cols-3"}`} reversed>
      <NextEditionCard Heading={cardHeading} full={full} />
      {EDITIONS.map((edition) => (
        <PastEditionCard key={edition.slug} edition={edition} Heading={cardHeading} full={full} />
      ))}
    </ol>
  );
}
