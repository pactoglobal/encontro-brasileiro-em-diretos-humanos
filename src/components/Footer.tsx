import { Link } from "../router";
import { EDITIONS, NEXT_EDITION, ORGANIZER, nextEditionBadge, nextEditionStatusLabel } from "../data/editions";

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="dhe-on-dark border-t" style={{ borderColor: "#D8D4C7", background: "var(--color-dhe-navy)" }}>
      <div className="dhe-container py-12">
        <div className="flex flex-col sm:flex-row items-center justify-between gap-6">
          {/* Logo */}
          <div className="flex items-center gap-4">
            <img
              src="/identity/logo-evento.png"
              alt="Encontro Brasileiro de Direitos Humanos e Empresas"
              width={625}
              height={429}
              className="h-10 w-auto object-contain opacity-95"
              style={{ filter: "brightness(0) invert(1)" }} /* Inverte para branco sobre fundo escuro */
            />
          </div>

          {/* Info perene: próxima edição + acervo */}
          <div className="text-center sm:text-right text-dhe-bg">
            <p className="text-xs font-bold mb-1">
              {nextEditionBadge()} · {nextEditionStatusLabel()}
            </p>
            <p className="text-xs text-white/80 mb-2">Organização: {ORGANIZER}</p>
            <nav aria-label="Acervo de edições">
              <ul className="flex flex-wrap justify-center sm:justify-end gap-x-4 text-xs">
                <li>
                  <Link to="/edicoes" className="inline-flex items-center min-h-11 underline-offset-4 hover:underline">
                    Todas as edições
                  </Link>
                </li>
                {EDITIONS.map((edition) => (
                  <li key={edition.slug}>
                    <Link to={edition.path} className="inline-flex items-center min-h-11 underline-offset-4 hover:underline">
                      {edition.ordinal} ({edition.year})
                    </Link>
                  </li>
                ))}
                <li>
                  <a href={NEXT_EDITION.interestUrl} target="_blank" rel="noopener noreferrer" className="inline-flex items-center min-h-11 underline-offset-4 hover:underline">
                    Receber novidades<span className="sr-only"> (abre em nova aba)</span>
                  </a>
                </li>
              </ul>
            </nav>
          </div>
        </div>

        <div
          className="mt-8 pt-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs border-t"
          style={{ borderColor: "rgba(250, 249, 246, 0.15)", color: "rgba(250, 249, 246, 0.78)" }}
        >
          <p>© {year} Pacto Global — Rede Brasil. Todos os direitos reservados.</p>
          <div className="flex gap-3" aria-hidden="true">
            <span className="w-2.5 h-2.5 rounded-full bg-[var(--color-dhe-magenta)]" />
            <span className="w-2.5 h-2.5 rounded-full bg-[var(--color-dhe-maroon)]" />
            <span className="w-2.5 h-2.5 rounded-full bg-[var(--color-dhe-green)]" />
            <span className="w-2.5 h-2.5 rounded-full bg-[var(--color-dhe-coral)]" />
          </div>
          <div className="flex flex-wrap items-center gap-4">
            <button
              type="button"
              onClick={() => {
                const win = window as unknown as Record<string, unknown>;
                try {
                  if (win.GoAdopt && typeof (win.GoAdopt as Record<string, unknown>).open === "function") {
                    ((win.GoAdopt as Record<string, unknown>).open as () => void)();
                    return;
                  }
                  if (win.Adopt && typeof (win.Adopt as Record<string, unknown>).open === "function") {
                    ((win.Adopt as Record<string, unknown>).open as () => void)();
                    return;
                  }
                } catch {
                  // Fallback
                }
                const btn = document.querySelector('#adopt-website-id, .adopt-injector-container, [id*="goadopt"]') as HTMLElement;
                if (btn) btn.click();
              }}
              className="inline-flex min-h-10 items-center transition-colors hover:text-white underline cursor-pointer"
            >
              Política de Privacidade &amp; Cookies
            </button>
            <a
              href="https://www.pactoglobal.org.br"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-10 items-center transition-colors hover:text-white"
            >
              pactoglobal.org.br
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
