/* oxlint-disable react/only-export-components -- o roteador é um módulo único
   por decisão de arquitetura (hook + navigate + <Link>); fast refresh deste
   arquivo não é relevante. */
/**
 * Roteamento mínimo, sem dependência (History API).
 *
 * - `usePath()`   devolve o pathname normalizado e re-renderiza a cada navegação.
 * - `navigate()`  troca de rota (pushState) e rola até a âncora ou ao topo.
 * - `<Link>`      <a> real (SEO, abrir em nova aba) que intercepta o clique.
 *
 * Âncoras usam o formato "#secao". O formato antigo "#/secao" continua aceito.
 */
import { useSyncExternalStore, type AnchorHTMLAttributes, type MouseEvent, type Ref } from "react";

const LOCATION_EVENT = "dhe:locationchange";
const HEADER_OFFSET = 96;
const SCROLL_POLL_MS = 100;
const SCROLL_POLL_ATTEMPTS = 30;

import { EDITIONS } from "./data/editions";

export const ROUTES = ["/", "/edicoes"] as const;
export type RoutePath = string;

/** Remove barra final e normaliza caixa: "/2026/" → "/2026". */
export function normalizePath(pathname: string): string {
  const trimmed = pathname.replace(/\/+$/, "").toLowerCase();
  return trimmed === "" ? "/" : trimmed;
}

/** Rota conhecida (fixa ou de uma edição em EDITIONS) ou null — a UI trata null como home. */
export function matchRoute(pathname: string): RoutePath | null {
  const path = normalizePath(pathname);
  if ((ROUTES as readonly string[]).includes(path)) return path;
  return EDITIONS.some((edition) => edition.path === path) ? path : null;
}

/** "#/programacao" ou "#programacao" → "programacao". */
export function hashToId(hash: string): string {
  return decodeURIComponent(hash.replace(/^#\/?/, ""));
}

function subscribe(callback: () => void): () => void {
  window.addEventListener("popstate", callback);
  window.addEventListener(LOCATION_EVENT, callback);
  return () => {
    window.removeEventListener("popstate", callback);
    window.removeEventListener(LOCATION_EVENT, callback);
  };
}

function getPathSnapshot(): string {
  return normalizePath(window.location.pathname);
}

export function usePath(): string {
  return useSyncExternalStore(subscribe, getPathSnapshot, () => "/");
}

// ─── Rolagem ────────────────────────────────────────────────────────────────

let pendingScroll: ReturnType<typeof setInterval> | null = null;
let settleTimer: ReturnType<typeof setInterval> | null = null;

const SETTLE_TICK_MS = 150;
const SETTLE_MAX_TICKS = 20;
const SETTLE_TOLERANCE_PX = 8;

function cancelPendingScroll(): void {
  if (pendingScroll) clearInterval(pendingScroll);
  if (settleTimer) clearInterval(settleTimer);
  pendingScroll = null;
  settleTimer = null;
  USER_SCROLL_EVENTS.forEach((type) => window.removeEventListener(type, onUserScroll));
}

function targetTop(el: HTMLElement): number {
  return el.getBoundingClientRect().top + window.scrollY - HEADER_OFFSET;
}

/**
 * Seções que só renderizam ao entrar na tela mudam a altura da página durante
 * a rolagem. Quando a rolagem para, corrige a posição se a âncora "andou".
 */
const USER_SCROLL_EVENTS = ["wheel", "touchstart", "keydown"] as const;

function onUserScroll(): void {
  cancelPendingScroll();
}

function settleOn(el: HTMLElement): void {
  // Se a pessoa assumir a rolagem, a correção automática para.
  USER_SCROLL_EVENTS.forEach((type) => window.addEventListener(type, onUserScroll, { once: true, passive: true }));
  let lastY = -1;
  let ticks = 0;
  settleTimer = setInterval(() => {
    const y = window.scrollY;
    const stopped = Math.abs(y - lastY) < 1;
    lastY = y;
    if (++ticks >= SETTLE_MAX_TICKS) return cancelPendingScroll();
    if (!stopped) return;
    const delta = el.getBoundingClientRect().top - HEADER_OFFSET;
    if (Math.abs(delta) > SETTLE_TOLERANCE_PX) window.scrollTo({ top: targetTop(el), behavior: "instant" });
    else cancelPendingScroll();
  }, SETTLE_TICK_MS);
}

function scrollToElement(id: string, behavior: ScrollBehavior): boolean {
  const el = document.getElementById(id);
  if (!el) return false;
  window.scrollTo({ top: targetTop(el), behavior });
  settleOn(el);
  return true;
}

const PAINT_FALLBACK_MS = 50;

/** Executa após o React pintar a nova rota (duplo rAF, com fallback por timer). */
function afterPaint(fn: () => void): void {
  let done = false;
  const run = () => {
    if (done) return;
    done = true;
    fn();
  };
  requestAnimationFrame(() => requestAnimationFrame(run));
  setTimeout(run, PAINT_FALLBACK_MS);
}

/**
 * Rola até a âncora (se houver) ou ao topo. Espera o React pintar a nova rota
 * e, se a seção ainda não existir, tenta por até ~3s.
 * "instant" (e não "auto") porque o CSS usa scroll-behavior: smooth.
 */
export function scrollToHash(hash: string, behavior: ScrollBehavior = "instant"): void {
  cancelPendingScroll();
  const id = hashToId(hash);
  afterPaint(() => {
    if (!id) {
      window.scrollTo({ top: 0, behavior: "instant" });
      return;
    }
    if (scrollToElement(id, behavior)) return;
    let attempts = 0;
    pendingScroll = setInterval(() => {
      if (++attempts >= SCROLL_POLL_ATTEMPTS) return cancelPendingScroll();
      const el = document.getElementById(id);
      if (!el) return;
      if (pendingScroll) clearInterval(pendingScroll);
      pendingScroll = null;
      scrollToElement(id, behavior);
    }, SCROLL_POLL_MS);
  });
}

// ─── Navegação ──────────────────────────────────────────────────────────────

interface NavigateOptions {
  replace?: boolean;
}

export function navigate(to: string, { replace = false }: NavigateOptions = {}): void {
  const url = new URL(to, window.location.origin);
  const nextPath = normalizePath(url.pathname);
  const samePath = nextPath === getPathSnapshot();
  const target = `${nextPath}${url.search}${url.hash}`;

  if (replace) history.replaceState(null, "", target);
  else history.pushState(null, "", target);

  if (!samePath) window.dispatchEvent(new Event(LOCATION_EVENT));
  scrollToHash(url.hash, samePath ? "smooth" : "instant");
}

/** Liga a restauração manual e o scroll no voltar/avançar do navegador. */
export function installHistoryScroll(): () => void {
  if ("scrollRestoration" in history) history.scrollRestoration = "manual";
  const onPop = () => scrollToHash(window.location.hash);
  window.addEventListener("popstate", onPop);
  return () => window.removeEventListener("popstate", onPop);
}

// ─── <Link> ─────────────────────────────────────────────────────────────────

type LinkProps = Omit<AnchorHTMLAttributes<HTMLAnchorElement>, "href"> & {
  to: string;
  ref?: Ref<HTMLAnchorElement>;
};

function isModifiedClick(event: MouseEvent<HTMLAnchorElement>): boolean {
  return event.metaKey || event.ctrlKey || event.shiftKey || event.altKey || event.button !== 0;
}

export function Link({ to, onClick, target, children, ...rest }: LinkProps) {
  const handleClick = (event: MouseEvent<HTMLAnchorElement>) => {
    onClick?.(event);
    if (event.defaultPrevented || isModifiedClick(event) || (target && target !== "_self")) return;
    event.preventDefault();
    navigate(to);
  };

  return (
    <a href={to} target={target} onClick={handleClick} {...rest}>
      {children}
    </a>
  );
}
