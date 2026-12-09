import { currentLanguage } from './i18n';
import { initProjectListContext } from './project-context';

function queryTerms(query: string) {
  return query
    .trim()
    .toLowerCase()
    .split(/\s+/)
    .filter(Boolean)
    .map((term) => term.replace(/^#/, ''));
}

function queryTagValues(query: string) {
  return new Set(
    query
      .trim()
      .toLowerCase()
      .split(/\s+/)
      .filter((term) => term.startsWith('#') && term.length > 1)
      .map((term) => term.slice(1)),
  );
}

export function initProjectSearch() {
  const root = document.querySelector<HTMLElement>('[data-project-search]');
  if (!root || root.dataset.ready === 'true') return;
  root.dataset.ready = 'true';

  const input = root.querySelector<HTMLInputElement>('[data-project-query]');
  const cards = [...document.querySelectorAll<HTMLElement>('[data-project-card]')];
  const buttons = [...root.querySelectorAll<HTMLButtonElement>('[data-filter-value]')];
  const clear = root.querySelector<HTMLButtonElement>('[data-clear-filters]');
  const status = root.querySelector<HTMLElement>('[data-search-status]');
  const count = root.querySelector<HTMLElement>('[data-filter-count]');
  const activeFilters = root.querySelector<HTMLElement>('[data-active-filters]');
  const chips = root.querySelector<HTMLElement>('[data-active-filter-chips]');
  const knownTags = new Set(buttons.map((button) => button.dataset.filterValue));
  const initialQuery = new URLSearchParams(window.location.search).get('q');
  if (input && initialQuery !== null) input.value = initialQuery;
  const listContext = initProjectListContext(root, cards);

  const update = () => {
    const terms = queryTerms(input?.value ?? '');
    const selectedTags = queryTagValues(input?.value ?? '');
    let visible = 0;
    let activeCount = 0;

    buttons.forEach((button) => {
      const selected = selectedTags.has(button.dataset.filterValue ?? '');
      button.setAttribute('aria-pressed', String(selected));
      if (selected) activeCount += 1;
    });

    cards.forEach((card) => {
      const cardTags = new Set([
        card.dataset.origin,
        card.dataset.period,
        ...(card.dataset.discipline ?? '').split(/\s+/),
        ...(card.dataset.technology ?? '').split(/\s+/),
      ]);
      const matchesQuery = terms.every((term) => selectedTags.has(term)
        ? cardTags.has(term)
        : (card.dataset.search ?? '').includes(term));
      card.hidden = !matchesQuery;
      if (matchesQuery) visible += 1;
    });

    document.querySelector<HTMLElement>('[data-no-results]')?.toggleAttribute('hidden', visible !== 0);
    if (status) {
      const showingAll = visible === cards.length && activeCount === 0 && terms.length === 0;
      const language = currentLanguage();
      status.textContent = language === 'pt'
        ? showingAll ? `Exibindo todos os ${cards.length} projetos.` : `Exibindo ${visible} de ${cards.length} projetos.`
        : language === 'es'
          ? showingAll ? `Mostrando los ${cards.length} proyectos.` : `Mostrando ${visible} de ${cards.length} proyectos.`
          : showingAll ? `Showing all ${cards.length} projects.` : `Showing ${visible} of ${cards.length} projects.`;
    }
    if (clear) clear.disabled = activeCount === 0 && terms.length === 0;
    if (count) {
      count.textContent = String(activeCount);
      count.hidden = activeCount === 0;
    }
    if (activeFilters) activeFilters.hidden = terms.length === 0;
    if (chips) {
      const focusedTag = document.activeElement instanceof HTMLElement && chips.contains(document.activeElement)
        ? document.activeElement.dataset.removeTag : undefined;
      chips.replaceChildren();
      selectedTags.forEach((tag) => {
        if (!knownTags.has(tag)) return;
        const chip = document.createElement('button');
        chip.type = 'button';
        chip.className = 'filter-chip active-filter-chip';
        chip.dataset.removeTag = tag;
        chip.textContent = `#${tag} `;
        const label = currentLanguage() === 'pt' ? 'Remover filtro' : currentLanguage() === 'es' ? 'Quitar filtro' : 'Remove filter';
        chip.setAttribute('aria-label', `${label} #${tag}`);
        const close = document.createElement('span');
        close.setAttribute('aria-hidden', 'true');
        close.textContent = '×';
        chip.append(close);
        chip.addEventListener('click', () => {
          if (!input) return;
          input.value = input.value.split(/\s+/).filter((token) => token.toLowerCase() !== `#${tag}`).join(' ');
          update();
          input.focus();
        });
        chips.append(chip);
        if (tag === focusedTag) chip.focus({ preventScroll: true });
      });
    }
    const url = new URL(window.location.href);
    const query = input?.value.trim() ?? '';
    if (query) url.searchParams.set('q', query);
    else url.searchParams.delete('q');
    if (url.href !== window.location.href) window.history.replaceState(window.history.state, '', url.href);
    listContext.updateLinks();
  };

  input?.addEventListener('input', update);
  document.addEventListener('portfolio:language-change', update);
  buttons.forEach((button) => {
    button.addEventListener('click', () => {
      const value = button.dataset.filterValue;
      if (!input || !value) return;

      const tag = `#${value}`;
      const tokens = input.value.trim().split(/\s+/).filter(Boolean);
      const alreadySelected = tokens.some((token) => token.toLowerCase() === tag);
      input.value = alreadySelected
        ? tokens.filter((token) => token.toLowerCase() !== tag).join(' ')
        : [...tokens, tag].join(' ');
      update();
      input.focus();
    });
  });

  clear?.addEventListener('click', () => {
    if (input) input.value = '';
    update();
    input?.focus();
  });

  document.addEventListener('keydown', (event) => {
    const target = event.target as HTMLElement | null;
    if (
      event.key === '/' &&
      !event.ctrlKey &&
      !event.altKey &&
      !event.metaKey &&
      input &&
      !target?.matches('input, textarea, [contenteditable="true"]')
    ) {
      event.preventDefault();
      input.focus();
    }
  });

  update();
  listContext.restore();
}
