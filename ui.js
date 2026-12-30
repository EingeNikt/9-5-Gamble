"use strict";
/* =========================================================
   Sichtbares Feedback: Kontostand, Gewinnmarkierung, Münzflug,
   Tisch-Dekoration. Wird vor game.js geladen; alle Funktionen
   greifen erst beim Aufruf auf die Spielvariablen zu.
   ========================================================= */
let shownMoney = null, moneyFrame = 0;
/** Zählt den Kontostand weich hoch bzw. herunter. */
function showMoney(value){
  const el = $('#money');
  cancelAnimationFrame(moneyFrame);
  if(shownMoney === null || calm){ shownMoney = value; el.textContent = eur(value); return; }
  const from = shownMoney, start = performance.now();
  const run = now => {
    const p = Math.min(1, (now-start)/700);
    shownMoney = from + (value-from)*(1-Math.pow(1-p, 3));
    el.textContent = eur(shownMoney);
    if(p < 1) moneyFrame = requestAnimationFrame(run); else shownMoney = value;
  };
  moneyFrame = requestAnimationFrame(run);
}

/** Münzen fliegen vom Gewinn ins Portemonnaie. */
function flyCoins(from, count){
  if(calm) return;
  const a = from.getBoundingClientRect(), b = $('#wallet').getBoundingClientRect();
  const x0 = a.left+a.width/2, y0 = a.top+a.height/2, x1 = b.left+b.width/2, y1 = b.top+b.height/2;
  for(let i=0;i<count;i++){
    const c = document.createElement('i'); c.className = 'flycoin'; c.textContent = '€';
    document.body.appendChild(c);
    const dx = (Math.random()-.5)*190, dy = (Math.random()-.5)*130;
    c.animate([
      {transform:`translate(${x0}px,${y0}px) scale(.3)`, opacity:0},
      {transform:`translate(${x0+dx}px,${y0+dy}px) scale(1.2)`, opacity:1, offset:.35},
      {transform:`translate(${x1}px,${y1}px) scale(.6)`, opacity:1}
    ], {duration:850, delay:i*55, easing:'cubic-bezier(.45,0,.3,1)', fill:'both'}).onfinish = () => c.remove();
  }
}

/** Erklärt in einem Satz, warum (nicht) gewonnen wurde. */
function explainWin(t, k){
  const p = k.prize;
  if(t.mode === 'match') return p ? `3 × ${short(p)} gefunden` : 'Kein Betrag kommt dreimal vor';
  if(t.mode === 'bonus') return p ? `3 × ${short(k.base)} gefunden${k.mult>1 ? ` · Bonus ×${k.mult} = ${short(p)}` : ''}` : 'Kein Betrag kommt dreimal vor';
  if(t.mode === 'numbers') return p ? `Glückszahl ${k.cells.find(c=>k.lucky.includes(c.n)).n} getroffen: ${short(p)}` : 'Keine deiner Zahlen ist eine Glückszahl';
  if(t.mode === 'rows') return p ? `Drei gleiche Symbole in Reihe ${k.rows.findIndex(r=>r.s.every(s=>s===r.s[0]))+1}: ${short(p)}` : 'Keine Reihe mit drei gleichen Symbolen';
  return p ? `Glückssymbol gefunden: ${short(p)}` : 'Kein Glückssymbol dabei';
}

/** Kreist die Gewinnfelder ein, verbindet sie und dimmt den Rest. */
function showWinMarks(v){
  const {t,k} = v, rule = v.el.querySelector('.rule');
  rule.textContent = (k.prize ? '★ ' : '') + explainWin(t, k);
  rule.classList.add('result', k.prize ? 'good' : 'bad');
  if(!k.prize) return;
  v.play.classList.add('won');
  if(t.mode === 'numbers') v.el.querySelectorAll('.lucky').forEach(c => {
    if(v.el.querySelector(`.grid .hit[data-n="${c.textContent}"]`)) c.classList.add('hit');
  });
  const hits = [...v.play.querySelectorAll('.cell.hit')];
  const boxes = hits.map(c => {                       // Position relativ zur Rubbelfläche (unskaliert)
    let x = 0, y = 0;
    for(let e=c; e && e!==v.play; e=e.offsetParent){ x += e.offsetLeft; y += e.offsetTop; }
    return {x, y, w:c.offsetWidth, h:c.offsetHeight};
  });
  const mid = b => `${b.x+b.w/2} ${b.y+b.h/2}`;
  const line = boxes.length > 1 ? `<path class="link" pathLength="1" d="M${boxes.map(mid).join('L')}"/>` : '';
  v.play.insertAdjacentHTML('beforeend', `<svg class="marks" viewBox="0 0 ${v.play.clientWidth} ${v.play.clientHeight}" aria-hidden="true">${line}${
    boxes.map((b,i) => `<rect class="ring" style="animation-delay:${i*.12}s" pathLength="1" x="${b.x-4}" y="${b.y-4}" width="${b.w+8}" height="${b.h+8}" rx="16"/>
      <g class="tick" style="animation-delay:${.35+i*.12}s" transform="translate(${b.x+b.w-2} ${b.y+2})"><circle r="10"/><path d="M-5 0l3.500 4L5-4"/></g>`).join('')}</svg>`);
}

/** Dekoration auf dem Tisch: Kaffeetasse, Münzstapel, Stift. */
function paintProps(g, w, h){
  if(w < 900) return;
  const shadow = (blur, y) => { g.shadowColor='rgba(0,0,0,.55)'; g.shadowBlur=blur; g.shadowOffsetX=10; g.shadowOffsetY=y; };
  const disc = (x,y,r,fill) => { g.beginPath(); g.arc(x,y,r,0,7); g.fillStyle=fill; g.fill(); };
  const flat = () => { g.shadowColor='transparent'; };
  g.save();
  const mx = w*.09, my = h*.28;                      // Tasse von oben
  shadow(26,16); disc(mx,my,66,'#e9e2d2'); flat(); disc(mx,my,56,'#d6cdb9');
  shadow(14,8); disc(mx,my,44,'#c8452f'); flat();
  g.lineWidth=13; g.strokeStyle='#c8452f'; g.beginPath(); g.arc(mx+50,my,17,-1.7,1.7); g.stroke();
  disc(mx,my,36,'#f4ede0'); disc(mx,my,31,'#4a2613'); disc(mx-9,my-9,9,'rgba(255,220,170,.28)');
  const coin = (x,y,r) => {
    shadow(9,6); disc(x,y,r,'#b98118'); flat();
    const gr=g.createRadialGradient(x-r*.4,y-r*.4,1,x,y,r); gr.addColorStop(0,'#fff0b8'); gr.addColorStop(1,'#d79a24'); disc(x,y,r-3,gr);
    g.fillStyle='#8a5b0c'; g.font=`800 ${r}px 'Spiel Display',sans-serif`; g.textAlign='center'; g.textBaseline='middle'; g.fillText('€',x,y+1);
  };
  const cx = w*.11, cy = h*.66;
  [[0,0,25],[36,18,22],[8,38,23],[-4,-6,25],[62,-8,18]].forEach(([x,y,r]) => coin(cx+x,cy+y,r));
  g.translate(w*.69, h*.36); g.rotate(1.15);          // Stift
  shadow(12,9); g.fillStyle='#1f4f7a'; g.beginPath(); g.roundRect(-95,-9,180,18,9); g.fill(); flat();
  g.fillStyle='#e9b956'; g.fillRect(-52,-9,8,18); g.fillStyle='#d9dee3';
  g.beginPath(); g.moveTo(84,-8); g.lineTo(116,0); g.lineTo(84,8); g.fill();
  g.fillStyle='rgba(255,255,255,.35)'; g.fillRect(-80,-6,150,3);
  g.restore();
}

/** Steinplatte als Alternative zum Holztisch. */
function paintStone(g, w, h){
  let seed = 11; const r = () => (seed = (seed*16807)%2147483647)/2147483647;
  g.fillStyle='#3b4046'; g.fillRect(0,0,w,h);
  for(let i=0;i<w*h/90;i++){ const l = 14+r()*30; g.fillStyle=`hsla(${205+r()*25},9%,${l}%,.55)`; g.beginPath(); g.ellipse(r()*w, r()*h, .5+r()*3, .5+r()*2, r()*3, 0, 7); g.fill(); }
  for(let i=0;i<14;i++){                               // Adern
    let x=r()*w, y=r()*h; g.beginPath(); g.moveTo(x,y);
    for(let j=0;j<14;j++){ x+=20+r()*45; y+=(r()-.5)*60; g.lineTo(x,y); }
    g.strokeStyle=`rgba(225,232,240,${.05+r()*.13})`; g.lineWidth=.6+r()*2.2; g.stroke();
  }
}
