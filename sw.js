var CACHE='hybride-v4';
self.addEventListener('install',function(e){e.waitUntil(caches.open(CACHE).then(function(c){return c.addAll(['./','./index.html','./manifest.webmanifest','./icon.svg'])}))});
self.addEventListener('activate',function(e){e.waitUntil(caches.keys().then(function(ks){return Promise.all(ks.map(function(k){return k===CACHE?null:caches.delete(k)}))}))});
self.addEventListener('fetch',function(e){e.respondWith(fetch(e.request).then(function(res){var cl=res.clone();caches.open(CACHE).then(function(c){c.put(e.request,cl)});return res}).catch(function(){return caches.match(e.request).then(function(r){return r||caches.match('./index.html')})}))});
