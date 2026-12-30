/* 여행 가이드북 오프라인 도우미 - index.html과 같은 폴더에 두세요 */
var C='tvk-appsefmkf-v1';
self.addEventListener('install',function(e){e.waitUntil(caches.open(C).then(function(c){return Promise.all(['./','./index.html','./apple-touch-icon.png'].map(function(u){return c.add(u).catch(function(){});}));}).then(function(){return self.skipWaiting();}));});
self.addEventListener('activate',function(e){e.waitUntil(caches.keys().then(function(ks){return Promise.all(ks.filter(function(k){return k!==C&&k.indexOf('tvk-')===0;}).map(function(k){return caches.delete(k);}));}).then(function(){return self.clients.claim();}));});
self.addEventListener('fetch',function(e){var r=e.request;if(r.method!=='GET')return;var u=new URL(r.url);if(u.origin!==location.origin)return;e.respondWith(caches.open(C).then(function(c){return c.match(r,{ignoreSearch:true}).then(function(m){var n=fetch(r).then(function(x){if(x&&x.ok)c.put(r,x.clone());return x;}).catch(function(){return m;});return m||n;});}));});
