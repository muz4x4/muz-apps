import type { App } from './apps.ts';
import { el, statusLabel } from './dom.ts';
import { notice } from './notice.ts';

export function detailPage(app: App): HTMLElement[] {
  const url = `https://muz4x4.github.io/${app.path}`;
  const copy = el('button', { type: 'button', className: 'copy' }, 'Copy link to share');
  copy.addEventListener('click', async () => {
    try {
      await navigator.clipboard.writeText(url);
      copy.textContent = 'Link copied';
    } catch {
      copy.textContent = 'Couldn’t copy. Hold the link below to copy it.';
    }
  });

  return [
    el('a', { className: 'back', href: '#' }, 'Back to all apps'),
    el(
      'article',
      {},
      el(
        'div',
        { className: 'words' },
        el('h1', {}, app.name),
        el('p', { className: 'quiet' }, app.category, statusLabel(app.status)),
        el('p', {}, app.about),
        app.warning !== undefined && el('p', { className: 'notice' }, el('strong', {}, 'Ask first. '), app.warning),
        notice(app.status === 'Beta'),
        el('a', { className: 'open', href: url }, 'Open the app'),
        copy,
        el('p', { className: 'quiet url' }, url),
        el('h2', {}, 'Why you’ll like it'),
        bullets(app.benefits),
        el('details', {}, el('summary', {}, 'Features'), bullets(app.features)),
        el('details', {}, el('summary', {}, 'Good to know'), el('p', {}, app.goodToKnow)),
      ),
      el(
        'div',
        { className: 'shots' },
        ...app.shots.map(({ file, text }) =>
          el('figure', {}, el('img', { src: `shots/${file}`, alt: '' }), el('figcaption', {}, text)),
        ),
      ),
    ),
  ];
}

const bullets = (items: string[]) => el('ul', {}, ...items.map((item) => el('li', {}, item)));
