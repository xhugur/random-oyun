'use strict';
/* Çevrimdışı çalışma. Bir dosya değişince SURUM'u artır, telefonlar bir sonraki açılışta yenisini alır. */
const SURUM='oyunsokagi-2';
importScripts('js/list.js');
const DOSYALAR=['./','index.html','manifest.webmanifest','css/app.css','css/games.css','js/core.js','js/art.js','js/main.js',
 'js/list.js',...OYUNLAR.map(o=>`js/games/${o.ad}.js`),
 'fonts/paytone-one-latin-400-normal.woff2','fonts/paytone-one-latin-ext-400-normal.woff2','fonts/figtree-latin-wght-normal.woff2','fonts/figtree-latin-ext-wght-normal.woff2','icons/icon-180.png','icons/icon-192.png'];
self.addEventListener('install',e=>e.waitUntil(caches.open(SURUM).then(c=>c.addAll(DOSYALAR.map(u=>new Request(u,{cache:'reload'})))).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('oyunsokagi-')&&x!==SURUM).map(x=>caches.delete(x)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{const r=e.request;if(r.method!=='GET'||new URL(r.url).origin!==location.origin)return;
 e.respondWith(caches.open(SURUM).then(c=>c.match(r,{ignoreSearch:true}).then(m=>m||(r.mode==='navigate'?c.match('./').then(x=>x||fetch(r)):fetch(r)))))});
