import { useEffect } from "react";
import { MotionConfig } from "framer-motion";
import { Navbar } from "./components/Navbar";
import { Footer } from "./components/Footer";
import { CookieBanner } from "./components/CookieBanner";
import { HomePage } from "./pages/HomePage";
import { EditionsPage } from "./pages/EditionsPage";
import { EditionPage } from "./pages/EditionPage";
import { EDITIONS } from "./data/editions";
import { hashToId, installHistoryScroll, matchRoute, navigate, scrollToHash, usePath } from "./router";

/**
 * Links antigos da landing pré-evento usavam "#/secao" numa página única.
 * Seções que viraram acervo agora moram em /2026; as demais seguem na home.
 */
const LEGACY_HASH_TARGETS: Record<string, string> = {
  palestrantes: "/2026#atracoes",
  empreendedores: "/2026#empreendedores",
  dialogos: "/2026#dialogos",
  local: "/2026#local",
  atracoes: "/2026#atracoes",
  organizadores: "/2026#organizadores",
  sobre: "/#sobre",
  patrocinio: "/#realizacao",
  "seja-parceiro": "/#realizacao",
  contato: "/#faq",
};

function legacyTarget(pathname: string, hash: string): string | null {
  if (pathname !== "/" || !hash) return null;
  return LEGACY_HASH_TARGETS[hashToId(hash)] ?? null;
}

function useInitialRouting(): void {
  useEffect(() => {
    const cleanup = installHistoryScroll();
    const { pathname, hash } = window.location;
    // Rota desconhecida → home (sem conteúdo duplicado em URLs aleatórias).
    const route = matchRoute(pathname) ?? "/";
    const legacy = legacyTarget(route, hash);

    if (legacy) navigate(legacy, { replace: true });
    else if (!matchRoute(pathname)) navigate(`/${hash}`, { replace: true });
    else if (hash) scrollToHash(hash);

    // Link antigo aberto com a página já carregada (troca só de hash).
    const onHashChange = () => {
      const target = legacyTarget(matchRoute(window.location.pathname) ?? "/", window.location.hash);
      if (target) navigate(target, { replace: true });
    };
    window.addEventListener("hashchange", onHashChange);
    return () => {
      cleanup();
      window.removeEventListener("hashchange", onHashChange);
    };
  }, []);
}

function CurrentPage() {
  const route = matchRoute(usePath());
  if (route === "/edicoes") return <EditionsPage />;
  const edition = EDITIONS.find((item) => item.path === route);
  if (edition) return <EditionPage edition={edition} />;
  return <HomePage />;
}

function App() {
  useInitialRouting();

  return (
    // reducedMotion="user": respeita prefers-reduced-motion do sistema em todo
    // motion.* da árvore sem precisar tocar cada componente individualmente.
    <MotionConfig reducedMotion="user">
      <Navbar />
      <main id="conteudo" tabIndex={-1} className="outline-none">
        <CurrentPage />
      </main>
      <Footer />
      <CookieBanner />
    </MotionConfig>
  );
}

export default App;
