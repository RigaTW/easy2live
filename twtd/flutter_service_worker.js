// 網頁版試玩已搬到 /twtd/play/。這支用來清掉舊位置（/twtd/）留下的 service worker 與快取，
// 讓 /twtd/ 正常顯示介紹頁。
self.addEventListener('install', function () { self.skipWaiting(); });
self.addEventListener('activate', function (event) {
  event.waitUntil((async function () {
    var keys = await caches.keys();
    await Promise.all(keys.map(function (k) { return caches.delete(k); }));
    await self.registration.unregister();
    var clients = await self.clients.matchAll({ type: 'window' });
    clients.forEach(function (c) { c.navigate(c.url); });
  })());
});
