// GitHub Pages lets browsers reuse old files for ten minutes. This asks for the newest copy of each file every time.
// It hands a file over only once all of it has arrived, so a picture is never left half drawn. If a download breaks or
// stalls, it starts again. The browser's saved copy is the last resort, for when there is no connection.
addEventListener('install', () => skipWaiting());

addEventListener('fetch', (event) => {
  const { request } = event;
  if (request.method !== 'GET') return;
  const whole = async (cache, signal) => {
    const response = await fetch(request, { cache, signal });
    await response.clone().arrayBuffer();
    return response;
  };
  event.respondWith(
    whole('no-cache', AbortSignal.timeout(30_000))
      .catch(() => whole('no-store', AbortSignal.timeout(30_000)))
      .catch(() => whole('force-cache')),
  );
});
