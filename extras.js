"use strict";
/* =========================================================
   Drag & Drop, Küchenanimationen, Optionen, Spielstand-Transfer
   ========================================================= */

/* ---------- Animationen in der Küche ---------- */
const CHOPPED = ['salad','tomato','onion','mushroom','pepper','salami','ham'];
function sprite(html, cls){
  const el = document.createElement('div'); el.className = cls; el.innerHTML = html;
  document.body.appendChild(el); return el;
}
/** Die Zutat fällt auf den Teller; Gemüse wird vorher kurz geschnitten. */
function dropOnPlate(k){
  const plate = $('#plate');
  if(!plate || calm) return;
  const r = plate.getBoundingClientRect(), el = sprite(pieceSVG(k), 'fall');
  const x = r.left+r.width/2, y = r.top+r.height*.55;
  el.animate([
    {transform:`translate(${x}px,${y-110}px) scale(1.5) rotate(-25deg)`, opacity:0},
    {opacity:1, offset:.2},
    {transform:`translate(${x}px,${y}px) scale(1.1) rotate(8deg)`, opacity:0}
  ], {duration:420, easing:'cubic-bezier(.5,0,.9,.6)'}).onfinish = () => el.remove();
  plate.animate([{transform:'none'},{transform:'scale(1.04,.95)'},{transform:'none'}], {duration:220, delay:330});
  if(CHOPPED.includes(k)) $('.knife')?.animate(
    [{transform:'rotate(8deg)'},{transform:'translate(14px,-16px) rotate(-22deg)'},{transform:'translate(14px,4px) rotate(8deg)'},{transform:'translate(14px,-12px) rotate(-18deg)'},{transform:'rotate(8deg)'}],
    {duration:430});
}
/** Serviertes Essen wandert zum Gast. */
function flyDish(dishes, result){
  const plate = $('#plate'), guest = $('#customer');
  if(!plate || !guest || calm) return;
  const a = plate.getBoundingClientRect(), b = guest.getBoundingClientRect();
  const el = sprite(dishSVG(dishes[dishes.length-1].map(x=>x.k)), 'flydish');
  el.animate([
    {transform:`translate(${a.left+a.width/2}px,${a.top+a.height/2}px)`},
    {transform:`translate(${b.left+b.width/2}px,${b.top+b.height/2}px) scale(.35)`}
  ], {duration:650, easing:'cubic-bezier(.4,0,.3,1)'}).onfinish = () => el.remove();
  const tag = sprite(result.total ? '+'+eur(result.total) : '✕', 'floattext '+(result.score>.6?'pos':'neg'));
  tag.animate([
    {transform:`translate(${b.right}px,${b.top+40}px)`, opacity:0},
    {opacity:1, offset:.2},
    {transform:`translate(${b.right}px,${b.top-10}px)`, opacity:0}
  ], {duration:1500, delay:300, fill:'both'}).onfinish = () => tag.remove();
}

/* ---------- Drag & Drop (Maus, Stift, Finger) ---------- */
let drag = null, swallowClick = false;
const inside = (x, y, sel) => document.elementFromPoint(x, y)?.closest(sel);
function dragSource(e){
  if(!shift || shift.over) return null;
  const ing = e.target.closest('.shelf [data-act="add"]');
  if(ing) return {type:'ing', id:ing.dataset.id, html:pieceSVG(ing.dataset.id)};
  const st = e.target.closest('.station');
  if(st && ['almost','ready','burnt'].includes(st.dataset.state)) return {type:'station', id:st.dataset.id, html:pieceSVG(STATIONS[st.dataset.id].out)};
  if(e.target.closest('#plate') && shift.plate.length) return {type:'plate', html:dishSVG(shift.plate.map(x=>x.k))};
  return null;
}
const ZONES = {ing:'.board', station:'.board', plate:'#tray,[data-act="tray"],[data-act="trash"],.orderrow,[data-act="serve"]'};
function endDrag(){
  drag?.ghost?.remove(); drag = null;
  room.classList.remove('dragging-ing','dragging-station','dragging-plate');
  room.querySelectorAll('.over').forEach(z=>z.classList.remove('over'));
}
room.addEventListener('pointerdown', e => {
  if(e.button !== 0 || drag) return;
  const src = dragSource(e);
  if(src) drag = {...src, pid:e.pointerId, x:e.clientX, y:e.clientY, ghost:null, order:shift.n};
});
addEventListener('pointermove', e => {
  if(!drag || e.pointerId !== drag.pid) return;
  if(!drag.ghost){
    if(Math.hypot(e.clientX-drag.x, e.clientY-drag.y) < 7) return;
    drag.ghost = sprite(drag.html, 'ghostdrag '+drag.type);
    room.classList.add('dragging-'+drag.type);
  }
  drag.ghost.style.transform = `translate(${e.clientX}px,${e.clientY}px)`;
  room.querySelectorAll('.over').forEach(z=>z.classList.remove('over'));
  inside(e.clientX, e.clientY, ZONES[drag.type])?.classList.add('over');
});
addEventListener('pointerup', e => {
  if(!drag || e.pointerId !== drag.pid) return;
  const d = drag;
  if(!d.ghost){ drag = null; return; }          // nur angetippt: normaler Klick
  d.ghost.style.display = 'none';
  const zone = inside(e.clientX, e.clientY, ZONES[d.type]);
  endDrag();
  swallowClick = true; setTimeout(()=>swallowClick=false, 0);
  if(!zone || !shift || shift.over || shift.n !== d.order) return;
  if(d.type === 'ing') addIng(d.id, 1);
  else if(d.type === 'station') useStation(d.id);
  else if(zone.matches('.orderrow,[data-act="serve"]')) serve(false);
  else if(zone.matches('[data-act="trash"]')){ shift.plate=[]; drawPlate(); say('Weggeworfen.'); }
  else if(shift.tray.length >= 3) say('Das Tablett ist voll.','neg');
  else { shift.tray.push(shift.plate); shift.plate=[]; drawPlate(); }
});
addEventListener('pointercancel', endDrag);
addEventListener('blur', endDrag);
room.addEventListener('click', e => { if(swallowClick){ e.stopImmediatePropagation(); e.preventDefault(); } }, true);
room.addEventListener('dragstart', e => e.preventDefault());

/* ---------- Spielstand sichern und übertragen ---------- */
const exportCode = () => { keepProgress(); save(); return JSON.stringify(S); };
function importCode(text){
  let d;
  try{ d = JSON.parse(text.trim()); }catch(e){ return false; }
  if(!d || !Number.isFinite(d.money) || !d.stats || typeof d.stats !== 'object') return false;
  try{ localStorage.setItem(KEY, JSON.stringify(d)); }catch(e){ return false; }
  removeEventListener('pagehide', keepProgress);   // nicht mit dem alten Stand überschreiben
  location.reload();
  return true;
}

/* ---------- Optionen ---------- */
function showSettings(){
  const full = !!document.documentElement.requestFullscreen;
  dialog(`<h2>Optionen</h2>
    <p class="label">Tischplatte</p>
    <div class="tabs2">${[['holz','Holz'],['stein','Stein']].map(([k,n])=>`<button data-table="${k}" aria-pressed="${S.table===k}">${n}</button>`).join('')}</div>
    <p class="label">Spielstand mitnehmen (z. B. vom Browser in die Desktop-App)</p>
    <textarea id="saveCode" rows="3" spellcheck="false" placeholder="Spielstand-Code hier einfügen"></textarea>
    <p id="saveMsg" role="status"></p>
    <div class="dbtns"><button class="ghost" id="doExport">Code kopieren</button><button class="ghost" id="doImport">Code laden</button></div>
    <div class="dbtns">${full?'<button class="ghost" id="doFull">Vollbild</button>':''}<form method="dialog"><button class="cta">Fertig</button></form></div>`);
  const box = $('#saveCode'), msg = $('#saveMsg');
  $('#dlg').querySelectorAll('[data-table]').forEach(b => b.onclick = () => {
    S.table = b.dataset.table; save(); paintTable();
    $('#dlg').querySelectorAll('[data-table]').forEach(x=>x.setAttribute('aria-pressed', x===b));
  });
  $('#doExport').onclick = () => {
    box.value = exportCode(); box.select();
    let ok = false; try{ ok = document.execCommand('copy'); }catch(e){}
    msg.textContent = ok ? 'Kopiert. Füge den Code in der anderen Version ein.' : 'Markiert. Bitte mit Strg+C kopieren.';
  };
  $('#doImport').onclick = () => {
    if(!box.value.trim()){ msg.textContent = 'Füge zuerst einen Code ein.'; return; }
    if(!importCode(box.value)) msg.textContent = 'Das ist kein gültiger Spielstand. Es wurde nichts geändert.';
  };
  if(full) $('#doFull').onclick = () => document.fullscreenElement ? document.exitFullscreen() : document.documentElement.requestFullscreen().catch(()=>{});
}
$('#settings').onclick = showSettings;
