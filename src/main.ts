import { APPS } from './apps.ts';
import { detailPage } from './detail.ts';
import { listPage } from './list.ts';

const page = document.querySelector('main')!;
let listShown = true;
let listScroll = 0;

function show() {
  const app = APPS.find(({ id }) => id === location.hash.slice(1));
  listShown = !app;
  page.replaceChildren(...(app ? detailPage(app) : listPage()));
  document.title = app ? `${app.name} · Muz Apps` : 'Muz Apps';
  scrollTo(0, app ? 0 : listScroll);
}

addEventListener('scroll', () => {
  if (listShown) listScroll = scrollY;
});
addEventListener('hashchange', show);
show();

navigator.serviceWorker?.register('sw.js');

// A Home Screen icon or a tab can bring back a page opened days ago, so load it again after ten minutes away
let hiddenAt = Infinity;
document.addEventListener('visibilitychange', () => {
  if (document.hidden) hiddenAt = Date.now();
  else if (navigator.onLine && Date.now() - hiddenAt > 600_000) location.reload();
});
