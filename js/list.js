'use strict';
/* Sokaktaki oyunlar ve sıraları. Bir oyunu çıkarmak için satırını sil, sw.js içindeki SURUM'u artır.
   ad: js/games/<ad>.js dosyası, sokak: 1 Çarşı, 2 Macera, ek: oyundan önce yüklenen ek dosyalar (js/ altında) */
const dosyalar=o=>[...(o.ek||[]).map(e=>`js/${e}.js`),`js/games/${o.ad}.js`];
const OYUNLAR=[
 {ad:'firin',sokak:1},
 {ad:'manav',sokak:1},
 {ad:'pisti',sokak:1},
 {ad:'kedi',sokak:1},
 {ad:'guvercin',sokak:1},
 {ad:'elektrik',sokak:1},
 {ad:'serbet',sokak:1},
 {ad:'cicek',sokak:1},
 {ad:'cini',sokak:1},
 {ad:'kat',sokak:1},
 {ad:'sahaf',sokak:1},
 {ad:'misket',sokak:1},
 {ad:'masal',sokak:2},
 {ad:'dunku',sokak:2},
 {ad:'bekci',sokak:2},
 {ad:'kostebek',sokak:2},
 {ad:'marti',sokak:2},
 {ad:'uzay',sokak:2},
 {ad:'meydan',sokak:2,ek:['meydan/veri','meydan/motor','meydan/yapay','meydan/cizim']},
 {ad:'dumtek',sokak:2},
 {ad:'dedektif',sokak:2,ek:['gizem/cizim','gizem/kosk','gizem/tren','gizem/sahne']},
 {ad:'simyaci',sokak:2},
 {ad:'tas',sokak:2},
 {ad:'isik',sokak:2},
];
