/* network first, cache μόνο για χωρίς σύνδεση */
var C="prep1-v7",F=["./","index.html","manifest.json","logo-192.png","logo-512.png","logo.svg"];
self.addEventListener("install",function(e){e.waitUntil(caches.open(C).then(function(c){return c.addAll(F)}));self.skipWaiting()});
self.addEventListener("activate",function(e){e.waitUntil(self.clients.claim())});
self.addEventListener("fetch",function(e){if(e.request.method!=="GET"||new URL(e.request.url).origin!==location.origin||e.request.url.indexOf("version.json")>-1)return;
 e.respondWith(fetch(e.request,{cache:"no-cache"}).then(function(r){if(r.ok){var k=r.clone();caches.open(C).then(function(c){c.put(e.request,k)})}return r}).catch(function(){return caches.match(e.request,{ignoreSearch:true})}))});
