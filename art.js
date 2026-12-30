"use strict";
/* =========================================================
   Handgezeichnete 2D-Grafiken (reines SVG, keine Bilddateien).
   ingredientSVG: Zutat im Vorratsbehälter
   pieceSVG:      einzelne Zutat (Drag & Drop, Rezeptzettel)
   stationArt:    Küchengeräte mit Animationsebenen
   kitchenScene:  Hintergrund der Küche
   ========================================================= */
const O = 'stroke="#3a2014" stroke-width="1.6" stroke-linejoin="round"';   // gemeinsame Kontur
const times = (n, f) => Array.from({length:n}, (_, i) => f(i)).join('');

/* ---------- Einzelstücke, jeweils um (0,0) gezeichnet, ca. 24×18 ---------- */
const PIECE = {
  bunB:    () => `<path d="M-14 -3h28v3q0 8-9 8H-5q-9 0-9-8z" fill="#d9963f" ${O}/><ellipse cy="-3" rx="14" ry="4" fill="#f6d79a" ${O}/>`,
  bunT:    () => `<path d="M-14 6q0-17 14-17t14 17q-14 4-28 0z" fill="#e0a04a" ${O}/><path d="M-9-3q3-5 9-5" stroke="#ffd9a0" stroke-width="2.5" fill="none" stroke-linecap="round"/><g fill="#fff3d2"><ellipse cx="-4" cy="-3" rx="1.8" ry="1"/><ellipse cx="4" cy="-5" rx="1.8" ry="1"/><ellipse cx="6" cy="0" rx="1.8" ry="1"/></g>`,
  patty:   () => `<ellipse rx="14" ry="7.5" fill="#7a3f20" ${O}/><path d="M-8-3l6 6M0-4l6 6" stroke="#3b1b0b" stroke-width="2.2" stroke-linecap="round"/>`,
  rawPatty:() => `<ellipse rx="14" ry="7.5" fill="#d9707a" ${O}/><g fill="#f3b3b6"><circle cx="-6" cy="-1" r="2"/><circle cx="3" cy="2" r="1.6"/><circle cx="6" cy="-3" r="1.4"/></g>`,
  cheese:  () => `<path d="M-12-6L12-8 13 6-11 8z" fill="#ffc933" ${O}/><circle cx="-4" cy="0" r="2.4" fill="#e09a10"/><circle cx="5" cy="-2" r="1.6" fill="#e09a10"/>`,
  salad:   () => `<path d="M-13 2q-3-9 6-8 2-7 9-3 9-4 10 5 6 5-3 9-3 6-10 3-10 3-12-6z" fill="#69bf4a" ${O}/><path d="M-7 3q7-6 14-3M0 4V-4" stroke="#c8ee9c" stroke-width="1.5" fill="none" stroke-linecap="round"/>`,
  tomato:  () => `<circle r="10" fill="#e0402f" ${O}/><circle r="6.5" fill="#ff7b62"/><path d="M0-6v12M-6 0h12" stroke="#c22c1f" stroke-width="1.6"/><g fill="#ffe0a0"><circle cx="-3" cy="-3" r="1"/><circle cx="3" cy="-3" r="1"/><circle cx="-3" cy="3" r="1"/><circle cx="3" cy="3" r="1"/></g>`,
  onion:   () => `<ellipse rx="12" ry="9" fill="none" stroke="#8d4fa8" stroke-width="3.6"/><ellipse rx="12" ry="9" fill="none" stroke="#f1dcf7" stroke-width="1.4"/><ellipse rx="6" ry="4.5" fill="none" stroke="#b27ac8" stroke-width="2"/>`,
  fries:   () => times(5, i => `<rect x="${-13+i*5.4}" y="${-9+(i%2)*3}" width="4.6" height="18" rx="1.2" fill="#f8cb4a" ${O} transform="rotate(${(i-2)*9})"/>`),
  salt:    () => `<path d="M-6-4h12l2 14H-8z" fill="#f7f9fb" ${O}/><rect x="-6" y="-10" width="12" height="7" rx="3" fill="#b8c2cc" ${O}/><g fill="#54606c"><circle cx="-2.5" cy="-7" r=".9"/><circle cx="2.5" cy="-7" r=".9"/></g>`,
  ketchup: () => bottle('#d4202a'),
  mayo:    () => bottle('#fff0b0'),
  cup:     () => `<path d="M-9-10H9L6 10H-6z" fill="#e8f6ff" ${O}/><path d="M-8-3H8" stroke="#e05a47" stroke-width="3"/>`,
  ice:     () => `<g fill="#d8f4ff" ${O}><rect x="-12" y="-6" width="12" height="12" rx="3" transform="rotate(-12)"/><rect x="0" y="-3" width="12" height="12" rx="3" transform="rotate(14)"/></g><path d="M-9-3l4-2M3 1l4-1" stroke="#fff" stroke-width="1.8" stroke-linecap="round"/>`,
  cola:    () => drink('#5a2a14'),
  limo:    () => drink('#cfe84a'),
  juice:   () => drink('#ff9e1f'),
  dough:   () => `<ellipse rx="13" ry="10" fill="#f0d49a" ${O}/><path d="M-6-4q5-4 11-1" stroke="#fff1cf" stroke-width="2.4" fill="none" stroke-linecap="round"/>`,
  sauce:   () => `<path d="M-12-1q-2-9 8-7 9-5 13 3 6 8-4 11-12 5-17-7z" fill="#c93a22" ${O}/><path d="M-5-2q5-4 9 0" stroke="#ff8566" stroke-width="2" fill="none" stroke-linecap="round"/>`,
  mozza:   () => `<circle cx="-5" cy="1" r="8" fill="#fff8e0" ${O}/><circle cx="6" cy="-1" r="7" fill="#fffdf2" ${O}/>`,
  salami:  () => `<circle r="10.5" fill="#b3262b" ${O}/><g fill="#f4c5b4"><circle cx="-4" cy="-3" r="2"/><circle cx="4" cy="1" r="2.4"/><circle cx="-2" cy="5" r="1.4"/><circle cx="3" cy="-5" r="1.2"/></g>`,
  mushroom:() => `<path d="M-12 1q0-12 12-12t12 12q-6 2-8 0v8q-4 3-8 0V1q-2 2-8 0z" fill="#d8b996" ${O}/><path d="M-7-2h14" stroke="#8d6a4a" stroke-width="1.6"/>`,
  pepper:  () => `<path d="M-10-5q4-6 10-1 6-5 10 1 3 13-6 14-4-3-8 0-9-1-6-14z" fill="#3f9d3a" ${O}/><path d="M0-7q0-5 4-5" stroke="#2c6b28" stroke-width="2.6" fill="none" stroke-linecap="round"/><path d="M-6-3q-2 5 0 8" stroke="#93dc7f" stroke-width="2" fill="none" stroke-linecap="round"/>`,
  bake:    () => `<circle r="11" fill="#c88a3a" ${O}/><circle r="7.5" fill="#f7c948"/><circle cx="-3" cy="-2" r="2" fill="#b3262b"/><circle cx="3" cy="3" r="2" fill="#b3262b"/>`,
  toast:   () => `<path d="M-11-4q-3-8 6-7h10q9-1 6 7v14h-22z" fill="#d99a4e" ${O}/><path d="M-7-3q-1-4 3-4h8q4 0 3 4v9H-7z" fill="#f6dca8"/>`,
  ham:     () => `<path d="M-13 0q0-9 12-8t14 6q1 9-12 10t-14-8z" fill="#e88a8f" ${O}/><path d="M-6-1q7-5 13 0" stroke="#fbc6c6" stroke-width="2.4" fill="none" stroke-linecap="round"/>`,
  milk:    () => `<path d="M-7-5l3-4v-3h8v3l3 4v15H-7z" fill="#fbfaf4" ${O}/><rect x="-7" y="0" width="14" height="6" fill="#6aa8e8"/><rect x="-4" y="-14" width="8" height="3" rx="1" fill="#e05a47" ${O}/>`,
  scoop:   () => `<path d="M-11 4q-2-15 11-15T11 4q-3 4-6 1-3 4-6 1-3 3-5 0-3 2-5-2z" fill="#ffe6b0" ${O}/><circle cx="-4" cy="-5" r="2.2" fill="#fff6de"/>`,
  berry:   () => `<path d="M0 11C-9 6-13-2-9-6q4-4 9-1 5-3 9 1c4 4 0 12-9 17z" fill="#e8344e" ${O}/><path d="M-6-7l6-4 6 4-6 2z" fill="#3f9d3a" ${O}/><g fill="#ffd66b"><circle cx="-4" cy="0" r=".9"/><circle cx="3" cy="-1" r=".9"/><circle cx="0" cy="5" r=".9"/></g>`,
  choco:   () => `<g ${O} fill="#6b3a1d"><rect x="-12" y="-7" width="24" height="15" rx="2"/></g><path d="M-4-7v15M4-7v15M-12 0h24" stroke="#3f1f0d" stroke-width="1.6"/>`,
  mix:     () => drink('#e79ab0'),
  bowl:    () => `<path d="M-13-3h26q-2 13-13 13T-13-3z" fill="#b9d9ea" ${O}/><ellipse cy="-3" rx="13" ry="3.5" fill="#e6f5fb" ${O}/>`,
  soft:    () => `<path d="M-10 8q-6-9 5-9-7-7 4-9-2-5 3-7 0 6 6 9 5 3-1 7 9 2 3 9z" fill="#fff1c9" ${O}/>`,
  topc:    () => bottle('#4a2410'),
  sprinkle:() => times(9, i => `<rect x="${-11+(i*7)%20}" y="${-8+(i*5)%15}" width="7" height="3" rx="1.5" fill="${['#ff5fa2','#4ad1ff','#ffe14a','#7be36b'][i%4]}" transform="rotate(${i*47} ${-8+(i*7)%20} ${-6+(i*5)%15})"/>`)
};
function bottle(c){ return `<path d="M-7-3q0-4 5-5v-3h4v3q5 1 5 5v13H-7z" fill="${c}" ${O}/><path d="M-2-11L0-16l2 5z" fill="${c}" ${O}/><rect x="-7" y="0" width="14" height="6" fill="#fff" opacity=".75"/><path d="M-4-4v3" stroke="#fff" stroke-width="2" opacity=".7" stroke-linecap="round"/>`; }
function drink(c){ return `<path d="M-8-9H8L5 10H-5z" fill="#eaf7ff" ${O}/><path d="M-6.6-4h13.2L4.4 8.5h-8.8z" fill="${c}"/><path d="M2-9l5-7" stroke="#e05a47" stroke-width="2.6" stroke-linecap="round"/>`; }

const at = (k, x, y, s = 1, r = 0) => `<g transform="translate(${x} ${y}) rotate(${r}) scale(${s})">${PIECE[k]()}</g>`;
const pieceSVG = (k, cls = 'piece') => `<svg class="${cls}" viewBox="-18 -18 36 36" aria-hidden="true">${PIECE[k]()}</svg>`;

/* ---------- Behälter ---------- */
const HOLDER = {
  bunB:'basket', bunT:'basket', patty:'tray', cheese:'tray', salami:'tray', ham:'tray', toast:'tray',
  salad:'greenbowl', tomato:'whitebowl', onion:'woodbowl', mushroom:'woodbowl', pepper:'whitebowl', mozza:'bluebowl',
  berry:'whitebowl', ice:'steel', dough:'board', sauce:'pot', scoop:'tub', cup:'stack', bowl:'stack',
  milk:'solo', salt:'solo', ketchup:'solo', mayo:'solo', topc:'solo', choco:'jar', sprinkle:'jar'
};
function bowlArt(body, rim, inner, k){
  return `<ellipse cx="50" cy="38" rx="42" ry="13" fill="${inner}" ${O}/>
    ${at(k,29,33,1,-18)}${at(k,70,33,1,20)}${at(k,49,28,1.05,6)}${at(k,39,39,.95,12)}${at(k,61,39,.95,-10)}
    <path d="M8 38q3 30 42 30t42-30q-10 13-42 13T8 38z" fill="${body}" ${O}/>
    <path d="M13 46q8 13 26 16" stroke="${rim}" stroke-width="3" fill="none" stroke-linecap="round" opacity=".85"/>`;
}
function ingredientSVG(k){
  const h = HOLDER[k];
  let s = '<ellipse cx="50" cy="69" rx="42" ry="5" fill="#000" opacity=".22"/>';
  if(h === 'whitebowl') s += bowlArt('#f4efe4', '#fff', '#d8cdb8', k);
  else if(h === 'greenbowl') s += bowlArt('#4e8f7a', '#8fd0b8', '#2f5e50', k);
  else if(h === 'woodbowl') s += bowlArt('#a8682f', '#d99a58', '#6f401c', k);
  else if(h === 'bluebowl') s += bowlArt('#3f74a8', '#8fc0ee', '#c9e2f5', k);
  else if(h === 'steel') s += bowlArt('#aab6c0', '#eef4f8', '#6d7a86', k);
  else if(h === 'basket') s += `${at(k,31,37,1.1,-8)}${at(k,69,37,1.1,8)}${at(k,50,29,1.2)}
    <path d="M9 40h82l-8 27H17z" fill="#c98f4a" ${O}/>
    <path d="M13 49h74M16 58h68M27 40l3 27M42 40l1 27M58 40l-1 27M73 40l-3 27" stroke="#8a5a26" stroke-width="2" fill="none"/>
    <rect x="6" y="37" width="88" height="7" rx="3.5" fill="#e0ab62" ${O}/>`;
  else if(h === 'tray') s += `<path d="M10 33h80l7 29q1 5-5 5H8q-6 0-5-5z" fill="#c3ccd4" ${O}/><path d="M15 38h70l5 22H10z" fill="#7f8a94"/>
    ${at(k,29,45,1,-12)}${at(k,70,45,1,10)}${at(k,39,55,1,8)}${at(k,61,55,1,-8)}${at(k,50,42,1.05,3)}
    <path d="M5 63h90" stroke="#fff" stroke-width="2" opacity=".7"/>`;
  else if(h === 'board') s += `<rect x="6" y="36" width="88" height="30" rx="7" fill="#d3a066" ${O}/>${at(k,28,48,1)}${at(k,70,47,1.05)}${at(k,49,42,1.15)}<g fill="#fff" opacity=".8"><circle cx="17" cy="60" r="1.3"/><circle cx="84" cy="56" r="1.6"/><circle cx="42" cy="61" r="1"/></g>`;
  else if(h === 'pot') s += `<path d="M18 36h64v24q0 8-10 8H28q-10 0-10-8z" fill="#8f9aa5" ${O}/><rect x="5" y="39" width="13" height="7" rx="3" fill="#59626b" ${O}/><rect x="82" y="39" width="13" height="7" rx="3" fill="#59626b" ${O}/>
    <ellipse cx="50" cy="36" rx="32" ry="9" fill="#c93a22" ${O}/><path d="M35 35q10-4 20 1" stroke="#ff8566" stroke-width="2.5" fill="none" stroke-linecap="round"/><path d="M58 35L76 8" stroke="#a9743c" stroke-width="6" stroke-linecap="round"/><path d="M26 48v12" stroke="#fff" stroke-width="3" opacity=".5" stroke-linecap="round"/>`;
  else if(h === 'tub') s += `${at(k,36,30,1.3)}${at(k,64,30,1.3)}<path d="M13 36h74l-6 31H19z" fill="#f2a7c3" ${O}/><rect x="10" y="33" width="80" height="7" rx="3" fill="#ffd1e2" ${O}/><path d="M23 48h54" stroke="#fff" stroke-width="7" stroke-linecap="round"/>`;
  else if(h === 'stack') s += times(3, i => at(k, 34, 54-i*10, 1.55)) + times(2, i => at(k, 67, 54-i*10, 1.55));
  else if(h === 'jar') s += `<rect x="22" y="20" width="56" height="48" rx="12" fill="#dff2fa" opacity=".55" ${O}/>${at(k,40,54,1)}${at(k,60,53,1,14)}${at(k,49,40,1,-10)}<rect x="28" y="11" width="44" height="12" rx="4" fill="#c2452f" ${O}/><path d="M30 30v26" stroke="#fff" stroke-width="3" stroke-linecap="round" opacity=".8"/>`;
  else s += at(k, 50, 41, 2.3);
  return `<svg class="vessel" viewBox="0 0 100 74" aria-hidden="true">${s}</svg>`;
}

/* ---------- Küchengeräte (Animationsebenen über Klassen gesteuert) ---------- */
const steam = (x, y) => `<g class="steam" fill="none" stroke="#fff" stroke-width="3" stroke-linecap="round">${times(3, i => `<path style="animation-delay:${i*.3}s" d="M${x+i*14} ${y}q-6-7 0-13t0-12"/>`)}</g>`;
const flames = y => `<g class="flames">${times(5, i => `<path style="animation-delay:${i*.11}s" d="M${30+i*15} ${y}q-7-6 0-14 1 6 4 5 4 6-4 9z" fill="${i%2?'#ffce3a':'#ff7a1f'}"/>`)}</g>`;
function stationArt(id){
  const shell = (c1, c2) => `<ellipse cx="60" cy="84" rx="54" ry="5" fill="#000" opacity=".3"/><rect x="6" y="34" width="108" height="48" rx="9" fill="${c1}" ${O}/><rect x="6" y="66" width="108" height="16" rx="7" fill="${c2}"/><path d="M14 40h60" stroke="#fff" stroke-width="3" opacity=".45" stroke-linecap="round"/>`;
  const knobs = times(3, i => `<circle cx="${30+i*30}" cy="74" r="4.5" fill="#22282e" stroke="#e7edf2" stroke-width="1.5"/>`);
  let s;
  if(id === 'grill') s = shell('#c9d1d8','#7d878f') + knobs + `<ellipse cx="54" cy="46" rx="37" ry="13" fill="#23262a" ${O}/><ellipse cx="54" cy="44" rx="31" ry="9" fill="#3a3f45"/><path d="M89 44l26-9" stroke="#1b1d20" stroke-width="8" stroke-linecap="round"/>
    <g class="patty-raw">${at('rawPatty',54,43,1.25)}</g><g class="patty-done">${at('patty',54,43,1.25)}</g>` + flames(65) + steam(40,32);
  else if(id === 'fryer') s = shell('#d5dbe0','#8a949c') + knobs + `<rect x="18" y="34" width="70" height="26" rx="5" fill="#8a5a10" ${O}/><rect x="21" y="37" width="64" height="20" rx="3" fill="#e8ab24"/>
    <g class="basket">${at('fries',53,38,1.5)}<path d="M28 42h50l-4 14H32z" fill="none" stroke="#555f68" stroke-width="2.5"/><path d="M78 43l30-14" stroke="#30363c" stroke-width="6" stroke-linecap="round"/></g>
    <g class="bubbles" fill="#ffe9a0">${times(8, i => `<circle style="animation-delay:${i*.13}s" cx="${27+i*7.4}" cy="${52-(i%3)*3}" r="${2+i%2}"/>`)}</g>` + steam(36,30);
  else if(id === 'toaster') s = `<ellipse cx="60" cy="84" rx="48" ry="5" fill="#000" opacity=".3"/><g class="slices">${at('toast',44,38,1.35)}${at('toast',74,38,1.35)}</g>
    <path d="M16 46q0-8 12-8h64q12 0 12 8v30q0 6-8 6H24q-8 0-8-6z" fill="#e0533f" ${O}/><path d="M32 39h56" stroke="#3a120c" stroke-width="5" stroke-linecap="round"/><path d="M26 50v22" stroke="#fff" stroke-width="4" opacity=".55" stroke-linecap="round"/><rect x="100" y="52" width="14" height="8" rx="3" fill="#2b2f34" ${O}/><circle cx="60" cy="66" r="8" fill="#f3e4c6" ${O}/><path d="M60 66l5-4" stroke="#3a120c" stroke-width="2"/>` + steam(40,30);
  else if(id === 'oven') s = `<ellipse cx="60" cy="84" rx="52" ry="5" fill="#000" opacity=".3"/><rect x="78" y="4" width="16" height="30" fill="#8a3a26" ${O}/><path d="M8 82V50Q14 14 60 14t52 36v32z" fill="#b5533a" ${O}/>
    <path d="M18 40h84M10 58h16M94 58h16M40 20v14M70 17v12" stroke="#7e3323" stroke-width="2" fill="none"/><path d="M30 76V54q8-22 30-22t30 22v22z" fill="#1e0d05" ${O}/>
    <g class="ovenpizza"><ellipse cx="60" cy="68" rx="24" ry="6" fill="#d99a44" ${O}/><ellipse cx="60" cy="67" rx="18" ry="3.5" fill="#f7c948"/></g>` + flames(75) + `<rect x="24" y="75" width="72" height="7" rx="2" fill="#d9c6a8" ${O}/>` + steam(68,6);
  else if(id === 'mixer') s = `<ellipse cx="60" cy="84" rx="34" ry="5" fill="#000" opacity=".3"/><path d="M38 14h44l-8 46H46z" fill="#d6eef8" opacity=".75" ${O}/>
    <g class="swirl"><path d="M44 36q16 8 32 0l-4 23H48z" fill="#e79ab0"/><path class="vortex" d="M48 40q12 10 24 0M51 48q9 7 18 0" stroke="#fff" stroke-width="2.5" fill="none" stroke-dasharray="8 6"/></g>
    <rect x="36" y="8" width="48" height="8" rx="4" fill="#30343a" ${O}/><path d="M80 22q18 2 10 24l-11 4" fill="none" stroke="#c7dfe9" stroke-width="6"/><path d="M40 58h40l6 24H34z" fill="#3b4148" ${O}/><circle cx="60" cy="71" r="6" fill="#e0533f" stroke="#fff" stroke-width="2"/>`;
  else if(id === 'softice') s = `<ellipse cx="60" cy="84" rx="38" ry="5" fill="#000" opacity=".3"/><rect x="26" y="8" width="68" height="44" rx="12" fill="#f2a7c3" ${O}/><rect x="34" y="16" width="52" height="16" rx="6" fill="#fff0f6"/>${at('soft',60,23,.8)}
    <rect x="52" y="50" width="16" height="10" fill="#9aa4ad" ${O}/><path class="stream" d="M60 60v12" stroke="#fff1c9" stroke-width="7" stroke-linecap="round"/><rect x="30" y="52" width="10" height="30" fill="#d98fab" ${O}/><rect x="28" y="76" width="66" height="7" rx="3" fill="#8a949c" ${O}/>
    <g class="swirlup">${at('soft',60,68,.95)}</g>`;
  else{
    const c = {tapC:'#c8262e', tapL:'#6aa832', tapJ:'#ef8a1d'}[id], l = {tapC:'#5a2a14', tapL:'#cfe84a', tapJ:'#ff9e1f'}[id];
    s = `<ellipse cx="60" cy="84" rx="40" ry="5" fill="#000" opacity=".3"/><rect x="34" y="6" width="52" height="38" rx="12" fill="${c}" ${O}/><path d="M42 13v20" stroke="#fff" stroke-width="4" opacity=".5" stroke-linecap="round"/>
    <circle cx="63" cy="22" r="10" fill="#fff" ${O}/><circle cx="63" cy="22" r="5" fill="${l}"/><rect x="54" y="43" width="14" height="10" fill="#8a949c" ${O}/><path class="stream" d="M61 53v26" stroke="${l}" stroke-width="5" stroke-linecap="round"/>
    <path d="M44 54h34l-4 27H48z" fill="#e4f4ff" opacity=".55" ${O}/><path class="fill" d="M47 62h28l-2.6 17H49.600z" fill="${l}"/><rect x="28" y="80" width="66" height="6" rx="3" fill="#8a949c" ${O}/>`;
  }
  return `<svg class="machine" viewBox="0 0 120 90" aria-hidden="true">${s}</svg>`;
}

/* ---------- Hintergrund der Küche ---------- */
function kitchenScene(wall){
  const jar = (x, c) => `<g transform="translate(${x} 0)"><rect x="0" y="132" width="34" height="46" rx="8" fill="#e8f4f8" opacity=".5" ${O}/><rect x="4" y="150" width="26" height="24" rx="5" fill="${c}"/><rect x="4" y="124" width="26" height="10" rx="3" fill="#a9743c" ${O}/></g>`;
  const shelf = (x, w, y) => `<rect x="${x}" y="${y}" width="${w}" height="12" rx="3" fill="#8a5a30" ${O}/><path d="M${x+24} ${y+12}v16l16-16zM${x+w-24} ${y+12}v16l-16-16z" fill="#5f3c1e"/>`;
  const cabinet = x => `<rect x="${x}" y="694" width="190" height="206" fill="#7a4a27" ${O}/><rect x="${x+14}" y="712" width="162" height="170" rx="8" fill="#94602f" ${O}/><circle cx="${x+158}" cy="796" r="7" fill="#e9b956" ${O}/>`;
  return `<svg class="scene" viewBox="0 0 1600 900" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
  <defs><pattern id="tile" width="64" height="44" patternUnits="userSpaceOnUse"><rect width="64" height="44" fill="${wall}"/><rect x="2" y="2" width="60" height="40" rx="5" fill="#fff" opacity=".07"/><path d="M8 8h22" stroke="#fff" stroke-width="3" opacity=".14" stroke-linecap="round"/></pattern>
    <radialGradient id="glow"><stop offset="0" stop-color="#ffdf9a" stop-opacity=".65"/><stop offset="1" stop-color="#ffdf9a" stop-opacity="0"/></radialGradient></defs>
  <rect width="1600" height="900" fill="url(#tile)"/>
  <g><rect x="90" y="60" width="270" height="210" rx="14" fill="#14213f" stroke="#e8d3a6" stroke-width="14"/><circle cx="290" cy="120" r="30" fill="#fff3c4"/><g fill="#fff">${times(16, i => `<circle cx="${110+(i*71)%230}" cy="${80+(i*47)%120}" r="${1+i%2}"/>`)}</g>
    <path d="M97 263v-55l40-25 40 25v-30h50v45l45-35 45 35v-20h36v60z" fill="#27385f"/><path d="M225 67v196M97 165h256" stroke="#e8d3a6" stroke-width="8"/>
    <path d="M70 45q40 90 10 240h52q-8-150 30-240zM380 45q-40 90-10 240h-52q8-150-30-240z" fill="#c2452f" ${O}/><rect x="60" y="36" width="330" height="14" rx="7" fill="#8a5a30" ${O}/></g>
  ${shelf(430,330,178)}${jar(450,'#d4202a')}${jar(496,'#f6c445')}${jar(542,'#63b84a')}${jar(588,'#8a4b12')}
  <g ${O}><path d="M650 178q-6-48 30-48t30 48z" fill="#4e8f7a"/><path d="M668 132q-24-30-6-40 14 14 16 40zM684 132q4-44 26-40 0 26-18 40z" fill="#69bf4a"/></g>
  <path d="M905 0h190v60l70 80H835l70-80z" fill="#c3ccd4" ${O}/><rect x="835" y="140" width="330" height="22" rx="6" fill="#8a949c" ${O}/>
  <g stroke="#30363c" stroke-width="7" fill="none" stroke-linecap="round"><path d="M840 200h320" stroke="#c3ccd4"/><path d="M885 200v55M965 200v70M1045 200v48M1115 200v62"/></g>
  <g ${O}><circle cx="885" cy="285" r="30" fill="#4a5058"/><ellipse cx="965" cy="285" rx="17" ry="24" fill="#c3ccd4"/><path d="M1028 246h34l-6 52h-22z" fill="#a9743c"/><path d="M1095 262h40l-8 40h-24z" fill="#b5533a"/></g>
  <circle cx="1265" cy="90" r="48" fill="#fffaf0" stroke="#8a5a30" stroke-width="10"/><path d="M1265 90V60M1265 90l24 10" stroke="#30201a" stroke-width="6" stroke-linecap="round"/>
  <rect x="1370" y="60" width="200" height="840" rx="26" fill="#dbe6ea" ${O}/><path d="M1370 340h200" stroke="#8fa3ac" stroke-width="6"/><rect x="1392" y="220" width="14" height="96" rx="7" fill="#8fa3ac"/><rect x="1392" y="372" width="14" height="140" rx="7" fill="#8fa3ac"/>
  <rect x="1450" y="130" width="62" height="74" fill="#fff" transform="rotate(-6 1480 167)" ${O}/><path d="M1462 176q18-40 36 0z" fill="#e0533f" transform="rotate(-6 1480 167)"/><circle cx="1530" cy="260" r="16" fill="#ffc933" ${O}/><circle cx="1470" cy="400" r="14" fill="#63b84a" ${O}/>
  <ellipse cx="200" cy="0" rx="260" ry="200" fill="url(#glow)"/><ellipse cx="760" cy="0" rx="300" ry="240" fill="url(#glow)"/>
  <rect x="0" y="668" width="1370" height="30" rx="6" fill="#d9d2c5" ${O}/>${times(8, i => cabinet(i*172-6))}
  </svg>`;
}

/* ---------- Gäste ---------- */
function customerArt(c, mood){
  const mouth = ['<path d="M37 58q13 15 26 0z" fill="#7a2418" stroke="#3a2014" stroke-width="2"/>', '<path d="M40 62h20" stroke="#3a2014" stroke-width="3.500" stroke-linecap="round"/>', '<path d="M38 66q12-12 24 0" stroke="#3a2014" stroke-width="3.500" fill="none" stroke-linecap="round"/>'][mood];
  const brows = mood === 2 ? '<path d="M30 34l14 5M70 34l-14 5" stroke="#3a2014" stroke-width="3.500" stroke-linecap="round"/>' : '';
  return `<svg class="guest mood${mood}" viewBox="0 0 100 112" aria-hidden="true"><path d="M8 112q0-36 42-36t42 36z" fill="${c.shirt}" ${O}/><path d="M38 78l12 14 12-14z" fill="#fff" opacity=".85"/>
    <circle cx="19" cy="48" r="7" fill="${c.skin}" ${O}/><circle cx="81" cy="48" r="7" fill="${c.skin}" ${O}/><circle cx="50" cy="45" r="32" fill="${c.skin}" ${O}/>
    <path d="M18 42Q18 8 52 11t30 33q-13-17-33-18Q40 39 18 42z" fill="${c.hair}" ${O}/><g class="eyes"><ellipse cx="38" cy="46" rx="4" ry="5" fill="#2a170c"/><ellipse cx="62" cy="46" rx="4" ry="5" fill="#2a170c"/><circle cx="39.500" cy="44" r="1.400" fill="#fff"/><circle cx="63.500" cy="44" r="1.400" fill="#fff"/></g>
    ${brows}<g fill="#ff6b6b" opacity=".35"><circle cx="29" cy="57" r="5"/><circle cx="71" cy="57" r="5"/></g>${mouth}</svg>`;
}
