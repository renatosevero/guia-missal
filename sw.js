// Service worker mínimo: mantém o app atualizado, permite notificações do sistema e abre o app ao tocar nelas.
self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', (e) => e.waitUntil(self.clients.claim()));
// Confere com o servidor se há versão nova de cada arquivo do app; sem internet, usa o que o aparelho guardou.
self.addEventListener('fetch', (e) => {
  const r = e.request;
  if (r.method !== 'GET' || !r.url.startsWith(self.registration.scope)) return;
  e.respondWith(fetch(r.url, { cache: 'no-cache' }).catch(() => fetch(r.url, { cache: 'force-cache' })));
});
self.addEventListener('notificationclick', (e) => {
  e.notification.close();
  const url = (e.notification.data && e.notification.data.url) || './';
  e.waitUntil((async () => {
    const all = await self.clients.matchAll({ type: 'window', includeUncontrolled: true });
    for (const c of all) { if ('focus' in c) { await c.focus(); if ('navigate' in c) c.navigate(url); return; } }
    if (self.clients.openWindow) await self.clients.openWindow(url);
  })());
});
