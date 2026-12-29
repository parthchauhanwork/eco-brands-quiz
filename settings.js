import{h,fbtn,fit}from"./common.js?v=6";
export const prefs={sfx:true,music:false,lock:true,scale:1};
try{Object.assign(prefs,JSON.parse(localStorage.getItem("quizprefs")||"{}"))}catch(e){}
const save=()=>{try{localStorage.setItem("quizprefs",JSON.stringify(prefs))}catch(e){}};
export const apply=()=>{document.documentElement.style.setProperty("--scale",prefs.scale);document.body.classList.toggle("locked-view",prefs.lock);fit()};
document.addEventListener("DOMContentLoaded",apply);if(document.body)apply();
let ac,mus=null;
const ctx=()=>{if(!ac)ac=new(window.AudioContext||window.webkitAudioContext)();if(ac.state==="suspended")ac.resume();return ac};
const tone=(f,t0,d,type="sine",v=.15)=>{const c=ctx(),o=c.createOscillator(),g=c.createGain();o.type=type;o.frequency.value=f;g.gain.setValueAtTime(.0001,t0);g.gain.linearRampToValueAtTime(v,t0+.02);g.gain.exponentialRampToValueAtTime(.0001,t0+d);o.connect(g);g.connect(c.destination);o.start(t0);o.stop(t0+d+.05)};
export const unlock=()=>{try{ctx()}catch(e){}};
export const playCorrect=()=>{if(!prefs.sfx)return;try{const t=ctx().currentTime;tone(660,t,.18);tone(880,t+.12,.35)}catch(e){}};
export const playWrong=()=>{if(!prefs.sfx)return;try{const t=ctx().currentTime;tone(180,t,.3,"sawtooth",.1);tone(130,t+.15,.4,"sawtooth",.1)}catch(e){}};
export const playTick=()=>{if(!prefs.sfx)return;try{tone(1000,ctx().currentTime,.05,"square",.04)}catch(e){}};
const bar=()=>{const t=ctx().currentTime+.05;[262,330,392,440,523,440,392,330].forEach((f,i)=>tone(f,t+i*.3,.5,"triangle",.04));tone(131,t,2.3,"sine",.05)};
export const startMusic=()=>{if(!prefs.music||mus)return;try{bar();mus=setInterval(bar,2400)}catch(e){}};
export const stopMusic=()=>{clearInterval(mus);mus=null};
export function openSettings(o={}){
 const m=h("div","modal"),c=h("div","card");c.style.cssText="width:100%;max-width:420px;max-height:90dvh;overflow:auto";
 const row=(t,s,ctl)=>h("div","setrow",h("div","",h("div","",t),h("div","muted small",s)),ctl);
 const sw=key=>{const i=h("input");i.type="checkbox";i.checked=!!prefs[key];i.onchange=()=>{prefs[key]=i.checked;save();unlock();if(key==="music"&&!i.checked)stopMusic();apply();o.onChange&&o.onChange(key)};return i};
 c.append(h("h2","","Settings"));
 if(o.theme){const s=h("select");[["midnight","Midnight Dark"],["light","Crisp Light"],["saffron","Royal Saffron"],["emerald","Emerald Forest"]].forEach(([v,l])=>{const p=h("option","",l);p.value=v;if(v===o.curTheme)p.selected=true;s.append(p)});s.onchange=()=>o.onTheme(s.value);c.append(row("Colour theme","Phones follow the host's choice",s))}
 c.append(row("Background music","Gentle ambient loop on this device",sw("music")),row("Sound effects","Correct chime, wrong buzz, timer tick",sw("sfx")),row("Compact / locked screen","Fits one screen with no scrolling",sw("lock")));
 const sl=h("input");sl.type="range";sl.min=.8;sl.max=1.3;sl.step=.05;sl.value=prefs.scale;const lab=h("span","muted small",Math.round(prefs.scale*100)+"% ");
 sl.oninput=()=>{prefs.scale=+sl.value;lab.textContent=Math.round(prefs.scale*100)+"% ";save();apply()};
 c.append(row("Text size","Scales all text",h("div","",lab,sl)),h("div","",fbtn("Done",()=>{m.remove();fit()})));
 m.append(c);document.body.append(m)}
