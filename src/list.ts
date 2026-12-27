import { APPS, CATEGORIES, NOTICE, type App, type Category } from './apps.ts';
import { el, statusLabel } from './dom.ts';
import { search } from './search.ts';

// Kept while an app is open, so that going back returns to the same list
let query = '';
let picked: Category | 'All' = 'All';

export function listPage(): HTMLElement[] {
  const tiles = el('nav', { className: 'tiles', ariaLabel: 'Categories' });
  const results = el('div', { className: 'results' });
  const box = el('input', { id: 'find', type: 'search', placeholder: 'Try music, budget or game', value: query });
  box.addEventListener('input', () => {
    query = box.value;
    show();
  });

  function show() {
    const found = search(APPS, query);
    const inCategory = (name: typeof picked) => found.filter((app) => name === 'All' || app.category === name);
    tiles.replaceChildren(
      ...(['All', ...CATEGORIES] as const).map((name) => {
        const pick = () => {
          picked = name;
          show();
          tiles.querySelector<HTMLElement>('[aria-pressed=true]')?.focus();
        };
        return el(
          'button',
          { type: 'button', ariaPressed: String(name === picked), onclick: pick },
          name,
          el('span', {}, String(inCategory(name).length)),
        );
      }),
    );
    const groups = CATEGORIES.map((name) => [name, inCategory(picked).filter((app) => app.category === name)] as const);
    const sections = groups
      .filter(([, apps]) => apps.length)
      .map(([name, apps]) => el('section', {}, el('h2', {}, name), el('div', { className: 'cards' }, ...apps.map(card))));
    results.replaceChildren(...(sections.length ? sections : [el('p', {}, 'No app matches that. Try another word, or choose All.')]));
  }
  show();

  return [
    el(
      'header',
      {},
      el(
        'div',
        {},
        el('h1', {}, 'Muz Apps'),
        el('p', {}, 'Free apps that run in your browser. No account, no ads, nothing to download.'),
      ),
      el('div', { className: 'search' }, el('label', { htmlFor: 'find' }, 'Search apps'), box),
    ),
    el('p', { className: 'notice' }, NOTICE),
    tiles,
    results,
    el(
      'footer',
      {},
      'What you enter stays on your own device unless you choose to back it up elsewhere. Screenshots show made-up data. Beta apps are pre-release: they are still being tested and may change or lose data. This page is under the ',
      el('a', { href: 'https://github.com/muz4x4/muz-apps/blob/main/LICENSE' }, 'MIT licence'),
      '.',
    ),
  ];
}

const card = (app: App) =>
  el(
    'a',
    { className: 'card', href: `#${app.id}` },
    el('img', { src: `shots/${app.shots[0].file}`, alt: '', loading: 'lazy' }),
    el('h3', {}, app.name, statusLabel(app.status)),
    el('p', {}, app.line),
  );
