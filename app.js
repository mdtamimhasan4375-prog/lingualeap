"use strict";
/* LinguaLeap — language learning platform. All data lives in localStorage. */
const $=s=>document.querySelector(s), $$=s=>[...document.querySelectorAll(s)];
const store={get(k,d){try{const v=localStorage.getItem(k);return v?JSON.parse(v):d}catch(e){return d}},
 set(k,v){localStorage.setItem(k,JSON.stringify(v))}};
const taka=n=>"৳"+Number(n).toLocaleString("en-IN");
const esc=s=>String(s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const todayStr=()=>new Date().toISOString().slice(0,10);
function toast(msg,kind){const t=document.createElement("div");t.className="toast"+(kind?" "+kind:"");t.textContent=msg;
 $("#toasts").appendChild(t);setTimeout(()=>{t.style.opacity="0";setTimeout(()=>t.remove(),300)},3400)}
function openModal(html){$("#modalBox").innerHTML='<button class="x" aria-label="Close" onclick="closeModal()">✕</button>'+html;
 $("#modalBg").classList.add("show")}
function closeModal(){$("#modalBg").classList.remove("show")}
document.addEventListener("click",e=>{if(e.target.id==="modalBg")closeModal()});
document.addEventListener("keydown",e=>{if(e.key==="Escape")closeModal()});

/* ---------- catalogue data ---------- */
const COURSES=[
{id:"english-ielts",lang:"English",flag:"🇬🇧",title:"IELTS Band 7+ Masterclass",level:"Advanced",cefr:"B2–C1",cat:"Exam",price:14500,old:19000,rating:4.9,students:18420,lessons:96,weeks:12,img:"images/london.jpg",
 desc:"Academic IELTS preparation with weekly mock tests, writing correction by examiners and speaking clubs every evening.",
 units:[["Listening: maps, forms & lectures",18],["Reading: skimming, scanning & TFNG",20],["Writing Task 1: charts & diagrams",16],["Writing Task 2: essays that score",22],["Speaking: fluency & cue-card drills",20]]},
{id:"english-spoken",lang:"English",flag:"🇺🇸",title:"Spoken English Fluency Path",level:"Beginner",cefr:"A1–B1",cat:"General",price:6900,old:9500,rating:4.8,students:32750,lessons:120,weeks:16,img:"images/hero.jpg",
 desc:"Speak confidently in daily life, interviews and meetings. Bite-size lessons, live conversation circles and pronunciation coaching.",
 units:[["Greetings & introductions",16],["Daily routines & small talk",22],["Shopping, travel & directions",20],["Workplace English & interviews",30],["Storytelling & opinions",32]]},
{id:"japanese-jlpt",lang:"Japanese",flag:"🇯🇵",title:"Japanese JLPT N5 to N3",level:"Beginner",cefr:"A1–B1",cat:"Exam",price:9800,old:12500,rating:4.9,students:9640,lessons:140,weeks:20,img:"images/tokyo.jpg",
 desc:"Hiragana to confident conversation, built for students heading to Japan for study and work. Includes JLPT mock exams.",
 units:[["Hiragana & katakana mastery",24],["N5 grammar & 800 words",36],["Kanji foundations (300 characters)",30],["N4 listening & reading",28],["N3 exam strategies & mocks",22]]},
{id:"korean-topik",lang:"Korean",flag:"🇰🇷",title:"Korean TOPIK + K-Culture",level:"Beginner",cefr:"A1–B2",cat:"Exam",price:9200,old:11800,rating:4.8,students:11230,lessons:132,weeks:18,img:"images/online-desk.jpg",
 desc:"Hangul in week one, then TOPIK I & II preparation with drama-based listening practice and EPS-TOPIK vocabulary tracks.",
 units:[["Hangul & pronunciation",18],["Everyday Korean essentials",34],["TOPIK I reading & listening",30],["TOPIK II writing & grammar",32],["EPS-TOPIK workplace Korean",18]]},
{id:"german-goethe",lang:"German",flag:"🇩🇪",title:"German A1–B1 Goethe Track",level:"Intermediate",cefr:"A1–B1",cat:"Exam",price:10800,old:14000,rating:4.7,students:7810,lessons:128,weeks:20,img:"images/classroom.jpg",
 desc:"Structured Goethe-Zertifikat preparation for Ausbildung, nursing and university pathways in Germany.",
 units:[["A1: introductions & daily life",28],["A2: work, health & housing",32],["B1 grammar deep-dive",30],["Exam writing & speaking",22],["Interview & visa preparation",16]]},
{id:"french-delf",lang:"French",flag:"🇫🇷",title:"French DELF A1–B2",level:"Intermediate",cefr:"A1–B2",cat:"General",price:10400,old:13500,rating:4.8,students:6950,lessons:124,weeks:18,img:"images/paris.jpg",
 desc:"From bonjour to DELF B2, with conversation cafés, French cinema listening labs and certified examiners.",
 units:[["A1: sounds, greetings & basics",26],["A2: past, future & opinions",30],["B1: debates & storytelling",32],["B2: argumentation & writing",24],["DELF exam workshops",12]]},
{id:"spanish-dele",lang:"Spanish",flag:"🇪🇸",title:"Spanish DELE A1–B1",level:"Beginner",cefr:"A1–B1",cat:"Travel",price:8400,old:10900,rating:4.7,students:5420,lessons:108,weeks:15,img:"images/world-map.jpg",
 desc:"Travel-ready Spanish with salsa-rhythm listening drills, DELE exam practice and live speaking clubs.",
 units:[["Saludos: greetings & essentials",20],["Food, travel & directions",26],["Past tenses & stories",28],["Work & study Spanish",20],["DELE A2–B1 exam prep",14]]},
{id:"italian-celi",lang:"Italian",flag:"🇮🇹",title:"Italian CELI A1–B1",level:"Beginner",cefr:"A1–B1",cat:"Travel",price:8600,old:11200,rating:4.7,students:4180,lessons:104,weeks:15,img:"images/rome.jpg",
 desc:"Italian for travel, study and family reunification visas, taught by Rome-certified tutors.",
 units:[["Ciao! Sounds & first phrases",18],["At the café, market & station",24],["Family, home & routines",24],["Past & future storytelling",22],["CELI exam preparation",16]]},
{id:"arabic",lang:"Arabic",flag:"🇸🇦",title:"Arabic for Work & Faith",level:"Beginner",cefr:"A1–B1",cat:"General",price:7900,old:10200,rating:4.8,students:8940,lessons:116,weeks:16,img:"images/study.jpg",
 desc:"Modern Standard Arabic plus Gulf workplace dialect, with Qur'anic vocabulary support for readers.",
 units:[["Arabic script & sounds",22],["Daily conversation essentials",28],["Gulf workplace dialect",26],["Reading & writing fluency",24],["Interviews & official Arabic",16]]},
{id:"mandarin-hsk",lang:"Mandarin",flag:"🇨🇳",title:"Mandarin HSK 1–4",level:"Intermediate",cefr:"A1–B2",cat:"Exam",price:9900,old:12800,rating:4.8,students:7260,lessons:136,weeks:20,img:"images/kyoto.jpg",
 desc:"Tones, characters and HSK exam success for scholarships and business with China.",
 units:[["Pinyin & the four tones",20],["HSK 1–2: 300 core words",34],["Characters without tears",30],["HSK 3 conversation",28],["HSK 4 exam masterclass",24]]},
{id:"english-business",lang:"English",flag:"💼",title:"Business English for Professionals",level:"Advanced",cefr:"B1–C1",cat:"Business",price:11900,old:15500,rating:4.9,students:6130,lessons:84,weeks:10,img:"images/classroom.jpg",
 desc:"Meetings, presentations, negotiation and email writing for Bangladeshi professionals working with global teams.",
 units:[["Meetings that move decisions",18],["Presentations with impact",18],["Negotiation & persuasion",16],["Professional email & reports",16],["Interviews & career English",16]]},
{id:"english-kids",lang:"English",flag:"🧒",title:"Kids English Adventure (6–12)",level:"Beginner",cefr:"A1–A2",cat:"Kids",price:5900,old:7800,rating:4.9,students:14860,lessons:90,weeks:14,img:"images/world-map.jpg",
 desc:"Songs, stories and games that make children love English, with monthly parent progress reports.",
 units:[["Phonics & first words",20],["Animals, colours & numbers",18],["Stories & show-and-tell",20],["School English confidence",18],["Young learners exam prep",14]]}];

const TUTORS=[
{id:"t1",name:"Amelia Rahman",lang:"English",flag:"🇬🇧",img:"images/tutor-1.jpg",rate:850,rating:4.97,lessons:3240,special:"IELTS speaking & writing",bio:"Former IELTS examiner from London, now coaching Bangladeshi students to Band 7.5+ for eight years."},
{id:"t2",name:"Diego Fernández",lang:"Spanish",flag:"🇪🇸",img:"images/tutor-2.jpg",rate:720,rating:4.92,lessons:1980,special:"DELE & travel Spanish",bio:"Madrid-born DELE examiner who turns shy beginners into confident speakers with story-based lessons."},
{id:"t3",name:"Yuki Tanaka",lang:"Japanese",flag:"🇯🇵",img:"images/tutor-3.jpg",rate:900,rating:4.98,lessons:2715,special:"JLPT N5–N2 & keigo",bio:"Osaka native and JLPT specialist; 400+ of her students now study or work in Japan."},
{id:"t4",name:"Lukas Weber",lang:"German",flag:"🇩🇪",img:"images/tutor-4.jpg",rate:880,rating:4.9,lessons:1640,special:"Goethe B1 & Ausbildung interviews",bio:"Berlin teacher focused on nursing and Ausbildung pathways, with mock interviews every week."},
{id:"t5",name:"Camille Dubois",lang:"French",flag:"🇫🇷",img:"images/tutor-5.jpg",rate:860,rating:4.95,lessons:2210,special:"DELF & conversation",bio:"Parisian DELF examiner running joyful conversation cafés for A2 to B2 learners."},
{id:"t6",name:"Priya Chowdhury",lang:"English",flag:"🇧🇩",img:"images/tutor-6.jpg",rate:550,rating:4.94,lessons:4120,special:"Spoken English & kids",bio:"Dhaka-based CELTA tutor loved by parents; her kids' classes fill a month in advance."},
{id:"t7",name:"Min-Jun Park",lang:"Korean",flag:"🇰🇷",img:"images/tutor-7.jpg",rate:780,rating:4.93,lessons:1875,special:"TOPIK & EPS-TOPIK",bio:"Seoul tutor preparing EPS-TOPIK candidates and K-drama fans with equal energy."},
{id:"t8",name:"Sofia Romano",lang:"Italian",flag:"🇮🇹",img:"images/tutor-8.jpg",rate:740,rating:4.91,lessons:1430,special:"CELI & family visa Italian",bio:"Roman tutor specialising in CELI A2–B1 and Italian for family reunification."}];

const TESTIMONIALS=[
{name:"Tanvir Ahmed",meta:"IELTS Band 7.5 · now at University of Toronto",text:"I jumped from 6.0 to 7.5 in ten weeks. The writing corrections alone were worth every taka — every essay came back with examiner-style feedback.",stars:5},
{name:"Sharmin Akter",meta:"JLPT N3 · caregiver in Osaka",text:"Yuki sensei's path kept me going on night shifts. The streak calendar and 15-minute lessons fit my life, and I passed N3 on my first try.",stars:5},
{name:"Rifatul Islam",meta:"TOPIK Level 4 · EPS worker, Incheon",text:"From zero Hangul to passing EPS-TOPIK in seven months. The workplace vocabulary units were exactly what the exam asked.",stars:5},
{name:"Nusrat Jahan",meta:"Spoken English · promoted to team lead",text:"I used to freeze in client calls. After the fluency path and weekly conversation circles, I now lead our UK client meetings.",stars:5},
{name:"Ariful Haque",meta:"German B1 · Ausbildung in Munich",text:"Lukas sir drilled the B1 speaking exam until it felt easy, then rehearsed my Ausbildung interview five times. Visa approved last month.",stars:5},
{name:"Farhana Karim",meta:"Kids English parent · Chattogram",text:"My daughter asks for her English lesson before homework now. The monthly report shows exactly which sounds she has mastered.",stars:5}];

const FAQS=[
["How do LinguaLeap lessons work?","Each course is a guided path of short interactive lessons — vocabulary, grammar, listening and speaking drills — plus optional live tutor sessions. Lessons take 10–20 minutes, your progress, XP and streak are saved automatically, and you can learn on any phone or computer."],
["Do I get a certificate?","Yes. Finishing a course path earns a verifiable LinguaLeap certificate showing your CEFR level (A1–C1), total lessons and final assessment score. Exam courses also include full mock tests for IELTS, JLPT, TOPIK, Goethe, DELF, DELE, CELI and HSK."],
["Can I pay with bKash or Nagad?","Absolutely. We accept bKash, Nagad and all major debit/credit cards. Prices are in Bangladeshi taka with no hidden charges, and instalment options are available on courses above ৳8,000."],
["What if the course is not right for me?","Every paid plan and course carries a 14-day money-back guarantee. If you are not happy within the first two weeks, message us from the contact page and we refund you in full to your original payment method."],
["How does the placement test work?","The free placement test has 10 questions that get harder as you answer correctly. It estimates your CEFR level from A1 to C1 and recommends the exact course and starting unit for you. It takes about five minutes."],
["Are tutor sessions live?","Yes — tutor sessions are live one-to-one video lessons. Book a trial session from the Tutors page, choose a date and time slot, and you will get a joining link by email. Rescheduling is free up to 4 hours before the session."],
["Can my child learn on LinguaLeap?","Our Kids English Adventure is designed for ages 6–12 with songs, stories and games, plus monthly parent reports. A parent account can supervise progress from the dashboard."],
["Do lessons work offline?","Downloaded lesson packs in the Plus and Pro plans work offline in our mobile-friendly web app, and your XP and streak sync when you reconnect."],
["How much time do I need each day?","Fifteen focused minutes a day beats two hours once a week. Most learners reach the next CEFR level in 10–14 weeks at that pace. Your dashboard tracks your daily goal and streak."],
["Can I switch languages later?","Yes. Plus and Pro plans unlock every language, so you can switch or learn two languages in parallel without paying again. Your progress in each language is kept separately."]];

const PLANS=[
{id:"basic",name:"Leap Basic",monthly:499,tag:"Start your streak",features:["1 language of your choice","Interactive lesson path & quizzes","XP, streaks & achievements","Community speaking clubs","Certificate on completion"]},
{id:"plus",name:"Leap Plus",monthly:999,pop:true,tag:"Most learners choose Plus",features:["All 12 languages unlocked","Everything in Basic","2 live tutor sessions / month","Exam mock tests with feedback","Offline lesson downloads","Priority support in Bangla & English"]},
{id:"pro",name:"Leap Pro",monthly:1799,tag:"Fastest route to fluency",features:["Everything in Plus","8 live tutor sessions / month","Personal study plan & coach","Writing correction within 24 hours","Interview & visa preparation","Guaranteed level-up or free months"]}];
const PROMOS={LEAP20:20,STUDENT10:10,NEWYEAR25:25,WELCOME15:15};

/* ---------- auth (salted SHA-256, browser only) ---------- */
async function hashPw(salt,pw){const buf=await crypto.subtle.digest("SHA-256",new TextEncoder().encode(salt+"::"+pw));
 return [...new Uint8Array(buf)].map(b=>b.toString(16).padStart(2,"0")).join("")}
const users=()=>store.get("ll_users",[]);
const session=()=>store.get("ll_session",null);
const currentUser=()=>{const s=session();return s?users().find(u=>u.email===s.email)||null:null};
function logout(){localStorage.removeItem("ll_session");toast("You have been logged out. See you soon!","ok");
 setTimeout(()=>location.href="index.html",600)}

/* ---------- progress ---------- */
const progress=()=>store.get("ll_progress",{xp:0,completed:[],days:[],course:"english-spoken",hearts:5});
function saveProgress(p){store.set("ll_progress",p)}
function streak(p){const days=new Set(p.days);let n=0;const d=new Date();
 if(!days.has(todayStr()))d.setDate(d.getDate()-1);
 while(days.has(d.toISOString().slice(0,10))){n++;d.setDate(d.getDate()-1)}return n}
function touchDay(p){const t=todayStr();if(!p.days.includes(t))p.days.push(t)}

/* ---------- shared chrome ---------- */
function initChrome(){
 const page=document.body.dataset.page;
 $$("nav.main a").forEach(a=>{if(a.dataset.p===page)a.classList.add("active")});
 const mb=$("#menuBtn");if(mb)mb.onclick=()=>$("#mainNav").classList.toggle("open");
 const tb=$("#themeBtn");if(tb)tb.onclick=()=>{const cur=document.documentElement.dataset.theme==="dark"?"light":"dark";
  document.documentElement.dataset.theme=cur;store.set("ll_theme",cur);toast(cur==="dark"?"Dark theme on 🌙":"Light theme on ☀️")};
 const area=$("#authArea");const u=currentUser();
 if(area){if(u){area.innerHTML=`<a class="btn small teal" href="dashboard.html">👋 ${esc(u.name.split(" ")[0])}</a>
   <button class="btn small ghost" onclick="logout()">Log out</button>`}
  else{area.innerHTML=`<a class="btn small ghost" href="login.html">Log in</a><a class="btn small" href="signup.html">Start free</a>`}}
 const nf=$("#newsForm");if(nf)nf.onsubmit=e=>{e.preventDefault();const em=$("#newsEmail").value.trim();
  if(!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(em)){toast("Please enter a valid email address.","bad");return}
  const list=store.get("ll_newsletter",[]);if(!list.includes(em))list.push(em);store.set("ll_newsletter",list);
  nf.reset();toast("Welcome to The Daily Leap! First email arrives tomorrow morning.","ok")};
}
function courseCard(c){const favs=store.get("ll_favs",[]);
 return `<article class="card"><div class="thumbwrap"><img class="thumb" src="${c.img}" alt="${esc(c.title)}">
 <button class="favbtn ${favs.includes(c.id)?"on":""}" aria-label="Save ${esc(c.title)}" onclick="toggleFav('${c.id}',this)">${favs.includes(c.id)?"♥":"♡"}</button></div>
 <div class="body"><div><span class="chip">${c.flag} ${c.lang}</span> <span class="chip v">${c.level} · ${c.cefr}</span> <span class="chip t">${c.cat}</span></div>
 <h3>${esc(c.title)}</h3><p class="muted small" style="margin:0">${esc(c.desc)}</p>
 <p class="small" style="margin:0"><span class="stars">★★★★★</span> <b>${c.rating}</b> · ${c.students.toLocaleString()} learners · ${c.lessons} lessons · ${c.weeks} weeks</p>
 <div class="foot"><div><span class="oldprice">${taka(c.old)}</span><span class="price">${taka(c.price)}</span></div>
 <button class="btn small" onclick="courseDetail('${c.id}')">View course</button></div></div></article>`}
function toggleFav(id,btn){let favs=store.get("ll_favs",[]);
 if(favs.includes(id)){favs=favs.filter(f=>f!==id);toast("Removed from your saved courses.")}
 else{favs.push(id);toast("Saved to your courses ♥ Find it in your dashboard.","ok")}
 store.set("ll_favs",favs);
 if(btn){btn.classList.toggle("on",favs.includes(id));btn.textContent=favs.includes(id)?"♥":"♡"}
 if(document.body.dataset.page==="languages"&&$("#favOnly")&&$("#favOnly").checked)renderLanguages()}
function tutorCard(t){return `<article class="card"><img class="thumb" src="${t.img}" alt="Tutor ${esc(t.name)}" style="height:210px">
 <div class="body"><div><span class="chip">${t.flag} ${t.lang}</span> <span class="chip s">★ ${t.rating}</span></div>
 <h3>${esc(t.name)}</h3><p class="small" style="margin:0"><b>${esc(t.special)}</b></p>
 <p class="muted small" style="margin:0">${esc(t.bio)}</p>
 <p class="small muted" style="margin:0">${t.lessons.toLocaleString()} lessons taught</p>
 <div class="foot"><div><span class="price">${taka(t.rate)}</span><span class="muted small"> / hour</span></div>
 <button class="btn small teal" onclick="bookTutor('${t.id}')">Book trial</button></div></div></article>`}
function faqHTML(list){return list.map(f=>`<div class="faqitem"><button type="button" onclick="this.parentElement.classList.toggle('open')">${esc(f[0])}<span class="chev">▾</span></button><div class="ans">${esc(f[1])}</div></div>`).join("")}
function courseDetail(id){const c=COURSES.find(x=>x.id===id);if(!c)return;
 const favs=store.get("ll_favs",[]);
 openModal(`<img class="heroimg2" src="${c.img}" alt="${esc(c.title)}">
 <div style="margin-top:16px"><span class="chip">${c.flag} ${c.lang}</span> <span class="chip v">${c.level} · CEFR ${c.cefr}</span> <span class="chip t">${c.cat}</span></div>
 <h2 style="margin-top:10px">${esc(c.title)}</h2><p class="muted">${esc(c.desc)}</p>
 <p><span class="stars">★★★★★</span> <b>${c.rating}</b> · ${c.students.toLocaleString()} learners · ${c.lessons} lessons over ${c.weeks} weeks · certificate included</p>
 <h3>Course curriculum</h3><ul class="unitlist">${c.units.map((u,i)=>`<li><span>Unit ${i+1}: ${esc(u[0])}</span><span class="muted">${u[1]} lessons</span></li>`).join("")}</ul>
 <div style="display:flex;justify-content:space-between;align-items:center;gap:14px;flex-wrap:wrap;margin-top:18px">
 <div><span class="oldprice">${taka(c.old)}</span><span class="price" style="font-size:1.7rem">${taka(c.price)}</span>
 <div class="muted small">one-time · 14-day money-back guarantee</div></div>
 <div style="display:flex;gap:10px;flex-wrap:wrap">
 <button class="btn ghost" onclick="toggleFav('${c.id}');courseDetail('${c.id}')">${favs.includes(c.id)?"♥ Saved":"♡ Save course"}</button>
 <a class="btn teal" href="learn.html?course=${c.id}">Try the path</a>
 <button class="btn" onclick="checkout({kind:'course',id:'${c.id}',title:'${esc(c.title).replace(/'/g,"\\'")}',amount:${c.price}})">Enrol now</button>
 </div></div>`)}

/* ---------- checkout (bKash / Nagad / card) ---------- */
let checkoutItem=null,checkoutMethod="bkash",appliedPromo=null;
function checkout(item){checkoutItem=item;checkoutMethod="bkash";
 const u=currentUser();
 const discount=appliedPromo?Math.round(item.amount*appliedPromo.pct/100):0;
 const total=item.amount-discount;
 openModal(`<h2>Checkout</h2><p class="muted" style="margin-top:-6px">${esc(item.title)}</p>
 <div class="unitlist"><li><span>${esc(item.title)}</span><span>${taka(item.amount)}</span></li>
 ${discount?`<li><span>Promo ${appliedPromo.code} (−${appliedPromo.pct}%)</span><span style="color:var(--teal-d)">−${taka(discount)}</span></li>`:""}
 <li><span><b>Total due today</b></span><span><b>${taka(total)}</b></span></li></div>
 <form id="checkoutForm" novalidate>
 <label>Full name</label><input id="coName" value="${u?esc(u.name):""}" autocomplete="name"><div class="err" id="e-coName"></div>
 <label>Email for receipt & access</label><input id="coEmail" type="email" value="${u?esc(u.email):""}" autocomplete="email"><div class="err" id="e-coEmail"></div>
 <label>Payment method</label>
 <div class="methodtabs">
  <button type="button" data-m="bkash" class="on" onclick="setMethod('bkash')">bKash</button>
  <button type="button" data-m="nagad" onclick="setMethod('nagad')">Nagad</button>
  <button type="button" data-m="card" onclick="setMethod('card')">Card</button></div>
 <div id="methodFields"></div>
 <button class="btn block" type="submit" style="margin-top:18px">Pay ${taka(total)} securely</button>
 <p class="muted small" style="text-align:center">14-day money-back guarantee · Receipt emailed instantly</p></form>`);
 renderMethodFields();
 $("#checkoutForm").onsubmit=e=>{e.preventDefault();submitCheckout(total,discount)}}
function setMethod(m){checkoutMethod=m;$$(".methodtabs button").forEach(b=>b.classList.toggle("on",b.dataset.m===m));renderMethodFields()}
function renderMethodFields(){const box=$("#methodFields");if(!box)return;
 if(checkoutMethod==="card"){box.innerHTML=`
  <label>Card number</label><input id="coCard" inputmode="numeric" maxlength="19" autocomplete="cc-number"><div class="err" id="e-coCard"></div>
  <div style="display:grid;grid-template-columns:1fr 1fr;gap:12px"><div><label>Expiry (MM/YY)</label><input id="coExp" maxlength="5" autocomplete="cc-exp"><div class="err" id="e-coExp"></div></div>
  <div><label>CVC</label><input id="coCvc" inputmode="numeric" maxlength="4" autocomplete="cc-csc"><div class="err" id="e-coCvc"></div></div></div>`;
  $("#coCard").addEventListener("input",e=>{e.target.value=e.target.value.replace(/\D/g,"").slice(0,16).replace(/(.{4})/g,"$1 ").trim()});
  $("#coExp").addEventListener("input",e=>{let v=e.target.value.replace(/\D/g,"").slice(0,4);e.target.value=v.length>2?v.slice(0,2)+"/"+v.slice(2):v});}
 else{const name=checkoutMethod==="bkash"?"bKash":"Nagad";
  box.innerHTML=`<label>${name} mobile number</label><input id="coMobile" inputmode="numeric" maxlength="11" autocomplete="tel"><div class="err" id="e-coMobile"></div>
  <label>${name} transaction ID (TrxID)</label><input id="coTrx" maxlength="20"><div class="err" id="e-coTrx"></div>
  <p class="muted small">Send Money to our merchant number <b>01700-123456</b>, then enter the TrxID from your confirmation SMS.</p>`}}
function fieldErr(id,msg){const e=$("#e-"+id),i=$("#"+id);if(e)e.textContent=msg||"";if(i)i.classList.toggle("invalid",!!msg);return !msg}
function submitCheckout(total,discount){
 let ok=true;
 const name=$("#coName").value.trim(),email=$("#coEmail").value.trim();
 ok=fieldErr("coName",name.length>=3?"":"Please enter your full name.")&&ok;
 ok=fieldErr("coEmail",/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email)?"":"Please enter a valid email address.")&&ok;
 let ref="";
 if(checkoutMethod==="card"){const card=$("#coCard").value.replace(/\s/g,""),exp=$("#coExp").value,cvc=$("#coCvc").value;
  ok=fieldErr("coCard",/^\d{16}$/.test(card)?"":"Enter the 16-digit card number.")&&ok;
  const m=exp.match(/^(\d{2})\/(\d{2})$/);let expOk=false;
  if(m){const now=new Date();expOk=+m[1]>=1&&+m[1]<=12&&(+m[2]>now.getFullYear()%100||(+m[2]===now.getFullYear()%100&&+m[1]>=now.getMonth()+1))}
  ok=fieldErr("coExp",expOk?"":"Enter a valid future expiry date.")&&ok;
  ok=fieldErr("coCvc",/^\d{3,4}$/.test(cvc)?"":"Enter the 3-digit CVC.")&&ok;
  ref="Card •••• "+card.slice(-4)}
 else{const mob=$("#coMobile").value.trim(),trx=$("#coTrx").value.trim();
  ok=fieldErr("coMobile",/^01[3-9]\d{8}$/.test(mob)?"":"Enter an 11-digit mobile number starting with 01.")&&ok;
  ok=fieldErr("coTrx",trx.length>=6?"":"Enter the transaction ID from your SMS.")&&ok;
  ref=(checkoutMethod==="bkash"?"bKash ":"Nagad ")+mob+" · TrxID "+trx}
 if(!ok){toast("Please fix the highlighted fields.","bad");return}
 const orders=store.get("ll_orders",[]);
 const order={id:"LL"+Date.now().toString().slice(-8),kind:checkoutItem.kind,itemId:checkoutItem.id,
  title:checkoutItem.title,amount:total,discount,promo:appliedPromo?appliedPromo.code:null,
  method:checkoutMethod,ref,name,email,date:new Date().toISOString()};
 orders.push(order);store.set("ll_orders",orders);appliedPromo=null;
 openModal(`<div class="complete"><div class="big">🎉</div><h2>Payment successful!</h2>
 <p class="muted">Order <b>${order.id}</b> · ${esc(order.title)}<br>${taka(total)} paid via ${esc(ref)}.<br>
 A receipt and your access details were sent to <b>${esc(email)}</b>.</p>
 <p style="display:flex;gap:10px;justify-content:center;flex-wrap:wrap">
 <a class="btn teal" href="learn.html${order.kind==="course"?"?course="+order.itemId:""}">Start learning</a>
 <a class="btn ghost" href="dashboard.html">Go to dashboard</a></p></div>`);
 toast("Enrolled successfully. Happy learning! 🐸","ok")}

/* ---------- tutor booking ---------- */
const SLOTS=["09:00 AM","10:30 AM","12:00 PM","02:00 PM","04:00 PM","06:00 PM","07:30 PM","09:00 PM"];
function bookTutor(id){const t=TUTORS.find(x=>x.id===id);if(!t)return;const u=currentUser();
 const min=new Date();min.setDate(min.getDate()+1);
 openModal(`<h2>Book a trial with ${esc(t.name)}</h2>
 <p class="muted" style="margin-top:-6px">${t.flag} ${t.lang} · ${esc(t.special)} · first 30-minute trial ${taka(Math.round(t.rate/2))}, then ${taka(t.rate)}/hour</p>
 <form id="bookForm" novalidate>
 <label>Your name</label><input id="bkName" value="${u?esc(u.name):""}"><div class="err" id="e-bkName"></div>
 <label>Email for the joining link</label><input id="bkEmail" type="email" value="${u?esc(u.email):""}"><div class="err" id="e-bkEmail"></div>
 <label>Choose a date</label><input id="bkDate" type="date" min="${min.toISOString().slice(0,10)}" value="${min.toISOString().slice(0,10)}"><div class="err" id="e-bkDate"></div>
 <label>Available time slots (Bangladesh time)</label><div class="slotgrid" id="slotGrid"></div><div class="err" id="e-bkSlot"></div>
 <label>What would you like to focus on? (optional)</label><textarea id="bkNote" rows="2"></textarea>
 <button class="btn teal block" type="submit" style="margin-top:16px">Confirm trial booking</button></form>`);
 let chosenSlot=null;
 const renderSlots=()=>{const date=$("#bkDate").value;
  const taken=store.get("ll_bookings",[]).filter(b=>b.tutorId===id&&b.date===date&&b.status!=="cancelled").map(b=>b.slot);
  $("#slotGrid").innerHTML=SLOTS.map(s=>`<button type="button" class="slot ${taken.includes(s)?"taken":""} ${chosenSlot===s?"sel":""}" data-slot="${s}">${s}</button>`).join("");
  $$("#slotGrid .slot:not(.taken)").forEach(b=>b.onclick=()=>{chosenSlot=b.dataset.slot;renderSlots();fieldErr("bkSlot","")})};
 renderSlots();$("#bkDate").onchange=()=>{chosenSlot=null;renderSlots()};
 $("#bookForm").onsubmit=e=>{e.preventDefault();let ok=true;
  const name=$("#bkName").value.trim(),email=$("#bkEmail").value.trim(),date=$("#bkDate").value;
  ok=fieldErr("bkName",name.length>=3?"":"Please enter your name.")&&ok;
  ok=fieldErr("bkEmail",/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email)?"":"Please enter a valid email address.")&&ok;
  ok=fieldErr("bkDate",date?"":"Please choose a date.")&&ok;
  ok=fieldErr("bkSlot",chosenSlot?"":"Please pick a time slot.")&&ok;
  if(!ok)return;
  const bookings=store.get("ll_bookings",[]);
  const bk={id:"BK"+Date.now().toString().slice(-8),tutorId:id,tutor:t.name,lang:t.lang,name,email,date,
   slot:chosenSlot,note:$("#bkNote").value.trim(),status:"confirmed",created:new Date().toISOString()};
  bookings.push(bk);store.set("ll_bookings",bookings);
  openModal(`<div class="complete"><div class="big">📅</div><h2>Trial booked!</h2>
  <p class="muted">${esc(t.name)} · ${t.lang}<br><b>${new Date(date+"T00:00").toLocaleDateString("en-GB",{weekday:"long",day:"numeric",month:"long",year:"numeric"})}</b> at <b>${chosenSlot}</b> (Bangladesh time)<br>
  Booking reference <b>${bk.id}</b>. Your joining link was sent to ${esc(email)}.</p>
  <p><a class="btn teal" href="dashboard.html">View my bookings</a></p></div>`);
  toast("Trial session booked with "+t.name,"ok")}}

/* ---------- home ---------- */
function initHome(){
 const picker=$("#langPicker");
 if(picker){const langs=[...new Map(COURSES.map(c=>[c.lang,c])).values()];
  picker.innerHTML=langs.map(c=>`<button class="langchip" onclick="location.href='languages.html?q=${encodeURIComponent(c.lang)}'">${c.flag} ${c.lang}</button>`).join("")}
 const pop=$("#popularCourses");
 if(pop)pop.innerHTML=[...COURSES].sort((a,b)=>b.students-a.students).slice(0,6).map(courseCard).join("");
 const tp=$("#tutorPreview");if(tp)tp.innerHTML=TUTORS.slice(0,4).map(tutorCard).join("");
 const te=$("#testimonials");
 if(te)te.innerHTML=TESTIMONIALS.map(t=>`<div class="testi"><span class="stars">${"★".repeat(t.stars)}</span>
  <p style="margin:10px 0 0">“${esc(t.text)}”</p><div class="who"><span class="initials">${esc(t.name.split(" ").map(w=>w[0]).join(""))}</span>
  <div><b>${esc(t.name)}</b><div class="muted small">${esc(t.meta)}</div></div></div></div>`).join("");
 const fp=$("#faqPreview");if(fp)fp.innerHTML=faqHTML(FAQS.slice(0,4));
 const pp=$("#pricingPreview");
 if(pp)pp.innerHTML=PLANS.map(p=>planCard(p,"monthly",true)).join("");
}
function planCard(p,billing,preview){const price=billing==="yearly"?p.monthly*10:p.monthly;
 const per=billing==="yearly"?"/ year":"/ month";
 return `<article class="card plan ${p.pop?"pop":""}"><div class="body" style="padding:28px">
 ${p.pop?'<span class="popbadge">⭐ MOST POPULAR</span>':""}
 <h3 style="font-size:1.35rem">${p.name}</h3><p class="muted" style="margin:0">${p.tag}</p>
 <p style="margin:12px 0 0"><span class="price" style="font-size:2.2rem">${taka(price)}</span><span class="muted"> ${per}</span></p>
 ${billing==="yearly"?`<p class="small" style="color:var(--teal-d);font-weight:800;margin:0">That's ${taka(p.monthly)}/month billed yearly — 2 months free</p>`:`<p class="small muted" style="margin:0">Switch to yearly and get 2 months free</p>`}
 <ul>${p.features.map(f=>`<li>${esc(f)}</li>`).join("")}</ul>
 ${preview?`<a class="btn ${p.pop?"violet":"ghost"} block" href="pricing.html">Choose ${p.name}</a>`
 :`<button class="btn ${p.pop?"violet":"ghost"} block" onclick="checkout({kind:'plan',id:'${p.id}-${billing}',title:'${p.name} (${billing})',amount:${price}})">Choose ${p.name}</button>`}
 </div></article>`}

/* ---------- languages page ---------- */
function renderLanguages(){const grid=$("#courseGrid");if(!grid)return;
 const q=($("#courseSearch").value||"").toLowerCase(),level=$("#levelFilter").value,
  cat=$("#catFilter").value,sort=$("#sortSelect").value,favOnly=$("#favOnly").checked;
 const favs=store.get("ll_favs",[]);
 let list=COURSES.filter(c=>(!q||(c.title+" "+c.lang+" "+c.desc).toLowerCase().includes(q))&&
  (level==="all"||c.level===level)&&(cat==="all"||c.cat===cat)&&(!favOnly||favs.includes(c.id)));
 if(sort==="price-low")list.sort((a,b)=>a.price-b.price);
 else if(sort==="price-high")list.sort((a,b)=>b.price-a.price);
 else if(sort==="rating")list.sort((a,b)=>b.rating-a.rating);
 else if(sort==="students")list.sort((a,b)=>b.students-a.students);
 else if(sort==="lessons")list.sort((a,b)=>b.lessons-a.lessons);
 grid.innerHTML=list.length?list.map(courseCard).join(""):
  `<div class="empty" style="grid-column:1/-1"><span class="ic">🔍</span>No courses match those filters yet.<br>
  <button class="btn small ghost" style="margin-top:14px" onclick="resetLangFilters()">Clear all filters</button></div>`;
 $("#courseCount").textContent=list.length+" of "+COURSES.length+" courses"}
function resetLangFilters(){$("#courseSearch").value="";$("#levelFilter").value="all";$("#catFilter").value="all";
 $("#sortSelect").value="popular";$("#favOnly").checked=false;renderLanguages()}
function initLanguages(){const params=new URLSearchParams(location.search);
 if(params.get("q"))$("#courseSearch").value=params.get("q");
 ["courseSearch","levelFilter","catFilter","sortSelect","favOnly"].forEach(id=>{
  $("#"+id).addEventListener("input",renderLanguages);$("#"+id).addEventListener("change",renderLanguages)});
 renderLanguages();
 if(params.get("course"))courseDetail(params.get("course"))}

/* ---------- tutors page ---------- */
function renderTutors(){const grid=$("#tutorGrid");if(!grid)return;
 const lang=$("#tutorLang").value,q=($("#tutorSearch").value||"").toLowerCase();
 const list=TUTORS.filter(t=>(lang==="all"||t.lang===lang)&&
  (!q||(t.name+" "+t.special+" "+t.lang).toLowerCase().includes(q)));
 grid.innerHTML=list.length?list.map(tutorCard).join(""):
  `<div class="empty" style="grid-column:1/-1"><span class="ic">🧑‍🏫</span>No tutors match that search. Try another language.</div>`;
 $("#tutorCount").textContent=list.length+" of "+TUTORS.length+" tutors"}
function initTutors(){const sel=$("#tutorLang");
 sel.innerHTML='<option value="all">All languages</option>'+[...new Set(TUTORS.map(t=>t.lang))]
  .map(l=>`<option value="${l}">${l}</option>`).join("");
 sel.addEventListener("change",renderTutors);$("#tutorSearch").addEventListener("input",renderTutors);
 renderTutors()}

/* ---------- pricing page ---------- */
let billing="monthly";
function renderPlans(){const box=$("#planGrid");if(!box)return;
 box.innerHTML=PLANS.map(p=>planCard(p,billing,false)).join("");
 $("#billMonthly").classList.toggle("on",billing==="monthly");
 $("#billYearly").classList.toggle("on",billing==="yearly")}
function initPricing(){renderPlans();
 $("#billMonthly").onclick=()=>{billing="monthly";renderPlans()};
 $("#billYearly").onclick=()=>{billing="yearly";renderPlans()};
 $("#promoForm").onsubmit=e=>{e.preventDefault();const code=$("#promoCode").value.trim().toUpperCase();
  if(PROMOS[code]){appliedPromo={code,pct:PROMOS[code]};
   $("#promoMsg").innerHTML=`<span style="color:var(--teal-d);font-weight:800">✓ ${code} applied — ${PROMOS[code]}% off will be deducted at checkout.</span>`;
   toast("Promo "+code+" applied: "+PROMOS[code]+"% off 🎉","ok")}
  else{appliedPromo=null;$("#promoMsg").innerHTML=`<span style="color:var(--bad);font-weight:800">That code is not valid. Try LEAP20 for 20% off.</span>`;
   toast("Invalid promo code.","bad")}};
 const fp=$("#pricingFaq");if(fp)fp.innerHTML=faqHTML(FAQS.slice(2,6))}

/* ---------- learn: lesson path + quiz engine ---------- */
const UNITS=[
{title:"Unit 1 · First Words",desc:"Greetings, introductions and everyday essentials",color:"var(--teal)",
 nodes:[["👋","Say hello"],["🙋","Introduce yourself"],["☕","Order a drink"]]},
{title:"Unit 2 · Daily Life",desc:"Routines, family, food and getting around town",color:"var(--violet)",
 nodes:[["🌅","My routine"],["🍚","Food & market"],["🚌","Around town"]]},
{title:"Unit 3 · Stories & Plans",desc:"Talk about yesterday, tomorrow and your dreams",color:"var(--coral)",
 nodes:[["📖","Yesterday"],["✈️","Travel plans"],["💭","Dreams & goals"]]},
{title:"Unit 4 · Real Conversations",desc:"Work, opinions and confident small talk",color:"var(--sun)",
 nodes:[["💼","At work"],["🗣️","Share opinions"],["🏆","Fluency challenge"]]}];
const QUESTIONS=[
{t:"mc",q:"How do you say “Thank you very much” politely?",o:["Thanks a lot!","Whatever.","See you.","Excuse me?"],a:0,why:"“Thanks a lot!” is warm and polite in everyday conversation."},
{t:"mc",q:"Choose the correct sentence:",o:["She go to school every day.","She goes to school every day.","She going school every day.","She gone to school every day."],a:1,why:"With he/she/it, add -s: “She goes…”"},
{t:"match",q:"Match each word with its meaning:",pairs:[["Book","বই"],["Water","পানি"],["Friend","বন্ধু"],["House","বাড়ি"]]},
{t:"bank",q:"Build the sentence: “I am learning a new language.”",words:["I","am","learning","a","new","language"],extra:["yesterday","quickly"]},
{t:"mc",q:"“Where is the station?” — best reply:",o:["It is next to the bank.","I am fine, thanks.","Yesterday at five.","Yes, please."],a:0,why:"Location questions take location answers: “next to the bank”."},
{t:"mc",q:"Yesterday, we ___ to Cox's Bazar.",o:["go","goes","went","going"],a:2,why:"“Yesterday” needs the past tense: went."},
{t:"match",q:"Match the opposites:",pairs:[["Hot","Cold"],["Big","Small"],["Fast","Slow"],["Happy","Sad"]]},
{t:"bank",q:"Build the sentence: “She drinks tea every morning.”",words:["She","drinks","tea","every","morning"],extra:["drink","night"]},
{t:"mc",q:"Which word means “a place where you buy medicine”?",o:["Bakery","Pharmacy","Library","Station"],a:1,why:"A pharmacy sells medicine."},
{t:"mc",q:"I have lived in Dhaka ___ 2019.",o:["for","from","since","at"],a:2,why:"Use “since” with a starting point in time."},
{t:"match",q:"Match each job with its workplace:",pairs:[["Doctor","Hospital"],["Teacher","School"],["Chef","Restaurant"],["Pilot","Airport"]]},
{t:"bank",q:"Build the sentence: “Can you help me please?”",words:["Can","you","help","me","please"],extra:["helps","yesterday"]},
{t:"mc",q:"“How much is this shirt?” — natural answer:",o:["It is 850 taka.","It is blue.","At the market.","Very much."],a:0,why:"“How much” asks about price."},
{t:"mc",q:"If it rains tomorrow, we ___ at home.",o:["stay","will stay","stayed","stays"],a:1,why:"First conditional: If + present, will + verb."},
{t:"match",q:"Match the numbers:",pairs:[["Seven","7"],["Twelve","12"],["Twenty","20"],["Fifty","50"]]},
{t:"bank",q:"Build the sentence: “They are playing football now.”",words:["They","are","playing","football","now"],extra:["plays","tomorrow"]},
{t:"mc",q:"Choose the polite request:",o:["Give me water.","Water!","Could I have some water, please?","You give water now."],a:2,why:"“Could I have…, please?” is the polite form."},
{t:"mc",q:"The train leaves ___ 7:30 in the morning.",o:["on","at","in","by"],a:1,why:"Use “at” with clock times."},
{t:"match",q:"Match each feeling with its situation:",pairs:[["Hungry","I need lunch"],["Tired","I need sleep"],["Thirsty","I need water"],["Cold","I need a jacket"]]},
{t:"bank",q:"Build the sentence: “My brother works in a bank.”",words:["My","brother","works","in","a","bank"],extra:["work","school"]},
{t:"mc",q:"Which is the correct question?",o:["Where you live?","Where do you live?","Where lives you?","You live where do?"],a:1,why:"Questions with “do”: Where do you live?"},
{t:"mc",q:"She is taller ___ her sister.",o:["then","that","than","to"],a:2,why:"Comparisons use “than”."},
{t:"match",q:"Match the days with the activities:",pairs:[["Friday","Weekend begins"],["Monday","Back to work"],["Saturday","Family time"],["Sunday","Rest day"]]},
{t:"bank",q:"Build the sentence: “We will travel to Japan next year.”",words:["We","will","travel","to","Japan","next","year"],extra:["travelled","yesterday"]},
{t:"mc",q:"“I am looking forward to ___ you.”",o:["see","seeing","saw","seen"],a:1,why:"“Look forward to” is followed by -ing."},
{t:"mc",q:"By this time next year, I ___ my degree.",o:["finish","will have finished","finishes","finished yesterday"],a:1,why:"Future perfect: will have + past participle."},
{t:"match",q:"Match each phrase with when you say it:",pairs:[["Good morning","8 AM"],["Good night","Bedtime"],["Happy birthday","A birthday"],["Congratulations","Good news"]]},
{t:"bank",q:"Build the sentence: “Learning languages opens new doors.”",words:["Learning","languages","opens","new","doors"],extra:["open","closed"]},
{t:"mc",q:"Neither the manager nor the assistants ___ in the office today.",o:["is","are","was yesterday","be"],a:1,why:"With neither…nor, the verb agrees with the nearer subject: assistants are."},
{t:"mc",q:"The report, ___ was written last week, impressed everyone.",o:["who","which","what","whom"],a:1,why:"Use “which” for things in relative clauses."}];

let quiz=null;
function nodeId(u,n){return "u"+(u+1)+"n"+(n+1)}
function initLearn(){const params=new URLSearchParams(location.search);
 const p=progress();
 if(params.get("course")&&COURSES.some(c=>c.id===params.get("course"))){p.course=params.get("course");saveProgress(p)}
 const sel=$("#learnCourse");
 sel.innerHTML=COURSES.map(c=>`<option value="${c.id}" ${c.id===p.course?"selected":""}>${c.flag} ${esc(c.title)}</option>`).join("");
 sel.onchange=()=>{const pr=progress();pr.course=sel.value;saveProgress(pr);renderPath();
  toast("Now learning: "+COURSES.find(c=>c.id===sel.value).title,"ok")};
 renderPath()}
function renderPath(){const p=progress();const course=COURSES.find(c=>c.id===p.course)||COURSES[1];
 $("#statXp").textContent="⭐ "+p.xp+" XP";
 $("#statStreak").textContent="🔥 "+streak(p)+" day streak";
 $("#statHearts").textContent="❤️ "+p.hearts;
 $("#pathTitle").textContent=course.flag+" "+course.title;
 const total=UNITS.reduce((s,u)=>s+u.nodes.length,0);
 $("#pathProgress").innerHTML=`<div class="progressbar"><i style="width:${Math.round(p.completed.length/total*100)}%"></i></div>
  <b>${p.completed.length} / ${total} lessons</b>`;
 let flat=0,html="";
 UNITS.forEach((u,ui)=>{html+=`<div class="unitband" style="background:${u.color}"><h3>${u.title}</h3><p>${u.desc}</p></div><div class="path">`;
  u.nodes.forEach((n,ni)=>{const id=nodeId(ui,ni),idx=flat++;
   const done=p.completed.includes(id);
   const unlocked=done||idx===p.completed.length||p.completed.includes(nodeId(Math.floor((idx-1)/3),((idx-1)%3+3)%3))||idx===0;
   const state=done?"done":(unlocked?"current":"locked");
   html+=`<div class="node-row off${idx%8}"><div class="node-wrap">
    <button class="node ${state}" onclick="startLesson(${ui},${ni})" aria-label="${esc(n[1])}">${done?"✓":unlocked?n[0]:"🔒"}</button>
    <div class="nlabel">${esc(n[1])}</div><div class="nxp">${done?"Completed · +60 XP":"6 questions · 60 XP"}</div></div></div>`});
  html+="</div>"});
 $("#pathBox").innerHTML=html;
 if(p.completed.length>=total)toast("🏆 Path complete! You finished every lesson in this course.","ok")}
function startLesson(ui,ni){const p=progress();const id=nodeId(ui,ni);
 const idx=ui*3+ni;const done=p.completed.includes(id);
 const unlocked=done||idx<=p.completed.length;
 if(!unlocked){toast("Finish the previous lesson to unlock this one 🔒","bad");return}
 if(p.hearts<=0){p.hearts=5;saveProgress(p);toast("Your hearts refilled ❤️ Keep going!","ok")}
 const start=(idx*5)%QUESTIONS.length;const qs=[];
 for(let i=0;i<6;i++)qs.push(QUESTIONS[(start+i*3)%QUESTIONS.length]);
 quiz={ui,ni,id,qs,i:0,hearts:progress().hearts,xp:0,correct:0,answered:false,sel:null,picked:[],matched:0,matchSel:null};
 $("#pathView").style.display="none";$("#quizView").style.display="block";
 window.scrollTo({top:0,behavior:"smooth"});renderQuestion()}
function exitQuiz(){$("#quizView").style.display="none";$("#pathView").style.display="block";renderPath()}
function quizTop(){return `<div class="quiztop"><button class="iconbtn" onclick="exitQuiz()" aria-label="Exit lesson">✕</button>
 <div class="progressbar"><i style="width:${Math.round(quiz.i/quiz.qs.length*100)}%"></i></div>
 <span class="hearts">${"❤️".repeat(quiz.hearts)}${"🤍".repeat(5-quiz.hearts)}</span></div>`}
function renderQuestion(){const q=quiz.qs[quiz.i];quiz.answered=false;quiz.sel=null;quiz.picked=[];quiz.matched=0;quiz.matchSel=null;
 let body="";
 if(q.t==="mc"){body=q.o.map((o,i)=>`<button class="opt" data-i="${i}" onclick="pickOpt(${i},this)">${esc(o)}</button>`).join("")}
 else if(q.t==="match"){const rights=[...q.pairs.map(p=>p[1])].sort(()=>0.5-Math.sin(quiz.i*7+quiz.ui));
  body=`<div class="matchgrid"><div>${q.pairs.map((p,i)=>`<button class="matchbtn" style="width:100%;margin-bottom:12px" data-side="l" data-i="${i}" onclick="pickMatch(this)">${esc(p[0])}</button>`).join("")}</div>
  <div>${rights.map(r=>`<button class="matchbtn" style="width:100%;margin-bottom:12px" data-side="r" data-v="${esc(r)}" onclick="pickMatch(this)">${esc(r)}</button>`).join("")}</div></div>`}
 else{const words=[...q.words,...q.extra].sort(()=>0.5-Math.sin(quiz.i*13+quiz.ni*3+1));
  body=`<div class="answerline" id="answerLine"><span class="muted small">Tap words below to build your answer…</span></div>
  <div class="bank">${words.map(w=>`<button class="bankword" onclick="pickWord(this,'${esc(w).replace(/'/g,"\\'")}')">${esc(w)}</button>`).join("")}</div>
  <button class="btn small ghost" onclick="clearBank()">Clear</button>`}
 $("#quizView").innerHTML=`<div class="quizcard">${quizTop()}
 <p class="eyebrow">Question ${quiz.i+1} of ${quiz.qs.length} · ${UNITS[quiz.ui].nodes[quiz.ni][1]}</p>
 <h2 style="font-size:1.45rem">${esc(q.q)}</h2>${body}
 <div class="feedback" id="qFeedback"></div>
 <button class="btn block" id="checkBtn" onclick="checkAnswer()" ${q.t==="match"?"disabled":""}>${q.t==="match"?"Match all pairs to continue":"Check answer"}</button></div>`}
function pickOpt(i,btn){if(quiz.answered)return;quiz.sel=i;
 $$(".opt").forEach(o=>o.classList.toggle("sel",+o.dataset.i===i))}
function pickWord(btn,w){if(quiz.answered)return;btn.classList.add("used");quiz.picked.push(w);
 const line=$("#answerLine");
 line.innerHTML=quiz.picked.map(x=>`<span class="bankword" style="cursor:default">${esc(x)}</span>`).join("")}
function clearBank(){if(quiz.answered)return;quiz.picked=[];renderQuestion()}
function pickMatch(btn){if(quiz.answered||btn.classList.contains("paired"))return;
 const q=quiz.qs[quiz.i];
 if(!quiz.matchSel){quiz.matchSel=btn;btn.classList.add("sel");return}
 const first=quiz.matchSel;
 if(first===btn){btn.classList.remove("sel");quiz.matchSel=null;return}
 if(first.dataset.side===btn.dataset.side){first.classList.remove("sel");quiz.matchSel=btn;btn.classList.add("sel");return}
 const left=first.dataset.side==="l"?first:btn,right=first.dataset.side==="r"?first:btn;
 if(q.pairs[+left.dataset.i][1]===right.dataset.v){
  [left,right].forEach(b=>{b.classList.remove("sel");b.classList.add("paired")});
  quiz.matchSel=null;quiz.matched++;
  if(quiz.matched===q.pairs.length){const cb=$("#checkBtn");cb.disabled=false;cb.textContent="Check answer"}}
 else{[left,right].forEach(b=>{b.classList.remove("sel");b.classList.add("shake");
   setTimeout(()=>b.classList.remove("shake"),380)});quiz.matchSel=null;
  toast("Those two don't match — try again!","bad")}}
function checkAnswer(){const q=quiz.qs[quiz.i];
 if(quiz.answered){nextQuestion();return}
 let correct=false,explain=q.why||"";
 if(q.t==="mc"){if(quiz.sel===null){toast("Choose an answer first.","bad");return}
  correct=quiz.sel===q.a;
  $$(".opt").forEach(o=>{const i=+o.dataset.i;
   if(i===q.a)o.classList.add("right");else if(i===quiz.sel)o.classList.add("wrong")})}
 else if(q.t==="match"){correct=quiz.matched===q.pairs.length;explain="All pairs matched — great memory!"}
 else{if(!quiz.picked.length){toast("Build your sentence first.","bad");return}
  correct=quiz.picked.join(" ")===q.words.join(" ");
  explain="Correct sentence: “"+q.words.join(" ")+"”"}
 quiz.answered=true;
 const fb=$("#qFeedback");fb.className="feedback show "+(correct?"ok":"no");
 if(correct){quiz.correct++;quiz.xp+=10;fb.innerHTML="🎉 Correct! +10 XP. "+esc(explain)}
 else{quiz.hearts=Math.max(0,quiz.hearts-1);fb.innerHTML="💡 Not quite. "+esc(explain)}
 $("#checkBtn").textContent=quiz.i===quiz.qs.length-1?"Finish lesson":"Continue";
 const heartsEl=$(".hearts");if(heartsEl)heartsEl.textContent="❤️".repeat(quiz.hearts)+"🤍".repeat(5-quiz.hearts)}
function nextQuestion(){quiz.i++;
 if(quiz.i<quiz.qs.length){renderQuestion();return}
 const p=progress();const firstTime=!p.completed.includes(quiz.id);
 if(firstTime)p.completed.push(quiz.id);
 const bonus=quiz.correct===quiz.qs.length?10:0;
 const gained=quiz.xp+bonus;p.xp+=gained;p.hearts=Math.max(quiz.hearts,1);touchDay(p);saveProgress(p);
 $("#quizView").innerHTML=`<div class="quizcard complete"><div class="big">🏆</div>
 <h2>Lesson complete!</h2><p class="muted">${UNITS[quiz.ui].nodes[quiz.ni][1]} · ${UNITS[quiz.ui].title}</p>
 <div class="xprow"><div class="xpbox"><b>+${gained} XP</b>Total earned</div>
 <div class="xpbox"><b>${quiz.correct}/${quiz.qs.length}</b>Correct answers</div>
 <div class="xpbox"><b>🔥 ${streak(p)}</b>Day streak</div></div>
 ${bonus?'<p style="font-weight:800;color:var(--teal-d)">Perfect lesson bonus +10 XP included!</p>':""}
 <p style="display:flex;gap:10px;justify-content:center;flex-wrap:wrap">
 <button class="btn teal" onclick="exitQuiz()">Back to path</button>
 <a class="btn ghost" href="dashboard.html">View dashboard</a></p></div>`;
 toast("Lesson complete! +"+gained+" XP ⭐","ok")}

/* ---------- placement test ---------- */
const PLACEMENT=[
{q:"Hello! ___ name is Rahim.",o:["My","Me","I","Mine"],a:0},
{q:"She ___ from Chattogram.",o:["are","is","am","be"],a:1},
{q:"I have two ___ and one sister.",o:["brother","brothers","brotheres","a brother"],a:1},
{q:"We ___ football every Friday afternoon.",o:["plays","playing","play","played yesterday"],a:2},
{q:"The market is ___ the mosque and the school.",o:["between","among","through","during"],a:0},
{q:"If I ___ rich, I would travel the world.",o:["am","was","were","will be"],a:2},
{q:"The new bridge ___ in 2022.",o:["built","was built","has build","building"],a:1},
{q:"Hardly had we arrived ___ it started to rain.",o:["than","when","then","that"],a:1},
{q:"Choose the sentence with the same meaning: “Despite the traffic, we arrived on time.”",o:["Because of traffic, we were late.","Although there was traffic, we arrived on time.","Traffic made us arrive early.","We arrived on time to avoid traffic."],a:1},
{q:"“The committee's decision was met with widespread ___.” Best word:",o:["applause","applaud","applauding","applauds"],a:0}];
let placement=null;
function initPlacement(){const prev=store.get("ll_placement",null);
 if(prev)$("#prevResult").innerHTML=`<div class="panel" style="text-align:center"><b>Your last result:</b>
  CEFR <b>${prev.level}</b> (${prev.score}/10) on ${new Date(prev.date).toLocaleDateString("en-GB",{day:"numeric",month:"long",year:"numeric"})}.
  Retake anytime to update it.</div>`}
function startPlacement(){placement={i:0,score:0,sel:null};
 $("#placementIntro").style.display="none";$("#placementBox").style.display="block";renderPlacementQ()}
function renderPlacementQ(){const q=PLACEMENT[placement.i];placement.sel=null;
 $("#placementBox").innerHTML=`<div class="quizcard"><div class="quiztop">
 <div class="progressbar"><i style="width:${Math.round(placement.i/PLACEMENT.length*100)}%"></i></div>
 <b>${placement.i+1} / ${PLACEMENT.length}</b></div>
 <p class="eyebrow">Placement test · questions get harder as you go</p>
 <h2 style="font-size:1.45rem">${esc(q.q)}</h2>
 ${q.o.map((o,i)=>`<button class="opt" data-i="${i}" onclick="placement.sel=${i};$$('.opt').forEach(x=>x.classList.toggle('sel',+x.dataset.i===${i}))">${esc(o)}</button>`).join("")}
 <button class="btn block" style="margin-top:14px" onclick="answerPlacement()">${placement.i===PLACEMENT.length-1?"See my level":"Next question"}</button></div>`}
function answerPlacement(){if(placement.sel===null){toast("Choose an answer to continue.","bad");return}
 if(placement.sel===PLACEMENT[placement.i].a)placement.score++;
 placement.i++;
 if(placement.i<PLACEMENT.length){renderPlacementQ();return}
 const s=placement.score;
 const level=s<=2?"A1":s<=4?"A2":s<=6?"B1":s<=8?"B2":"C1";
 const info={A1:["Beginner","You are starting your journey — perfect. Short daily lessons will build your first 1,000 words fast.","english-spoken"],
  A2:["Elementary","You can handle everyday situations. Now we grow your grammar and speaking confidence.","english-spoken"],
  B1:["Intermediate","You can travel and work in English. Time to polish fluency and exam skills.","english-business"],
  B2:["Upper-intermediate","You are close to IELTS Band 7 territory. Exam strategy will push you over the line.","english-ielts"],
  C1:["Advanced","Excellent command! Fine-tune academic writing and presentation skills with a tutor.","english-ielts"]}[level];
 const course=COURSES.find(c=>c.id===info[2]);
 store.set("ll_placement",{level,score:s,date:new Date().toISOString()});
 $("#placementBox").innerHTML=`<div class="quizcard complete"><div class="big">🎯</div>
 <p class="eyebrow">Your estimated level</p><h2 style="font-size:3rem;margin:0">${level}</h2>
 <h3>${info[0]} · ${s}/10 correct</h3><p class="muted">${info[1]}</p>
 <div class="panel" style="text-align:left;margin:22px 0"><div class="rowitem" style="border:none;padding:0">
 <div><b>Recommended for you</b><div>${course.flag} ${esc(course.title)}</div>
 <div class="muted small">${course.lessons} lessons · starts at your level</div></div>
 <div><span class="price">${taka(course.price)}</span></div></div></div>
 <p style="display:flex;gap:10px;justify-content:center;flex-wrap:wrap">
 <button class="btn" onclick="courseDetail('${course.id}')">View recommended course</button>
 <a class="btn teal" href="learn.html?course=${course.id}">Start learning free</a>
 <button class="btn ghost" onclick="location.reload()">Retake test</button></p></div>`;
 toast("Placement complete: CEFR "+level,"ok")}

/* ---------- dashboard ---------- */
function initDashboard(){const u=currentUser();const p=progress();
 const orders=store.get("ll_orders",[]).filter(o=>!u||o.email===u.email);
 const bookings=store.get("ll_bookings",[]).filter(b=>!u||b.email===u.email);
 const favs=store.get("ll_favs",[]);
 const placementRes=store.get("ll_placement",null);
 $("#dashHello").textContent=u?("Welcome back, "+u.name.split(" ")[0]+"! 👋"):"Your learning dashboard";
 if(!u)$("#dashGuest").style.display="block";
 const level=p.xp>=1500?"C1":p.xp>=1000?"B2":p.xp>=600?"B1":p.xp>=300?"A2":"A1";
 $("#dashStats").innerHTML=`
  <div class="stat"><b>⭐ ${p.xp}</b>Total XP</div>
  <div class="stat"><b>🔥 ${streak(p)}</b>Day streak</div>
  <div class="stat"><b>✅ ${p.completed.length}</b>Lessons completed</div>
  <div class="stat"><b>🎯 ${placementRes?placementRes.level:level}</b>${placementRes?"Placement level":"Path level"}</div>`;
 /* streak calendar */
 const now=new Date(),y=now.getFullYear(),m=now.getMonth();
 const first=new Date(y,m,1),daysIn=new Date(y,m+1,0).getDate();
 const startDay=(first.getDay()+6)%7;const active=new Set(p.days);
 let cal=["Mo","Tu","We","Th","Fr","Sa","Su"].map(d=>`<div class="dow">${d}</div>`).join("");
 for(let i=0;i<startDay;i++)cal+='<div class="day blank"></div>';
 for(let d=1;d<=daysIn;d++){const ds=y+"-"+String(m+1).padStart(2,"0")+"-"+String(d).padStart(2,"0");
  cal+=`<div class="day ${active.has(ds)?"active":""} ${ds===todayStr()?"today":""}">${d}</div>`}
 $("#streakCal").innerHTML=cal;
 $("#calTitle").textContent=now.toLocaleDateString("en-GB",{month:"long",year:"numeric"})+" · "+active.size+" active days total";
 /* enrolled courses */
 const enrolled=orders.filter(o=>o.kind==="course");
 const plans=orders.filter(o=>o.kind==="plan");
 $("#enrolledBox").innerHTML=(enrolled.length||plans.length)?
  plans.map(o=>`<div class="rowitem"><div><b>⭐ ${esc(o.title)}</b><div class="muted small">Active plan · order ${o.id}</div></div>
   <a class="btn small teal" href="learn.html">Continue learning</a></div>`).join("")+
  enrolled.map(o=>{const c=COURSES.find(x=>x.id===o.itemId);
   const pct=c&&p.course===c.id?Math.min(100,Math.round(p.completed.length/12*100)):0;
   return `<div class="rowitem"><div style="flex:1;min-width:220px"><b>${c?c.flag:"📚"} ${esc(o.title)}</b>
    <div class="muted small">Enrolled ${new Date(o.date).toLocaleDateString("en-GB",{day:"numeric",month:"short",year:"numeric"})} · order ${o.id}</div>
    <div class="progressbar" style="margin-top:8px"><i style="width:${pct}%"></i></div>
    <div class="muted small">${pct}% of path completed</div></div>
   <a class="btn small" href="learn.html?course=${o.itemId}">Continue</a></div>`}).join("")
  :`<div class="empty"><span class="ic">📚</span>No courses yet. Your first lesson is free —<br>
    <a class="btn small" style="margin-top:12px" href="languages.html">Browse 12 courses</a></div>`;
 /* saved */
 $("#savedBox").innerHTML=favs.length?favs.map(id=>{const c=COURSES.find(x=>x.id===id);if(!c)return"";
  return `<div class="rowitem"><div><b>${c.flag} ${esc(c.title)}</b><div class="muted small">${taka(c.price)} · ${c.lessons} lessons</div></div>
  <div style="display:flex;gap:8px"><button class="btn small ghost" onclick="toggleFav('${c.id}');initDashboard()">Remove</button>
  <button class="btn small" onclick="courseDetail('${c.id}')">View</button></div></div>`}).join("")
  :`<div class="empty"><span class="ic">♡</span>Tap the heart on any course to save it here.</div>`;
 /* bookings */
 $("#bookingBox").innerHTML=bookings.length?bookings.slice().reverse().map(b=>`
  <div class="rowitem"><div><b>🧑‍🏫 ${esc(b.tutor)}</b> · ${esc(b.lang)}
   <div class="muted small">${new Date(b.date+"T00:00").toLocaleDateString("en-GB",{weekday:"short",day:"numeric",month:"short",year:"numeric"})} at ${b.slot} · ref ${b.id}</div></div>
   ${b.status==="cancelled"?'<span class="chip">Cancelled</span>':
   `<span class="chip t">Confirmed</span> <button class="btn small ghost" onclick="cancelBooking('${b.id}')">Cancel</button>`}
  </div>`).join("")
  :`<div class="empty"><span class="ic">📅</span>No tutor sessions booked yet.<br>
    <a class="btn small teal" style="margin-top:12px" href="tutors.html">Meet your tutors</a></div>`;
 /* payments */
 $("#paymentBox").innerHTML=orders.length?`<div style="overflow-x:auto"><table>
  <tr><th>Order</th><th>Item</th><th>Date</th><th>Method</th><th>Amount</th></tr>
  ${orders.slice().reverse().map(o=>`<tr><td><b>${o.id}</b></td><td>${esc(o.title)}</td>
   <td>${new Date(o.date).toLocaleDateString("en-GB",{day:"numeric",month:"short",year:"numeric"})}</td>
   <td>${esc(o.ref)}</td><td><b>${taka(o.amount)}</b></td></tr>`).join("")}</table></div>`
  :`<div class="empty"><span class="ic">🧾</span>No payments yet. Plans start at ${taka(499)}/month with bKash, Nagad or card.</div>`;
 /* achievements */
 const badges=[
  ["🌱","First Steps","Complete 1 lesson",p.completed.length>=1],
  ["⭐","XP Hunter","Earn 300 XP",p.xp>=300],
  ["🔥","On Fire","3-day streak",streak(p)>=3],
  ["📚","Bookworm","Complete 6 lessons",p.completed.length>=6],
  ["🎯","Level Found","Take the placement test",!!placementRes],
  ["🧑‍🏫","Live Learner","Book a tutor session",bookings.some(b=>b.status!=="cancelled")],
  ["💎","XP Master","Earn 1,000 XP",p.xp>=1000],
  ["🏆","Path Champion","Complete all 12 lessons",p.completed.length>=12]];
 $("#badgeBox").innerHTML=badges.map(b=>`<div class="badge ${b[3]?"":"locked"}"><span class="ic">${b[0]}</span>${b[1]}
  <div class="muted small">${b[2]}</div><div class="small" style="font-weight:900;color:${b[3]?"var(--teal-d)":"var(--muted)"}">${b[3]?"Unlocked ✓":"Locked"}</div></div>`).join("");
 /* settings */
 const settings=store.get("ll_settings",{goal:15,reminders:true,lang:"English"});
 $("#setName").value=u?u.name:"";$("#setGoal").value=settings.goal;
 $("#setLang").value=settings.lang;$("#setReminders").checked=!!settings.reminders;
 $("#settingsForm").onsubmit=e=>{e.preventDefault();
  const name=$("#setName").value.trim();
  if(u&&name.length>=3){const list=users();const me=list.find(x=>x.email===u.email);
   if(me){me.name=name;store.set("ll_users",list)}initChrome()}
  store.set("ll_settings",{goal:+$("#setGoal").value,lang:$("#setLang").value,reminders:$("#setReminders").checked});
  toast("Settings saved ✓","ok")}}
function cancelBooking(id){const bookings=store.get("ll_bookings",[]);
 const b=bookings.find(x=>x.id===id);if(b)b.status="cancelled";
 store.set("ll_bookings",bookings);toast("Booking cancelled. The slot is free again.");initDashboard()}

/* ---------- auth pages ---------- */
function togglePw(id,btn){const i=$("#"+id);i.type=i.type==="password"?"text":"password";
 btn.textContent=i.type==="password"?"Show":"Hide"}
function initSignup(){$("#signupForm").onsubmit=async e=>{e.preventDefault();let ok=true;
 const name=$("#suName").value.trim(),email=$("#suEmail").value.trim().toLowerCase(),
  pw=$("#suPw").value,pw2=$("#suPw2").value;
 ok=fieldErr("suName",name.length>=3?"":"Please enter your full name.")&&ok;
 ok=fieldErr("suEmail",/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email)?"":"Please enter a valid email address.")&&ok;
 ok=fieldErr("suPw",pw.length>=8?"":"Password must be at least 8 characters.")&&ok;
 ok=fieldErr("suPw2",pw===pw2?"":"Passwords do not match.")&&ok;
 ok=fieldErr("suTerms",$("#suTerms").checked?"":"Please accept the terms to continue.")&&ok;
 if(!ok)return;
 if(users().some(u=>u.email===email)){fieldErr("suEmail","An account with this email already exists. Try logging in.");return}
 const salt=[...crypto.getRandomValues(new Uint8Array(12))].map(b=>b.toString(16).padStart(2,"0")).join("");
 const hash=await hashPw(salt,pw);
 const list=users();list.push({name,email,salt,hash,created:new Date().toISOString()});
 store.set("ll_users",list);store.set("ll_session",{email});
 toast("Welcome to LinguaLeap, "+name.split(" ")[0]+"! 🐸","ok");
 setTimeout(()=>location.href="placement.html",700)}}
function initLogin(){const params=new URLSearchParams(location.search);
 if(params.get("next")==="dashboard")toast("Log in to see your dashboard.");
 $("#loginForm").onsubmit=async e=>{e.preventDefault();let ok=true;
 const email=$("#liEmail").value.trim().toLowerCase(),pw=$("#liPw").value;
 ok=fieldErr("liEmail",/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email)?"":"Please enter a valid email address.")&&ok;
 ok=fieldErr("liPw",pw?"":"Please enter your password.")&&ok;
 if(!ok)return;
 const u=users().find(x=>x.email===email);
 if(!u){fieldErr("liEmail","No account found for this email. Create one free.");return}
 if(await hashPw(u.salt,pw)!==u.hash){fieldErr("liPw","Incorrect password. Try again or reset it below.");return}
 store.set("ll_session",{email});
 toast("Welcome back, "+u.name.split(" ")[0]+"! 👋","ok");
 setTimeout(()=>location.href="dashboard.html",700)}}
function initForgot(){let step=1,code=null,email=null;
 $("#forgotForm").onsubmit=async e=>{e.preventDefault();
  if(step===1){email=$("#fgEmail").value.trim().toLowerCase();
   if(!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email)){fieldErr("fgEmail","Please enter a valid email address.");return}
   if(!users().some(u=>u.email===email)){fieldErr("fgEmail","No account found for this email.");return}
   fieldErr("fgEmail","");
   code=String(Math.floor(100000+Math.random()*900000));
   $("#codeNotice").style.display="block";
   $("#codeNotice").innerHTML=`📬 We sent a 6-digit code to <b>${esc(email)}</b>.<br>
    <span class="muted small">Inbox preview:</span> <b style="font-size:1.3rem;letter-spacing:3px">${code}</b>`;
   $("#step2").style.display="block";$("#fgSubmit").textContent="Reset password";step=2;
   toast("Verification code sent to "+email,"ok");return}
  let ok=true;const entered=$("#fgCode").value.trim(),pw=$("#fgPw").value,pw2=$("#fgPw2").value;
  ok=fieldErr("fgCode",entered===code?"":"That code does not match. Check your inbox.")&&ok;
  ok=fieldErr("fgPw",pw.length>=8?"":"Password must be at least 8 characters.")&&ok;
  ok=fieldErr("fgPw2",pw===pw2?"":"Passwords do not match.")&&ok;
  if(!ok)return;
  const list=users();const u=list.find(x=>x.email===email);
  u.salt=[...crypto.getRandomValues(new Uint8Array(12))].map(b=>b.toString(16).padStart(2,"0")).join("");
  u.hash=await hashPw(u.salt,pw);store.set("ll_users",list);
  store.set("ll_session",{email});
  toast("Password reset successful. You are logged in ✓","ok");
  setTimeout(()=>location.href="dashboard.html",800)}}

/* ---------- contact & faq ---------- */
function initContact(){$("#contactForm").onsubmit=e=>{e.preventDefault();let ok=true;
 const name=$("#ctName").value.trim(),email=$("#ctEmail").value.trim(),
  topic=$("#ctTopic").value,msg=$("#ctMsg").value.trim();
 ok=fieldErr("ctName",name.length>=3?"":"Please enter your name.")&&ok;
 ok=fieldErr("ctEmail",/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email)?"":"Please enter a valid email address.")&&ok;
 ok=fieldErr("ctMsg",msg.length>=10?"":"Please write at least 10 characters so we can help.")&&ok;
 if(!ok)return;
 const list=store.get("ll_messages",[]);
 list.push({name,email,topic,msg,date:new Date().toISOString()});store.set("ll_messages",list);
 e.target.reset();
 openModal(`<div class="complete"><div class="big">💌</div><h2>Message sent!</h2>
 <p class="muted">Thanks, ${esc(name.split(" ")[0])}. Our support team replies within one working day
 (Sat–Thu, 9am–9pm Bangladesh time) to <b>${esc(email)}</b>.</p>
 <button class="btn teal" onclick="closeModal()">Done</button></div>`);
 toast("Message sent to LinguaLeap support","ok")}}
function initFaq(){const render=q=>{const list=FAQS.filter(f=>!q||(f[0]+" "+f[1]).toLowerCase().includes(q));
  $("#faqList").innerHTML=list.length?faqHTML(list):
  `<div class="empty"><span class="ic">🤔</span>No answers match that search.<br>
   <a class="btn small" style="margin-top:12px" href="contact.html">Ask our support team</a></div>`};
 render("");$("#faqSearch").addEventListener("input",e=>render(e.target.value.trim().toLowerCase()))}

/* ---------- boot ---------- */
document.addEventListener("DOMContentLoaded",()=>{initChrome();
 const page=document.body.dataset.page;
 ({home:initHome,languages:initLanguages,learn:initLearn,placement:initPlacement,
   tutors:initTutors,pricing:initPricing,dashboard:initDashboard,login:initLogin,
   signup:initSignup,forgot:initForgot,contact:initContact,faq:initFaq}[page]||(()=>{}))()});
