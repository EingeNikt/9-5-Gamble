"use strict";
/* =========================================================
   A. Los-Definitionen
   odds: [Vielfaches des Lospreises, Wahrscheinlichkeit]
   Der Rest auf 100 % ist eine Niete.
   ========================================================= */
const ICONS = {
  clover:'<g fill="currentColor"><circle cx="11" cy="11" r="6"/><circle cx="21" cy="11" r="6"/><circle cx="11" cy="21" r="6"/><circle cx="21" cy="21" r="6"/><path d="M15 16h2l5 14h-3z"/></g>',
  moon:'<path fill="currentColor" d="M21 3a13 13 0 1 0 8 21A11 11 0 0 1 21 3z"/>',
  bar:'<g fill="currentColor"><path d="M8 9h16l4 7H4z" opacity=".75"/><path d="M4 18h24l-3 8H7z"/></g>',
  gem:'<path fill="currentColor" d="M8 5h16l6 8-14 16L2 13z"/><path fill="none" stroke="#fff" stroke-opacity=".6" d="M2 13h28M11 13l5 16 5-16-5-8z"/>',
  crown:'<path fill="currentColor" d="M3 9l7 6 6-10 6 10 7-6-3 16H6z"/><rect fill="currentColor" x="6" y="26" width="20" height="3"/>',
  flame:'<path fill="currentColor" d="M17 2c1 7 9 10 9 18a10 10 0 0 1-20 0c0-4 2-7 4-9 0 3 1 5 3 6 0-6 1-11 4-15z"/>',
  star:'<path fill="currentColor" d="M16 2l4 9 10 1-7.500 7 2 10L16 24l-8.500 5 2-10L2 12l10-1z"/>'
};
const icon = n => `<svg viewBox="0 0 32 32" aria-hidden="true">${ICONS[n]}</svg>`;

const TICKETS = [
  {id:'bronze', name:'Bronze',    rarity:'Gewöhnlich',  price:10,     mode:'match',   icon:'clover', c1:'#c98a55', c2:'#6e3b1c', fg:'#fff4e6', foil:['#d9b08c','#8a5a38'],
   odds:[[.5,.18],[1,.24],[2,.13],[5,.048],[10,.012],[50,.0024],[200,.0004]]},
  {id:'silver', name:'Silver',    rarity:'Ungewöhnlich',price:50,     mode:'numbers', icon:'moon',   c1:'#dfe6ee', c2:'#7d8b9c', fg:'#101a28', foil:['#eef1f5','#8b95a3'],
   odds:[[.5,.17],[1,.23],[2,.135],[5,.045],[10,.014],[40,.0030],[200,.0005]]},
  {id:'gold',   name:'Gold',      rarity:'Selten',      price:250,    mode:'bonus',   icon:'bar',    c1:'#ffdc6e', c2:'#a86f0c', fg:'#2c1b00', foil:['#ffe9a0','#b07d16'],
   odds:[[.5,.19],[1,.22],[2,.135],[5,.037],[10,.015],[50,.0028],[200,.0006]]},
  {id:'diamond',name:'Diamond',   rarity:'Episch',      price:1000,   mode:'numbers', icon:'gem',    c1:'#7fe7ff', c2:'#14548f', fg:'#f2fdff', foil:['#d2f6ff','#4a93bd'],
   odds:[[.5,.18],[1,.22],[2,.11],[5,.040],[10,.016],[50,.0030],[250,.0006]]},
  {id:'premium',name:'Premium',   rarity:'Meisterhaft', price:5000,   mode:'bonus',   icon:'crown',  c1:'#c43a57', c2:'#43081c', fg:'#ffeed6', foil:['#f0c7a0','#9b4a50'],
   odds:[[.5,.18],[1,.21],[2,.11],[5,.036],[10,.015],[50,.0034],[300,.0006]]},
  {id:'legend', name:'Legendary', rarity:'Legendär',    price:25000,  mode:'numbers', icon:'flame',  c1:'#ff8a2a', c2:'#5a1200', fg:'#fff1d0', foil:['#ffd27a','#b8430a'],
   odds:[[.5,.17],[1,.21],[2,.11],[5,.042],[10,.017],[50,.0030],[400,.0004]]},
  {id:'cosmic', name:'Cosmic',    rarity:'Kosmisch',    price:100000, mode:'bonus',   icon:'star',   c1:'#5b2bd9', c2:'#07041f', fg:'#eee6ff', foil:['#b9a6ff','#2f8f9d'],
   odds:[[.5,.17],[1,.21],[2,.10],[5,.045],[10,.018],[50,.0038],[500,.0003]]}
];
const RULES = {
  match:  'Finde 3× denselben Betrag und gewinne ihn.',
  numbers:'Trifft eine deiner Zahlen eine Glückszahl, gewinnst du den Betrag darunter.',
  bonus:  '3× derselbe Betrag gewinnt, multipliziert mit dem Bonusfeld.'
};

/* =========================================================
   A2. Erweiterung: Themen und weitere Lose
   ========================================================= */
Object.assign(ICONS,{
  horseshoe:'<path fill="none" stroke="currentColor" stroke-width="6" d="M9 28V15a7 9 0 0 1 14 0v13"/><path stroke="currentColor" stroke-width="4" d="M5 27h8M19 27h8"/>',
  cherry:'<path fill="none" stroke="currentColor" stroke-width="2.5" d="M10 21C12 11 18 6 25 4M22 23C22 14 22 9 25 4"/><circle fill="currentColor" cx="9" cy="24" r="6"/><circle fill="currentColor" cx="23" cy="25" r="6"/>',
  bolt:'<path fill="currentColor" d="M18 1L5 19h8l-3 12 16-20h-9z"/>',
  blossom:'<g fill="currentColor"><circle cx="16" cy="7" r="6"/><circle cx="25" cy="14" r="6"/><circle cx="21" cy="25" r="6"/><circle cx="11" cy="25" r="6"/><circle cx="7" cy="14" r="6"/></g><circle cx="16" cy="17" r="4" fill="#fff"/>',
  seven:'<path fill="currentColor" d="M6 4h21v5L17 29h-8L19 11H6z"/>',
  chip:'<path fill="none" stroke="currentColor" stroke-width="3" d="M8 8h16v16H8zM12 2v6M20 2v6M12 24v6M20 24v6M2 12h6M2 20h6M24 12h6M24 20h6"/><path fill="currentColor" d="M13 13h6v6h-6z"/>',
  spade:'<path fill="currentColor" d="M16 2C22 10 29 13 29 20a6 6 0 0 1-11 3l3 8H11l3-8A6 6 0 0 1 3 20C3 13 10 10 16 2z"/>',
  sun:'<circle fill="currentColor" cx="16" cy="16" r="7"/><path stroke="currentColor" stroke-width="3" d="M16 1v5M16 26v5M1 16h5M26 16h5M5 5l4 4M23 23l4 4M27 5l-4 4M9 23l-4 4"/>',
  emerald:'<path fill="currentColor" d="M10 3h12l7 7v12l-7 7H10l-7-7V10z"/><path fill="none" stroke="#fff" stroke-opacity=".6" stroke-width="1.5" d="M12 9h8l3 3v8l-3 3h-8l-3-3v-8z"/>',
  dragon:'<path fill="currentColor" d="M4 28c2-9 6-13 12-15L10 4l10 6 3-8 2 10 6 5-4 4-6-2c-2 4-5 5-9 5z"/><circle cx="23" cy="14" r="1.8" fill="#fff"/>',
  question:'<path fill="none" stroke="currentColor" stroke-width="5" d="M10 11a6 6 0 1 1 9 5c-2 1.500-3 2.500-3 6"/><circle fill="currentColor" cx="16" cy="28" r="3"/>',
  pumpkin:'<path fill="currentColor" d="M14 2h4v6c9-3 13 4 13 11s-6 12-15 12S1 26 1 19 6 5 14 8z"/><path fill="#1b0d02" d="M8 16l5 2-5 2zM24 16l-5 2 5 2zM8 23h16l-4 4-4-2-4 2z"/>',
  rocket:'<path fill="currentColor" d="M16 1c7 6 8 14 5 22H11C8 15 9 7 16 1zM10 16l-6 11 7-3zM22 16l6 11-7-3zM13 25h6l-3 6z"/><circle cx="16" cy="11" r="3" fill="#fff"/>',
  anchor:'<g fill="none" stroke="currentColor" stroke-width="3"><circle cx="16" cy="6" r="3.500"/><path d="M16 10v19M9 15h14M4 19c1 7 6 10 12 10s11-3 12-10"/></g>',
  snow:'<path fill="none" stroke="currentColor" stroke-width="2.500" d="M16 2v28M4 9l24 14M28 9L4 23M12 4l4 4 4-4M12 28l4-4 4 4"/>',
  seal:'<circle fill="currentColor" cx="16" cy="16" r="14"/><path fill="none" stroke="#000" stroke-opacity=".5" stroke-width="2" d="M16 7l7 13H9zM16 25L9 12h14z"/>'
});

/* Themen: Reiter in der Ablage */
const THEMES={klassik:'Klassisch', luxus:'Gold & Luxus', casino:'Casino', neon:'Neon & Cyber', space:'Weltraum',
  fantasy:'Drachen & Fantasy', gems:'Edelsteine', mystery:'Mystery', season:'Saison'};

Object.assign(RULES,{
  rows:'Drei gleiche Symbole in einer Reihe gewinnen den Betrag rechts daneben.',
  find:'Findest du das Glückssymbol, gewinnst du den Betrag darunter.'
});

/* Neue Lose. Jede Gewinnverteilung ist eigenständig: [Vielfaches, Wahrscheinlichkeit] */
TICKETS.push(
 {id:'klee',   theme:'klassik',name:'Glücksklee',  rarity:'Einsteiger', price:5,     mode:'find',   icon:'horseshoe',c1:'#57b65f',c2:'#14532d',fg:'#f2ffe9',foil:['#cfe8c4','#5f9a62'],
  odds:[[1,.34],[2,.15],[4,.050],[10,.012],[40,.0030]]},
 {id:'kirsche',theme:'klassik',name:'Kirschfieber',rarity:'Klassiker',  price:25,    mode:'rows',   icon:'cherry',   c1:'#fff1d6',c2:'#e9c99a',fg:'#8c0f23',foil:['#ff9aa8','#a81e36'],
  odds:[[.4,.20],[1,.20],[2,.12],[6,.035],[15,.010],[60,.0022]]},
 {id:'neon',   theme:'neon',   name:'Neon Nights', rarity:'Selten',     price:100,   mode:'rows',   icon:'bolt',     c1:'#1a0633',c2:'#07010f',fg:'#ff6bf0',foil:['#ff4fd8','#4b1a8f'],
  odds:[[.5,.22],[1,.17],[3,.085],[8,.022],[25,.006],[120,.0009]]},
 {id:'fruehling',theme:'season',name:'Blütenzauber',rarity:'Saison Frühling',price:150,mode:'find', icon:'blossom',  c1:'#ffd3e4',c2:'#9fdcc0',fg:'#5a1140',foil:['#ffd9ea','#d0739f'],
  odds:[[.5,.20],[1,.20],[2,.15],[5,.035],[20,.007],[100,.0008]]},
 {id:'sevens', theme:'casino', name:'Lucky Sevens',rarity:'Selten',     price:400,   mode:'rows',   icon:'seven',    c1:'#c4101c',c2:'#3d0207',fg:'#ffe38a',foil:['#ffe38a','#b8770c'],
  odds:[[.5,.19],[1,.15],[2,.10],[7,.048],[17,.010],[77,.0027],[777,.00012]]},
 {id:'cyber',  theme:'neon',   name:'Cyber Grid',  rarity:'Episch',     price:600,   mode:'numbers',icon:'chip',     c1:'#03232b',c2:'#010b10',fg:'#5ffbd1',foil:['#7ffcff','#11606f'],
  odds:[[.5,.18],[1,.19],[2,.11],[4,.050],[12,.014],[64,.0022],[256,.0004]]},
 {id:'roulette',theme:'casino',name:'Roulette Royale',rarity:'Episch',  price:1500,  mode:'numbers',icon:'spade',    c1:'#0f6b41',c2:'#052a19',fg:'#fff3cf',foil:['#e8d9a0','#7c1420'],
  odds:[[1,.22],[2,.16],[5,.040],[17,.012],[35,.0045],[350,.0003]]},
 {id:'sommer', theme:'season', name:'Sommerbrise', rarity:'Saison Sommer',price:2000,mode:'match',  icon:'sun',      c1:'#7fd8ff',c2:'#ffb347',fg:'#063a63',foil:['#ffe9a8','#e07b2a'],
  odds:[[.5,.20],[1,.17],[2,.13],[5,.045],[10,.014],[30,.004],[150,.0007]]},
 {id:'smaragd',theme:'gems',   name:'Smaragdmine', rarity:'Episch',     price:2500,  mode:'find',   icon:'emerald',  c1:'#19a974',c2:'#043526',fg:'#e4fff2',foil:['#bdf5da','#1f8a62'],
  odds:[[.5,.21],[1,.17],[3,.085],[6,.030],[15,.010],[75,.002],[300,.0003]]},
 {id:'drache', theme:'fantasy',name:'Drachenhort', rarity:'Mythisch',   price:7500,  mode:'match',  icon:'dragon',   c1:'#7a1f12',c2:'#1d0906',fg:'#ffc56b',foil:['#c9a86a','#5b2a16'],
  odds:[[.5,.17],[1,.17],[2,.11],[4,.050],[12,.015],[40,.0040],[400,.0004]]},
 {id:'mystery',theme:'mystery',name:'Mystery Box', rarity:'Unbekannt',  price:10000, mode:'find',   icon:'question', c1:'#3b2a5c',c2:'#120b22',fg:'#d9c8ff',foil:['#8a78b5','#2b1f47'],
  odds:[[.2,.24],[1,.14],[3,.090],[9,.025],[30,.0065],[120,.0012]]},
 {id:'halloween',theme:'season',name:'Geisternacht',rarity:'Saison Herbst',price:15000,mode:'rows', icon:'pumpkin',  c1:'#3a1a55',c2:'#0d0612',fg:'#ff9a2e',foil:['#ffae45','#6a2d86'],
  odds:[[.5,.19],[1,.17],[2,.12],[5,.040],[13,.014],[66,.0025],[131,.0008]]},
 {id:'mond',   theme:'space',  name:'Mondmission', rarity:'Legendär',   price:40000, mode:'numbers',icon:'rocket',   c1:'#1d2f57',c2:'#050a18',fg:'#e8f0ff',foil:['#dbe3f2','#5b6b91'],
  odds:[[.5,.18],[1,.17],[2,.12],[5,.040],[11,.015],[69,.0030],[300,.0004]]},
 {id:'yacht',  theme:'luxus',  name:'Yacht Club',  rarity:'Exklusiv',   price:60000, mode:'bonus',  icon:'anchor',   c1:'#f8f4ea',c2:'#cdbf9d',fg:'#0d2246',foil:['#f3e2a9','#1f3a6b'],
  odds:[[.5,.19],[1,.18],[2,.12],[5,.040],[10,.016],[40,.0035],[200,.0005]]},
 {id:'winter', theme:'season', name:'Winterzauber',rarity:'Saison Winter',price:250000,mode:'match',icon:'snow',     c1:'#e8f6ff',c2:'#6fa8d6',fg:'#08335c',foil:['#ffffff','#7fb3dc'],
  odds:[[.5,.19],[1,.18],[2,.13],[4,.050],[12,.012],[25,.0050],[100,.0012]]},
 {id:'siegel', theme:'mystery',name:'Schwarzes Siegel',rarity:'Verboten',price:500000,mode:'find',  icon:'seal',     c1:'#1b1b1e',c2:'#000000',fg:'#e8c46a',foil:['#55555c','#0e0e10'],
  odds:[[.1,.22],[1,.13],[4,.080],[10,.030],[25,.008],[100,.0014],[1000,.00007]]}
);

/* Thema und Effekt (Partikelform, Schwerkraft) je Los */
const LOOK={
  klee:['klassik','leaf',.16], bronze:['klassik','coin',.25], kirsche:['klassik','dot',.22], silver:['klassik','coin',.2],
  neon:['neon','bolt',-.03], fruehling:['season','petal',.05], gold:['luxus','coin',.28], sevens:['casino','seven',.2],
  cyber:['neon','square',-.06], diamond:['gems','gem',.2], roulette:['casino','suit',.18], sommer:['season','ring',-.05],
  smaragd:['gems','gem',.24], premium:['luxus','confetti',.14], drache:['fantasy','ember',-.09], mystery:['mystery','quest',.03],
  halloween:['season','bat',-.02], legend:['fantasy','flame',-.07], mond:['space','star',.02], yacht:['luxus','ring',.12],
  cosmic:['space','star',0], winter:['season','flake',.06], siegel:['mystery','shard',.3]
};
TICKETS.forEach(t=>{ const [theme,shape,grav]=LOOK[t.id]; Object.assign(t,{theme,shape,grav}); });
TICKETS.sort((a,b)=>a.price-b.price);

/* Eigene Grafik je Los (SVG im Hintergrund, 400×560) */
const many=(n,f)=>Array.from({length:n},(_,i)=>f(i,(i*137.5)%400,(i*89.3+31)%560)).join('');
const poly=(x,y,r,n,a=0)=>Array.from({length:n},(_,i)=>`${x+r*Math.cos(a+i*6.283/n)},${y+r*Math.sin(a+i*6.283/n)}`).join(' ');
const ART={
  klee:     ()=>many(26,(i,x,y)=>`<g transform="translate(${x} ${y}) rotate(${i*47}) scale(${.6+i%3*.4})" fill="#fff" opacity=".13"><circle cx="-7" r="8"/><circle cx="7" r="8"/><circle cy="-7" r="8"/><circle cy="7" r="8"/></g>`),
  bronze:   ()=>many(14,i=>`<circle cx="400" cy="0" r="${30+i*34}" fill="none" stroke="#ffd9b0" stroke-opacity=".18" stroke-width="${i%2?8:2}"/>`),
  kirsche:  ()=>many(12,i=>`<rect x="${i*36}" width="18" height="560" fill="#c8102e" opacity=".1"/><rect y="${i*48}" width="400" height="22" fill="#c8102e" opacity=".1"/>`),
  silver:   ()=>many(16,i=>`<path d="M0 ${i*36} Q100 ${i*36-40} 200 ${i*36} T400 ${i*36}" fill="none" stroke="#fff" stroke-width="3" opacity=".6"/>`),
  neon:     ()=>many(9,i=>`<path d="M200 330L${i*100-200} 560" stroke="#22e0ff" opacity=".5"/><path d="M0 ${440+i*i*2}H400" stroke="#ff2fd0" opacity=".55"/>`)+`<circle cx="330" cy="60" r="80" fill="none" stroke="#ff2fd0" stroke-width="6" opacity=".35"/>`,
  fruehling:()=>many(30,(i,x,y)=>`<g transform="translate(${x} ${y}) rotate(${i*33})" fill="${i%2?'#ff7fb0':'#fff'}" opacity=".45">${[0,72,144,216,288].map(a=>`<ellipse cy="-10" rx="6" ry="10" transform="rotate(${a})"/>`).join('')}</g>`),
  gold:     ()=>many(36,i=>`<path d="M200 90L${200+600*Math.cos(i*.1745)} ${90+600*Math.sin(i*.1745)}" stroke="#fff" stroke-width="${i%2?14:3}" opacity=".18"/>`),
  sevens:   ()=>many(24,(i,x,y)=>`<polygon points="${poly(x,y,6+i%3*4,4)}" fill="#ffd34d" opacity=".25"/>`),
  cyber:    ()=>many(22,(i,x,y)=>`<path d="M${x} ${y}h${30+i%4*20}l20 20v${20+i%3*25}" fill="none" stroke="#2fffd0" opacity=".3" stroke-width="2"/><circle cx="${x}" cy="${y}" r="4" fill="#2fffd0" opacity=".6"/>`),
  diamond:  ()=>many(30,(i,x,y)=>`<polygon points="${poly(x,y,40+i%4*14,3,i)}" fill="#fff" opacity="${.05+i%3*.05}"/>`),
  roulette: ()=>`<g transform="translate(400 0)">${many(36,i=>`<path d="M0 0L${190*Math.cos(i*.1745)} ${190*Math.sin(i*.1745)}A190 190 0 0 1 ${190*Math.cos((i+1)*.1745)} ${190*Math.sin((i+1)*.1745)}Z" fill="${i%2?'#b3121f':'#111'}" opacity=".55"/>`)}<circle r="110" fill="#c9a24a" opacity=".5"/></g>`,
  sommer:   ()=>`<circle cx="340" cy="60" r="95" fill="#fff3a0" opacity=".8"/>`+many(5,i=>`<path d="M0 ${470+i*20}q50-30 100 0t100 0 100 0 100 0V560H0z" fill="#0a7fb5" opacity=".3"/>`),
  smaragd:  ()=>many(16,i=>`<polygon points="${i*30-30},560 ${i*30},${470-i%4*40} ${i*30+24},${490-i%3*30} ${i*30+50},560" fill="#7dffc4" opacity=".28"/>`),
  premium:  ()=>many(12,i=>many(16,j=>`<polygon points="${poly(j*36+(i%2)*18,i*50,7,4)}" fill="#ffd9a0" opacity=".16"/>`)),
  drache:   ()=>many(13,i=>many(11,j=>`<path d="M${j*40-(i%2)*20} ${i*46}a20 26 0 0 0 40 0" fill="#000" fill-opacity=".18" stroke="#e8933a" stroke-opacity=".35"/>`)),
  mystery:  ()=>many(34,(i,x,y)=>`<text x="${x}" y="${y}" font-size="${20+i%5*16}" fill="#fff" opacity=".1" transform="rotate(${i*23%60-30} ${x} ${y})" font-family="serif">?</text>`),
  halloween:()=>`<circle cx="320" cy="75" r="62" fill="#ffd27a" opacity=".55"/>`+many(10,(i,x,y)=>`<path transform="translate(${x} ${y%200+10})" d="M0 6q6-12 14-4l4-6 4 6q8-8 14 4-10-4-14 4l-4-3-4 3q-4-8-14-4z" fill="#000" opacity=".75"/>`)+`<path d="M0 560v-60l30 10 10-40 14 45 60-5v50z" fill="#000" opacity=".6"/>`,
  legend:   ()=>many(14,i=>`<path d="M${i*32-30} 560C${i*32-60} 470 ${i*32+50} 450 ${i*32} ${330+i%3*50}C${i*32+90} 440 ${i*32+40} 500 ${i*32+40} 560z" fill="${i%2?'#ffd23a':'#ff5a1f'}" opacity=".35"/>`),
  mond:     ()=>many(60,(i,x,y)=>`<circle cx="${x}" cy="${y}" r="${i%4?1:2.500}" fill="#fff" opacity=".8"/>`)+`<circle cx="380" cy="540" r="150" fill="#c9ced8" opacity=".35"/><circle cx="320" cy="500" r="22" fill="#000" opacity=".15"/>`,
  yacht:    ()=>many(14,i=>`<rect y="${i*40}" width="400" height="12" fill="#0d2246" opacity=".08"/>`)+`<path d="M250 70l60-55v55zM318 25l35 45h-35zM240 76h130l-20 18h-95z" fill="#0d2246" opacity=".25"/>`,
  cosmic:   ()=>many(5,i=>`<ellipse cx="200" cy="280" rx="${90+i*55}" ry="${35+i*26}" fill="none" stroke="#9d7bff" stroke-opacity=".45" transform="rotate(-24 200 280)"/>`)+many(50,(i,x,y)=>`<circle cx="${x}" cy="${y}" r="${1+i%3}" fill="${i%5?'#fff':'#6ee7ff'}"/>`),
  winter:   ()=>many(24,(i,x,y)=>`<path transform="translate(${x} ${y}) scale(${.5+i%4*.3})" d="M0-14V14M-12-7L12 7M12-7L-12 7" stroke="#fff" stroke-width="2.500" opacity=".8"/>`),
  siegel:   ()=>`<g fill="none" stroke="#e8c46a" stroke-opacity=".3">${many(4,i=>`<circle cx="200" cy="280" r="${120+i*45}"/>`)}<polygon points="${poly(200,280,255,3,-1.571)}"/><polygon points="${poly(200,280,255,3,1.571)}"/></g>`
};

/* =========================================================
   B. Spielstand (LocalStorage)
   ========================================================= */
const KEY='rubbellos-tycoon-v1';
const fresh = () => ({money:100, sel:'bronze', pending:{}, history:[], muted:false, serial:1000,
  stats:{opened:0, spent:0, won:0, lost:0, best:0},
  top:[], days:{}, up:{}, theme:'klassik', tab:'today', table:'holz',
  work:{shifts:0, orders:0, perfect:0, missed:0, earned:0, best:0}});
let S = fresh();
try{
  const d = JSON.parse(localStorage.getItem(KEY));
  if(d && Number.isFinite(d.money)) S = Object.assign(fresh(), d, {stats:Object.assign(fresh().stats, d.stats), work:Object.assign(fresh().work, d.work)});
}catch(e){/* kein Speicher verfügbar oder Daten defekt: neues Spiel */}
// Alte Spielstände auf die heutigen Felder bereinigen
S.stats=Object.fromEntries(Object.keys(fresh().stats).map(k=>[k,S.stats[k]||0]));
const save = () => { try{ localStorage.setItem(KEY, JSON.stringify(S)); }catch(e){} };

/* =========================================================
   C. Hilfsfunktionen und Loserzeugung
   ========================================================= */
const $ = s => document.querySelector(s);
const eur = v => Math.round(v).toLocaleString('de-DE')+' €';
const short = v => v>=1e6 ? (v/1e6).toLocaleString('de-DE',{maximumFractionDigits:1})+' Mio €' : eur(v);
const def = id => TICKETS.find(t=>t.id===id);
const rnd = n => Math.floor(Math.random()*n);
const shuffle = a => { for(let i=a.length-1;i>0;i--){const j=rnd(i+1);[a[i],a[j]]=[a[j],a[i]];} return a; };
/** Tagesbilanz (lokales Datum), die letzten 14 Tage werden behalten. */
function day(){
  const d=new Date(), key=[d.getFullYear(),d.getMonth()+1,d.getDate()].map(n=>String(n).padStart(2,'0')).join('-');
  if(!S.days[key]){
    S.days[key]={opened:0,spent:0,won:0,work:0,upgrades:0};
    Object.keys(S.days).sort().slice(0,-14).forEach(k=>delete S.days[k]);
  }
  return S.days[key];
}
const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;

/** Zieht den Gewinn nach der Gewinntabelle. */
function drawPrize(t){
  let r=Math.random();
  for(const [m,p] of t.odds){ if((r-=p)<0) return m*t.price; }
  return 0;
}
/** Füllbeträge, bei denen keiner öfter als zweimal vorkommt. */
function decoys(t,count,exclude){
  const pool=shuffle(t.odds.map(o=>o[0]*t.price).filter(v=>v!==exclude).flatMap(v=>[v,v]));
  return pool.slice(0,count);
}
/** Erzeugt ein Los. Der Gewinn steht beim Kauf fest (wie bei echten Losen). */
function makeTicket(t){
  const prize=drawPrize(t), k={prize, serial:++S.serial, cleared:null};
  if(t.mode==='numbers'){
    const nums=shuffle([...Array(40)].map((_,i)=>i+1));
    k.lucky=nums.slice(0,2);
    const amounts=shuffle(t.odds.map(o=>o[0]*t.price));
    k.cells=nums.slice(2,10).map((n,i)=>({n, v:amounts[i%amounts.length]}));
    if(prize) k.cells[rnd(8)]={n:k.lucky[rnd(2)], v:prize};
  }else if(t.mode==='rows'){
    const amounts=shuffle(t.odds.map(o=>o[0]*t.price)), pool=Object.keys(ICONS);
    const others=shuffle(pool.filter(i=>i!==t.icon)).slice(0,3).concat(t.icon);
    const winRow=prize?rnd(3):-1;
    k.rows=[0,1,2].map(r=>{
      if(r===winRow){ const s=others[rnd(4)]; return {s:[s,s,s], v:prize}; }
      const [a,b]=shuffle([...others]);
      return {s:shuffle([a,a,b]), v:amounts[r]};
    });
  }else if(t.mode==='find'){
    const others=Object.keys(ICONS).filter(i=>i!==t.icon), amounts=shuffle(t.odds.map(o=>o[0]*t.price));
    k.cells=[...Array(9)].map((_,i)=>({s:others[rnd(others.length)], v:amounts[i%amounts.length]}));
    if(prize) k.cells[rnd(9)]={s:t.icon, v:prize};
  }else{
    let base=prize;
    if(t.mode==='bonus'){
      const options = prize ? [1,2,5].filter(m=>Number.isInteger(prize/m)) : [1,2,5];
      k.mult=options[rnd(options.length)];
      base=prize/k.mult;
    }
    k.base=base;
    k.cells=shuffle(prize ? [base,base,base,...decoys(t,6,base)] : decoys(t,9));
  }
  return k;
}

/* =========================================================
   D. Ton (Web Audio, komplett synthetisch)
   ========================================================= */
let ac, noise;
function audio(){
  if(S.muted) return null;
  try{
    if(!ac){
      ac=new (window.AudioContext||window.webkitAudioContext)();
      noise=ac.createBuffer(1,ac.sampleRate*.2,ac.sampleRate);
      const d=noise.getChannelData(0); for(let i=0;i<d.length;i++) d[i]=Math.random()*2-1;
    }
    if(ac.state==='suspended') ac.resume();
  }catch(e){ return null; }
  return ac;
}
function tone(freq,at,dur,type='triangle',vol=.16){
  const a=audio(); if(!a) return;
  const o=a.createOscillator(), g=a.createGain(), t=a.currentTime+at;
  o.type=type; o.frequency.value=freq;
  g.gain.setValueAtTime(vol,t); g.gain.exponentialRampToValueAtTime(.001,t+dur);
  o.connect(g).connect(a.destination); o.start(t); o.stop(t+dur);
}
let rubGain=null, rubTimer=0;
/** Körniges Kratzgeräusch als Schleife; die Lautstärke folgt der Bewegung. */
function scratchSound(speed){
  const a=audio(); if(!a) return;
  if(!rubGain){
    const buf=a.createBuffer(1,a.sampleRate,a.sampleRate), d=buf.getChannelData(0);
    let grain=0;
    for(let i=0;i<d.length;i++){ if(i%140===0) grain=Math.pow(Math.random(),2); d[i]=(Math.random()*2-1)*(.25+grain); }
    const src=a.createBufferSource(), hp=a.createBiquadFilter(), bp=a.createBiquadFilter();
    rubGain=a.createGain(); rubGain.gain.value=0;
    src.buffer=buf; src.loop=true; hp.type='highpass'; hp.frequency.value=1200;
    bp.type='peaking'; bp.frequency.value=3800; bp.gain.value=9;
    src.connect(hp).connect(bp).connect(rubGain).connect(a.destination); src.start();
    rubGain.src=src;
  }
  rubGain.src.playbackRate.setTargetAtTime(.75+Math.min(.7,speed/60),a.currentTime,.02);
  rubGain.gain.setTargetAtTime(Math.min(.3,speed/110),a.currentTime,.012);
  clearTimeout(rubTimer); rubTimer=setTimeout(stopRub,70);      // Stillstand = Ruhe
}
function stopRub(){ if(rubGain){ rubGain.gain.cancelScheduledValues(ac.currentTime); rubGain.gain.setValueAtTime(0,ac.currentTime); } }
const sfx={
  buy(){ tone(180,0,.12,'square',.08); tone(1200,.08,.2); tone(1600,.14,.3); },
  swap(){ tone(320,0,.08,'sine'); tone(480,.05,.1,'sine'); },
  win(big){ (big?[523,659,784,1047,784,1047,1319,1568]:[659,784,1047]).forEach((f,i)=>tone(f,i*.1,.35)); },
  lose(){ tone(220,0,.25,'sawtooth',.07); tone(165,.18,.4,'sawtooth',.07); }
};

/* =========================================================
   E. Partikeleffekte
   ========================================================= */
const fx=$('#fx'), fc=fx.getContext('2d');
let parts=[], running=false;
function sizeFx(){ fx.width=innerWidth; fx.height=innerHeight; }
function emit(x,y,n,colors,power,size,shape='dot',grav=.22){
  if(calm) return;
  for(let i=0;i<n;i++){
    const a=Math.random()*Math.PI*2, v=Math.random()*power;
    parts.push({shape,grav,x,y,vx:Math.cos(a)*v,vy:Math.sin(a)*v-power*.5,r:size*(.5+Math.random()),c:colors[rnd(colors.length)],life:1,spin:Math.random()*6,
      fade:size<3?.035:.009});
  }
  if(!running){ running=true; requestAnimationFrame(tick); }
}
function drawPart(p){
  const r=p.r, g=fc, path=pts=>{ g.beginPath(); pts.forEach(([x,y],i)=>i?g.lineTo(x*r,y*r):g.moveTo(x*r,y*r)); g.closePath(); g.fill(); };
  g.save(); g.translate(p.x,p.y); g.strokeStyle=g.fillStyle; g.lineWidth=Math.max(1,r/3);
  if(p.shape!=='coin'&&p.shape!=='dot') g.rotate(p.spin/4);
  const oval=(a,b)=>{ g.beginPath(); g.ellipse(0,0,a,b,0,0,7); g.fill(); };
  switch(p.shape){
    case 'coin': oval(r*1.2*Math.abs(Math.cos(p.spin/2))+1,r*1.2); g.strokeStyle='#8a5b0c'; g.stroke(); break;
    case 'leaf': case 'petal': oval(r*1.6,r*.7); break;
    case 'square': g.fillRect(-r,-r,r*2,r*2); break;
    case 'confetti': g.fillRect(-r*.5,-r*1.6*Math.cos(p.spin),r,r*3.2*Math.cos(p.spin)); break;
    case 'ring': g.beginPath(); g.arc(0,0,r,0,7); g.stroke(); break;
    case 'star': path([[0,-2],[.5,-.5],[2,0],[.5,.5],[0,2],[-.5,.5],[-2,0],[-.5,-.5]]); break;
    case 'gem': path([[-1,-1],[1,-1],[1.7,0],[0,1.8],[-1.7,0]]); break;
    case 'shard': path([[0,-2.2],[.8,1],[-.9,.6]]); break;
    case 'bolt': path([[.4,-2],[-1,.3],[0,.3],[-.4,2],[1,-.3],[0,-.3]]); break;
    case 'bat': path([[-2.2,-.6],[-.8,-.2],[0,-1],[.8,-.2],[2.2,-.6],[1.2,.8],[0,.3],[-1.2,.8]]); break;
    case 'flame': case 'ember': path([[0,-2],[1,.2],[.4,1.2],[-.4,1.2],[-1,.2]]); break;
    case 'flake': for(let i=0;i<3;i++){ g.rotate(1.047); g.fillRect(-r*1.6,-r*.14,r*3.2,r*.28); } break;
    case 'seven': case 'suit': case 'quest': g.font=`800 ${r*4}px serif`; g.fillText(p.shape==='seven'?'7':p.shape==='quest'?'?':'♠♥♦♣'[Math.floor(r*9)%4],0,0); break;
    default: oval(r,r*Math.abs(Math.cos(p.spin))+.6);
  }
  g.restore();
}
function tick(){
  fc.clearRect(0,0,fx.width,fx.height);
  parts=parts.filter(p=>p.life>0 && p.y<fx.height+20);
  for(const p of parts){
    p.vy+=p.grav; p.vx*=.99; p.x+=p.vx; p.y+=p.vy; p.life-=p.fade; p.spin+=.2;
    fc.globalAlpha=Math.max(0,Math.min(1,p.life*2)); fc.fillStyle=p.c;
    drawPart(p);
  }
  if(parts.length) requestAnimationFrame(tick); else { running=false; fc.clearRect(0,0,fx.width,fx.height); }
}

/* =========================================================
   F. Holztisch (einmalig prozedural gezeichnet)
   ========================================================= */
function paintTable(){
  const c=$('#table'), w=c.width=innerWidth, h=c.height=innerHeight, g=c.getContext('2d');
  let seed=7; const r=()=>(seed=(seed*16807)%2147483647)/2147483647;
  if(S.table==='stein') paintStone(g,w,h); else for(let y=0;y<h;){
    const ph=90+r()*50, l=17+r()*8;
    g.fillStyle=`hsl(${21+r()*6} 48% ${l}%)`; g.fillRect(0,y,w,ph);
    g.save(); g.beginPath(); g.rect(0,y,w,ph); g.clip();
    for(let i=0;i<70;i++){                                   // Maserung
      const gy=y+r()*ph, amp=1+r()*6, ph0=r()*9;
      g.strokeStyle=r()<.6?`rgba(20,8,2,${.08+r()*.22})`:`rgba(255,190,120,${.03+r()*.08})`;
      g.lineWidth=.5+r()*1.8; g.beginPath();
      for(let x=0;x<=w+20;x+=20) g.lineTo(x,gy+Math.sin(x/(150+amp*20)+ph0)*amp);
      g.stroke();
    }
    if(r()<.6){                                              // Astloch
      const kx=r()*w, ky=y+ph*(.3+r()*.4);
      for(let i=7;i>0;i--){ g.strokeStyle='rgba(25,10,3,.35)'; g.beginPath(); g.ellipse(kx,ky,i*6,i*2.2,0,0,7); g.stroke(); }
    }
    g.restore();
    g.fillStyle='rgba(0,0,0,.55)'; g.fillRect(0,y+ph-3,w,3);  // Fuge
    g.fillStyle='rgba(255,210,160,.12)'; g.fillRect(0,y+ph,w,1);
    y+=ph;
  }
  paintProps(g,w,h);
}

/* =========================================================
   G. Los darstellen und rubbeln
   ========================================================= */
const COLS=36, ROWS=33, NEEDED=.6, BRUSH=21;   // Raster zur Flächenmessung
const PW=364, PH=336;                           // Größe der Rubbelfläche
let cur=null;                                   // aktuell angezeigtes Los
const vars = t => `--c1:${t.c1};--c2:${t.c2};--fg:${t.fg}`;

function contentHTML(t,k){
  if(!k){ // Vorschau eines noch nicht gekauften Loses
    return `<div class="content"><div class="grid g3">${`<div class="cell">${icon(t.icon)}</div>`.repeat(9)}</div></div>`;
  }
  if(t.mode==='rows'){
    return `<div class="content"><div class="grid g3r">${k.rows.map((r,i)=>r.s.map(s=>`<div class="cell" data-row="${i}">${icon(s)}</div>`).join('')+`<div class="cell prize" data-row="${i}">${short(r.v)}</div>`).join('')}</div></div>`;
  }
  if(t.mode==='find'){
    return `<div class="content"><div class="row">Glückssymbol <div class="cell">${icon(t.icon)}</div></div><div class="grid g3">${k.cells.map(c=>`<div class="cell" data-s="${c.s}">${icon(c.s)}<small>${short(c.v)}</small></div>`).join('')}</div></div>`;
  }
  if(t.mode==='numbers'){
    return `<div class="content"><div class="row">Glückszahlen ${k.lucky.map(n=>`<div class="cell lucky">${n}</div>`).join('')}</div>
      <div class="grid g4">${k.cells.map(c=>`<div class="cell" data-n="${c.n}"><span class="num">${c.n}</span><small>${short(c.v)}</small></div>`).join('')}</div></div>`;
  }
  return `<div class="content"><div class="grid g3">${k.cells.map(v=>`<div class="cell" data-v="${v}">${icon(t.icon)}${short(v)}</div>`).join('')}</div>
    ${t.mode==='bonus'?`<div class="row">Bonusfeld <div class="cell mult">×${k.mult}</div></div>`:''}</div>`;
}

function buildTicket(t){
  const k=S.pending[t.id]||null, el=document.createElement('article');
  el.className=`ticket th-${t.theme} t-${t.id}`+(k?'':' unsold');
  el.style.cssText=vars(t);
  el.innerHTML=`<svg class="art" viewBox="0 0 400 560" preserveAspectRatio="none" aria-hidden="true">${ART[t.id]()}</svg><div class="thead"><div><h1>${['bronze','silver','gold','diamond','premium','legend','cosmic'].includes(t.id)?t.name+' Ticket':t.name}</h1><div class="rarity">${t.rarity} · bis ${short(t.price*t.odds.at(-1)[0])}</div></div>
      <div class="price"><span>${t.price>=1e6?t.price/1e6+' Mio':t.price>=1000?(t.price/1000).toLocaleString('de-DE')+' T€':t.price+' €'}</span></div></div>
    <div class="rule">${RULES[t.mode]}</div>
    <div class="play">${contentHTML(t,k)}<canvas width="${PW*2}" height="${PH*2}" aria-label="Rubbelfläche"></canvas></div>
    <div class="tfoot"><span>Los-Nr. ${k?String(k.serial).padStart(7,'0'):'———'}<br>Spielgeld, kein echter Gewinn</span><div class="barcode"></div></div>`;
  return {t,k,el,canvas:el.querySelector('canvas'),play:el.querySelector('.play'),done:false,
    cells:new Uint8Array(COLS*ROWS),count:0,last:null,auto:0};
}

/** Silberne Folie mit Muster und Schriftzug. */
function paintFoil(v){
  const g=v.canvas.getContext('2d'), [a,b]=v.t.foil;
  g.setTransform(2,0,0,2,0,0);
  const gr=g.createLinearGradient(0,0,PW,PH);
  [[0,a],[.25,b],[.45,a],[.62,'#fff'],[.75,b],[1,a]].forEach(s=>gr.addColorStop(...s));
  g.fillStyle=gr; g.fillRect(0,0,PW,PH);
  for(let i=0;i<5000;i++){ g.fillStyle=Math.random()<.5?'rgba(255,255,255,.35)':'rgba(0,0,0,.18)'; g.fillRect(Math.random()*PW,Math.random()*PH,1,1); }
  g.save(); g.translate(PW/2,PH/2); g.rotate(-.42); g.textAlign='center';
  g.fillStyle='rgba(30,15,5,.22)'; g.font="800 17px 'Spiel Display',sans-serif";
  for(let y=-260;y<270;y+=34) g.fillText((v.t.name.toUpperCase()+' · ').repeat(8),(y/34%2)*40,y);
  g.restore();
  g.textAlign='center'; g.textBaseline='middle'; g.lineWidth=6; g.lineJoin='round';
  g.font="800 40px 'Spiel Display',sans-serif";
  g.strokeStyle='rgba(30,15,5,.7)'; g.strokeText('HIER RUBBELN',PW/2,PH/2);
  g.fillStyle='#fff'; g.fillText('HIER RUBBELN',PW/2,PH/2);
  g.globalCompositeOperation='destination-out';
  g.strokeStyle='#000'; g.fillStyle='#000';
}

/** Ein Rubbelschritt von (x0,y0) nach (x1,y1): Münzkante mit ausgefransten Rillen. */
function erase(v,x0,y0,x1,y1){
  const g=v.canvas.getContext('2d'), d=Math.hypot(x1-x0,y1-y0);
  const ang=d>.5?Math.atan2(y1-y0,x1-x0):-.6, nx=-Math.sin(ang), ny=Math.cos(ang);
  g.lineCap='round';
  g.lineWidth=BRUSH*1.15; g.globalAlpha=.92;                      // Kern
  g.beginPath(); g.moveTo(x0,y0); g.lineTo(x1+.1,y1); g.stroke();
  for(let i=0;i<11;i++){                                          // Rillen am Rand
    const o=(Math.random()-.5)*BRUSH*2.1, j=()=>(Math.random()-.5)*7;
    g.lineWidth=.8+Math.random()*3.5; g.globalAlpha=.35+Math.random()*.6;
    g.beginPath(); g.moveTo(x0+nx*o+j(),y0+ny*o+j()); g.lineTo(x1+nx*o+j(),y1+ny*o+j()); g.stroke();
  }
  g.globalAlpha=1;
  const cw=PW/COLS, ch=PH/ROWS;
  for(let r=Math.max(0,Math.floor((y1-BRUSH)/ch)); r<=Math.min(ROWS-1,Math.floor((y1+BRUSH)/ch)); r++)
    for(let c=Math.max(0,Math.floor((x1-BRUSH)/cw)); c<=Math.min(COLS-1,Math.floor((x1+BRUSH)/cw)); c++){
      const i=r*COLS+c;
      if(!v.cells[i] && Math.hypot((c+.5)*cw-x1,(r+.5)*ch-y1)<=BRUSH*.8){ v.cells[i]=1; v.count++; }
    }
}
/** Zusammenhängender Strich, damit schnelle Bewegungen keine Lücken lassen. */
function stroke(v,x,y){
  let from=v.last||{x,y};
  const d=Math.hypot(x-from.x,y-from.y), n=Math.max(1,Math.ceil(d/8));
  for(let i=1;i<=n;i++){
    const px=v.last?v.last.x:x, py=v.last?v.last.y:y;
    const nx=from.x+(x-from.x)*i/n, ny=from.y+(y-from.y)*i/n;
    erase(v,px,py,nx,ny); v.last={x:nx,y:ny};
  }
  if(d>1){
    scratchSound(d);
    const rc=v.canvas.getBoundingClientRect();
    emit(rc.left+x*rc.width/PW, rc.top+y*rc.height/PH, 3, v.t.foil, 2.5, 2);
  }
  if(v.count/v.cells.length>=NEEDED) finish(v);
}
/** Teilweise gerubbelte Fläche speichern bzw. wiederherstellen. */
function keepProgress(){
  if(!cur||!cur.k||cur.done) return;
  cur.k.cleared=cur.cells.join(''); save();
}
function restore(v){
  const s=v.k.cleared; if(!s) return;
  const g=v.canvas.getContext('2d'), cw=PW/COLS, ch=PH/ROWS;
  for(let i=0;i<s.length;i++) if(s[i]==='1'){
    v.cells[i]=1; v.count++; g.fillRect(i%COLS*cw-1,Math.floor(i/COLS)*ch-1,cw+2,ch+2);
  }
}

function enableScratch(v){
  const c=v.canvas; let finger=null;               // aktiver Zeiger, solange gedrückt
  v.play.classList.add('live');
  const pos=e=>{ const r=c.getBoundingClientRect(); return [(e.clientX-r.left)*PW/r.width,(e.clientY-r.top)*PH/r.height]; };
  const coin=$('#coin');
  const moveCoin=e=>{ coin.hidden=v.done; coin.style.left=e.clientX+'px'; coin.style.top=e.clientY+'px'; };
  const stop=()=>{ if(finger===null) return; finger=null; v.last=null; coin.classList.remove('down'); stopRub(); keepProgress(); };
  c.addEventListener('pointerdown',e=>{
    if(v.done || e.button!==0 || finger!==null) return;     // nur linke Taste bzw. erster Finger
    e.preventDefault(); finger=e.pointerId;
    try{c.setPointerCapture(e.pointerId);}catch(_){}
    cancelAnimationFrame(v.auto); v.auto=0;
    audio(); coin.classList.add('down'); moveCoin(e); v.last=null; stroke(v,...pos(e));
  });
  c.addEventListener('pointermove',e=>{
    moveCoin(e);
    if(v.done || e.pointerId!==finger) return;
    if(!(e.buttons&1)) return stop();                       // Taste losgelassen
    stroke(v,...pos(e));
  });
  ['pointerup','pointercancel','lostpointercapture'].forEach(n=>c.addEventListener(n,e=>{ if(e.pointerId===finger) stop(); if(e.pointerType!=='mouse') coin.hidden=true; }));
  c.addEventListener('pointerleave',()=>{ if(finger===null) coin.hidden=true; });
  c.addEventListener('contextmenu',e=>e.preventDefault());
  addEventListener('blur',stop);
}

/** Die Münze rubbelt selbst (Komfort und Tastaturbedienung). */
function autoScratch(){
  const v=cur; if(!v||!v.k||v.done||v.auto) return;
  let step=0; v.last=null;
  const run=()=>{
    if(v!==cur||v.done) return;
    for(let i=0;i<3&&!v.done;i++){
      const row=Math.floor(step/12), f=(step%12)/11;
      stroke(v, (row%2?1-f:f)*PW, 20+row*40); step++;
    }
    if(!v.done && step<108) v.auto=requestAnimationFrame(run);
  };
  v.auto=requestAnimationFrame(run);
}

/* =========================================================
   H. Auswertung
   ========================================================= */
const fxColors=t=>[t.foil[0],t.foil[1],'#ffd45a','#fff1b8'];
function finish(v){
  if(v.done) return;
  v.done=true;
  const {t,k}=v, prize=k.prize, net=prize-t.price;
  v.canvas.style.opacity=0; v.canvas.style.pointerEvents='none';
  v.play.classList.remove('live'); $('#coin').hidden=true;
  // Gewinnfelder hervorheben
  if(prize){
    const sel = t.mode==='numbers' ? '.grid .cell' : t.mode==='rows' ? `.cell[data-row="${k.rows.findIndex(r=>r.s.every(s=>s===r.s[0]))}"]`
              : t.mode==='find' ? `.cell[data-s="${t.icon}"]` : `.cell[data-v="${k.base}"]`;
    v.el.querySelectorAll(sel).forEach(c=>{ if(t.mode!=='numbers' || k.lucky.includes(+c.dataset.n)) c.classList.add('hit'); });
    if(k.mult>1) v.el.querySelector('.mult').classList.add('hit');
  }
  showWinMarks(v);
  stopRub();
  // Buchhaltung
  S.money+=prize;
  const st=S.stats;
  st.opened++; st.won+=prize; st.best=Math.max(st.best,prize); st.lost+=Math.max(0,-net);
  const d=day(); d.opened++; d.won+=prize;
  if(prize) S.top=[...S.top,{id:t.id,prize}].sort((a,b)=>b.prize-a.prize).slice(0,5);
  S.history.unshift({id:t.id,prize,price:t.price}); S.history.length=Math.min(S.history.length,50);
  delete S.pending[t.id]; save();

  const cls = !prize?'lose' : net>0?'win':'part';
  const title = !prize?'Niete' : net>0?'Gewonnen!' : net===0?'Einsatz zurück':'Trostgewinn';
  const stamp=document.createElement('div');
  stamp.className='stamp '+cls; stamp.setAttribute('role','status');
  stamp.innerHTML=`${title}<small>${prize?'+'+eur(prize):'−'+eur(t.price)}</small>`;
  v.el.appendChild(stamp);

  const big=prize>=t.price*10;
  if(prize>=t.price && prize) sfx.win(big); else if(!prize) sfx.lose(); else sfx.swap();
  if(prize){
    const r=v.el.getBoundingClientRect();
    emit(r.left+r.width/2, r.top+r.height/2, big?220:net>0?60:20, fxColors(t), big?13:7, big?6:4, t.shape, t.grav);
    flyCoins(v.play, big?18:net>0?10:5);
    $('#wallet').classList.remove('up'); void $('#wallet').offsetWidth; $('#wallet').classList.add('up');
  }
  if(big){
    const b=$('#banner'); b.textContent=prize>=t.price*50?'JACKPOT!':'GROSSGEWINN!'; b.hidden=false;
    setTimeout(()=>b.hidden=true,2600);
    let n=0; const rain=setInterval(()=>{ emit(Math.random()*innerWidth,t.grav<=0?innerHeight*.9:-10,16,fxColors(t),5,6,t.shape,t.grav); if(++n>10) clearInterval(rain); },160);
  }
  updateUI();
}

/* =========================================================
   I. Oberfläche
   ========================================================= */
function fit(){
  if(!cur) return;
  const h=$('#holder');
  const z=Math.max(.3, Math.min(h.clientWidth/412, h.clientHeight/576, 1.35));
  cur.el.style.setProperty('--s', z); h.style.setProperty('--s', z);
}
/** Legt das Los der gewählten Sorte auf den Tisch. anim: 'left' | 'right' | 'buy' */
function showTicket(anim){
  const t=def(S.sel), old=cur;
  if(old) cancelAnimationFrame(old.auto);
  cur=buildTicket(t);
  $('#holder').appendChild(cur.el);
  paintFoil(cur);
  if(cur.k){ restore(cur); enableScratch(cur); }
  fit();
  $('#coin').hidden=true;
  $('#lamp').style.setProperty('--glow',t.c1);
  const s=`scale(${cur.el.style.getPropertyValue('--s')})`;
  if(old){
    old.el.style.pointerEvents='none';
    if(calm || !anim) old.el.remove();
    else{
      const dir=anim==='left'?1:-1;
      old.el.animate([{},{transform:`translateX(${dir*innerWidth}px) rotate(${dir*18}deg) ${s}`,opacity:0}],{duration:420,easing:'ease-in',fill:'forwards'}).onfinish=()=>old.el.remove();
    }
  }
  if(!calm && anim){
    const from = anim==='buy' ? `translateY(${innerHeight*.7}px) rotate(-22deg) ${s} scale(.35)`
                              : `translateX(${(anim==='left'?-1:1)*innerWidth}px) rotate(${anim==='left'?-14:14}deg) ${s}`;
    cur.el.animate([{transform:from},{transform:`rotate(1.5deg) ${s} scale(1.03)`,offset:.82},{transform:s}],{duration:560,easing:'cubic-bezier(.2,.7,.3,1)'});
  }
  updateUI();
}
function select(id){
  if(id===S.sel) return;
  keepProgress();
  const dir = TICKETS.indexOf(def(id))>TICKETS.indexOf(def(S.sel)) ? 'right':'left';
  S.sel=id; save(); sfx.swap(); showTicket(dir);
}
function buy(){
  const t=def(S.sel);
  if(S.pending[t.id] || S.money<t.price) return;
  S.money-=t.price; S.stats.spent+=t.price; day().spent+=t.price;
  S.pending[t.id]=makeTicket(t); save();
  sfx.buy(); showTicket('buy');
}

const statBoxes=list=>list.map(([l,v,c=''])=>`<div><span>${l}</span><strong class="${c}">${v}</strong></div>`).join('');
const signed=v=>(v<0?'−':'+')+short(Math.abs(v));
const lineItem=(id,text,cls,tip='')=>{ const d=def(id); return `<li><i style="background:linear-gradient(${d.c1},${d.c2})"></i>${d.name}<em class="${cls}" title="${tip}">${text}</em></li>`; };
const STAT_TABS={today:'Heute', lots:'Lose', job:'Arbeit', log:'Historie'};
function renderStats(){
  const st=S.stats, w=S.work, bal=st.won-st.spent;
  $('#statTabs').innerHTML=Object.entries(STAT_TABS).map(([k,n])=>`<button data-tab="${k}" aria-pressed="${S.tab===k}">${n}</button>`).join('');
  let h='';
  if(S.tab==='today'){
    const d=day(), inc=d.won+d.work, out=d.spent+d.upgrades;
    h=`<div class="stats">${statBoxes([['Einnahmen',short(inc),'pos'],['Ausgaben',short(out),'neg'],['aus Losen',short(d.won)],['aus Arbeit',short(d.work)],['Lose gekauft für',short(d.spent)],['Upgrades',short(d.upgrades)],['Lose geöffnet',d.opened],['Tagesbilanz',signed(inc-out),inc<out?'neg':'pos']])}</div>
      <h3>Frühere Tage</h3><ul>${Object.keys(S.days).sort().reverse().slice(1,8).map(k=>{const x=S.days[k], b=x.won+x.work-x.spent-x.upgrades; return `<li>${k.split('-').reverse().join('.')}<em class="${b<0?'neg':'pos'}">${signed(b)}</em></li>`}).join('')||'<li>Noch keine.</li>'}</ul>`;
  }else if(S.tab==='lots'){
    h=`<div class="stats">${statBoxes([['Geöffnete Lose',st.opened.toLocaleString('de-DE')],['Größter Gewinn',short(st.best)],['Gesamtgewinn',short(st.won),'pos'],['Gesamtverlust',short(st.lost),'neg'],['Eingesetzt',short(st.spent)],['Bilanz',signed(bal),bal<0?'neg':'pos']])}</div>
      <h3>Größte Gewinne</h3><ul>${S.top.map(x=>lineItem(x.id,short(x.prize),'pos')).join('')||'<li>Noch keine Gewinne.</li>'}</ul>`;
  }else if(S.tab==='job'){
    const total=st.won+w.earned, part=total?st.won/total*100:50;
    h=`<h3>Womit du Geld verdient hast</h3><div class="split"><i style="width:${part}%"></i><b style="flex:1"></b></div>
      <div class="stats">${statBoxes([['Durch Rubbellose',short(st.won)],['Durch Arbeit',short(w.earned)],['Schichten',w.shifts],['Bestellungen',w.orders],['Perfekt',w.perfect],['Beste Schicht',short(w.best)]])}</div>`;
  }else{
    h=`<h3>Gewinnhistorie</h3><ul>${S.history.map(x=>{const n=x.prize-x.price; return lineItem(x.id,signed(n),n<0?'neg':'pos','Auszahlung '+eur(x.prize))}).join('')||'<li>Noch keine Lose geöffnet.</li>'}</ul>`;
  }
  $('#panel').innerHTML=h;
}
function renderDock(){
  $('#tabs').innerHTML=Object.entries(THEMES).map(([k,n])=>`<button data-theme-id="${k}" aria-pressed="${S.theme===k}">${n}${TICKETS.some(t=>t.theme===k&&S.pending[t.id])?' •':''}</button>`).join('');
  const d=$('#dock'); d.innerHTML='';
  TICKETS.filter(t=>t.theme===S.theme).forEach((t,i)=>{
    const b=document.createElement('button'), open=!!S.pending[t.id];
    b.className='stack'+(!open&&S.money<t.price?' poor':''); b.dataset.id=t.id;
    b.style.cssText=`${vars(t)};--tilt:${[-4,3,-2,4][i%4]}deg`;
    b.setAttribute('aria-pressed',t.id===S.sel);
    b.innerHTML=`<b>${t.name}</b><span>${eur(t.price)}</span>${icon(t.icon)}${open?'<i class="open">offen</i>':''}`;
    b.onclick=()=>select(t.id);
    d.appendChild(b);
  });
}
function updateUI(){
  showMoney(S.money);
  renderDock();
  // Knöpfe unter dem Los
  const t=def(S.sel), a=$('#actions'); a.innerHTML='';
  const add=(label,cls,fn,disabled)=>{ const b=document.createElement('button'); b.className=cls; b.textContent=label; b.onclick=fn; b.disabled=!!disabled; a.appendChild(b); };
  if(S.pending[t.id]) add('Automatisch rubbeln','ghost',autoScratch);
  else{
    const enough=S.money>=t.price;
    add(enough?`${cur&&cur.done?'Noch ein Los':'Los kaufen'} · ${eur(t.price)}`:`Es fehlen ${eur(t.price-S.money)}`,'cta',buy,!enough);
    if(!enough) add('Arbeiten gehen','cta',openKitchen);
  }
  add('Gewinnplan','ghost',showOdds);
  renderStats();
}

function dialog(html){ const d=$('#dlg'); d.innerHTML=html; d.showModal(); }
function showOdds(){
  const t=def(S.sel);
  const rows=t.odds.slice().reverse().map(([m,p])=>`<tr><td>${eur(m*t.price)}</td><td>${(p*100).toLocaleString('de-DE',{maximumFractionDigits:2})} %</td></tr>`).join('');
  const hit=t.odds.reduce((s,o)=>s+o[1],0), rtp=t.odds.reduce((s,o)=>s+o[0]*o[1],0);
  dialog(`<h2>Gewinnplan ${t.name}</h2><table>${rows}</table><p>Trefferquote ${Math.round(hit*100)} %, mittlere Auszahlung ${Math.round(rtp*100)} % des Preises.</p>
    <form method="dialog" class="dbtns"><button class="cta">Schließen</button></form>`);
}
function askReset(){
  dialog(`<h2>Spielstand löschen?</h2><p>Geld, Statistik und offene Lose gehen verloren. Auch Arbeitsfortschritt und Upgrades werden gelöscht. Du startest wieder mit 100 €.</p>
    <form method="dialog" class="dbtns"><button class="ghost">Abbrechen</button><button class="cta" id="doReset">Löschen</button></form>`);
  $('#doReset').onclick=()=>{ const muted=S.muted; S=fresh(); S.muted=muted; save(); cur.el.remove(); cur=null; showTicket(); };
}

/* =========================================================
   K. Cooking-Simulator
   ========================================================= */
/* Zutaten: [Name, Farbe, Form] */
const ING={
  bunB:['Brötchen unten','#d9963f','bunB'], patty:['Patty','#6b3a1e','patty'], cheese:['Käse','#ffc933','cheese'],
  salad:['Salat','#63b84a','salad'], tomato:['Tomate','#e0402f','slice'], onion:['Zwiebel','#c9a0dc','ring'], bunT:['Brötchen oben','#e0a04a','bunT'],
  fries:['Fritten','#f6c445','fries'], salt:['Salz','#f4f4f4','dots'], ketchup:['Ketchup','#c8161d','sauce'], mayo:['Mayo','#fff3c4','sauce'],
  cup:['Becher','#cfe6f2','cup'], ice:['Eiswürfel','#d8f4ff','cubes'], cola:['Cola','#4a2012','liquid'], limo:['Limo','#cfe84a','liquid'], juice:['O-Saft','#ff9e1f','liquid'],
  dough:['Teig','#ebc982','dough'], sauce:['Tomatensoße','#c93a22','psauce'], mozza:['Mozzarella','#fff0b8','pcheese'], salami:['Salami','#b3262b','top'],
  mushroom:['Pilze','#c9a887','top'], pepper:['Paprika','#3f9d3a','top'], bake:['Gebacken','#8a4b12','bake'],
  toast:['Toast','#d99a4e','toast'], ham:['Schinken','#e88a8f','ham'],
  milk:['Milch','#f7f3ea','liquid'], scoop:['Eiskugel','#ffe6b0','scoop'], berry:['Erdbeere','#e8456b','liquid'], choco:['Schoko','#5a2f17','liquid'], mix:['Gemixt','#d98aa0','liquid'],
  bowl:['Eisbecher','#b9d9ea','bowl'], soft:['Softeis','#fff1c9','soft'], topc:['Schokosoße','#4a2410','drizzle'], sprinkle:['Streusel','#ff5fa2','dots']
};
/* Geräte mit Garzeit. need = nötige abgeschlossene Bestellungen */
const STATIONS={
  grill:{name:'Grill', out:'patty', time:4.5, need:0},
  fryer:{name:'Fritteuse', out:'fries', time:4, need:0},
  tapC:{name:'Zapfhahn Cola', out:'cola', time:2, need:0},
  tapL:{name:'Zapfhahn Limo', out:'limo', time:2, need:0},
  tapJ:{name:'Zapfhahn Saft', out:'juice', time:2, need:0},
  toaster:{name:'Toaster', out:'toast', time:3, need:4},
  oven:{name:'Pizzaofen', out:'bake', time:5.5, need:8},
  mixer:{name:'Mixer', out:'mix', time:3, need:15},
  softice:{name:'Eismaschine', out:'soft', time:2.5, need:25}
};
const pick=a=>a[rnd(a.length)], some=(a,n)=>{const c=shuffle([...a]).slice(0,n); return a.filter(x=>c.includes(x));};
/* Gerichte: Zutaten in der geforderten Reihenfolge */
const DISHES={
  burger:{name:'Burger', needs:['grill'], make:l=>['bunB','patty',...some(['cheese','salad','tomato','onion'],1+l),'bunT']},
  fries:{name:'Pommes', needs:['fryer'], make:()=>['fries','salt',pick(['ketchup','mayo'])]},
  drink:{name:'Getränk', needs:['tapC'], make:()=>['cup',...(Math.random()<.5?['ice']:[]),pick(['cola','limo','juice'])]},
  sandwich:{name:'Sandwich', needs:['toaster'], make:l=>['toast',...some(['ham','cheese','salad','tomato'],2+(l>1)),'toast']},
  pizza:{name:'Pizza', needs:['oven'], make:l=>['dough','sauce','mozza',...some(['salami','mushroom','pepper'],l),'bake']},
  shake:{name:'Milchshake', needs:['mixer'], make:()=>['cup','milk','scoop',pick(['berry','choco']),'mix']},
  sundae:{name:'Eisbecher', needs:['softice'], make:()=>['bowl','soft','topc','sprinkle']}
};
const KITCHENS=[
  {id:'imbiss', name:'Imbissbude', level:'Leicht', need:0, orders:4, items:[1,1], time:26, pay:1, l:0, dishes:['burger','fries','drink','sandwich'], wall:'#2f6f73'},
  {id:'pizzeria', name:'Pizzeria Roma', level:'Mittel', need:8, orders:5, items:[1,2], time:23, pay:1.7, l:1, dishes:['pizza','drink','sandwich','burger','shake'], wall:'#8a3324'},
  {id:'diner', name:'Sternediner', level:'Schwer', need:25, orders:6, items:[2,3], time:19, pay:2.8, l:2, dishes:['burger','pizza','fries','drink','sandwich','shake','sundae'], wall:'#2b2450'}
];
const UPGRADES={
  speed:{name:'Turbo-Geräte', text:'Garzeit 15 % kürzer je Stufe', cost:[150,600,2500]},
  safe:{name:'Temperaturregler', text:'Länger Zeit, bevor etwas anbrennt', cost:[120,500,2000]},
  patience:{name:'Gemütliche Theke', text:'Kunden warten 15 % länger je Stufe', cost:[200,800,3000]},
  tips:{name:'Trinkgeldglas', text:'15 % mehr Lohn je Stufe', cost:[250,1500,8000]},
  guide:{name:'Rezept-Assistent', text:'Die nächste Zutat leuchtet', cost:[300]}
};
const BASE_PAY=16;
const done=()=>S.work.orders;
const lvl=id=>S.up[id]||0;

/* ---------- Zeichnen ---------- */
/** Fertiges bzw. halbfertiges Gericht als SVG (200×170). */
const PLATE='<ellipse cx="100" cy="153" rx="92" ry="15" fill="#000" opacity=".25"/><ellipse cx="100" cy="147" rx="92" ry="21" fill="#f7f4ee" stroke="#3a2014" stroke-width="2"/><ellipse cx="100" cy="145" rx="72" ry="13" fill="#e4ded2"/><ellipse cx="100" cy="145" rx="84" ry="17" fill="none" stroke="#3f74a8" stroke-width="3"/><path d="M28 140q14-9 40-11" stroke="#fff" stroke-width="4" fill="none" stroke-linecap="round"/>';
function dishSVG(layers){
  if(!layers.length) return '<svg class="dish" viewBox="0 0 200 170">'+PLATE+'</svg>';
  const has=k=>layers.includes(k), col=k=>ING[k][1];
  let s='<svg class="dish" viewBox="0 0 200 170">'+PLATE;
  if(has('dough')){                                     // Pizza von oben
    const baked=has('bake');
    s+=`<circle cx="100" cy="85" r="78" fill="${baked?'#c88a3a':'#ebc982'}"/>`;
    layers.forEach((k,i)=>{
      if(k==='sauce') s+=`<circle cx="100" cy="85" r="66" fill="${col(k)}"/>`;
      else if(k==='mozza') s+=`<circle cx="100" cy="85" r="60" fill="${baked?'#f7c948':col(k)}"/>`;
      else if(ING[k][2]==='top') for(let j=0;j<7;j++){ const a=j*.9+i*1.7, r=12+(j*17+i*9)%42; s+=`<circle cx="${100+r*Math.cos(a)}" cy="${85+r*Math.sin(a)}" r="9" fill="${col(k)}" stroke="#0004"/>`; }
    });
  }else if(has('cup')||has('bowl')||has('milk')){        // Glas oder Eisbecher
    const bowl=has('bowl');
    let y=148;
    s+=bowl?'<path d="M45 80h110q-8 62-55 62T45 80z" fill="#b9d9ea" opacity=".75"/>':'<path d="M55 30h90l-12 118H67z" fill="#cfe6f2" opacity=".4" stroke="#fff" stroke-width="3"/>';
    layers.forEach(k=>{
      const f=ING[k][2];
      if(f==='liquid'){ const h=k==='milk'?55:k==='mix'?0:42; if(k==='mix') s+='<path d="M60 70h80l-7 76H67z" fill="#e79ab0"/><ellipse cx="100" cy="70" rx="40" ry="9" fill="#fbe3ea"/>'; else { y-=h; s+=`<path d="M${66-(148-y)*.07} ${y}h${68+(148-y)*.14}l${-h*.1} ${h}h${-68-(148-y)*.14+h*.2}z" fill="${col(k)}" opacity=".9"/>`; } }
      if(f==='cubes') for(let j=0;j<4;j++) s+=`<rect x="${72+j*15}" y="${52+(j%2)*14}" width="18" height="18" rx="4" fill="#e8fbff" opacity=".85" transform="rotate(${j*19} ${80+j*15} 65)"/>`;
      if(f==='scoop') s+=`<circle cx="100" cy="66" r="22" fill="${col(k)}"/>`;
      if(f==='soft') s+='<path d="M55 82q10-22 30-18-8-20 17-24-4-20 6-28 4 18 14 26 14 10 4 24 20 0 19 20z" fill="#fff1c9"/>';
      if(f==='drizzle') s+='<path d="M80 58q14 14 22 0t24 10M70 76q16 10 30-2t36 6" stroke="#4a2410" stroke-width="7" fill="none" stroke-linecap="round"/>';
      if(f==='dots') for(let j=0;j<16;j++) s+=`<rect x="${70+(j*23)%62}" y="${40+(j*13)%40}" width="7" height="3" fill="${['#ff5fa2','#4ad1ff','#ffe14a','#7be36b'][j%4]}" transform="rotate(${j*40} ${73+(j*23)%62} ${41+(j*13)%40})"/>`;
    });
  }else if(has('fries')){                                // Pommestüte
    for(let j=0;j<17;j++) s+=`<rect x="${58+j*5}" y="${40+(j*29)%34}" width="9" height="70" rx="2" fill="${j%2?'#f6c445':'#ffd766'}" transform="rotate(${(j-8)*3} ${62+j*5} 110)"/>`;
    s+='<path d="M50 85q50 18 100 0l-14 66H64z" fill="#c8161d"/><path d="M82 95l6 56h24l6-56q-18 6-36 0z" fill="#fff" opacity=".9"/>';
    if(has('salt')) for(let j=0;j<22;j++) s+=`<circle cx="${62+(j*31)%76}" cy="${38+(j*17)%40}" r="1.800" fill="#fff"/>`;
    ['ketchup','mayo'].forEach(k=>{ if(has(k)) s+=`<path d="M64 62q10-14 20 0t20 0 20 0 16-4" stroke="${col(k)}" stroke-width="7" fill="none" stroke-linecap="round"/>`; });
  }else{                                                 // Gestapelt: Burger, Sandwich
    let y=146;
    for(const k of layers){
      const f=ING[k][2], c=col(k);
      if(f==='bunB'){ y-=18; s+=`<path d="M40 ${y}h120v6q0 12-16 12H56q-16 0-16-12z" fill="${c}"/>`; }
      else if(f==='bunT'){ y-=40; s+=`<path d="M40 ${y+40}q0-40 60-40t60 40z" fill="${c}"/>`+[70,95,120,83,108].map((x,i)=>`<ellipse cx="${x}" cy="${y+10+(i>2)*9}" rx="3.500" ry="2" fill="#fff1cf"/>`).join(''); }
      else if(f==='patty'){ y-=16; s+=`<rect x="42" y="${y}" width="116" height="17" rx="8" fill="${c}"/><path d="M55 ${y+4}l10 8M85 ${y+4}l10 8M115 ${y+4}l10 8" stroke="#2c1308" stroke-width="3"/>`; }
      else if(f==='cheese'){ y-=6; s+=`<path d="M40 ${y}h120v7h-26l-10 14-10-14H40z" fill="${c}"/>`; }
      else if(f==='salad'){ y-=9; s+=`<path d="M36 ${y+6}q10-12 20-2t20 0 20 0 20 0 20 0 28 2v7H36z" fill="${c}"/>`; }
      else if(f==='slice'){ y-=8; s+=[48,84,120].map(x=>`<rect x="${x}" y="${y}" width="34" height="9" rx="4" fill="${c}"/>`).join(''); }
      else if(f==='ring'){ y-=6; s+=[55,85,115].map(x=>`<ellipse cx="${x+15}" cy="${y+4}" rx="17" ry="4" fill="none" stroke="${c}" stroke-width="3"/>`).join(''); }
      else if(f==='toast'){ y-=17; s+=`<rect x="42" y="${y}" width="116" height="17" rx="4" fill="#f1d29a" stroke="${c}" stroke-width="4"/>`; }
      else if(f==='ham'){ y-=8; s+=`<path d="M40 ${y+3}q30-7 60 0t60 0v6q-30 7-60 0t-60 0z" fill="${c}"/>`; }
      else { y-=10; s+=`<rect x="70" y="${y}" width="60" height="10" rx="4" fill="${c}"/>`; }  // falsch platzierte Zutat
    }
  }
  return s+'</svg>';
}
const ingIcon=k=>pieceSVG(k,'ing');
const stationSVG=stationArt, customerSVG=customerArt;

/* ---------- Ansichten ---------- */
const room=$('#kitchen');
let shift=null, loop=0, lastT=0;
function wipe(change){
  const d=$('#door');
  if(calm){ change(); return; }
  d.className='closing'; sfx.swap();
  setTimeout(()=>{ change(); d.className='opening'; setTimeout(()=>d.className='',420); },400);
}
function openKitchen(){ keepProgress(); stopRub(); wipe(()=>{ room.hidden=false; $('#app').inert=true; lobby(); }); }
function closeKitchen(){ wipe(()=>{ room.hidden=true; $('#app').inert=false; $('#banner').hidden=true; showTicket(); }); }

function lobby(){
  shift=null; clearInterval(loop);
  room.style.setProperty('--wall','#3a4a55');
  const w=S.work;
  room.innerHTML=kitchenScene('#3a5563')+`<div class="kbar"><h2>Jobbörse</h2><span class="kmoney">${eur(S.money)}</span><button class="ghost" data-act="leave">Zum Rubbeltisch</button></div>
  <div class="kscroll">
    <h3>Küche wählen und Schicht starten</h3>
    <div class="cards">${KITCHENS.map(k=>{const open=done()>=k.need; return `<button class="kcard" data-act="start" data-id="${k.id}" style="--wall:${k.wall}" ${open?'':'disabled'}>
      <b>${k.name}</b><span>${k.level} · ${k.orders} Bestellungen · Lohnfaktor ×${k.pay.toLocaleString('de-DE')}</span><em>${open?'Schicht starten':`Ab ${k.need} Bestellungen (${done()}/${k.need})`}</em></button>`}).join('')}</div>
    <h3>Küchenausrüstung</h3>
    <div class="gear">${Object.entries(STATIONS).map(([id,s])=>`<div class="${done()>=s.need?'':'locked'}">${stationSVG(id)}<b>${s.name}</b><span>${done()>=s.need?'Freigeschaltet':`ab ${s.need} Bestellungen`}</span></div>`).join('')}</div>
    <h3>Upgrade-Shop</h3>
    <div class="cards">${Object.entries(UPGRADES).map(([id,u])=>{const n=lvl(id), c=u.cost[n]; return `<div class="ucard"><b>${u.name}</b><span>${u.text}</span><span>Stufe ${n} von ${u.cost.length}</span>
      <button class="cta" data-act="buyup" data-id="${id}" ${c===undefined||S.money<c?'disabled':''}>${c===undefined?'Voll ausgebaut':'Kaufen · '+eur(c)}</button></div>`}).join('')}</div>
    <h3>Deine Arbeit</h3>
    <div class="stats wide">${statBoxes([['Schichten',w.shifts],['Abgeschlossene Bestellungen',w.orders],['Perfekte Bestellungen',w.perfect],['Verpasste Kunden',w.missed],['Verdient',short(w.earned),'pos'],['Beste Schicht',short(w.best)]])}</div>
  </div>`;
}

function startShift(k){
  shift={k, n:0, earned:0, log:[], st:{}, over:false};
  S.job={earned:0}; save();
  room.style.setProperty('--wall',k.wall);
  const stations=Object.keys(STATIONS).filter(id=>done()>=STATIONS[id].need && kitchenUses(k,id));
  stations.forEach(id=>shift.st[id]={on:false,t:0});
  shift.stations=stations;
  shift.dishes=k.dishes.filter(d=>DISHES[d].needs.every(n=>done()>=STATIONS[n].need));
  const shelf=['bunB','cheese','salad','tomato','onion','bunT','salt','ketchup','mayo','cup','ice','dough','sauce','mozza','salami','mushroom','pepper','ham','milk','scoop','berry','choco','bowl','topc','sprinkle'];
  const usable=new Set(); shift.dishes.forEach(d=>{ for(let i=0;i<40;i++) DISHES[d].make(k.l).forEach(x=>usable.add(x)); });
  room.innerHTML=kitchenScene(k.wall)+`<div class="kbar"><h2>${k.name}</h2><span id="progress"></span><span class="kmoney" id="earned"></span><button class="ghost" data-act="quit">Feierabend</button></div>
  <div class="floor">
    <div class="orderrow"><div id="customer"></div><div id="order"></div></div>
    <div class="work">
      <section class="zone cook"><h3>Herd &amp; Geräte</h3><div class="stations">${stations.map(id=>`<button class="station" data-act="station" data-id="${id}">${stationSVG(id)}<b>${STATIONS[id].name}</b><span class="meter"><i></i></span><small></small></button>`).join('')}</div></section>
      <section class="board"><div class="cutting"><svg class="knife" viewBox="0 0 30 120" aria-hidden="true"><path d="M9 4q16 20 13 66H9z" fill="#e8eef2" stroke="#3a2014" stroke-width="1.600"/><rect x="8" y="70" width="15" height="46" rx="7" fill="#4a2c18" stroke="#3a2014"/><circle cx="15.500" cy="84" r="2" fill="#e9b956"/><circle cx="15.500" cy="102" r="2" fill="#e9b956"/></svg>
          <div id="plate" title="Teller: aufs Tablett oder zum Gast ziehen"></div></div>
        <div id="tray" title="Tablett"></div>
        <div class="bbtns"><button class="ghost" data-act="trash">Wegwerfen</button><button class="ghost" data-act="tray">Aufs Tablett</button><button class="cta" data-act="serve">Servieren</button></div>
        <div id="note" role="status">Zieh Zutaten auf den Teller oder tipp sie an.</div></section>
      <section class="zone pantry"><h3>Vorrat</h3><div class="shelf">${shelf.filter(x=>usable.has(x)).map(x=>`<button data-act="add" data-id="${x}">${ingredientSVG(x)}<span>${ING[x][0]}</span></button>`).join('')}</div></section>
    </div>
  </div>`;
  nextOrder();
  lastT=performance.now(); clearInterval(loop); loop=setInterval(step,100);
}
const kitchenUses=(k,st)=>k.dishes.some(d=>d==='drink'?st.startsWith('tap'):DISHES[d].needs.includes(st));

function nextOrder(){
  if(shift.n>=shift.k.orders) return endShift();
  const k=shift.k, count=k.items[0]+rnd(k.items[1]-k.items[0]+1);
  const items=Array.from({length:count},()=>{const d=pick(shift.dishes); return {d, need:DISHES[d].make(k.l)};});
  const total=(k.time*count+6)*(1+.15*lvl('patience'));
  shift.order={items,total,left:total,c:{skin:pick(['#f4c9a0','#d99b6c','#8d5a3b','#ffd9b8']),hair:pick(['#2b1a10','#a4561f','#e0b84c','#555','#8a2be2']),shirt:pick(['#e05a47','#3b82c4','#4c9a5b','#c78a2c'])}, mood:-1};
  shift.plate=[]; shift.tray=[]; shift.n++;
  $('#progress').textContent=`Kunde ${shift.n} von ${k.orders}`;
  $('#order').innerHTML=`<div class="timer"><i></i></div>`+items.map((it,i)=>`<div class="slip" data-i="${i}"><b>${DISHES[it.d].name}</b><ol>${it.need.map(x=>`<li>${ingIcon(x)}${ING[x][0]}</li>`).join('')}</ol></div>`).join('');
  drawPlate(); step();
}
function drawPlate(){
  $('#plate').innerHTML=dishSVG(shift.plate.map(x=>x.k))+`<p>${shift.plate.map(x=>ING[x.k][0]+(x.q<1?' (nicht optimal)':'')).join(' › ')||'Leerer Teller'}</p>`;
  $('#tray').innerHTML=shift.tray.map(d=>`<div>${dishSVG(d.map(x=>x.k))}</div>`).join('');
  $('#earned').textContent='Lohn '+eur(shift.earned);
  const i=shift.tray.length;
  room.querySelectorAll('.slip').forEach((slip,n)=>{
    slip.classList.toggle('active',n===i);
    slip.classList.toggle('ready',n<i);
    slip.querySelectorAll('li').forEach((li,j)=>li.classList.toggle('ok', n<i || (n===i && shift.plate[j]?.k===shift.order.items[n].need[j])));
  });
  const goal=shift.order.items[i];
  $('.cutting').classList.toggle('complete', !!goal && goal.need.length===shift.plate.length && goal.need.every((x,j)=>shift.plate[j].k===x));
  // Rezept-Assistent: nächste Zutat des aktuellen Gerichts hervorheben
  const it=shift.order.items[shift.tray.length];
  room.querySelectorAll('.next').forEach(e=>e.classList.remove('next'));
  if(it && lvl('guide')){
    const need=it.need[shift.plate.length];
    const st=shift.stations.find(id=>STATIONS[id].out===need);
    const el=need&&room.querySelector(st?`.station[data-id="${st}"]`:`.shelf [data-id="${need}"]`);
    if(el) el.classList.add('next');
  }
}
function say(text,cls){ const n=$('#note'); if(n){ n.textContent=text; n.className=cls||''; } }

/* Gerät: erster Klick startet, zweiter Klick holt das Ergebnis heraus */
function useStation(id){
  const s=shift.st[id], def_=STATIONS[id];
  if(!s.on){ s.on=true; s.t=0; (DEVICE_SOUND[id]||(()=>foodSound(def_.out)))(); say(def_.name+' läuft. Im grünen Bereich noch einmal antippen.'); return; }
  const p=s.t/duration(id);
  if(p<.7){ say('Noch nicht fertig.','neg'); return; }
  const q = p<1 ? .6 : p<=burnAt() ? 1 : .2;
  s.on=false; s.t=0;
  if(q===1&&!id.startsWith('tap'))
    return timingGame(def_.name+': im grünen Bereich stoppen', r=>{ addIng(def_.out,RATING[r][1],RATING[r][2]); say(RATING[r][0]+'!', r==='miss'?'neg':'pos'); });
  addIng(def_.out,q);
  say(q===1?'Perfekt gegart!':q===.6?'Etwas zu früh.':'Angebrannt. Das merkt der Kunde.', q===1?'pos':'neg');
}
const duration=id=>STATIONS[id].time*(1-.15*lvl('speed'));
const burnAt=()=>1.6+.3*lvl('safe');
function addIng(k,q,b=0){
  if(shift.plate.length>=9) return say('Der Teller ist voll.','neg');
  shift.plate.push({k,q,b}); foodSound(k); drawPlate(); dropOnPlate(k);
}

function step(){
  if(!shift||shift.over) return;
  const now=performance.now(), dt=document.hidden?0:Math.min(.25,(now-lastT)/1000); lastT=now;
  const o=shift.order; o.left-=dt;
  for(const id of shift.stations){
    const s=shift.st[id], el=room.querySelector(`.station[data-id="${id}"]`);
    if(s.on) s.t+=dt;
    const p=s.t/duration(id), state=!s.on?'':p<.7?'cooking':p<1?'almost':p<=burnAt()?'ready':'burnt';
    el.dataset.state=state;
    el.style.setProperty('--p', Math.min(1,p).toFixed(3));
    el.querySelector('.meter i').style.width=Math.min(100,p/burnAt()*100)+'%';
    el.querySelector('small').textContent={'':'Starten',cooking:'Gart …',almost:'Gleich fertig',ready:'Jetzt!',burnt:'Verbrannt'}[state];
  }
  const f=Math.max(0,o.left/o.total), bar=room.querySelector('.timer i');
  bar.style.width=f*100+'%'; bar.style.background=f>.5?'#3fae4c':f>.2?'#e3a21a':'#d8362a';
  const mood=f>.5?0:f>.2?1:2;
  if(mood!==o.mood){ o.mood=mood; $('#customer').innerHTML=customerSVG(o.c,mood); }
  if(o.left<=0) serve(true);
}

/** Bewertet ein Gericht: Anteil richtiger Zutaten an der richtigen Stelle. */
function rate(need,got){
  let sum=0; need.forEach((k,i)=>{ if(got[i]&&got[i].k===k) sum+=got[i].q; });
  return sum/Math.max(need.length,got.length);
}
function payFor(order,dishes,timeout){
  const open=[...dishes];
  let sum=0, exact=0;
  for(const it of order.items){                 // jedem Wunsch das beste Gericht zuordnen
    let bi=-1, bs=0;
    open.forEach((d,i)=>{ const r=rate(it.need,d); if(r>bs){bs=r;bi=i;} });
    if(bi>=0){ open.splice(bi,1); sum+=bs; if(bs===1) exact++; }
  }
  const score=Math.max(0,sum/order.items.length - open.length*.15);
  const perfect=exact===order.items.length && !open.length;
  const factor=shift.k.pay*(1+.15*lvl('tips'));
  const full=BASE_PAY*order.items.length*factor;
  const base=Math.round(full*score*(timeout?.4:1));
  const speed=!timeout&&score>=.66 ? Math.round(full*.6*Math.max(0,order.left/order.total)) : 0;
  const bonus=!timeout&&perfect ? Math.round(full*.35) : 0;
  const used=dishes.flat().filter(x=>x.b);
  const tip=!timeout&&score>=.66 ? Math.round(full*Math.min(.3,used.reduce((n,x)=>n+x.b,0)/order.items.length)) : 0;
  return {score,perfect:perfect&&!timeout,base,speed,bonus,tip,total:base+speed+bonus+tip};
}
function serve(timeout){
  const dishes=[...shift.tray]; if(shift.plate.length) dishes.push(shift.plate);
  if(!timeout && !dishes.length) return say('Du hast noch nichts zubereitet.','neg');
  const r=payFor(shift.order,dishes,timeout);
  shift.earned+=r.total; shift.log.push({...r,timeout});
  if(dishes.length && r.score>0){ S.work.orders++; } else S.work.missed++;
  if(r.perfect) S.work.perfect++;
  S.job={earned:shift.earned}; save();
  const msg=timeout?`Zeit abgelaufen: +${eur(r.total)}`:`${r.perfect?'Perfekt!':r.score>.6?'Gut.':'Das war nicht richtig.'} Lohn ${eur(r.base)}${r.speed?` + Tempo ${eur(r.speed)}`:''}${r.bonus?` + Perfekt ${eur(r.bonus)}`:''}${r.tip?` + Trinkgeld ${eur(r.tip)}`:''}`;
  r.perfect?sfx.win(false):r.total?sfx.buy():sfx.lose();
  if(r.perfect){ const b=$('#plate').getBoundingClientRect(); emit(b.left+b.width/2,b.top+40,40,['#ffd45a','#fff1b8','#8fe08a'],8,5,'coin',.25); }
  if(!timeout && dishes.length) flyDish(dishes, r);
  nextOrder();
  if(shift&&!shift.over){ say(msg,r.score>.6&&!timeout?'pos':'neg'); }
}
/** Schichtende: Lohn auf das Hauptkonto buchen und Abrechnung zeigen. */
function endShift(){
  if(!shift||shift.over) return;
  shift.over=true; clearInterval(loop);
  const sum=shift.earned;
  S.money+=sum; S.work.earned+=sum; S.work.best=Math.max(S.work.best,sum);
  if(shift.log.length) S.work.shifts++;
  day().work+=sum; delete S.job; save(); updateUI(); sfx.win(sum>0);
  const unlocked=[...KITCHENS.filter(k=>k.need&&done()>=k.need&&done()-shift.log.length<k.need), ...Object.values(STATIONS).filter(s=>s.need&&done()>=s.need&&done()-shift.log.length<s.need)];
  const total=k=>shift.log.reduce((a,l)=>a+l[k],0);
  room.innerHTML=kitchenScene(shift.k.wall)+`<div class="kbar"><h2>Feierabend</h2><span class="kmoney">${eur(S.money)}</span></div><div class="kscroll"><div class="bill">
    <h3>Lohnzettel · ${shift.k.name}</h3>
    <table><tr><td>Bediente Kunden</td><td>${shift.log.filter(l=>!l.timeout).length} von ${shift.k.orders}</td></tr><tr><td>Grundgehalt</td><td>${eur(total('base'))}</td></tr>
    <tr><td>Tempobonus</td><td>${eur(total('speed'))}</td></tr><tr><td>Bonus für perfekte Bestellungen</td><td>${eur(total('bonus'))}</td></tr><tr><th>Gutgeschrieben</th><th>${eur(sum)}</th></tr></table>
    ${unlocked.length?`<p class="pos">Neu freigeschaltet: ${unlocked.map(u=>u.name).join(', ')}</p>`:''}
    <div class="dbtns"><button class="ghost" data-act="lobby">Weiterarbeiten</button><button class="cta" data-act="leave">Zum Rubbeltisch</button></div></div></div>`;
}

room.addEventListener('click',e=>{
  const b=e.target.closest('[data-act]'); if(!b||b.disabled) return;
  const {act,id}=b.dataset;
  if(act==='leave') closeKitchen();
  else if(act==='lobby') lobby();
  else if(act==='start') wipe(()=>startShift(KITCHENS.find(k=>k.id===id)));
  else if(act==='buyup'){ const c=UPGRADES[id].cost[lvl(id)]; if(c===undefined||S.money<c) return; S.money-=c; S.up[id]=lvl(id)+1; day().upgrades+=c; save(); sfx.buy(); const y=room.querySelector('.kscroll').scrollTop; lobby(); room.querySelector('.kscroll').scrollTop=y; }
  else if(!shift||shift.over) return;
  else if(act==='quit') endShift();
  else if(act==='station') useStation(id);
  else if(act==='add') addIng(id,1);
  else if(act==='trash'){ shift.plate=[]; drawPlate(); say('Weggeworfen.'); }
  else if(act==='tray'){ if(!shift.plate.length) return say('Der Teller ist leer.','neg'); if(shift.tray.length>=3) return say('Das Tablett ist voll.','neg'); shift.tray.push(shift.plate); shift.plate=[]; drawPlate(); }
  else if(act==='serve') serve(false);
});

/* =========================================================
   J. Start
   ========================================================= */
$('#tabs').onclick=e=>{ const b=e.target.closest('[data-theme-id]'); if(b){ S.theme=b.dataset.themeId; save(); sfx.swap(); renderDock(); } };
$('#statTabs').onclick=e=>{ const b=e.target.closest('[data-tab]'); if(b){ S.tab=b.dataset.tab; save(); renderStats(); } };
$('#toWork').onclick=openKitchen;
const soundLabel=()=>{ $('#sound').textContent=S.muted?'Ton aus':'Ton an'; $('#sound').setAttribute('aria-pressed',!S.muted); };
$('#sound').onclick=()=>{ S.muted=!S.muted; save(); soundLabel(); sfx.swap(); };
$('#toggleSide').onclick=()=>$('#side').classList.toggle('show');
$('#closeSide').onclick=()=>$('#side').classList.remove('show');
$('#reset').onclick=askReset;
addEventListener('resize',()=>{ sizeFx(); paintTable(); fit(); });
addEventListener('pagehide',keepProgress);
// Los neu einpassen, sobald sich der Platz ändert (z. B. umbrechende Knöpfe)
if(window.ResizeObserver) new ResizeObserver(fit).observe($('#holder'));
if(!def(S.sel)) S.sel='bronze';
if(S.job){ S.money+=S.job.earned; S.work.earned+=S.job.earned; day().work+=S.job.earned; delete S.job; save(); } // unterbrochene Schicht auszahlen
soundLabel(); sizeFx(); paintTable(); showTicket('buy');
// Folie nach dem Laden der Schrift neu zeichnen
document.fonts&&document.fonts.ready.then(()=>{ if(cur&&!cur.done&&!cur.count){ cur.canvas.getContext('2d').globalCompositeOperation='source-over'; paintFoil(cur); } });
