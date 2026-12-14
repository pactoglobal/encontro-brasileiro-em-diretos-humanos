import { useCallback, useEffect, useRef, useState } from "react";
import { Menu, X, ArrowUpRight } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { Link, matchRoute, usePath } from "../router";
import { LATEST_EDITION, nextEditionCta } from "../data/editions";
import { HAS_GALLERY } from "../data/gallery";
import { HAS_SOCIAL } from "../data/social";

interface NavItem {
  label: string;
  /** Destino (rota + âncora). */
  to: string;
  /** Seções que acendem este item quando estão no topo da tela. */
  sections: string[];
}

// Ordem = estrutura canônica da home (ler da esquerda para a direita = rolar a página).
const HOME_ITEMS: NavItem[] = [
  { label: "O Encontro", to: "/#sobre", sections: ["sobre", "o-que-entrega"] },
  { label: "1ª edição", to: "/#primeira-edicao", sections: ["primeira-edicao", "quem-passou"] },
  { label: "Edições", to: "/edicoes", sections: [] },
  { label: "Contexto", to: "/#contexto", sections: ["contexto"] },
  { label: "Pacto Global", to: "/#pacto-global", sections: ["pacto-global", "realizacao"] },
  ...(HAS_GALLERY ? [{ label: "Galeria", to: "/#galeria", sections: ["galeria"] }] : []),
  ...(HAS_SOCIAL ? [{ label: "Redes", to: "/#redes", sections: ["redes"] }] : []),
  { label: "FAQ", to: "/#faq", sections: ["faq"] },
  { label: "Seja parceiro", to: "/#seja-parceiro", sections: ["seja-parceiro"] },
];

const EDITION_ITEMS: NavItem[] = [
  { label: "Edições", to: "/edicoes", sections: [] },
  { label: "Galeria", to: `${LATEST_EDITION.path}#galeria`, sections: ["galeria"] },
  { label: "Palestrantes", to: `${LATEST_EDITION.path}#atracoes`, sections: ["atracoes"] },
  { label: "Empreendedores", to: `${LATEST_EDITION.path}#empreendedores`, sections: ["empreendedores"] },
  { label: "Diálogos", to: `${LATEST_EDITION.path}#dialogos`, sections: ["dialogos"] },
  { label: "Local", to: `${LATEST_EDITION.path}#local`, sections: ["local"] },
  { label: "Parceiros", to: `${LATEST_EDITION.path}#organizadores`, sections: ["organizadores"] },
];

const ACTIVE_OFFSET = 140;
const SCROLLED_AT = 60;

function useActiveSection(items: NavItem[]): string | null {
  const [active, setActive] = useState<string | null>(null);

  useEffect(() => {
    let frame = 0;
    const measure = () => {
      frame = 0;
      for (const item of [...items].reverse()) {
        const hit = item.sections.some((id) => {
          const el = document.getElementById(id);
          return el ? el.getBoundingClientRect().top <= ACTIVE_OFFSET : false;
        });
        if (hit) {
          setActive(item.to);
          return;
        }
      }
      setActive(null);
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(measure);
    };
    measure();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      if (frame) cancelAnimationFrame(frame);
    };
  }, [items]);

  return active;
}

export function Navbar() {
  const route = matchRoute(usePath()) ?? "/";
  const isEdition = route === LATEST_EDITION.path;
  const items = isEdition ? EDITION_ITEMS : HOME_ITEMS;
  const cta = nextEditionCta();

  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const active = useActiveSection(items);
  const menuButtonRef = useRef<HTMLButtonElement>(null);
  const firstLinkRef = useRef<HTMLAnchorElement>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > SCROLLED_AT);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Fecha o menu ao trocar de rota.
  useEffect(() => setMenuOpen(false), [route]);

  const closeMenu = useCallback((restoreFocus = false) => {
    setMenuOpen(false);
    if (restoreFocus) menuButtonRef.current?.focus();
  }, []);

  // Menu mobile: Esc fecha, foco vai para o 1º link, rolagem do fundo travada.
  useEffect(() => {
    if (!menuOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") closeMenu(true);
    };
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    firstLinkRef.current?.focus();
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [menuOpen, closeMenu]);

  const linkColor = (isActive: boolean) =>
    isActive ? (scrolled ? "#B0105C" : "#FFFFFF") : scrolled ? "rgba(28,35,41,0.78)" : "rgba(255,255,255,0.82)";

  return (
    <>
      <a href="#conteudo" className="dhe-skip-link">Pular para o conteúdo</a>
      <motion.header
        className="fixed top-0 inset-x-0 z-50 pointer-events-none"
        animate={{ paddingTop: scrolled ? "12px" : "24px" }}
        transition={{ type: "spring", stiffness: 180, damping: 24 }}
      >
        <nav className={`dhe-container ${scrolled ? "" : "dhe-on-dark"}`} aria-label="Navegação principal">
          <motion.div
            className="pointer-events-auto flex items-center justify-between gap-4 mx-auto"
            animate={{
              maxWidth: scrolled ? "1120px" : "1240px",
              padding: scrolled ? "8px 16px" : "12px 24px",
              borderRadius: scrolled ? "24px" : "9999px",
              backgroundColor: scrolled ? "rgba(241, 239, 234, 0.95)" : "rgba(255, 255, 255, 0.05)",
              borderColor: scrolled ? "rgba(216, 212, 199, 0.8)" : "rgba(255, 255, 255, 0.1)",
              boxShadow: scrolled ? "0 10px 40px rgba(12, 37, 64, 0.06)" : "0 8px 32px rgba(0, 0, 0, 0.08)",
            }}
            transition={{ type: "spring", stiffness: 180, damping: 24 }}
            style={{
              backdropFilter: "blur(24px) saturate(1.4)",
              WebkitBackdropFilter: "blur(24px) saturate(1.4)",
              borderWidth: "1px",
              borderStyle: "solid",
            }}
          >
            {/* Logo + contexto da edição */}
            <div className="flex items-center gap-3 min-w-0">
              <Link to="/" className="shrink-0 flex items-center min-h-11" aria-label="Encontro Brasileiro de Direitos Humanos e Empresas — início">
                <img
                  src="/identity/logo-evento.png"
                  alt=""
                  width={625}
                  height={429}
                  className="w-auto object-contain transition-all duration-300"
                  style={{ height: scrolled ? "30px" : "33px", filter: scrolled ? "none" : "brightness(0) invert(1)" }}
                />
              </Link>
              {isEdition && (
                <Link
                  to="/edicoes"
                  className="hidden sm:inline-flex items-center min-h-9 px-3 whitespace-nowrap rounded-full text-[10px] font-extrabold uppercase tracking-[0.12em] border transition-colors"
                  style={{
                    color: scrolled ? "#0C2540" : "#FFFFFF",
                    borderColor: scrolled ? "rgba(12,37,64,0.2)" : "rgba(255,255,255,0.3)",
                  }}
                >
                  {LATEST_EDITION.ordinal} · {LATEST_EDITION.year}
                </Link>
              )}
            </div>

            {/* Links (desktop) */}
            <ul className="hidden xl:flex items-center gap-0.5">
              {items.map((item) => {
                const isActive = route === item.to || active === item.to;
                return (
                  <li key={item.to} className="relative">
                    <Link
                      to={item.to}
                      aria-current={isActive ? "location" : undefined}
                      className="relative inline-flex items-center min-h-11 px-2 2xl:px-2.5 whitespace-nowrap rounded-full text-[10px] font-sans font-extrabold uppercase tracking-[0.12em] transition-colors duration-300 hover:opacity-100"
                      style={{ color: linkColor(isActive) }}
                    >
                      {item.label}
                      {isActive && (
                        <motion.span
                          layoutId="activeUnderline"
                          className="absolute bottom-1.5 left-3 right-3 h-0.5 rounded-full"
                          style={{ backgroundColor: scrolled ? "#E8187A" : "#FFFFFF" }}
                          transition={{ type: "spring", stiffness: 300, damping: 25 }}
                        />
                      )}
                    </Link>
                  </li>
                );
              })}
            </ul>

            <div className="flex items-center gap-2 shrink-0">
              {/* CTA da fase */}
              <a
                href={cta.href}
                target="_blank"
                rel="noopener noreferrer"
                className="hidden min-[380px]:inline-flex items-center justify-center gap-1.5 min-h-11 px-4 sm:px-5 whitespace-nowrap text-[10px] font-sans font-extrabold uppercase tracking-[0.1em] rounded-full transition-all duration-300 hover:shadow-lg"
                style={{
                  background: scrolled ? "#C8115F" : "#FFFFFF",
                  color: scrolled ? "#FFFFFF" : "#0C2540",
                  boxShadow: scrolled ? "0 4px 14px rgba(232,24,122,0.25)" : "0 4px 14px rgba(255,255,255,0.15)",
                }}
              >
                {cta.label}
                <ArrowUpRight className="w-3.5 h-3.5 hidden sm:block" aria-hidden="true" />
                <span className="sr-only">(abre em nova aba)</span>
              </a>

              {/* Hambúrguer (abaixo de xl) */}
              <button
                ref={menuButtonRef}
                type="button"
                className="xl:hidden flex items-center justify-center w-11 h-11 rounded-full cursor-pointer transition-colors duration-300"
                style={{
                  background: scrolled ? "rgba(12,37,64,0.06)" : "rgba(255,255,255,0.12)",
                  color: scrolled ? "#0C2540" : "#FFFFFF",
                }}
                onClick={() => setMenuOpen((v) => !v)}
                aria-expanded={menuOpen}
                aria-controls="menu-mobile"
                aria-label={menuOpen ? "Fechar menu" : "Abrir menu"}
              >
                {menuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
              </button>
            </div>
          </motion.div>
        </nav>
      </motion.header>

      {/* Menu mobile em tela cheia */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            key="mobile-menu"
            id="menu-mobile"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            className="dhe-on-dark fixed inset-0 z-40 xl:hidden"
          >
            <div className="absolute inset-0 bg-[#0C2540]/92 backdrop-blur-2xl" onClick={() => closeMenu()} aria-hidden="true" />
            <nav aria-label="Menu" className="relative z-10 flex flex-col items-center justify-start h-full px-5 overflow-y-auto pt-24 pb-10">
              {isEdition && (
                <p className="text-[11px] font-black uppercase tracking-[0.2em] text-dhe-magenta-light mb-4">
                  {LATEST_EDITION.ordinal} · {LATEST_EDITION.year}
                </p>
              )}
              <ul className="flex flex-col items-center gap-1 mb-8 w-full max-w-xs">
                {items.map((item, i) => (
                  <li key={item.to} className="w-full text-center">
                    <Link
                      ref={i === 0 ? firstLinkRef : undefined}
                      to={item.to}
                      onClick={() => closeMenu()}
                      className="block w-full py-2.5 text-base font-display font-black uppercase tracking-widest transition-colors"
                      style={{ color: active === item.to ? "#FF6FB5" : "rgba(255, 255, 255, 0.85)" }}
                    >
                      {item.label}
                    </Link>
                  </li>
                ))}
                {isEdition && (
                  <li className="w-full text-center">
                    <Link to="/" onClick={() => closeMenu()} className="block w-full py-3.5 text-sm font-bold uppercase tracking-widest text-white/75">
                      Voltar ao início
                    </Link>
                  </li>
                )}
              </ul>
              <a
                href={cta.href}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => closeMenu()}
                className="dhe-btn-primary px-12 py-4 shadow-lg text-center"
              >
                {cta.label}
              </a>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
