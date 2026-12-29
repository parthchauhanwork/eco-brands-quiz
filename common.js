import{initializeApp}from"https://www.gstatic.com/firebasejs/10.12.2/firebase-app.js";
import{getAuth,signInAnonymously,signInWithEmailAndPassword}from"https://www.gstatic.com/firebasejs/10.12.2/firebase-auth.js";
import{initializeFirestore,doc,setDoc,getDoc,getDocs,deleteDoc,updateDoc,serverTimestamp,collection,onSnapshot}from"https://www.gstatic.com/firebasejs/10.12.2/firebase-firestore.js";
import{FB,HOST_EMAIL}from"./firebase-config.js?v=5";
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
export const ranking=ans=>live(ans).map(p=>({n:p.name,id:p.id,s:score(p)})).sort((a,b)=>b.s-a.s);
export const lbEl=(ans,n)=>{const b=ranking(ans),c=h("div","card");b.slice(0,n).forEach((x,i)=>c.append(h("div","row",h("span","",(i+1)+". "+x.n),h("b","",String(x.s)))));if(!b.length)c.append(h("p","","No players yet."));return c};
export const tiles=(q,mode,counts,onPick)=>{const g=h("div","opts");q[1].forEach((o,i)=>{const t=h("button","t c"+(q[8]==="tf"?(i===0?1:0):i)+(mode==="rev"&&i!==q[2]?" dim":""),SH[i]+" "+o+(counts?"  ("+counts[i]+")":""));if(mode==="play")t.onclick=()=>onPick(i);else t.disabled=true;g.append(t)});return g};
let auth;
export async function connect(onErr){
 if(FB.apiKey.startsWith("PASTE"))throw new Error("Firebase is not set up yet: edit firebase-config.js");
 const app=initializeApp(FB);auth=getAuth(app);const fs=initializeFirestore(app,{experimentalAutoDetectLongPolling:true});
 await signInAnonymously(auth);
 const ds=s=>({exists:s.exists(),data:()=>s.data()});
 const db={doc:p=>({get:async()=>ds(await getDoc(doc(fs,p))),set:o=>setDoc(doc(fs,p),o),delete:()=>deleteDoc(doc(fs,p)),update:o=>updateDoc(doc(fs,p),o),onSnapshot:cb=>onSnapshot(doc(fs,p),s=>cb(ds(s)),onErr)}),collection:p=>({get:()=>getDocs(collection(fs,p)),onSnapshot:cb=>onSnapshot(collection(fs,p),cb,onErr)})};
 return{db,uid:auth.currentUser.uid};
}
export async function hostLogin(pw){const c=await signInWithEmailAndPassword(auth,HOST_EMAIL,pw);return c.user.uid}
export async function loadQuiz(db,id){const s=await db.collection("quizzes/"+id+"/questions").get();const a=s.docs.map(d=>({...d.data(),id:d.id})).sort((x,y)=>x.n-y.n);Q=a.map(d=>[d.t,d.o,d.c,d.s||"",d.id,!!d.img,d.time||20,d.pts||1,d.type||"mc"]);return Q}
