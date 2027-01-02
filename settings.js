import{h,fbtn,fit,getTheme,setTheme,THEMES}from"./common.js?v=15";
export const prefs={sfx:true,music:false,lock:true,scale:1,track:"ambient"};
try{Object.assign(prefs,JSON.parse(localStorage.getItem("quizprefs")||"{}"))}catch(e){}
const save=()=>{try{localStorage.setItem("quizprefs",JSON.stringify(prefs))}catch(e){}};
export const apply=()=>{document.documentElement.style.setProperty("--scale",prefs.scale);document.body.classList.toggle("locked-view",prefs.lock&&!document.body.dataset.free);document.body.dataset.theme=getTheme();fit()};
apply();
let ac,mus=null,sil,bus,musicMode=false,pvAt=0;
const isIOS=/iPad|iPhone|iPod/.test(navigator.userAgent)||(navigator.platform==="MacIntel"&&navigator.maxTouchPoints>1);
const silentWav=()=>{const n=8000,b=new Uint8Array(44+n),d=new DataView(b.buffer),w=(o,s)=>[...s].forEach((c,i)=>b[o+i]=c.charCodeAt(0));w(0,"RIFF");d.setUint32(4,36+n,true);w(8,"WAVEfmt ");d.setUint32(16,16,true);d.setUint16(20,1,true);d.setUint16(22,1,true);d.setUint32(24,8000,true);d.setUint32(28,8000,true);d.setUint16(32,1,true);d.setUint16(34,8,true);w(36,"data");d.setUint32(40,n,true);b.fill(128,44);return URL.createObjectURL(new Blob([b],{type:"audio/wav"}))};
const out=()=>{const c=ctx();if(!bus){bus=c.createGain();bus.connect(c.destination)}return bus};
const ctx=()=>{if(!ac)ac=new(window.AudioContext||window.webkitAudioContext)();if(ac.state!=="running")ac.resume();return ac};
const tone=(f,t0,d,type="sine",v=.15)=>{const c=ctx(),o=c.createOscillator(),g=c.createGain();o.type=type;o.frequency.value=f;g.gain.setValueAtTime(.0001,t0);g.gain.linearRampToValueAtTime(v,t0+.02);g.gain.exponentialRampToValueAtTime(.0001,t0+d);o.connect(g);g.connect(musicMode?out():c.destination);o.start(t0);o.stop(t0+d+.05)};
export const unlock=()=>{try{ctx()}catch(e){}if(isIOS&&!sil){try{sil=new Audio(silentWav());sil.loop=true;sil.volume=.02;sil.play().catch(()=>{})}catch(e){}}};
const wake=()=>{if(ac&&ac.state!=="running")ac.resume();if(isIOS&&sil&&sil.paused)sil.play().catch(()=>{})};
document.addEventListener("visibilitychange",()=>{if(!document.hidden)wake()});
document.addEventListener("touchend",wake,{passive:true});
export const playCorrect=()=>{if(!prefs.sfx)return;try{const t=ctx().currentTime;tone(660,t,.18);tone(880,t+.12,.35)}catch(e){}};
export const playWrong=()=>{if(!prefs.sfx)return;try{const t=ctx().currentTime;tone(180,t,.3,"sawtooth",.1);tone(130,t+.15,.4,"sawtooth",.1)}catch(e){}};
export const playTick=()=>{if(!prefs.sfx)return;try{tone(1000,ctx().currentTime,.05,"square",.04)}catch(e){}};
const T={
 ambient:{ms:2400,play:t=>{[262,330,392,440,523,440,392,330].forEach((f,i)=>tone(f,t+i*.3,.5,"triangle",.04));tone(131,t,2.3,"sine",.05)}},
 upbeat:{ms:1600,play:t=>{[392,523,659,523,784,659,523,392].forEach((f,i)=>tone(f,t+i*.2,.25,"triangle",.05));[131,131,196,131].forEach((f,i)=>tone(f,t+i*.4,.3,"sine",.07))}},
 lofi:{ms:4000,play:t=>{[[220,262,330,392],[175,220,262,330]].forEach((c,k)=>c.forEach(f=>tone(f,t+k*2,2,"sine",.035)));[0,1,2,3].forEach(i=>tone(60,t+i,.25,"sine",.12))}},
 arcade:{ms:1800,play:t=>{[523,659,784,659,523,392,523,659,784,1047,784,659].forEach((f,i)=>tone(f,t+i*.15,.12,"square",.03))}},
 zen:{ms:3600,play:t=>{[330,392,440,523,659,523,440,392].forEach((f,i)=>tone(f,t+i*.45,2,"sine",.05))}}};
export const TRACKS=[["ambient","Calm Ambient"],["upbeat","Upbeat Pop"],["lofi","Lo-fi Chill"],["arcade","Retro Arcade"],["zen","Zen Bells"]];
const playBar=b=>{musicMode=true;try{b.play(ctx().currentTime+.05)}finally{musicMode=false}};
export const startMusic=()=>{if(!prefs.music||mus)return;try{const b=T[prefs.track]||T.ambient;playBar(b);mus=setInterval(()=>playBar(b),b.ms)}catch(e){}};
export const stopMusic=()=>{clearInterval(mus);mus=null;if(bus){const old=bus;bus=null;try{old.gain.setTargetAtTime(0,ctx().currentTime,.03)}catch(e){}setTimeout(()=>{try{old.disconnect()}catch(e){}},400)}};
export function openSettings(o={}){
 const m=h("div","modal"),c=h("div","card");c.style.cssText="width:100%;max-width:420px;max-height:90dvh;overflow:auto";
 const row=(t,s,ctl)=>h("div","setrow",h("div","",h("div","",t),h("div","muted small",s)),ctl);
 const sw=key=>{const i=h("input");i.type="checkbox";i.checked=!!prefs[key];i.onchange=()=>{prefs[key]=i.checked;save();unlock();if(key==="music"&&!i.checked)stopMusic();if(key==="lock")apply();o.onChange&&o.onChange(key)};return i};
 c.append(h("h2","","Settings"));
 if(o.theme){const s=h("select");THEMES.forEach(([v,l])=>{const p=h("option","",l);p.value=v;if(v===(o.curTheme||getTheme()))p.selected=true;s.append(p)});s.onchange=()=>{o.onTheme(s.value)};c.append(row("Colour theme",o.themeNote||"Used on every page; answering devices follow the host",s))}
 if(!o.minimal){
  const ts=h("select");TRACKS.forEach(([v,l])=>{const p=h("option","",l);p.value=v;if(v===prefs.track)p.selected=true;ts.append(p)});
  ts.onchange=()=>{prefs.track=ts.value;save();stopMusic();startMusic();o.onChange&&o.onChange("track")};
  c.append(row("Background music","Plays on this device during questions",sw("music")),row("Music style","Five synthesized tunes",h("div","",ts,fbtn("Preview",()=>{if(Date.now()-pvAt<1500)return;pvAt=Date.now();unlock();const was=!!mus,b=T[prefs.track]||T.ambient;stopMusic();playBar(b);if(was)setTimeout(startMusic,b.ms)},"btn-ghost"))),row("Sound effects","Correct chime, wrong buzz, timer tick",sw("sfx")),row("Compact / locked screen","Fits one screen with no scrolling",sw("lock")))}
 const sl=h("input");sl.type="range";sl.min=.8;sl.max=1.3;sl.step=.05;sl.value=prefs.scale;const lab=h("span","muted small",Math.round(prefs.scale*100)+"% ");
 sl.oninput=()=>{prefs.scale=+sl.value;lab.textContent=Math.round(prefs.scale*100)+"% ";save();apply()};
 const patSel=h("select");[["shapes","Shapes"],["bubbles","Speech bubbles"],["dots","Dots"],["grid","Grid"],["waves","Waves"],["none","None"]].forEach(([v,l])=>{const p=h("option","",l);p.value=v;if(v===o.pat)p.selected=true;patSel.append(p)});patSel.onchange=()=>o.onPat&&o.onPat(patSel.value);
 const qsl=h("input");qsl.type="range";qsl.min=1;qsl.max=2.5;qsl.step=.05;qsl.value=o.qs||1;if(o.onQs)qsl.onchange=()=>o.onQs(+qsl.value);
 c.append(row("Text size","Scales all text",h("div","",lab,sl)),...(o.onPat?[row("Background pattern","Host screen only",patSel)]:[]),h("div","",fbtn("Done",()=>{m.remove();fit()})));
 m.append(c);document.body.append(m)}
