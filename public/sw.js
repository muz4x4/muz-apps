// GitHub Pages lets browsers reuse old files for ten minutes. This asks for the newest copy of each file every time,
// and uses the browser's saved copy only when there is no connection.
addEventListener('fetch', (event) => {
  const { request } = event;
  if (request.method !== 'GET') return;
  event.respondWith(fetch(request, { cache: 'no-cache' }).catch(() => fetch(request, { cache: 'force-cache' })));
});
