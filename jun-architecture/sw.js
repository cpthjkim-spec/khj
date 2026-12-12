// 빈 서비스워커: 설치 조건만 채우고, 요청은 가로채지 않는다.
self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', e => e.waitUntil(self.clients.claim()));
