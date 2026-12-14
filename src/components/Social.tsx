import { ArrowUpRight } from "lucide-react";
import { HAS_SOCIAL, SOCIAL_LINKS } from "../data/social";
import { LATEST_EDITION } from "../data/editions";
import { Link } from "../router";
import styles from "./Social.module.css";
import { SectionHeader } from "./ui/SectionHeader";

/** Redes sociais oficiais. Oculta enquanto SOCIAL_LINKS estiver vazio. */
export function Social() {
  if (!HAS_SOCIAL) return null;

  return (
    <section id="redes" aria-labelledby="redes-title" className="relative bg-[#F1EFEA] py-16 lg:py-20">
      <div className="dhe-container">
        <SectionHeader
          id="redes-title"
          label="Redes sociais"
          title="Acompanhe as novidades"
          description="Bastidores, anúncios da próxima edição e conteúdos da agenda de Empresas e Direitos Humanos."
          className="mb-10"
        />
        <ul className="grid md:grid-cols-3 gap-4">
          {SOCIAL_LINKS.map((link) => (
            <li key={link.url}>
              <a
                href={link.url}
                target="_blank"
                rel="noopener noreferrer"
                className={styles.card}
              >
                <img
                  src={link.image}
                  alt=""
                  loading="lazy"
                  decoding="async"
                  className={styles.photo}
                  style={{ objectPosition: link.position }}
                />
                <span className={styles.glass}>
                  <span className="min-w-0">
                    <span className="block font-display font-black text-xl leading-tight">{link.network}</span>
                    <span className="block mt-1 text-sm leading-snug text-balance">{link.handle}</span>
                  </span>
                  <span className={styles.arrow} aria-hidden="true">
                    <ArrowUpRight size={21} />
                  </span>
                </span>
                <span className="sr-only">(abre em nova aba)</span>
              </a>
            </li>
          ))}
        </ul>
        {LATEST_EDITION.results && (
          <Link to="/#resultados" className="inline-flex items-center min-h-11 mt-5 gap-2 font-bold text-dhe-magenta-ink hover:underline">
            Ver indicadores de redes sociais, site e imprensa de {LATEST_EDITION.year}
            <span aria-hidden="true">↑</span>
          </Link>
        )}
      </div>
    </section>
  );
}
