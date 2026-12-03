import { ChevronRight } from "lucide-react";
import { Link } from "../../router";

export interface Crumb {
  label: string;
  /** Ausente = página atual. */
  to?: string;
}

/** Trilha de navegação (Início › Edições › 2026), para fundos escuros. */
export function Breadcrumb({ items }: { items: Crumb[] }) {
  return (
    <nav aria-label="Trilha de navegação" className="mb-6">
      <ol className="flex flex-wrap items-center gap-1 text-xs font-bold text-white/80">
        {items.map((item, i) => (
          <li key={item.label} className="inline-flex items-center gap-1">
            {i > 0 && <ChevronRight className="w-3.5 h-3.5 text-white/50" aria-hidden="true" />}
            {item.to ? (
              <Link to={item.to} className="inline-flex items-center min-h-11 px-1 hover:text-white underline-offset-4 hover:underline">
                {item.label}
              </Link>
            ) : (
              <span aria-current="page" className="px-1 text-white">
                {item.label}
              </span>
            )}
          </li>
        ))}
      </ol>
    </nav>
  );
}
