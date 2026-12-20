/* 서울윤 심리검사 알림(웹 푸시) — build_app.py가 만듦 */
self.addEventListener('install', function () { self.skipWaiting(); });
self.addEventListener('activate', function (e) { e.waitUntil(self.clients.claim()); });
self.addEventListener('push', function (e) {
  var d = {};
  try { d = e.data ? e.data.json() : {}; } catch (x) { d = { title: '심리검사', body: e.data ? e.data.text() : '' }; }
  e.waitUntil(self.registration.showNotification(d.title || '심리검사', { body: d.body || '', tag: d.tag || 'yoon', renotify: true,
    icon: 'icon-192.png', badge: 'icon-192.png', data: { url: d.url || './' } }));
});
self.addEventListener('notificationclick', function (e) {
  e.notification.close();
  var url = (e.notification.data && e.notification.data.url) || './';
  var go = ''; try { go = new URL(url, self.registration.scope).searchParams.get('go') || ''; } catch (x) {}
  // 195(2026-12-20): 열린 창이 있으면 그 창에 '어디로'를 알려 화면을 옮긴 뒤 앞으로, 없으면 그 화면 주소로 새로 엶
  e.waitUntil(self.clients.matchAll({ type: 'window', includeUncontrolled: true }).then(function (ws) {
    for (var i = 0; i < ws.length; i++) { if ('focus' in ws[i]) { try { ws[i].postMessage({ go: go }); } catch (x) {} return ws[i].focus(); } }
    return self.clients.openWindow(url);
  }));
});
