"use strict";
/* Zutaten-Sounds (im Spiel berechnet) und Timing-Minispiel. Lädt nach game.js. */
function hiss(freq,dur,vol=.2,type='bandpass',at=0){
  const a=audio(); if(!a) return;
  const v=()=>.88+Math.random()*.24, t=a.currentTime+at;
  const s=a.createBufferSource(), f=a.createBiquadFilter(), g=a.createGain();
  s.buffer=noise; s.loop=true; f.type=type; f.frequency.value=freq*v();
  g.gain.setValueAtTime(.001,t); g.gain.linearRampToValueAtTime(vol*v(),t+.008);
  g.gain.exponentialRampToValueAtTime(.001,t+dur);
  s.connect(f).connect(g).connect(a.destination); s.start(t,Math.random()*.1); s.stop(t+dur);
}
const thud=(f,d=.09,vol=.14)=>tone(f*(.9+Math.random()*.2),0,d,'sine',vol);
const crackle=(f,n,len,vol)=>{ for(let i=0;i<n;i++) hiss(f,.02+Math.random()*.03,vol,'highpass',Math.random()*len); };
const wet=f=>{ thud(f); hiss(900,.08,.12,'lowpass'); };
const glass=f=>{ tone(f*(.95+Math.random()*.1),0,.18,'sine',.06); tone(f*2.7,0,.07,'sine',.03); };
const pour=f=>{ hiss(f,.45,.1); for(let i=0;i<5;i++) tone(f/3+i*60+Math.random()*80,i*.07,.05,'sine',.04); };
const FOOD_SOUND={
  bunB:()=>{thud(190); hiss(500,.07,.1,'lowpass');}, bunT:()=>{thud(240); hiss(700,.07,.09,'lowpass');},
  patty:()=>{wet(110); crackle(3000,6,.25,.08);}, cheese:()=>{wet(260);},
  salad:()=>crackle(2500,12,.22,.12), tomato:()=>wet(200), onion:()=>{thud(330); crackle(4000,4,.08,.14);},
  fries:()=>crackle(1800,9,.18,.13), salt:()=>crackle(6500,8,.14,.08),
  ketchup:()=>{hiss(600,.2,.16); thud(150,.15,.07);}, mayo:()=>{hiss(420,.24,.17); thud(120,.18,.07);},
  cup:()=>glass(620), bowl:()=>glass(880), ice:()=>{glass(1900); glass(2400);},
  cola:()=>pour(1100), limo:()=>pour(1700), juice:()=>pour(850), milk:()=>pour(650),
  toast:()=>crackle(3200,10,.14,.16), ham:()=>wet(170), salami:()=>wet(230),
  dough:()=>thud(85,.18,.22), sauce:()=>hiss(750,.25,.14), mushroom:()=>thud(290), pepper:()=>{thud(360); crackle(4500,3,.06,.12);}
};
const foodSound=k=>(FOOD_SOUND[k]||(()=>wet(220)))();
const DEVICE_SOUND={
  grill:()=>{hiss(4200,1.2,.09,'highpass'); crackle(3000,14,1,.07);}, fryer:()=>{hiss(2600,1.3,.1); crackle(1800,20,1.1,.09);},
  toaster:()=>{thud(130); tone(2100,.05,.04,'square',.04);}, oven:()=>{thud(70,.4,.2); hiss(300,.6,.1,'lowpass');},
  mixer:()=>{for(let i=0;i<10;i++) tone(140+i%2*25,i*.08,.09,'sawtooth',.035);}
};

/* Zeigerbalken. done(rating) mit 'perfect' | 'great' | 'good' | 'miss' */
const RATING={perfect:['Perfect',1,.3], great:['Great',1,.15], good:['Good',1,0], miss:['Miss',.6,0]};
let mini=null;
function timingGame(title,done){
  if(mini) return;
  const zone=Math.max(.14,.26-done_()*.003), mid=.25+Math.random()*.5, speed=Math.min(1.25,.65+done_()*.012);
  const el=document.createElement('div');
  el.style.cssText='position:fixed;inset:0;z-index:9999;display:grid;place-items:center;background:#0009;touch-action:none';
  el.innerHTML=`<div role="dialog" aria-label="${title}" style="width:min(520px,90vw);padding:24px;border-radius:14px;background:#24201d;color:#fff;text-align:center">
    <h3 style="margin:0 0 16px">${title}</h3>
    <div style="position:relative;height:34px;background:#4a423c;border-radius:8px">
      <i style="position:absolute;top:0;bottom:0;left:${(mid-zone/2)*100}%;width:${zone*100}%;background:#3fae4c"></i>
      <i style="position:absolute;top:0;bottom:0;left:${mid*100}%;width:2px;background:#fff8"></i>
      <b style="position:absolute;top:-6px;bottom:-6px;width:6px;margin-left:-3px;border-radius:3px;background:#ffd45a"></b></div>
    <button style="margin-top:18px;padding:14px 40px;font:inherit;font-weight:700;border:0;border-radius:10px;background:#ffd45a;color:#24201d">Stopp (Leertaste)</button></div>`;
  document.body.append(el);
  const needle=el.querySelector('b'), start=performance.now(), own=shift, order=shift.order;
  let pos=0, stopped=false;
  const close=()=>{ el.remove(); removeEventListener('keydown',key,true); mini=null; };
  const stop=()=>{
    if(stopped) return; stopped=true;
    const d=Math.abs(pos-mid)/(zone/2), r=d<=.25?'perfect':d<=.6?'great':d<=1?'good':'miss';
    el.querySelector('h3').textContent=RATING[r][0];
    if(r==='miss') thud(100,.3); else tone(r==='perfect'?1320:r==='great'?1050:840,0,.2,'sine',.14);
    setTimeout(()=>{ close(); if(shift===own&&!own.over&&own.order===order) done(r); },550);
  };
  const key=e=>{ e.preventDefault(); e.stopPropagation(); if((e.code==='Space'||e.code==='Enter')&&!e.repeat) stop(); };
  addEventListener('keydown',key,true);
  el.addEventListener('pointerdown',e=>{ e.preventDefault(); stop(); });
  mini=el;
  (function move(now){
    if(!el.isConnected) return;
    if(shift!==own||own.over||own.order!==order) return close();
    if(!stopped){ const x=(Math.max(0,now-start)/1000*speed)%2; pos=x>1?2-x:x; needle.style.left=pos*100+'%'; }
    requestAnimationFrame(move);
  })(start);
}
const done_=()=>S.work.orders||0;
