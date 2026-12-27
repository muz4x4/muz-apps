import { NOTICE, type App } from './apps.ts';
import { el, licenceLink, statusLabel } from './dom.ts';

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
        el('p', { className: 'notice' }, app.status === 'Beta' && 'This is a beta, still being tested. ', NOTICE),
        el('a', { className: 'open', href: url }, 'Open the app'),
        copy,
        el('p', { className: 'quiet url' }, url),
        el('h2', {}, 'Why you’ll like it'),
        bullets(app.benefits),
        el('details', {}, el('summary', {}, 'Features'), bullets(app.features)),
        el('details', {}, el('summary', {}, 'Good to know'), el('p', {}, app.goodToKnow)),
        app.mit && el('p', { className: 'quiet url' }, 'Free and open source under the ', licenceLink(app.path.split('/')[0]!), '.'),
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
