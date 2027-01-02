import{initializeApp}from"https://www.gstatic.com/firebasejs/10.12.2/firebase-app.js";
import{getAuth,signInAnonymously,signInWithEmailAndPassword,signOut}from"https://www.gstatic.com/firebasejs/10.12.2/firebase-auth.js";
import{initializeFirestore,doc,setDoc,getDoc,getDocs,deleteDoc,updateDoc,serverTimestamp,collection,onSnapshot}from"https://www.gstatic.com/firebasejs/10.12.2/firebase-firestore.js";
import{FB,HOST_EMAIL}from"./firebase-config.js?v=13";
export const LIM=20,SH=["▲","◆","●","■"];
export let Q=[];
export const h=(t,c,...k)=>{const e=document.createElement(t);if(c)e.className=c;k.flat().forEach(x=>e.append(x));return e};
export const btn=(t,f)=>{const b=h("button","b",t);b.onclick=f;return b};
export const tm=()=>{const d=h("div","big");d.id="tm";return d};
export const pts=(t,l=20)=>Math.round(1000*(1-Math.min(t,l*1000)/(l*2000)));
export const badge=q=>q&&q[7]===2?h("p","k","Double points"):h("span","","");
export const score=p=>Object.entries(p.a||{}).reduce((s,[q,v])=>s+(Q[q]&&v.c===Q[q][2]?pts(v.t,Q[q][6])*Q[q][7]:0),0);
export const stamp=serverTimestamp;
export const isActive=p=>!!(p.ts&&p.ts.toMillis&&Date.now()-p.ts.toMillis()<30000);
export const live=a=>a.filter(p=>isActive(p)||Object.keys(p.a||{}).length>0);
export const ranking=ans=>live(ans).map(p=>({n:p.name,id:p.id,av:p.av,s:score(p)})).sort((a,b)=>b.s-a.s);
export const lbEl=(ans,n)=>{const b=ranking(ans),c=h("div","card");b.slice(0,n).forEach((x,i)=>c.append(h("div","row",h("span","",(i+1)+". "+x.n),h("b","",String(x.s)))));if(!b.length)c.append(h("p","","No players yet."));return c};
export const fbtn=(t,f,c="btn-primary")=>{const b=h("button","btn "+c,t);b.onclick=f;return b};
export const ptsPill=q=>h("div","pill"+(q[7]===2?" double":""),q[7]===2?"2× Double":"Standard");
export const noteCard=t=>h("div","note-card",h("div","note-header","💡 Behind the scenes"),h("p","note-text",t));
export const podium=ans=>h("div","podium",...ranking(ans).slice(0,3).map((x,i)=>h("span","pill",["🥇","🥈","🥉"][i]+" "+x.n+" · "+x.s)));
export const lbRows=(ans,n)=>{const c=h("div","leaderboard");ranking(ans).slice(0,n).forEach((x,i)=>c.append(h("div","lb-row",h("span","lb-rank","#"+(i+1)),avEl(x),h("span","lb-name",x.n),h("span","lb-pts",x.s+" pts"))));if(!c.children.length)c.append(h("p","muted","No players yet."));return c};
export function fit(){const c=document.querySelector(".quiz-card");if(!c)return;const b=document.body;b.style.setProperty("--fit",1);c.style.overflowY="hidden";if(!b.classList.contains("locked-view"))return;let f=1;for(let i=0;i<10&&c.scrollHeight>c.clientHeight+1&&f>.55;i++){f-=.05;b.style.setProperty("--fit",f.toFixed(2))}if(c.scrollHeight>c.clientHeight+1)c.style.overflowY="auto"}
const imgC={};
export async function getImg(db,key){if(imgC[key]!==undefined)return imgC[key];try{const d=await db.doc("quizImages/"+key).get();imgC[key]=d.exists?d.data().url:""}catch(e){imgC[key]=""}return imgC[key]}
export function media(db,q,rev,show=true){const slot=h("div","media-slot hidden"),im=h("img");slot.append(im);const key=rev&&q[9]?q[4]+"-r":(q[5]&&show?q[4]:"");if(key)getImg(db,key).then(u=>{if(u){im.src=u;im.onload=()=>fit();slot.classList.remove("hidden");fit()}});return slot}
export const hostLogout=()=>signOut(auth);
export const SHAPES=['<svg viewBox="0 0 24 24"><path fill="currentColor" d="M12 2l8.66 5v10L12 22l-8.66-5V7z"/></svg>','<svg viewBox="0 0 24 24"><path fill="currentColor" d="M12 2l3 6.9 7.5.7-5.7 5 1.7 7.4L12 18l-6.5 4 1.7-7.4-5.7-5 7.5-.7z"/></svg>','<svg viewBox="0 0 24 24"><path fill="currentColor" d="M9 3h6v6h6v6h-6v6H9v-6H3V9h6z"/></svg>','<svg viewBox="0 0 24 24"><path fill="currentColor" fill-rule="evenodd" d="M12 2a10 10 0 100 20 10 10 0 000-20zm0 5a5 5 0 110 10 5 5 0 010-10z"/></svg>'];
export let LBL="sym";
export const setLabels=v=>{LBL=v==="abcd"?"abcd":"sym"};
export const shapeEl=(i,cls="")=>{const e=document.createElement("span");e.className="shp "+cls;e.innerHTML=SHAPES[i];return e};
export const mark=(q,i,ci,cls="")=>{if(LBL==="abcd"){const e=document.createElement("span");e.className="shp lt "+cls;e.textContent=q[8]==="tf"?(i===0?"T":"F"):"ABCD"[i];return e}return shapeEl(ci,cls)};
const LOGO='<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><rect width="48" height="48" rx="12" fill="var(--accent)"/><path d="M11 12h26a4 4 0 0 1 4 4v14a4 4 0 0 1-4 4H27l-7 7v-7h-9a4 4 0 0 1-4-4V16a4 4 0 0 1 4-4z" fill="#fff"/><path d="M17 17h3v5h8v-5h3v13h-3v-5h-8v5h-3z" fill="var(--accent)"/></svg>';
export const logo=(n=36)=>{const e=document.createElement("span");e.className="logo";e.innerHTML=LOGO;e.style.width=e.style.height=n+"px";return e};
export const kgrid=(q,mine,onPick,locked,txt,correct=-1)=>{const tf=q[8]==="tf",g=h("div","kgrid"+(txt?" kt":""));q[1].forEach((o,i)=>{const ci=tf?(i===0?3:0):i,b=h("button","ktile k"+ci,mark(q,i,ci,"kshape"),...(txt?[h("span","ktxt",o)]:[]));b.setAttribute("aria-label",o);if(locked){b.disabled=true;if(correct>=0){b.classList.add(i===correct?"ok":"dim")}else if(mine!==i)b.classList.add("dim");if(mine===i)b.classList.add("mine")}else b.onclick=()=>onPick(i);g.append(b)});return g};
export const tiles=(q,mode,counts,onPick,mine=-1,k=false)=>{const g=h("div","options-grid"),tf=q[8]==="tf";q[1].forEach((o,i)=>{const b=h(mode==="play"||mode==="lock"?"button":"div","option-btn");const ci=tf?(i===0?3:0):i;if(k)b.classList.add("kh","k"+ci);b.append(k?mark(q,i,ci,"option-key"):h("span","option-key",tf?o[0]:"ABCD"[i]),h("span","",o));if(mode==="lock")b.disabled=true;if(mine===i)b.classList.add("selected");if(mode==="rev"){b.classList.remove("selected");if(i===q[2])b.classList.add("correct");else{if(mine===i)b.classList.add("wrong");if(k)b.classList.add("dim")}}if(counts)b.append(h("span","cnt",String(counts[i])));if(mode==="play")b.onclick=()=>onPick(i);g.append(b)});return g};
let auth;
export async function connect(onErr){
 if(FB.apiKey.startsWith("PASTE"))throw new Error("Firebase is not set up yet: edit firebase-config.js");
 const app=initializeApp(FB);auth=getAuth(app);const fs=initializeFirestore(app,{experimentalAutoDetectLongPolling:true});
 if(auth.authStateReady)await auth.authStateReady();if(!auth.currentUser)await signInAnonymously(auth);
 const ds=s=>({exists:s.exists(),data:()=>s.data()});
 const db={doc:p=>({get:async()=>ds(await getDoc(doc(fs,p))),set:o=>setDoc(doc(fs,p),o),delete:()=>deleteDoc(doc(fs,p)),update:o=>updateDoc(doc(fs,p),o),onSnapshot:cb=>onSnapshot(doc(fs,p),s=>cb(ds(s)),onErr)}),collection:p=>({get:()=>getDocs(collection(fs,p)),onSnapshot:cb=>onSnapshot(collection(fs,p),cb,onErr)})};
 const em=(auth.currentUser.email||"").toLowerCase();return{db,uid:auth.currentUser.uid,isHost:!!em&&em===HOST_EMAIL.toLowerCase()};
}
export async function hostLogin(pw){const c=await signInWithEmailAndPassword(auth,HOST_EMAIL,pw);return c.user.uid}
export async function loadQuiz(db,id){const s=await db.collection("quizzes/"+id+"/questions").get();const a=s.docs.map(d=>({...d.data(),id:d.id})).sort((x,y)=>x.n-y.n);Q=a.map(d=>[d.t,d.o,d.c,d.s||"",d.id,!!d.img,d.time||20,d.pts||1,d.type||"mc",!!d.rimg]);return Q}
export const THEMES=[["holler","Holler Light"],["night","Holler Night"],["peach","Peach"],["sage","Sage"]];
const okT=v=>THEMES.some(t=>t[0]===v);
export const getTheme=()=>{try{const v=localStorage.getItem("quiztheme");return okT(v)?v:"holler"}catch(e){return"holler"}};
export const setTheme=v=>{if(!okT(v))v="holler";try{localStorage.setItem("quiztheme",v)}catch(e){}document.body.dataset.theme=v};
export const themeBar=()=>{const s=h("select");s.style.cssText="width:auto;margin-bottom:.6rem";THEMES.forEach(([v,l])=>{const o=h("option","","Theme: "+l);o.value=v;if(v===getTheme())o.selected=true;s.append(o)});s.onchange=()=>setTheme(s.value);return s};
if(document.body)document.body.dataset.theme=getTheme();
export const scoreTo=(p,k)=>Object.entries(p.a||{}).reduce((t,[q,v])=>t+(+q<=k&&Q[q]&&v.c===Q[q][2]?pts(v.t,Q[q][6])*Q[q][7]:0),0);
export const AV=["🦊","🐼","🐨","🐯","🦁","🐸","🐵","🐰","🐻","🐹","🐮","🐷","🐙","🦄","🐧","🦉","🐢","🐬","🦋","🐞","🐥","🐶","🐱","🦒","🦓","🐘","🦔","🐳","🦜","🐲","🦖","🐝","🦀","🐠","🦈","🦆","🐿️","🦥","🦦","🦩"];
export const avEl=(p,cls="")=>{const i=(p&&p.av)||0,e=h("span","avatar "+cls,AV[i%AV.length]);e.style.background="hsl("+((i*47)%360)+" 70% 82%)";return e};
export const pickAv=a=>{const used=new Set(a.map(p=>p.av)),all=AV.map((_,i)=>i),free=all.filter(i=>!used.has(i)),pool=free.length?free:all;return pool[Math.floor(Math.random()*pool.length)]};
