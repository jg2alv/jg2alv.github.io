import { applyTranslations } from './i18n';
import { withBase } from '../utils/paths';

interface ListContext {
  version: 1;
  url: string;
  projectId: string;
  scrollY: number;
  cardTop: number;
  filtersOpen: boolean;
  keyboard: boolean;
  pending: boolean;
}

const storagePrefix = 'portfolio.project-list.';
const validKey = (value: unknown): value is string => typeof value === 'string' && /^[a-zA-Z0-9-]{1,80}$/.test(value);

function listURL(value: string) {
  try {
    const url = new URL(value, window.location.origin);
    return url.origin === window.location.origin && url.pathname === withBase('/projects/') ? url : null;
  } catch {
    return null;
  }
}

function readContext(key: string): ListContext | null {
  try {
    const context = JSON.parse(sessionStorage.getItem(storagePrefix + key) ?? 'null');
    return context?.version === 1 && typeof context.url === 'string' && listURL(context.url)
      && validKey(context.projectId) && Number.isFinite(context.scrollY) && context.scrollY >= 0
      && Number.isFinite(context.cardTop) && typeof context.filtersOpen === 'boolean'
      && typeof context.keyboard === 'boolean' && typeof context.pending === 'boolean' ? context : null;
  } catch {
    return null;
  }
}

function writeContext(key: string, context: ListContext) {
  try { sessionStorage.setItem(storagePrefix + key, JSON.stringify(context)); } catch { /* Navigation works without storage. */ }
}

export function initProjectListContext(root: HTMLElement, cards: HTMLElement[]) {
  const pageURL = new URL(window.location.href);
  const resume = pageURL.searchParams.get('resume');
  pageURL.searchParams.delete('resume');
  const state = typeof history.state === 'object' && history.state ? history.state : {};
  const key = validKey(resume) ? resume : validKey(state.portfolioProjectList) ? state.portfolioProjectList
    : window.crypto?.randomUUID?.() ?? `${Date.now()}-${Math.random().toString(36).slice(2)}`;
  history.replaceState({ ...state, portfolioProjectList: key }, '', pageURL.href);
  const panel = root.querySelector<HTMLDetailsElement>('.filter-panel');
  const links = cards.flatMap((card) => {
    const link = card.querySelector<HTMLAnchorElement>('.project-card__link');
    return link ? [{ card, link, destination: new URL(link.href) }] : [];
  });
  const currentURL = () => `${location.pathname}${location.search}${location.hash}`;

  links.forEach(({ card, link, destination }) => {
    const save = (keyboard: boolean) => {
      if (!card.dataset.projectId) return;
      const url = new URL(destination.href);
      url.searchParams.set('returnTo', currentURL());
      url.searchParams.set('context', key);
      link.href = url.href;
      writeContext(key, {
        version: 1, url: currentURL(), projectId: card.dataset.projectId,
        scrollY: window.scrollY, cardTop: card.getBoundingClientRect().top,
        filtersOpen: panel?.open ?? false, keyboard, pending: true,
      });
    };
    link.addEventListener('pointerdown', () => save(false));
    link.addEventListener('click', (event) => save(event.detail === 0));
    link.addEventListener('auxclick', () => save(false));
  });

  return {
    updateLinks() {
      links.forEach(({ link, destination }) => {
        link.href = destination.href;
      });
    },
    restore() {
      const restorePosition = (persisted = false) => {
        const context = readContext(key);
        const navigation = performance.getEntriesByType('navigation')[0] as PerformanceNavigationTiming | undefined;
        if (!context?.pending || context.url !== currentURL() || (!resume && !persisted && navigation?.type !== 'back_forward')) return;
        writeContext(key, { ...context, pending: false });
        if (persisted) return; // The browser has already restored its cached document.
        if (panel) panel.open = context.filtersOpen;
        void (document.fonts?.ready ?? Promise.resolve()).then(() => {
          requestAnimationFrame(() => requestAnimationFrame(() => {
            if (context.url !== currentURL()) return;
            const match = links.find(({ card }) => card.dataset.projectId === context.projectId && !card.hidden);
            const top = match ? window.scrollY + match.card.getBoundingClientRect().top - context.cardTop : context.scrollY;
            window.scrollTo({ top: Math.max(0, top), behavior: 'instant' });
            if (context.keyboard) match?.link.focus({ preventScroll: true });
          }));
        });
      };
      window.addEventListener('pageshow', (event) => restorePosition(event.persisted));
      if (document.readyState === 'complete') restorePosition();
    },
  };
}

export function initProjectReturn() {
  const root = document.querySelector<HTMLElement>('[data-project-detail]');
  if (!root || root.dataset.returnReady === 'true') return;
  root.dataset.returnReady = 'true';
  const params = new URLSearchParams(location.search);
  const target = listURL(params.get('returnTo') ?? '');
  if (!target) return;
  target.searchParams.delete('resume');
  const key = params.get('context');
  const context = validKey(key) ? readContext(key) : null;
  if (context && context.projectId === root.dataset.projectId && context.url === `${target.pathname}${target.search}${target.hash}`) {
    target.searchParams.set('resume', key!);
  }
  root.querySelectorAll<HTMLAnchorElement>('[data-project-return]').forEach((link) => {
    link.href = target.href;
    const label = link.querySelector<HTMLElement>('[data-project-return-label]');
    if (label) {
      label.dataset.i18nEn = 'Back to results';
      label.dataset.i18nPt = 'Voltar aos resultados';
      label.dataset.i18nEs = 'Volver a los resultados';
      applyTranslations(link);
    }
  });
}
