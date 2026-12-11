import { ArrowUpRight } from "lucide-react";
import { HAS_SOCIAL, SOCIAL_LINKS } from "../data/social";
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
        <ul className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {SOCIAL_LINKS.map((link) => (
            <li key={link.url}>
              <a
                href={link.url}
                target="_blank"
                rel="noopener noreferrer"
                className="dhe-card-editorial flex items-center justify-between gap-3 p-5 min-h-11"
              >
                <span>
                  <span className="block font-display font-black text-dhe-navy text-lg">{link.network}</span>
                  <span className="block text-sm text-dhe-text-muted">{link.handle}</span>
                </span>
                <ArrowUpRight className="w-5 h-5 text-dhe-magenta-ink" aria-hidden="true" />
                <span className="sr-only">(abre em nova aba)</span>
              </a>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
