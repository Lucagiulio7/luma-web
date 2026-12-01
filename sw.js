
const CACHE = 'luma-web-323b5e7ab7716307';
const ASSETS = ["./.nojekyll","./_expo/static/js/web/App-033b415bdf029fc78d6b58c7410ce822.js","./_expo/static/js/web/index-42b604f581e041ffaf54a589e47a80c6.js","./apple-touch-icon.png","./assets/assets/editorial-catalog.0d2f152c6bf2ae7f4cd645e58267ab57.luma","./assets/node_modules/@expo-google-fonts/nunito/400Regular/Nunito_400Regular.f04f0e9ff969fd52a75deade3a9761cd.ttf","./assets/node_modules/@expo-google-fonts/nunito/600SemiBold/Nunito_600SemiBold.b1364260246b29fd9393a1a071f3af61.ttf","./assets/node_modules/@expo-google-fonts/nunito/700Bold/Nunito_700Bold.c133c0b8cd169e7798d0cd239477cf32.ttf","./assets/node_modules/@expo-google-fonts/nunito/800ExtraBold/Nunito_800ExtraBold.2b1bb82750274fc2d1043bf3891cb531.ttf","./assets/node_modules/@expo-google-fonts/nunito/900Black/Nunito_900Black.3ffae19d12dc67269f5cdd8d7a0aaeaf.ttf","./favicon.ico","./icon-192.png","./icon-512.png","./index.html","./manifest.json","./metadata.json"];
self.addEventListener('install', event => {
  event.waitUntil(caches.open(CACHE).then(cache => cache.addAll(ASSETS)));
});
self.addEventListener('activate', event => {
  event.waitUntil(caches.keys().then(keys => Promise.all(
    keys.filter(key => key.startsWith('luma-web-') && key !== CACHE).map(key => caches.delete(key))
  )));
});
self.addEventListener('fetch', event => {
  if (event.request.method !== 'GET' || new URL(event.request.url).origin !== self.location.origin) return;
  event.respondWith(caches.open(CACHE).then(async cache => {
    if (event.request.mode === 'navigate') {
      return (await cache.match(new URL('./index.html', self.registration.scope))) || fetch(event.request);
    }
    return (await cache.match(event.request)) || fetch(event.request);
  }));
});
