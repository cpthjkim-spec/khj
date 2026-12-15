// 요청을 가로채지 않는 서비스워커: 설치 조건(fetch 핸들러)만 채운다.
self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', e => e.waitUntil(self.clients.claim()));
self.addEventListener('fetch', () => {});
