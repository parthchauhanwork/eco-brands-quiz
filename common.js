import{initializeApp}from"https://www.gstatic.com/firebasejs/10.12.2/firebase-app.js";
import{getAuth,signInAnonymously,signInWithEmailAndPassword}from"https://www.gstatic.com/firebasejs/10.12.2/firebase-auth.js";
import{initializeFirestore,doc,setDoc,getDoc,deleteDoc,updateDoc,serverTimestamp,collection,onSnapshot}from"https://www.gstatic.com/firebasejs/10.12.2/firebase-firestore.js";
import{FB,HOST_EMAIL}from"./firebase-config.js?v=3";
export const LIM=20,SH=["▲","◆","●","■"];
export const Q=[
["66% of this Indian conglomerate's main holding company is owned by philanthropic trusts, so most dividends fund healthcare, education and research. Which brand?",["Tata Group","TVS Motors","Tech Mahindra","Titan"],0,"Tata Sons' trust-ownership model turns corporate wealth into public social value: Carroll's philanthropic CSR in practice."],
["Owned by over 3.6 million dairy farmers in Gujarat, this cooperative sparked India's White Revolution and is famous for witty topical ads. Which brand?",["Mother Dairy","Amul","Nandini","Britannia"],1,"The world's largest farmer-owned dairy cooperative model: shared economic value for rural smallholders."],
["In 2022 the founder of this outdoor apparel pioneer gave the company to a trust and a non-profit: 'Earth is now our only shareholder.' Which brand?",["The North Face","Patagonia","Columbia Sportswear","Timberland"],1,"Yvon Chouinard redefined corporate purpose: profits not reinvested go to climate action (about $100M a year)."],
["Founded in Kolkata in 1884 as an Ayurvedic pharmacy by Dr. S.K. Burman, its name comes from 'Daktar Burman'. Which brand?",["Patanjali","Dabur","Himalaya Wellness","Baidyanath"],1,"Over 138 years of herbal knowledge: heritage builds consumer trust in natural categories."],
["Founded in 1960 by American John Bissell to link rural handloom artisans with urban buyers, it now works with over 55,000 craftspeople. Which brand?",["Fabindia","Manyavar","Khadi India","Anokhi"],0,"An inclusive supply chain that sustains craft clusters while building scalable retail value."],
["Founded in 1976 by Dame Anita Roddick, this beauty pioneer launched a major 'Against Animal Testing' petition to the EU with over 4 million signatures. Which brand?",["Lush","The Body Shop","Yves Rocher","L'Occitane"],1,"Roddick showed activism can differentiate a brand, leading to the UK's 1998 ban on cosmetic animal testing."],
["Introduced in 1955 after rigorous clinical trials, this Indian herbal pioneer created 'Liv.52', one of the world's most prescribed liver-care formulations. Which brand?",["Himalaya Wellness","Biotique","Hamdard","Lotus Herbals"],0,"It validated traditional Ayurvedic medicine through modern science and pharmaceutical standards."],
["The only enterprise of its size globally to stay Carbon Positive, Water Positive and Solid Waste Recycling Positive for over 15 years. Which company?",["ITC Limited","Godrej Group","Reliance Industries","Aditya Birla Group"],0,"e-Choupal and watershed programmes show large-scale ecological regeneration tied to operations."],
["Founded in 1961, this conservation NGO took a London Zoo giant panda, 'Chi-Chi', as inspiration for its mascot seal. Which organisation?",["Greenpeace","WWF","Conservation International","Rainforest Alliance"],1,"The panda is striking, recognisable in every culture, and saved printing costs as a black-and-white icon."],
["Launched by Hector Beverages with flavours like Aam Panna and Jaljeera, it sells traditional drinks in flexible pouches that recall childhood. Which brand?",["Raw Pressery","Paper Boat","Real Fruit Juice","Frooti"],1,"Nostalgic Indian recipes combined with modern supply-chain logistics and lightweight packaging."],
["Set up in 1974 as an NDDB subsidiary under Operation Flood, it supplies milk and 'Safal' fruit and vegetables to urban markets. Which brand?",["Amul","Mother Dairy","Verka","Aavin"],1,"Direct farmer-to-consumer cold chains cut out middlemen and secure fairer returns."],
["The green seal on certified coffee, chocolate and tea uses a red-eyed tree frog, an 'indicator species' of a healthy ecosystem. Which seal?",["Fairtrade International","Rainforest Alliance","FSC","USDA Organic"],1,"Tree frogs need clean water and healthy canopies, so their presence signals farming that protects biodiversity."]];
export const h=(t,c,...k)=>{const e=document.createElement(t);if(c)e.className=c;k.flat().forEach(x=>e.append(x));return e};
export const btn=(t,f)=>{const b=h("button","b",t);b.onclick=f;return b};
export const tm=()=>{const d=h("div","big");d.id="tm";return d};
export const pts=t=>Math.round(1000*(1-Math.min(t,LIM*1000)/(LIM*2000)));
export const score=p=>Object.entries(p.a||{}).reduce((s,[q,v])=>s+(Q[q]&&v.c===Q[q][2]?pts(v.t):0),0);
export const stamp=serverTimestamp;
export const isActive=p=>!!(p.ts&&p.ts.toMillis&&Date.now()-p.ts.toMillis()<30000);
export const live=a=>a.filter(p=>isActive(p)||Object.keys(p.a||{}).length>0);
export const ranking=ans=>live(ans).map(p=>({n:p.name,id:p.id,s:score(p)})).sort((a,b)=>b.s-a.s);
export const lbEl=(ans,n)=>{const b=ranking(ans),c=h("div","card");b.slice(0,n).forEach((x,i)=>c.append(h("div","row",h("span","",(i+1)+". "+x.n),h("b","",String(x.s)))));if(!b.length)c.append(h("p","","No players yet."));return c};
export const tiles=(q,mode,counts,onPick)=>{const g=h("div","opts");q[1].forEach((o,i)=>{const t=h("button","t c"+i+(mode==="rev"&&i!==q[2]?" dim":""),SH[i]+" "+o+(counts?"  ("+counts[i]+")":""));if(mode==="play")t.onclick=()=>onPick(i);else t.disabled=true;g.append(t)});return g};
let auth;
export async function connect(onErr){
 if(FB.apiKey.startsWith("PASTE"))throw new Error("Firebase is not set up yet: edit firebase-config.js");
 const app=initializeApp(FB);auth=getAuth(app);const fs=initializeFirestore(app,{experimentalAutoDetectLongPolling:true});
 await signInAnonymously(auth);
 const ds=s=>({exists:s.exists(),data:()=>s.data()});
 const db={doc:p=>({get:async()=>ds(await getDoc(doc(fs,p))),set:o=>setDoc(doc(fs,p),o),delete:()=>deleteDoc(doc(fs,p)),update:o=>updateDoc(doc(fs,p),o),onSnapshot:cb=>onSnapshot(doc(fs,p),s=>cb(ds(s)),onErr)}),collection:p=>({onSnapshot:cb=>onSnapshot(collection(fs,p),cb,onErr)})};
 return{db,uid:auth.currentUser.uid};
}
export async function hostLogin(pw){const c=await signInWithEmailAndPassword(auth,HOST_EMAIL,pw);return c.user.uid}
