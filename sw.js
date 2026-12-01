
const CACHE = 'luma-web-e0befaef4694b10a';
const ASSETS = ["./.nojekyll","./_expo/static/js/web/App-e418a183c9247cb223fb88cca343e612.js","./_expo/static/js/web/index-a8f15b3142085b6b82c8070c0b9b1087.js","./apple-touch-icon.png","./assets/assets/editorial-catalog.0d2f152c6bf2ae7f4cd645e58267ab57.luma","./assets/node_modules/@expo-google-fonts/nunito/400Regular/Nunito_400Regular.f04f0e9ff969fd52a75deade3a9761cd.ttf","./assets/node_modules/@expo-google-fonts/nunito/600SemiBold/Nunito_600SemiBold.b1364260246b29fd9393a1a071f3af61.ttf","./assets/node_modules/@expo-google-fonts/nunito/700Bold/Nunito_700Bold.c133c0b8cd169e7798d0cd239477cf32.ttf","./assets/node_modules/@expo-google-fonts/nunito/800ExtraBold/Nunito_800ExtraBold.2b1bb82750274fc2d1043bf3891cb531.ttf","./assets/node_modules/@expo-google-fonts/nunito/900Black/Nunito_900Black.3ffae19d12dc67269f5cdd8d7a0aaeaf.ttf","./audio-pilot/blue-sky.wav","./audio-pilot/boiling-altitude.wav","./audio-pilot/buoyancy-question.wav","./audio-pilot/metal-feels-colder.wav","./audio-pilot/onion-tears.wav","./favicon.ico","./icon-192.png","./icon-512.png","./index.html","./manifest.json","./metadata.json"];
self.addEventListener('install', event => {
  event.waitUntil(caches.open(CACHE).then(cache => cache.addAll(ASSETS)));
});
self.addEventListener('activate', event => {
  event.waitUntil(caches.keys().then(keys => Promise.all(
    keys.filter(key => key.startsWith('luma-web-') && key !== CACHE).map(key => caches.delete(key))
  )));
});
async function cachedResponse(request, response) {
  const range = request.headers.get('range');
  if (!range) return response;
  const blob = await response.blob();
  const match = /^bytes=(\d*)-(\d*)$/.exec(range);
  const suffix = match && match[1] === '';
  const start = suffix ? Math.max(0, blob.size - Number(match[2])) : Number(match?.[1]);
  const end = suffix || match?.[2] === '' ? blob.size - 1 : Math.min(blob.size - 1, Number(match?.[2]));
  if (!match || (!match[1] && !match[2]) || !Number.isSafeInteger(start) || !Number.isSafeInteger(end) || start < 0 || start > end || start >= blob.size) {
    return new Response(null, { status: 416, headers: { 'Content-Range': 'bytes */' + blob.size } });
  }
  const headers = new Headers(response.headers);
  headers.delete('Content-Encoding');
  headers.delete('Transfer-Encoding');
  headers.set('Content-Range', 'bytes ' + start + '-' + end + '/' + blob.size);
  headers.set('Content-Length', String(end - start + 1));
  headers.set('Accept-Ranges', 'bytes');
  return new Response(blob.slice(start, end + 1, blob.type), { status: 206, headers });
}
self.addEventListener('fetch', event => {
  if (event.request.method !== 'GET' || new URL(event.request.url).origin !== self.location.origin) return;
  event.respondWith(caches.open(CACHE).then(async cache => {
    if (event.request.mode === 'navigate') {
      return (await cache.match(new URL('./index.html', self.registration.scope))) || fetch(event.request);
    }
    const cached = await cache.match(event.request);
    return cached ? cachedResponse(event.request, cached) : fetch(event.request);
  }));
});
