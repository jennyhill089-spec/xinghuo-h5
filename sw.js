/* 星火 H5 · 浏览器本地缓存
 * 更新内容后，把 VERSION 改一下（如 v2），用户下次打开会自动换到新缓存。
 */
const VERSION = 'v10';
const CACHE = 'xinghuo-' + VERSION;
const BASE = new URL('./', self.registration.scope);

const PRECACHE = [
  '',
  'index.html',
  'card/index.html',
  'card/card.webp',
  'card/park.webp',
  'card/portrait.webp',
  'card/science.webp',
  'card/teahouse.jpg',
  'card/park-campus.jpg',
  'card/park-training.jpg',
  'card/park-volunteer.jpg',
  'invite/index.html',
  'invite/banquet.jpg',
  'invite/corridor.jpg',
  'invite/teahouse.jpg'
].map(function (p) { return new URL(p, BASE).href; });

self.addEventListener('install', function (e) {
  e.waitUntil(
    caches.open(CACHE).then(function (c) {
      return Promise.all(PRECACHE.map(function (u) {
        return c.add(u).catch(function () {}); // 单个失败不影响整体
      }));
    }).then(function () { return self.skipWaiting(); })
  );
});

self.addEventListener('activate', function (e) {
  e.waitUntil(
    caches.keys().then(function (keys) {
      return Promise.all(keys.filter(function (k) { return k !== CACHE; })
        .map(function (k) { return caches.delete(k); }));
    }).then(function () { return self.clients.claim(); })
  );
});

self.addEventListener('fetch', function (e) {
  var req = e.request;
  if (req.method !== 'GET') return;
  var url = new URL(req.url);
  if (url.origin !== self.location.origin) return; // 外部 CDN 不缓存

  // 图片：缓存优先，几乎不再走网络
  if (/\.(png|webp|jpe?g|gif|svg|ico)$/i.test(url.pathname)) {
    e.respondWith(
      caches.match(req).then(function (hit) {
        return hit || fetch(req).then(function (res) {
          if (res && res.ok) {
            var copy = res.clone();
            caches.open(CACHE).then(function (c) { c.put(req, copy); });
          }
          return res;
        });
      })
    );
    return;
  }

  // 页面：缓存优先 + 后台更新（stale-while-revalidate）
  // 命中缓存立即返回（秒开），同时后台拉新版本更新缓存，下次访问就是最新。
  e.respondWith(
    caches.match(req).then(function (hit) {
      var net = fetch(req).then(function (res) {
        if (res && res.ok) {
          var copy = res.clone();
          caches.open(CACHE).then(function (c) { c.put(req, copy); });
        }
        return res;
      }).catch(function () { return hit; });
      return hit || net;
    })
  );
});
