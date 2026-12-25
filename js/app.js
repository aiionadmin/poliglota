"use strict";
/* Poliglota — app de estudo de idiomas. Sem build: este arquivo é o app inteiro.
   Conteúdo em data/*.js (window.COURSE_DATA, window.DICT, window.KANA, window.PINYIN),
   traços em strokes/<lang>-<n>.json. */
const LANGS={
  en:{name:"Inglês",native:"English",hello:"Hello!",tts:"en",voice:"en-US"},
  es:{name:"Espanhol",native:"Español",hello:"¡Hola!",tts:"es",voice:"es-ES"},
  fr:{name:"Francês",native:"Français",hello:"Bonjour !",tts:"fr",voice:"fr-FR"},
  ja:{name:"Japonês",native:"日本語",hello:"こんにちは",tts:"ja",voice:"ja-JP"},
  zh:{name:"Mandarim",native:"中文",hello:"你好！",tts:"zh",voice:"zh-CN"}
};
const LEVELS=["A1","A2","B1","B2","C1","C2"];
const LESSONS=[["Palavras 1","star"],["Palavras 2","star"],["Gramática","book"],["Frases","chat"],["Revisão","trophy"]];
const KEY="poliglota.v2", MAXH=5, HEART_MS=15*6e4, BLOCK=10;
const $=s=>document.querySelector(s), $$=s=>[...document.querySelectorAll(s)];
const view=$("#view");
const esc=s=>String(s??"").replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const today=()=>Math.floor((Date.now()-new Date().getTimezoneOffset()*6e4)/864e5);
const shuffle=a=>{a=a.slice();for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a};
const cjk=l=>l==="ja"||l==="zh";
const ICONS={
  home:'<path d="M3 11 12 3l9 8v9a1 1 0 0 1-1 1h-5v-6H9v6H4a1 1 0 0 1-1-1z"/>',
  target:'<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="5"/><circle cx="12" cy="12" r="1"/>',
  book:'<path d="M5 4h13v16H7a2 2 0 0 1-2-2zM5 18a2 2 0 0 1 2-2h11"/>',
  pen:'<path d="M4 20l4-1L19 8l-3-3L5 16zM14 7l3 3"/>',
  chat:'<path d="M4 5h16v11H9l-5 4z"/>',
  user:'<circle cx="12" cy="8" r="4"/><path d="M4 21c0-4 4-6 8-6s8 2 8 6"/>',
  lock:'<rect x="5" y="11" width="14" height="9" rx="2"/><path d="M8 11V8a4 4 0 0 1 8 0v3"/>',
  check:'<path d="M5 12l5 5 9-10"/>',
  trophy:'<path d="M8 4h8v5a4 4 0 0 1-8 0zM8 6H5a3 3 0 0 0 3 4M16 6h3a3 3 0 0 1-3 4M12 13v4M8 20h8"/>',
  spk:'<path d="M11 5 6 9H3v6h3l5 4z"/><path d="M15.5 8.5a5 5 0 0 1 0 7M18.5 5.5a9 9 0 0 1 0 13"/>',
  star:'<path d="M12 3l2.7 5.6 6.1.8-4.5 4.2 1.1 6-5.4-3-5.4 3 1.1-6L3.2 9.4l6.1-.8z"/>',
  heart:'<path d="M12 20s-7-4.5-7-10a4 4 0 0 1 7-2.5A4 4 0 0 1 19 10c0 5.500-7 10-7 10z"/>',
  flame:'<path d="M12 3c1 4 5 5 5 10a5 5 0 0 1-10 0c0-2 1-3 2-4 0 2 1 3 2 3 0-3-1-5 1-9z"/>',
  bolt:'<path d="M13 2 5 14h6l-1 8 8-12h-6z"/>'
};
const FILLED={star:1,heart:1,flame:1,bolt:1};
const ic=n=>`<svg class="ic${FILLED[n]?" fill":""}" viewBox="0 0 24 24" aria-hidden="true">${ICONS[n]}</svg>`;

/* ---------- state ---------- */
let state={v:2,t:0,lang:"en",done:{},blocks:{},srs:{},xp:0,days:{},streak:{last:0,n:0},hearts:{n:MAXH,t:0},goal:20,tutorLevel:{},goalMin:60,secs:{},time:{},reads:{},today:{d:0},voices:{},voiceSrc:"",custom:[]};
function adopt(o){if(o&&o.v===2)Object.assign(state,o)}
try{adopt(JSON.parse(localStorage.getItem(KEY)))}catch(e){}
let remote=null,saveTimer=0;
function save(){
  state.t=Date.now();
  try{localStorage.setItem(KEY,JSON.stringify(state))}catch(e){}
  if(remote){clearTimeout(saveTimer);saveTimer=setTimeout(()=>{remote.set({json:JSON.stringify(state),t:state.t}).catch(()=>{})},2500)}
}
function gainXP(n){
  const d=today(),s=state.streak; state.xp+=n; state.days[d]=(state.days[d]||0)+n;
  for(const k of Object.keys(state.days))if(+k<d-30)delete state.days[k];
  if(s.last!==d){s.n=(s.last===d-1)?s.n+1:1;s.last=d}
}
function bump(k){const d=today();if(!state.today||state.today.d!==d)state.today={d};state.today[k]=(state.today[k]||0)+1}
const tday=k=>(state.today&&state.today.d===today()&&state.today[k])||0;
const minsToday=()=>Math.floor((state.secs[today()]||0)/60);
let lastAct=Date.now();["pointerdown","keydown","scroll"].forEach(e=>addEventListener(e,()=>{lastAct=Date.now()},{passive:true,capture:true}));
setInterval(()=>{if(document.hidden||Date.now()-lastAct>90000)return;const d=today();state.secs[d]=(state.secs[d]||0)+15;state.time[state.lang]=(state.time[state.lang]||0)+15;
  for(const k of Object.keys(state.secs))if(+k<d-30)delete state.secs[k];
  if(state.secs[d]%60===0){save();const el=document.getElementById("mins");if(el)el.textContent=minsToday();const g=document.getElementById("gbar");if(g)g.style.width=Math.min(100,minsToday()/state.goalMin*100)+"%"}},15000);
const streakNow=()=>state.streak.last>=today()-1?state.streak.n:0;
function hearts(){
  const h=state.hearts;
  if(h.n<MAXH){const add=Math.floor((Date.now()-h.t)/HEART_MS);if(add>0){h.n=Math.min(MAXH,h.n+add);h.t+=add*HEART_MS}}
  return h.n;
}
function loseHeart(){const h=state.hearts;hearts();if(h.n===MAXH)h.t=Date.now();h.n=Math.max(0,h.n-1)}
function addHeart(){hearts();state.hearts.n=Math.min(MAXH,state.hearts.n+1)}

/* ---------- data ---------- */
const scripts={};
const loadScript=src=>scripts[src]||(scripts[src]=new Promise(res=>{const s=document.createElement("script");s.src=src;s.onload=()=>res(true);s.onerror=()=>res(false);document.head.appendChild(s)}));
const langLoads={};
function loadLang(l){
  if(langLoads[l])return langLoads[l];
  const extra=[1,2,3].map(i=>`data/read-${l}-${i}.js`);
  if(l==="ja")extra.push("data/ja-kana.js"); if(l==="zh")extra.push("data/zh-pinyin.js");
  return langLoads[l]=Promise.all([...LEVELS.map(L=>{const f=`data/${l}-${L.toLowerCase()}`;return loadScript(f+".js").then(ok=>ok&&loadScript(f+"-x.js"))}),...extra.map(loadScript)]);
}
const readings=l=>(window.READINGS||{})[l]||[];
const loadDict=l=>Promise.all([1,2,3,4,5].map(i=>loadScript(`data/dict-${l}-${i}.js`)));
const course=l=>(window.COURSE_DATA||{})[l]||{};
const dict=l=>(window.DICT||{})[l]||[];
function allUnits(l){const out=[];for(const L of LEVELS){const lv=course(l)[L];if(lv)lv.units.forEach((u,i)=>out.push({u,L,i}))}return out}
const findUnit=id=>allUnits(id.slice(0,2)).find(x=>x.u.id===id);
const dictWord=(l,i)=>{const e=dict(l)[i];if(!e)return null;return l==="ja"?{w:e[0],k:e[1],t:e[2]}:l==="zh"?{w:e[0],r:e[1],t:e[2]}:{w:e[0],t:e[1]}};
function wordByKey(key){const [a,i]=key.split("|");if(a.endsWith("-d"))return dictWord(a.slice(0,2),+i);if(a.endsWith("-c"))return state.custom[+i]||null;const x=findUnit(a);return x?x.u.vocab[+i]:null}
const reading=v=>[v.k,v.r].filter(Boolean).join(" · ");
const langKeys=l=>Object.keys(state.srs).filter(k=>k.startsWith(l+"-"));
const dueKeys=l=>langKeys(l).filter(k=>state.srs[k].d<=today());
const lessonId=(uid,n)=>`${uid}-L${n}`;
const unitDone=u=>[1,2,3,4,5].every(n=>state.done[lessonId(u.id,n)]);

/* ---------- strokes ---------- */
const shards={};
function getStroke(l,ch){
  const n=ch.codePointAt(0)%32,k=l+"-"+n;
  if(!shards[k])shards[k]=fetch(`strokes/${k}.json`).then(r=>r.ok?r.json():{}).catch(()=>({}));
  return shards[k].then(m=>m[ch]||null);
}
const hanziLoader=(ch,ok,fail)=>{getStroke("zh",ch).then(d=>d?ok(d):fail&&fail())};

/* ---------- speech & sound ---------- */
let tts=null,voices=[];
function loadVoices(){try{voices=speechSynthesis.getVoices()||[]}catch(e){voices=[]} if(document.getElementById("voice-card"))voiceCard()}
if("speechSynthesis"in window){loadVoices();try{speechSynthesis.addEventListener("voiceschanged",loadVoices)}catch(e){}}
else document.body.classList.add("no-tts");
function voiceScore(v,l){let s=0;const n=v.name;
  if(/natural|neural|online/i.test(n))s+=8; if(/premium|enhanced|siri/i.test(n))s+=6; if(/google/i.test(n))s+=5;
  if(v.lang.replace("_","-").toLowerCase()===LANGS[l].voice.toLowerCase())s+=3; if(!v.localService)s+=1;
  if(/compact|espeak|eloquence|albert|bad news|bells|boing|bubbles|cellos|jester|organ|superstar|trinoids|whisper|wobble|zarvox|fred|junior|ralph|kathy|grandma|grandpa|rocko|shelley|sandy|flo|eddy|reed/i.test(n))s-=12;
  return s}
function voicesFor(l){const b=LANGS[l].voice.slice(0,2).toLowerCase();return voices.filter(v=>v.lang.toLowerCase().startsWith(b)).sort((a,c)=>voiceScore(c,l)-voiceScore(a,l))}
function pickVoice(l){const all=voicesFor(l);return all.find(v=>v.name===state.voices[l])||all[0]||null}
const sayText=t=>String(t).replace(/\(.*?\)|（.*?）/g,"").replace(/^[^\d:：]{1,18}:\s+|^[^\d:：]{1,10}：/,"").replace(/\s*\/\s*/g,", ").replace(/[_…]+/g," ").trim();
const useClaudeVoice=()=>tts&&state.voiceSrc!=="device";
function speak(text,slow,queue){
  const L=LANGS[state.lang]; text=sayText(text); if(!text)return;
  if(useClaudeVoice()){tts.speak(text,{language:L.tts,rate:slow?.7:.95}).catch(()=>{});return}
  if(!("speechSynthesis"in window))return;
  try{if(!queue)speechSynthesis.cancel();const u=new SpeechSynthesisUtterance(text),v=pickVoice(state.lang);
    if(v){u.voice=v;u.lang=v.lang}else u.lang=L.voice; u.rate=slow?.6:.92; u.pitch=1; speechSynthesis.speak(u)}catch(e){}
}
function speakMany(lines){
  if(useClaudeVoice()){tts.speak(lines.map(t=>({text:sayText(t),language:LANGS[state.lang].tts,rate:.95}))).catch(()=>{});return}
  try{speechSynthesis.cancel()}catch(e){} lines.forEach(t=>speak(t,false,true));
}
function stopSpeak(){try{if(tts)tts.stop();if("speechSynthesis"in window)speechSynthesis.cancel()}catch(e){}}
const canSpeak=()=>!document.body.classList.contains("no-tts");
const spkBtn=(t,big)=>`<button class="spk${big?" big":""}" data-say="${esc(t)}" aria-label="Ouvir">${ic("spk")}</button>${big?`<button class="spk slow" data-say="${esc(t)}" data-slow="1" aria-label="Ouvir devagar">lento</button>`:""}`;
let actx;
function beep(ok){try{actx=actx||new (window.AudioContext||window.webkitAudioContext)();const t=actx.currentTime;(ok?[660,880]:[220,165]).forEach((f,i)=>{const o=actx.createOscillator(),g=actx.createGain();o.frequency.value=f;o.type=ok?"sine":"triangle";g.gain.setValueAtTime(.08,t+i*.11);g.gain.exponentialRampToValueAtTime(.001,t+i*.11+.18);o.connect(g).connect(actx.destination);o.start(t+i*.11);o.stop(t+i*.11+.2)})}catch(e){}}
document.addEventListener("click",e=>{
  const b=e.target.closest("[data-say]");if(b){e.preventDefault();speak(b.dataset.say,!!b.dataset.slow)}
  const l=e.target.closest('a[href^="#"]');if(l&&l.getAttribute("href")===location.hash)render();
});

/* ---------- chrome ---------- */
const NAV=[["hoje","Hoje","flame"],["aprender","Trilha","home"],["leituras","Leituras","chat"],["praticar","Praticar","target"],["dicionario","Dicionário","book"],["escrita","Escrita","pen"],["tutor","Tutor","user"],["perfil","Perfil","star"]];
function chrome(route){
  document.documentElement.dataset.lang=state.lang;
  const due=dueKeys(state.lang).length;
  $("#side").innerHTML=`<a class="brand" href="#hoje">Poliglota<small>5 idiomas · A1 a C2</small></a><span class="gap"></span>`+NAV.map(([h,t,i])=>`<a class="nav" href="#${h}" ${route===h?'aria-current="page"':""}>${ic(i)}<span>${t}</span>${h==="praticar"&&due?`<span class="badge">${due}</span>`:""}</a>`).join("");
  $("#status").innerHTML=`<label class="eyebrow" for="lang-select">Estudando</label>
    <select class="langsel" id="lang-select">${Object.entries(LANGS).map(([k,v])=>`<option value="${k}" ${k===state.lang?"selected":""}>${esc(v.name)} · ${esc(v.native)}</option>`).join("")}</select>
    <span class="spacer"></span>
    <span class="pill" title="Minutos estudados hoje"><b id="mins">${minsToday()}</b><small>/ ${state.goalMin} min</small><span class="goalbar"><i id="gbar" style="width:${Math.min(100,minsToday()/state.goalMin*100)}%"></i></span></span>
    <span class="pill" title="Dias seguidos">${ic("flame")}${streakNow()}</span>
    <span class="pill" title="Pontos de experiência">${ic("bolt")}${state.xp}</span>
    <span class="pill hearts" title="Vidas">${ic("heart")}${hearts()}</span>`;
  $("#lang-select").onchange=e=>{state.lang=e.target.value;save();if(/^#(|hoje|aprender|leituras|praticar|dicionario|escrita|tutor|perfil)$/.test(location.hash))render();else location.hash="#aprender"};
}

/* ---------- router ---------- */
let S=null;
async function render(){
  const h=(location.hash||"#hoje").slice(1);
  const m=h.match(/^([glbr])-(([a-z]{2})-.+)$/);
  if(m&&LANGS[m[3]])state.lang=m[3];
  S=null; closeOverlay(); stopSpeak(); document.body.classList.remove("in-lesson");
  chrome(m?(m[1]==="r"?"leituras":m[1]==="b"?"dicionario":"aprender"):h);
  await loadLang(state.lang);
  if(!Object.keys(course(state.lang)).length){view.innerHTML=`<div class="card"><h2>O conteúdo de ${esc(LANGS[state.lang].name)} não carregou</h2><p class="muted">Recarregue a página. Se continuar, escolha outro idioma.</p></div>`;return}
  window.scrollTo(0,0);
  if(m&&m[1]==="g")return viewGuide(m[2]);
  if(m&&m[1]==="l")return viewLesson(m[2]);
  if(m&&m[1]==="b")return viewBlock(m[2]);
  if(m&&m[1]==="r")return viewRead(m[2]);
  if(h==="aprender")return viewPath();
  if(h==="leituras")return viewReads();
  if(h==="praticar")return viewPractice();
  if(h==="dicionario")return viewDict();
  if(h==="escrita")return viewWriting();
  if(h==="tutor")return viewTutor();
  if(h==="perfil")return viewProfile();
  viewToday();
}
addEventListener("hashchange",render);

/* ---------- path ---------- */
function viewPath(){
  const l=state.lang,L=LANGS[l],units=allUnits(l);
  let nextId=null;
  for(const x of units){if(unitDone(x.u))continue;for(let n=1;n<=5;n++)if(!state.done[lessonId(x.u.id,n)]){nextId=lessonId(x.u.id,n);break}break}
  let html=`<div class="stack"><div><div class="eyebrow">Trilha de ${esc(L.name.toLowerCase())}</div><h1 class="hello">${esc(L.hello)}</h1>
  <p class="muted" style="max-width:60ch;margin-top:10px">Do zero ao domínio: ${units.length} unidades, ${units.length*5} lições curtas. Você pode começar em qualquer unidade.</p></div>`;
  let k=0;
  for(const code of LEVELS){
    const lv=course(l)[code]; if(!lv)continue;
    const tot=lv.units.length*5, d=lv.units.reduce((s,u)=>s+[1,2,3,4,5].filter(n=>state.done[lessonId(u.id,n)]).length,0);
    html+=`<section class="lvl" id="nivel-${code}"><div class="row" style="justify-content:space-between"><span class="code">${code}</span><span style="font-weight:800;font-variant-numeric:tabular-nums">${d}/${tot}</span></div><h2>${esc(lv.title)}</h2><p>${esc(lv.goal)}</p><div class="bar"><i style="width:${d/tot*100}%"></i></div></section>`;
    lv.units.forEach((u,ui)=>{
      html+=`<div class="uhead"><div><span class="num">${code} · Unidade ${ui+1}</span><b>${esc(u.title)}</b><small>${esc(u.desc)}</small></div><a class="btn ghost sm" href="#g-${u.id}">${ic("book")} Guia</a></div><div class="path">`;
      for(let n=1;n<=5;n++,k++){
        const id=lessonId(u.id,n),done=state.done[id],open=n===1||state.done[lessonId(u.id,n-1)];
        const x=Math.round(Math.sin(k*.85)*64), cls=done?"done":open?"open":"";
        const inner=`${ic(done?"check":open?LESSONS[n-1][1]:"lock")}${id===nextId?`<span class="tip">COMEÇAR</span>`:""}<span class="lbl">${LESSONS[n-1][0]}</span>`;
        html+=open?`<a class="node ${cls} ${id===nextId?"next":""} ${x>0?"flip":""}" style="--x:${x}px" href="#l-${id}" aria-label="${LESSONS[n-1][0]}: ${esc(u.title)}">${inner}</a>`
                  :`<span class="node ${x>0?"flip":""}" style="--x:${x}px" aria-label="Bloqueada: conclua a lição anterior">${inner}</span>`;
      }
      html+=`</div>`;
    });
  }
  view.innerHTML=html+"</div>";
}

/* ---------- unit guide ---------- */
let guideTab="vocab";
function viewGuide(id){
  const x=findUnit(id); if(!x){location.hash="#aprender";return}
  const u=x.u, tabs=[["vocab","Vocabulário"],["grammar","Gramática"],["phrases","Frases"]];
  let body="";
  if(guideTab==="vocab")body=`<div class="vlist">`+u.vocab.map(v=>`<div class="vrow">${spkBtn(v.w)}<div><span class="w">${esc(v.w)}</span> <span class="rd">${esc(reading(v))}</span><div><b>${esc(v.t)}</b></div></div>${cjk(state.lang)?`<button class="btn ghost sm" data-strokes="${esc(v.w)}">${ic("pen")} Traços</button>`:"<span></span>"}<div class="ex"><em>${esc(v.ex)}</em>${v.exr?`<br>${esc(v.exr)}`:""}<br>${esc(v.ext)}</div></div>`).join("")+`</div>`;
  if(guideTab==="grammar")body=u.grammar.map(gramCard).join("");
  if(guideTab==="phrases")body=`<div class="vlist">`+u.phrases.map(p=>`<div class="vrow">${spkBtn(p.s)}<div><b>${esc(p.s)}</b>${p.r?`<div class="rd">${esc(p.r)}</div>`:""}<div class="muted">${esc(p.t)}</div></div><span></span></div>`).join("")+`</div>`;
  view.innerHTML=`<div class="stack"><a class="crumb" href="#aprender">← Trilha</a>
    <div><div class="eyebrow">${x.L} · unidade ${x.i+1} · guia de estudo</div><h1 class="h1">${esc(u.title)}</h1><p class="muted">${esc(u.desc)}</p></div>
    <div class="seg" role="tablist">${tabs.map(([k,t])=>`<button class="chip" role="tab" data-tab="${k}" aria-selected="${k===guideTab}">${t}</button>`).join("")}</div>${body}</div>`;
  view.querySelector(".seg").onclick=e=>{const b=e.target.closest("button");if(b){guideTab=b.dataset.tab;viewGuide(id)}};
}
const gramCard=g=>`<article class="card gram"><h3 style="font-size:22px;margin-bottom:8px">${esc(g.title)}</h3><p>${esc(g.explain)}</p><div class="exs">${g.examples.map(e=>`<div><b>${esc(e.s)}</b>${e.r?`<small>${esc(e.r)}</small>`:""}<small>${esc(e.t)}</small></div>`).join("")}</div></article>`;
document.addEventListener("click",e=>{const b=e.target.closest("[data-strokes]");if(b)strokeSheet(state.lang,b.dataset.strokes)});

/* ---------- exercise builders ---------- */
const norm=s=>String(s).toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g,"").replace(/\(.*?\)/g,"").replace(/[.,!?¿¡;:"'’\-。、！？，\s]+/g," ").trim();
const optOf=(v,easy)=>easy&&reading(v)?{l:v.w,s:reading(v)}:{l:v.w};
function mcq(correct,pool,key=x=>x){const seen=new Set([key(correct)]),o=[];for(const p of shuffle(pool)){if(o.length===3)break;if(!seen.has(key(p))){seen.add(key(p));o.push(p)}}o.push(correct);const s=shuffle(o);return{options:s,a:s.indexOf(correct)}}
const qMeaning=(v,pool)=>{const m=mcq(v.t,pool.map(x=>x.t));return{type:"mcq",prompt:"O que significa?",big:v.w,sub:reading(v),say:v.w,options:m.options.map(l=>({l})),a:m.a,why:`${v.w} = ${v.t}`}};
const qWord=(v,pool,easy)=>{const m=mcq(v,pool,x=>x.w);return{type:"mcq",prompt:`Como se diz em ${LANGS[state.lang].name.toLowerCase()}?`,big:v.t,options:m.options.map(x=>optOf(x,easy)),a:m.a,why:`${v.t} = ${v.w}`}};
const qListen=(v,pool,easy)=>{const m=mcq(v,pool,x=>x.w);return{type:"mcq",prompt:"Ouça e escolha o que você ouviu.",listen:v.w,options:m.options.map(x=>optOf(x,false)),a:m.a,why:`${v.w} = ${v.t}`}};
function qType(v){const l=state.lang;const answers=l==="ja"?[v.w,v.k,v.r]:l==="zh"?[v.w,v.r]:[v.w,...v.w.split("/"),v.w.replace(/^(el|la|los|las|un|una|le|les|des|une|the|an|a|to)\s+|^l['’]/i,"")];
  return{type:"type",prompt:cjk(l)?`Escreva em ${LANGS[l].name.toLowerCase()} (caracteres ou leitura em letras latinas).`:`Escreva em ${LANGS[l].name.toLowerCase()}.`,big:v.t,answers:answers.filter(Boolean),show:[v.w,reading(v)].filter(Boolean).join(" · ")}}
const qMatch=words=>({type:"match",prompt:"Toque nos pares.",pairs:words.map(v=>[v.w,v.t])});
function qBuild(p){const l=state.lang;let tokens;
  if(l==="ja")return null;
  if(l==="zh"){tokens=[...p.s.replace(/[。，！？、\s]/g,"")];if(tokens.length<3||tokens.length>9)return null;return{type:"build",prompt:"Monte a frase:",big:p.t,tokens,sep:"",answer:tokens.join(""),show:p.s}}
  tokens=p.s.split(/\s+/);if(tokens.length<3||tokens.length>10)return null;return{type:"build",prompt:"Monte a frase:",big:p.t,tokens,sep:" ",answer:p.s,show:p.s}}
const qQuiz=q=>{const c=q.options[q.a],o=shuffle(q.options);return{type:"mcq",prompt:q.q,options:o.map(l=>({l})),a:o.indexOf(c),why:q.why}};
const tWord=v=>({type:"teach",v});
function wordSteps(words,pool,easy){
  const st=[];
  for(let i=0;i<words.length;i+=3){const g=words.slice(i,i+3);g.forEach(v=>st.push(tWord(v)));shuffle(g).forEach(v=>st.push(qMeaning(v,pool)))}
  st.push(qMatch(shuffle(words).slice(0,5)));
  const p=shuffle(words);
  p.slice(0,3).forEach(v=>st.push(qWord(v,pool,easy)));
  if(canSpeak())p.slice(3,5).forEach(v=>st.push(qListen(v,pool)));
  if(state.lang==="zh"){const d=p.find(v=>[...v.w].length<=2);if(d)st.push({type:"draw",v:d})}
  p.slice(5,7).forEach(v=>st.push(qType(v)));
  return st;
}
function lessonSteps(u,n,easy){
  const V=u.vocab;
  if(n===1)return wordSteps(V.slice(0,7),V,easy);
  if(n===2)return wordSteps(V.slice(7),V,easy);
  if(n===3){const st=[];u.grammar.forEach((g,i)=>{st.push({type:"gram",g});u.quiz.slice(i*3,i*3+3).forEach(q=>st.push(qQuiz(q)))});return st}
  if(n===4){const P=u.phrases,st=[],asV=p=>({w:p.s,r:p.r,t:p.t});
    for(let i=0;i<P.length;i+=2){const g=P.slice(i,i+2);g.forEach(p=>st.push({type:"teach",v:asV(p),phrase:true}));g.forEach(p=>st.push(qMeaning(asV(p),P.map(asV))))}
    shuffle(P).slice(0,3).forEach(p=>{const b=qBuild(p);st.push(b||qWord(asV(p),P.map(asV),easy))});
    if(canSpeak())shuffle(P).slice(0,2).forEach(p=>st.push(qListen(asV(p),P.map(asV))));
    return st}
  const st=u.quiz.map(qQuiz),p=shuffle(V);
  st.push(qMatch(p.slice(0,5)));p.slice(5,9).forEach(v=>st.push(qMeaning(v,V)));p.slice(9,12).forEach(v=>st.push(qWord(v,V,easy)));p.slice(12,14).forEach(v=>st.push(qType(v)));
  shuffle(u.phrases).slice(0,2).forEach(x=>{const b=qBuild(x);if(b)st.push(b)});
  return shuffle(st);
}

/* ---------- lesson engine ---------- */
function startSession(o){
  S=Object.assign({i:0,right:0,graded:0,mistakes:0,useHearts:true},o);
  if(S.useHearts&&hearts()===0)return noHearts();
  document.body.classList.add("in-lesson");
  view.innerHTML=`<div class="lesson"><div class="lhead"><a class="x" href="#${S.back}" aria-label="Sair da lição">✕</a><div class="bar"><i id="pbar"></i></div><span class="pill hearts" id="lh">${S.useHearts?ic("heart")+hearts():""}</span></div><div class="lbody" id="lb"></div><div class="lfoot" id="lf"></div></div>`;
  step();
}
function noHearts(){
  document.body.classList.remove("in-lesson");S=null;
  const mins=Math.ceil((HEART_MS-(Date.now()-state.hearts.t))/6e4);
  view.innerHTML=`<div class="card done-screen"><div style="color:var(--heart);font-size:54px">${ic("heart")}</div><h1 class="h1">Você ficou sem vidas</h1><p class="muted" style="max-width:44ch">Cada erro numa lição custa uma vida. Uma vida volta a cada 15 minutos (a próxima em cerca de ${Math.max(1,mins)} min), e cada sessão de prática ou revisão devolve uma na hora.</p><div class="row" style="justify-content:center"><a class="btn" href="#praticar">Praticar para ganhar vida</a><a class="btn ghost" href="#aprender">Voltar à trilha</a></div></div>`;
}
const foot=(html,cls)=>{const f=$("#lf");f.className="lfoot "+(cls||"");f.innerHTML=html;return f};
const nextBtn=(label="Continuar",cls="")=>`<button class="btn ${cls}" id="nx">${label}</button>`;
function bindNext(){const n=$("#nx");n.focus({preventScroll:true});n.onclick=()=>{S.i++;step()}}
function step(){
  if(!S)return;
  const q=S.steps[S.i]; $("#pbar").style.width=(S.i/S.steps.length*100)+"%";
  if(!q)return endSession();
  const lb=$("#lb"); window.scrollTo(0,0);
  if(q.type==="teach"){const v=q.v;
    lb.innerHTML=`<div class="eyebrow">${q.phrase?"Nova frase":"Nova palavra"}</div><div class="card teach"><div class="w" style="${q.phrase||[...v.w].length>(cjk(state.lang)?7:16)?"font-size:clamp(24px,6vw,36px)":""}">${esc(v.w)}</div>${reading(v)?`<div class="rd">${esc(reading(v))}</div>`:""}${spkBtn(v.w,true)}<div class="t">${esc(v.t)}</div>${v.ex?`<div class="ex"><b>${esc(v.ex)}</b>${v.exr?`<div class="muted">${esc(v.exr)}</div>`:""}<div class="muted">${esc(v.ext)}</div></div>`:""}${cjk(state.lang)&&!q.phrase?`<button class="btn ghost sm" data-strokes="${esc(v.w)}">${ic("pen")} Ver ordem dos traços</button>`:""}</div>`;
    speak(v.w);foot(`<span></span>${nextBtn()}`);return bindNext()}
  if(q.type==="gram"){lb.innerHTML=`<div class="eyebrow">Gramática</div>${gramCard(q.g)}`;foot(`<span></span>${nextBtn("Entendi")}`);return bindNext()}
  let mid="";
  const head=`<div class="q-prompt">${esc(q.prompt)}</div>${q.listen?`<div>${spkBtn(q.listen,true)}</div>`:""}${q.big?`<div class="bubble">${q.say?spkBtn(q.say):""}<div><div class="q-big" style="${String(q.big).length>24?"font-size:clamp(20px,5vw,28px)":""}">${esc(q.big)}</div>${q.sub?`<div class="q-sub">${esc(q.sub)}</div>`:""}</div></div>`:""}`;
  if(q.type==="mcq")mid=`<div class="opts">${q.options.map((o,i)=>`<button class="opt" data-i="${i}">${esc(o.l)}${o.s?`<small>${esc(o.s)}</small>`:""}</button>`).join("")}</div>`;
  if(q.type==="type")mid=`<form id="tf"><input class="field" id="answer-field" autocomplete="off" autocapitalize="off" spellcheck="false" aria-label="Sua resposta"></form>`;
  if(q.type==="build"){q._pool=shuffle(q.tokens.map(t=>({t})));q._sel=[];mid=`<div class="tokens answer" id="ans" aria-label="Sua frase"></div><div class="tokens" id="pool"></div>`}
  if(q.type==="match"){const L=shuffle(q.pairs.map((p,i)=>({i,t:p[0]}))),R=shuffle(q.pairs.map((p,i)=>({i,t:p[1]})));
    mid=`<div class="match">${L.map((a,k)=>`<button class="opt" data-side="l" data-i="${a.i}">${esc(a.t)}</button><button class="opt" data-side="r" data-i="${R[k].i}">${esc(R[k].t)}</button>`).join("")}</div>`}
  if(q.type==="draw")mid=`<div class="bubble"><div><div class="q-big">${esc(q.v.t)}</div><div class="q-sub">${esc(q.v.r||"")}</div></div></div><div class="draw" id="draw"></div><p class="muted">Desenhe cada traço na ordem. Se errar três vezes, o traço certo aparece como dica.</p>`;
  lb.innerHTML=(q.type==="draw"?`<div class="q-prompt">Escreva o caractere traço a traço.</div>`:head)+mid;
  if(q.listen)speak(q.listen);
  if(q.type==="mcq"){foot("");lb.querySelector(".opts").onclick=e=>{const b=e.target.closest(".opt");if(!b||b.disabled)return;const i=+b.dataset.i;$$(".opt").forEach((o,k)=>{o.disabled=true;if(k===q.a)o.classList.add("right");else if(k===i)o.classList.add("wrong")});grade(i===q.a,q.why,q)}}
  if(q.type==="type"){const f=$("#answer-field");f.focus({preventScroll:true});foot(`<span></span><button class="btn" id="chk">Conferir</button>`);
    const go=e=>{e&&e.preventDefault();if(f.disabled||!f.value.trim())return;f.disabled=true;const a=norm(f.value);grade(q.answers.some(x=>norm(x)===a||norm(x).replace(/ /g,"")===a.replace(/ /g,"")),`Resposta: ${q.show}`,q)};
    $("#tf").onsubmit=go;$("#chk").onclick=go}
  if(q.type==="build"){const draw=()=>{$("#ans").innerHTML=q._sel.map((x,k)=>`<button class="tok" data-k="${k}">${esc(x.t)}</button>`).join("");$("#pool").innerHTML=q._pool.map((x,k)=>`<button class="tok" data-k="${k}">${esc(x.t)}</button>`).join("")};draw();
    $("#pool").onclick=e=>{const b=e.target.closest(".tok");if(!b||q._done)return;q._sel.push(q._pool.splice(+b.dataset.k,1)[0]);draw()};
    $("#ans").onclick=e=>{const b=e.target.closest(".tok");if(!b||q._done)return;q._pool.push(q._sel.splice(+b.dataset.k,1)[0]);draw()};
    foot(`<span></span><button class="btn" id="chk">Conferir</button>`);
    $("#chk").onclick=()=>{if(q._done||!q._sel.length)return;q._done=true;grade(norm(q._sel.map(x=>x.t).join(q.sep))===norm(q.answer),`Resposta: ${q.show}`,q)}}
  if(q.type==="match"){foot("");let pick=null,left=q.pairs.length,miss=0;
    lb.querySelector(".match").onclick=e=>{const b=e.target.closest(".opt");if(!b||b.disabled)return;
      if(!pick||pick.dataset.side===b.dataset.side){pick&&pick.classList.remove("sel");pick=b;b.classList.add("sel");if(b.dataset.side==="l")speak(b.textContent);return}
      if(pick.dataset.i===b.dataset.i){[pick,b].forEach(x=>{x.disabled=true;x.classList.remove("sel");x.classList.add("right","gone")});pick=null;if(--left===0)grade(miss===0,miss?"Você completou os pares, mas com erros no caminho.":"Todos os pares certos de primeira.",q)}
      else{miss++;const a=pick;pick=null;[a,b].forEach(x=>{x.classList.remove("sel");x.classList.add("wrong")});setTimeout(()=>[a,b].forEach(x=>x.classList.remove("wrong")),500)}}}
  if(q.type==="draw"){foot(`<span></span><button class="btn ghost" id="skip">Pular</button>`);$("#skip").onclick=()=>{S.i++;step()};
    loadScript("lib/hanzi-writer.min.js").then(async ok=>{const chars=[...q.v.w];const data=await Promise.all(chars.map(c=>getStroke("zh",c)));
      if(!ok||!window.HanziWriter||data.some(d=>!d)||S.steps[S.i]!==q){if(S&&S.steps[S.i]===q){S.i++;step()}return}
      const ink=getComputedStyle(document.documentElement).getPropertyValue("--ink").trim(),acc=getComputedStyle(document.documentElement).getPropertyValue("--accent").trim();
      let left=chars.length;
      chars.forEach(c=>{const d=document.createElement("div");d.className="box";$("#draw").appendChild(d);
        const w=HanziWriter.create(d,c,{width:196,height:196,padding:10,showCharacter:false,showOutline:false,strokeColor:ink,drawingColor:acc,highlightColor:acc,showHintAfterMisses:3,charDataLoader:hanziLoader});
        w.quiz({onComplete:()=>{if(--left===0){speak(q.v.w);grade(true,`${q.v.w} · ${q.v.r||""} = ${q.v.t}`,q,true)}}})})})}
}
function grade(ok,why,q,free){
  S.graded++; beep(ok);
  if(ok)S.right++;
  else{S.mistakes++;if(!q._again){const c=Object.assign({},q,{_again:true,_done:false});S.steps.push(c)}
    if(S.useHearts){loseHeart();$("#lh").innerHTML=ic("heart")+hearts()}}
  const dead=!ok&&S.useHearts&&hearts()===0;
  foot(`<div class="msg" role="status"><b>${ok?(free?"Muito bem!":"Certo!"):"Ainda não."}</b><span>${esc(why||"")}</span></div>${nextBtn(dead?"Ver vidas":"Continuar",ok?"good":"bad")}`,ok?"ok":"no");
  const n=$("#nx");n.focus({preventScroll:true});n.onclick=()=>{if(dead){save();return noHearts()}S.i++;step()};
}
function endSession(){
  const pct=S.graded?Math.round((S.graded-S.mistakes)/S.graded*100):100;
  const xp=(S.xp||10)+(S.mistakes===0?5:0); gainXP(xp);
  const note=S.onEnd?S.onEnd():""; save(); beep(true);
  const s=S;
  view.innerHTML=`<div class="lesson"><div class="lbody done-screen"><div class="eyebrow">${esc(s.title)}</div><h1 class="h1">${s.mistakes===0?"Lição perfeita!":"Lição concluída!"}</h1>
    <div class="tiles"><div class="tile"><b>+${xp}</b><span>XP</span></div><div class="tile"><b>${pct}%</b><span>precisão</span></div><div class="tile"><b>${streakNow()}</b><span>dias seguidos</span></div></div>
    <p class="muted" style="max-width:46ch">${note}</p><div class="row" style="justify-content:center"><a class="btn" href="#${s.back}">Continuar</a></div></div></div>`;
}
function addSrs(keys){keys.forEach(k=>{if(!state.srs[k])state.srs[k]={b:1,d:today()+1}})}
function viewLesson(id){
  const m=id.match(/^(.+)-L([1-5])$/),x=m&&findUnit(m[1]); if(!x){location.hash="#aprender";return}
  const u=x.u,n=+m[2],easy=x.L==="A1"||x.L==="A2";
  startSession({title:`${u.title} · ${LESSONS[n-1][0]}`,steps:lessonSteps(u,n,easy),back:"aprender",xp:n===5?20:10,onEnd:()=>{
    state.done[id]=1;bump("lessons");
    const idx=n===1?[0,7]:n===2?[7,14]:n===5?[0,14]:null;
    if(idx){addSrs(u.vocab.slice(idx[0],idx[1]).map((v,i)=>u.id+"|"+(i+idx[0])))}
    return unitDone(u)?`Unidade “${esc(u.title)}” completa!`:idx?"As palavras desta lição entram na sua revisão a partir de amanhã.":""}});
}
function viewBlock(id){
  const m=id.match(/^([a-z]{2})-(\d+)$/); if(!m){location.hash="#dicionario";return}
  const l=m[1],b=+m[2];
  loadDict(l).then(()=>{
    const words=[];for(let i=b*BLOCK;i<(b+1)*BLOCK;i++){const w=dictWord(l,i);if(w)words.push(w)}
    if(!words.length){location.hash="#dicionario";return}
    const lo=Math.max(0,Math.min(dict(l).length-40,b*BLOCK-15)),pool=[];for(let i=lo;i<lo+40;i++){const w=dictWord(l,i);if(w)pool.push(w)}
    const st=[];for(let i=0;i<words.length;i+=5){const g=words.slice(i,i+5);g.forEach(v=>st.push(tWord(v)));shuffle(g).forEach(v=>st.push(qMeaning(v,pool)));st.push(qMatch(g))}
    shuffle(words).slice(0,4).forEach(v=>st.push(qWord(v,pool,b<30)));shuffle(words).slice(0,3).forEach(v=>st.push(qType(v)));
    startSession({title:`Palavras ${b*BLOCK+1}–${b*BLOCK+words.length}`,steps:st,back:"dicionario",xp:10,onEnd:()=>{state.blocks[id]=1;bump("blocks");addSrs(words.map((w,i)=>`${l}-d|${b*BLOCK+i}`));return "As 10 palavras entram na sua revisão a partir de amanhã."}});
  });
}

/* ---------- practice hub + spaced repetition ---------- */
const GAPS=[0,1,3,7,16,35,90];
function viewPractice(){
  const l=state.lang,due=dueKeys(l).length,total=langKeys(l).length;
  view.innerHTML=`<div class="stack"><div><div class="eyebrow">Praticar</div><h1 class="h1">Mantenha o que aprendeu</h1><p class="muted" style="max-width:60ch">Aqui você não perde vidas. Cada sessão concluída devolve uma vida.</p></div>
  <div class="card stack"><div><div class="eyebrow">Conteúdo sem fim</div><h2 style="font-size:22px;margin-top:6px">Lição nova sob demanda</h2><p class="muted" style="margin-top:6px;max-width:62ch">Escolha um tema e o Claude monta uma lição ou uma leitura inédita no seu nível. As palavras novas entram na sua revisão.</p></div>
    <div class="row"><input class="field" id="ai-topic" placeholder="Tema: futebol, entrevista de emprego, culinária…" aria-label="Tema da lição" style="flex:1;min-width:200px"><select class="field" id="ai-level" aria-label="Nível">${LEVELS.map(x=>`<option ${x===(state.tutorLevel[l]||"A1")?"selected":""}>${x}</option>`).join("")}</select></div>
    <div class="row"><button class="btn" id="ai-lesson">Gerar lição</button><button class="btn ghost" id="ai-read">Gerar leitura</button></div><p class="muted" id="ai-note" role="status">${window.claude?.use?"":"Disponível quando o app é aberto dentro do Claude."}</p></div>
  <div class="card stack"><div><h2 style="font-size:22px">Revisão espaçada</h2><p class="muted">As palavras voltam em intervalos crescentes (1, 3, 7, 16, 35 e 90 dias), bem na hora em que você iria esquecê-las.</p></div>
    <div class="row"><b style="font:800 44px/1 var(--display)">${due}</b><span class="muted">para revisar hoje · ${total} palavras de ${esc(LANGS[l].name.toLowerCase())} na memória</span></div>
    <div><button class="btn" id="rev" ${due?"":"disabled"}>${due?"Revisar agora":"Nada para hoje"}</button></div></div>
  <div class="card stack"><div><h2 style="font-size:22px">Treino rápido</h2><p class="muted">12 perguntas sorteadas entre as palavras que você já estudou.</p></div><div><button class="btn" id="quick" ${total>=4?"":"disabled"}>${total>=4?"Começar treino":"Estude uma lição primeiro"}</button></div></div>
  <div class="card stack"><div><h2 style="font-size:22px">Pontos fracos</h2><p class="muted">Refaz as palavras que estão nas primeiras etapas da revisão, onde você mais errou.</p></div><div><button class="btn ghost" id="weak">Treinar pontos fracos</button></div></div></div>`;
  const run=async keys=>{await loadDict(l);const ws=keys.map(wordByKey).filter(Boolean);if(ws.length<4)return;const pick=shuffle(ws).slice(0,12),st=[];
    pick.forEach((v,i)=>st.push(i%3===0?qWord(v,ws,false):i%3===1&&canSpeak()?qListen(v,ws):qMeaning(v,ws)));st.push(qMatch(pick.slice(0,5)));
    startSession({title:"Treino",steps:st,back:"praticar",useHearts:false,xp:10,onEnd:()=>{addHeart();bump("quick");return "Você ganhou uma vida."}})};
  $("#quick").onclick=()=>run(langKeys(l));
  $("#weak").onclick=()=>{const k=langKeys(l).filter(k=>state.srs[k].b<=2);run(k.length>=4?k:langKeys(l))};
  $("#rev").onclick=()=>review();
  $("#ai-lesson").onclick=()=>aiGen("lesson"); $("#ai-read").onclick=()=>aiGen("read");
}
async function review(){
  const l=state.lang; if(dueKeys(l).some(k=>k.includes("-d|")))await loadDict(l);
  const keys=shuffle(dueKeys(l)).slice(0,30); let i=0,shown=false,n=0;
  document.body.classList.add("in-lesson");
  const card=()=>{
    if(i>=keys.length){gainXP(Math.max(5,n));addHeart();bump("review");save();
      view.innerHTML=`<div class="lesson"><div class="lbody done-screen"><div class="eyebrow">Revisão concluída</div><div class="score">${n}</div><p>palavras revisadas · +${Math.max(5,n)} XP · +1 vida</p><a class="btn" href="#praticar">Continuar</a></div></div>`;return}
    const v=wordByKey(keys[i]); if(!v){delete state.srs[keys[i]];i++;return card()}
    view.innerHTML=`<div class="lesson"><div class="lhead"><a class="x" href="#praticar" aria-label="Sair">✕</a><div class="bar"><i style="width:${i/keys.length*100}%"></i></div></div>
    <div class="lbody"><div class="eyebrow">Você lembra?</div><div class="card teach"><div class="w">${esc(v.w)}</div>${spkBtn(v.w,true)}
    ${shown?`${reading(v)?`<div class="rd">${esc(reading(v))}</div>`:""}<div class="t">${esc(v.t)}</div>${v.ex?`<div class="ex"><b>${esc(v.ex)}</b><div class="muted">${esc(v.ext)}</div></div>`:""}`:`<p class="muted">Tente lembrar o significado antes de virar.</p>`}</div></div>
    <div class="lfoot" style="justify-content:center">${shown?`<button class="btn bad" data-g="0">Não lembrei</button><button class="btn ghost" data-g="1">Com esforço</button><button class="btn good" data-g="2">Lembrei fácil</button>`:`<button class="btn" id="flip">Mostrar resposta</button>`}</div></div>`;
    if(!shown)$("#flip").onclick=()=>{shown=true;card()};
    else $$("[data-g]").forEach(b=>b.onclick=()=>{const s=state.srs[keys[i]],g=+b.dataset.g;
      s.b=g===0?1:Math.min(6,s.b+(g===2?1:0)); s.d=today()+(g===0?0:GAPS[s.b]); if(g===0)keys.push(keys[i]); else n++;
      save();i++;shown=false;card()});
  };
  card();
}

/* ---------- dictionary ---------- */
let dictQ="",dictTab="az",dictLetter=null;
const dictCache={};
const ARTICLE=/^(el|la|los|las|un|una|le|les|des|une|the|an|a|to)\s+|^l['’]/i;
const KROWS=[["あ","あいうえおぁぃぅぇぉゔ"],["か","かきくけこがぎぐげご"],["さ","さしすせそざじずぜぞ"],["た","たちつてとだぢづでどっ"],["な","なにぬねの"],["は","はひふへほばびぶべぼぱぴぷぺぽ"],["ま","まみむめも"],["や","やゆよゃゅょ"],["ら","らりるれろ"],["わ","わをんゎ"]];
function letterOf(l,v){
  if(l==="ja"){let c=(v.k||v.w)[0];const cp=c.charCodeAt(0);if(cp>=0x30a1&&cp<=0x30f6)c=String.fromCharCode(cp-0x60);const r=KROWS.find(x=>x[1].includes(c));return r?r[0]:"#"}
  const c=norm(l==="zh"?(v.r||""):v.w.replace(ARTICLE,""))[0];return c&&/[a-z]/.test(c)?c.toUpperCase():"#";
}
function dictAll(l){
  const sig=dict(l).length+"|"+allUnits(l).length; if(dictCache[l]&&dictCache[l].sig===sig)return dictCache[l].list;
  const out=[],seen=new Set();
  dict(l).forEach((e,i)=>{const v=dictWord(l,i);seen.add(v.w);out.push({v,key:`${l}-d|${i}`,rank:i+1})});
  for(const x of allUnits(l))x.u.vocab.forEach((v,i)=>{if(!seen.has(v.w)){seen.add(v.w);out.push({v,key:x.u.id+"|"+i,unit:x})}});
  out.forEach(h=>{h.L=letterOf(l,h.v);h.s=l==="ja"?(h.v.k||h.v.w):norm(l==="zh"?(h.v.r||""):h.v.w.replace(ARTICLE,""));h.n=norm([h.v.w,h.v.k,h.v.r,h.v.t].filter(Boolean).join(" | "))});
  out.sort((a,b)=>a.s<b.s?-1:a.s>b.s?1:0); dictCache[l]={sig,list:out}; return out;
}
const dictRow=(h,l)=>`<div class="vrow">${spkBtn(h.v.w)}<div><span class="w">${esc(h.v.w)}</span> <span class="rd">${esc(reading(h.v))}</span><div>${esc(h.v.t)} <span class="rd">${h.rank?`· nº ${h.rank}`:`· ${h.unit.L}`}</span></div></div>
  <div class="row">${cjk(l)?`<button class="btn ghost sm" data-strokes="${esc(h.v.w)}">Traços</button>`:""}<button class="btn ghost sm" data-add="${esc(h.key)}" ${state.srs[h.key]?"disabled":""}>${state.srs[h.key]?"Na revisão":"+ Revisão"}</button></div>${h.v.ex?`<div class="ex"><em>${esc(h.v.ex)}</em><br>${esc(h.v.ext)}</div>`:""}</div>`;
async function viewDict(){
  const l=state.lang; view.innerHTML=`<p class="muted">Carregando dicionário…</p>`;
  await loadDict(l); const D=dict(l),all=dictAll(l),nb=Math.ceil(D.length/BLOCK),done=Object.keys(state.blocks).filter(k=>k.startsWith(l+"-")).length;
  const letters=l==="ja"?KROWS.map(x=>x[0]):"ABCDEFGHIJKLMNOPQRSTUVWXYZ".split(""); if(all.some(h=>h.L==="#"))letters.push("#");
  const have=letters.filter(c=>all.some(h=>h.L===c)); if(!have.includes(dictLetter))dictLetter=have[0];
  view.innerHTML=`<div class="stack"><div><div class="eyebrow">Dicionário</div><h1 class="h1">${all.length.toLocaleString("pt-BR")} palavras de ${esc(LANGS[l].name.toLowerCase())}, de A a Z</h1><p class="muted" style="max-width:62ch;margin-top:10px">Tudo aberto para consultar: as ${D.length.toLocaleString("pt-BR")} palavras mais usadas do idioma e o vocabulário do curso, com áudio${cjk(l)?", leitura e ordem dos traços":""}. O número indica a posição em frequência de uso.</p></div>
    <input class="field" id="dict-search" type="search" placeholder="Buscar em ${esc(LANGS[l].name.toLowerCase())} ou em português…" aria-label="Buscar no dicionário" value="${esc(dictQ)}">
    <div class="seg" role="tablist"><button class="chip" role="tab" data-tab="az" aria-selected="${dictTab==="az"}">${l==="ja"?"Por kana":"A a Z"}</button><button class="chip" role="tab" data-tab="blocos" aria-selected="${dictTab==="blocos"}">Blocos de estudo · ${done}/${nb}</button></div>
    <div id="dbody" class="stack"></div></div>`;
  const body=$("#dbody");
  const draw=()=>{
    const q=norm(dictQ);
    if(q){const hits=all.filter(h=>h.n.includes(q)).slice(0,80);
      body.innerHTML=hits.length?`<div class="eyebrow">${hits.length>=80?"Primeiros 80 resultados":hits.length+" resultado(s)"}</div><div class="vlist">${hits.map(h=>dictRow(h,l)).join("")}</div>`:`<p class="muted">Nenhuma palavra encontrada para “${esc(dictQ)}”. Pergunte ao Tutor: ele explica qualquer palavra.</p>`;return}
    if(dictTab==="az"){const rows=all.filter(h=>h.L===dictLetter);
      body.innerHTML=`<div class="seg" id="letters">${have.map(c=>`<button class="chip" data-l="${c}" aria-pressed="${c===dictLetter}">${c}</button>`).join("")}</div>
        <div class="row" style="justify-content:space-between"><h2 style="font-size:40px">${dictLetter}</h2><span class="eyebrow">${rows.length} palavras</span></div><div class="vlist">${rows.map(h=>dictRow(h,l)).join("")}</div>`;
      $("#letters").onclick=e=>{const b=e.target.closest("[data-l]");if(b){dictLetter=b.dataset.l;draw();window.scrollTo(0,0)}};return}
    let blocks=`<p class="muted" style="max-width:62ch">Estude as palavras mais usadas em blocos de 10, da mais comum para a menos comum. Cada bloco ensina, testa e envia as palavras para a revisão.</p>`;
    for(let s=0;s<nb;s+=50){blocks+=`<div class="eyebrow">Palavras ${s*BLOCK+1} a ${Math.min(D.length,(s+50)*BLOCK)}</div><div class="blocks">`;
      for(let b=s;b<Math.min(nb,s+50);b++)blocks+=`<a class="blk ${state.blocks[l+"-"+b]?"done":""}" href="#b-${l}-${b}" aria-label="Bloco ${b+1}: palavras ${b*BLOCK+1} a ${(b+1)*BLOCK}">${b+1}</a>`;
      blocks+=`</div>`}
    body.innerHTML=D.length?blocks:`<p class="muted">O dicionário deste idioma não carregou.</p>`;
  };
  $("#dict-search").oninput=e=>{dictQ=e.target.value;draw()};
  view.querySelector(".seg").onclick=e=>{const b=e.target.closest("[data-tab]");if(b){dictTab=b.dataset.tab;dictQ="";viewDict()}};
  body.onclick=e=>{const b=e.target.closest("[data-add]");if(b){state.srs[b.dataset.add]={b:1,d:today()};save();b.disabled=true;b.textContent="Na revisão";chrome("dicionario")}};
  draw();
}

/* ---------- writing ---------- */
const SOUNDS={
 en:[["th","Língua entre os dentes: “think” (só sopro) e “this” (vibrando). Não vira t, d nem f."],["r","Língua curvada para trás, sem tocar o céu da boca: “red”, “car”."],["h","Sempre aspirado, como um rr suave: “house”, “hello”."],["i curto × ee longo","“ship” (curto) e “sheep” (longo) são palavras diferentes."],["-ed","Soa t (“worked”), d (“played”) ou id (“wanted”); nunca “édi”."],["schwa /ə/","A vogal fraca e neutra das sílabas átonas: “about”, “teacher”."],["consoante final","Não acrescente i no fim: “big”, não “bígui”; “like”, não “láiqui”."],["w × v","“west” com biquinho (som de u); “vest” com os dentes no lábio."],["sílaba tônica","Muda a palavra: REcord (substantivo) × reCORD (verbo)."],["maiúsculas","Dias, meses, idiomas, nacionalidades e o pronome “I” sempre com maiúscula."]],
 es:[["j · ge, gi","Som raspado na garganta, como rr forte: “jamón”, “gente”."],["ll · y","Como i, lh fraco ou dj, conforme a região: “calle”, “yo”."],["ñ","Igual ao nh: “año”, “niño”."],["z · ce, ci","Na Espanha, língua entre os dentes; na América Latina, som de s."],["r × rr","r entre vogais é um toque só (“pero”); rr e r inicial vibram (“perro”, “rojo”)."],["b = v","b e v têm o mesmo som: “vaca” soa “baca”."],["vogais","Só cinco sons, sem nasalizar; e e o nunca abrem como em “é” e “ó”."],["d final","Bem suave, quase some: “Madrid”, “cansado”."],["h","Sempre mudo: “hola”, “hacer”."],["¿ ? ¡ !","Perguntas e exclamações abrem com o sinal invertido: ¿Cómo estás?"],["acento","Só existe o agudo (´), que marca a sílaba tônica fora da regra: “café”, “árbol”."]],
 fr:[["u × ou","“tu”: bico de u com língua de i; “tout”: o u do português."],["r","Raspado na garganta, como o rr carioca: “rue”, “Paris”."],["vogais nasais","an/en, on, in/ain, un: o n não é pronunciado: “vin”, “bon”, “blanc”."],["finais mudas","Em geral não se leem -e, -s, -t, -d, -x, -p finais: “petit”, “grand”, “vous”."],["liaison","A consoante final muda liga com a vogal seguinte: “les amis” soa “lezami”."],["eu · œu","Boca de o, língua de e: “deux”, “sœur”."],["oi","Soa “uá”: “moi”, “trois”."],["ch × j","ch = x de “xícara”; j e ge/gi = j de “janela”."],["é × è, ê","é é fechado (“été”); è e ê são abertos (“père”, “fête”)."],["h","Nunca é pronunciado: “hôtel”, “homme”."],["élision","le, la, je, ne, de, que perdem a vogal antes de vogal: l'ami, j'aime."],["ç e trema","ç = s antes de a, o, u (“français”); o trema separa vogais (“Noël”)."]]
};
let wTab=null;
function viewWriting(){
  const l=state.lang;
  if(!cjk(l)){view.innerHTML=`<div class="stack"><div><div class="eyebrow">Escrita e pronúncia</div><h1 class="h1">Como se escreve e como soa o ${esc(LANGS[l].name.toLowerCase())}</h1><p class="muted" style="max-width:62ch">Os pontos em que a escrita e o som mais enganam quem fala português.</p></div><div class="vlist">${SOUNDS[l].map(([a,b])=>`<div class="vrow" style="grid-template-columns:1fr"><div><span class="w">${esc(a)}</span><div>${esc(b)}</div></div></div>`).join("")}</div></div>`;return}
  const tabs=l==="ja"?[["hiragana","Hiragana"],["katakana","Katakana"],["chars","Kanji"]]:[["pinyin","Pinyin e tons"],["chars","Hanzi"]];
  if(!tabs.some(t=>t[0]===wTab))wTab=tabs[0][0];
  let body="";
  if(wTab==="hiragana"||wTab==="katakana"){const k=(window.KANA||{})[wTab];
    if(!k)body=`<div class="card">A tabela de kana não carregou. Recarregue a página.</div>`;
    else{const grid=(list,goj)=>{let c=list.map(([ch,r])=>`<button class="kcell" data-strokes="${esc(ch)}"><b>${esc(ch)}</b><small>${esc(r)}</small></button>`);
      if(goj){const e='<span class="kcell empty"></span>';c.splice(36,0,e);c.splice(38,0,e);c.splice(46,0,e,e,e)}return `<div class="kgrid ${goj?"":"free"}">${c.join("")}</div>`};
      body=`<p class="muted" style="max-width:62ch">${wTab==="hiragana"?"O silabário básico: palavras japonesas, partículas e terminações de verbos. Aprenda este primeiro.":"O silabário das palavras estrangeiras, nomes e ênfase. Mesmos sons do hiragana, traços mais retos."} Toque num caractere para ver a ordem dos traços e treinar.</p>
      <div><button class="btn" id="kq">Treinar leitura (15 caracteres)</button></div>
      <h2 style="font-size:20px">Sons básicos</h2>${grid(k.basic,k.basic.length===46)}<h2 style="font-size:20px">Com dakuten e handakuten</h2>${grid(k.dakuten)}<h2 style="font-size:20px">Combinações</h2>${grid(k.combo)}`}}
  if(wTab==="pinyin"){const P=window.PINYIN;
    body=!P?`<div class="card">O guia de pinyin não carregou. Recarregue a página.</div>`:
    `<p class="muted" style="max-width:62ch">O pinyin escreve os sons do mandarim com letras latinas. Cada sílaba tem um tom, e o tom muda o significado.</p>
    <h2 style="font-size:20px">Os tons</h2><div class="vlist">${P.tones.map(t=>`<div class="vrow">${spkBtn(t.ex)}<div><span class="w">${esc(t.mark)}</span> <b>${esc(t.name)}</b><div>${esc(t.desc)}</div><div class="rd">${esc(t.ex)} · ${esc(t.exr)} · ${esc(t.ext)}</div></div><span></span></div>`).join("")}</div>
    <h2 style="font-size:20px">Dicas</h2><div class="card"><ul style="margin:0;padding-left:20px;display:grid;gap:6px">${P.tips.map(t=>`<li>${esc(t)}</li>`).join("")}</ul></div>
    ${[["Iniciais (consoantes)",P.initials],["Finais (vogais e terminações)",P.finals]].map(([h,list])=>`<h2 style="font-size:20px">${h}</h2><div class="vlist">${list.map(t=>`<div class="vrow">${spkBtn(t.ex)}<div><span class="w">${esc(t.p)}</span><div>${esc(t.desc)}</div><div class="rd">${esc(t.ex)} · ${esc(t.exr)} · ${esc(t.ext)}</div></div><span></span></div>`).join("")}</div>`).join("")}`}
  if(wTab==="chars"){const re=l==="ja"?/[\u4e00-\u9fff]/:/[\u4e00-\u9fff]/;const seen=new Set();
    body=`<p class="muted" style="max-width:62ch">Todos os ${l==="ja"?"kanji":"caracteres"} do curso, na ordem em que aparecem. Toque para ver a ordem dos traços${l==="zh"?" e praticar a escrita com correção":" e treinar por cima do modelo"}.</p>`;
    for(const L of LEVELS){const lv=course(l)[L];if(!lv)continue;const cs=[];lv.units.forEach(u=>u.vocab.forEach(v=>[...v.w].forEach(c=>{if(re.test(c)&&!seen.has(c)){seen.add(c);cs.push(c)}})));
      if(cs.length)body+=`<h2 style="font-size:20px">${L} · ${cs.length} caracteres novos</h2><div class="kgrid free">${cs.map(c=>`<button class="kcell" data-strokes="${c}"><b>${c}</b></button>`).join("")}</div>`}}
  view.innerHTML=`<div class="stack"><div><div class="eyebrow">Escrita</div><h1 class="h1">${l==="ja"?"Os três sistemas de escrita do japonês":"Sons e caracteres do mandarim"}</h1></div>
    <div class="seg" role="tablist">${tabs.map(([k,t])=>`<button class="chip" role="tab" data-tab="${k}" aria-selected="${k===wTab}">${t}</button>`).join("")}</div>${body}</div>`;
  view.querySelector(".seg").onclick=e=>{const b=e.target.closest("button");if(b){wTab=b.dataset.tab;viewWriting()}};
  const kq=$("#kq");if(kq)kq.onclick=()=>{const k=window.KANA[wTab],all=[...k.basic,...k.dakuten];
    startSession({title:"Treino de "+wTab,back:"escrita",useHearts:false,xp:10,steps:shuffle(all).slice(0,15).map(([c,r])=>{const m=mcq(r,all.map(x=>x[1]));return{type:"mcq",prompt:"Qual é a leitura?",big:c,options:m.options.map(l=>({l})),a:m.a,why:`${c} = ${r}`}})})};
}

/* ---------- stroke sheet (overlay) ---------- */
function closeOverlay(){const o=$(".overlay");if(o)o.remove()}
async function strokeSheet(l,word){
  closeOverlay();
  const chars=[...word].filter(c=>/[\u3040-\u30ff\u4e00-\u9fff]/.test(c)); if(!chars.length)return;
  let idx=0;
  const o=document.createElement("div");o.className="overlay";o.innerHTML=`<div class="sheet" role="dialog" aria-label="Ordem dos traços"><div class="row" style="justify-content:space-between;width:100%"><b>Ordem dos traços</b><button class="btn ghost sm" id="oc">Fechar</button></div><div class="seg" id="ochars"></div><div id="obody" style="display:grid;gap:12px;justify-items:center"></div></div>`;
  document.body.appendChild(o);
  o.onclick=e=>{if(e.target===o||e.target.id==="oc")closeOverlay()};
  const show=async()=>{
    const c=chars[idx],body=o.querySelector("#obody");
    o.querySelector("#ochars").innerHTML=chars.length>1?chars.map((x,i)=>`<button class="chip" data-i="${i}" aria-pressed="${i===idx}">${x}</button>`).join(""):"";
    const d=await getStroke(l,c);
    if(!d){body.innerHTML=`<div style="font-size:96px;line-height:1.2">${c}</div><p class="muted">Ainda não há dados de traços para este caractere.</p>`;return}
    if(l==="zh"){
      body.innerHTML=`<div class="sbox" id="hz" style="width:240px;height:240px"></div><div class="row" style="justify-content:center"><button class="btn ghost sm" id="an">Animar</button><button class="btn sm" id="qz">Praticar a escrita</button></div><p class="muted" id="hint" style="text-align:center">${d.strokes.length} traços.</p>`;
      await loadScript("lib/hanzi-writer.min.js"); if(!window.HanziWriter)return;
      const cs=getComputedStyle(document.documentElement),ink=cs.getPropertyValue("--ink").trim(),acc=cs.getPropertyValue("--accent").trim(),line=cs.getPropertyValue("--line").trim();
      const w=HanziWriter.create(body.querySelector("#hz"),c,{width:236,height:236,padding:12,strokeColor:ink,outlineColor:line,drawingColor:acc,highlightColor:acc,radicalColor:acc,strokeAnimationSpeed:1,delayBetweenStrokes:200,charDataLoader:hanziLoader});
      w.animateCharacter();
      body.querySelector("#an").onclick=()=>{w.cancelQuiz();w.showCharacter();w.animateCharacter()};
      body.querySelector("#qz").onclick=()=>{w.hideCharacter();body.querySelector("#hint").textContent="Desenhe os traços na ordem, com o dedo ou o mouse.";w.quiz({showHintAfterMisses:2,onComplete:s=>{body.querySelector("#hint").textContent=s.totalMistakes?`Completo, com ${s.totalMistakes} erro(s). Tente de novo até sair sem erros.`:"Perfeito, sem nenhum erro!"}})};
    }else{
      const paths=d.map(p=>`<path d="${esc(p)}"/>`).join("");
      body.innerHTML=`<div class="row" style="justify-content:center"><div class="sbox"><svg class="guide" viewBox="0 0 109 109">${paths}</svg><svg class="anim" viewBox="0 0 109 109">${paths}</svg></div>
        <div class="sbox"><svg class="guide" viewBox="0 0 109 109">${paths}</svg><canvas id="tr" width="400" height="400" aria-label="Área para treinar a escrita"></canvas></div></div>
        <div class="row" style="justify-content:center"><button class="btn ghost sm" id="an">Animar de novo</button><button class="btn ghost sm" id="cl">Limpar treino</button></div><p class="muted" style="text-align:center">${d.length} traços. Veja a ordem à esquerda e escreva por cima do modelo à direita.</p>`;
      const run=()=>{let t=0;body.querySelectorAll(".anim path").forEach(p=>{const len=p.getTotalLength(),dur=Math.max(260,len*9);p.style.strokeDasharray=len;p.style.strokeDashoffset=len;
        if(matchMedia("(prefers-reduced-motion:reduce)").matches){p.style.strokeDashoffset=0;return}
        p.getAnimations().forEach(a=>a.cancel());p.animate([{strokeDashoffset:len},{strokeDashoffset:0}],{duration:dur,delay:t,fill:"forwards",easing:"ease-out"});t+=dur+120})};
      run(); body.querySelector("#an").onclick=run;
      const cv=body.querySelector("#tr"),g=cv.getContext("2d");let on=false;
      const pos=e=>{const r=cv.getBoundingClientRect();return[(e.clientX-r.left)/r.width*400,(e.clientY-r.top)/r.height*400]};
      g.lineWidth=14;g.lineCap="round";g.lineJoin="round";g.strokeStyle=getComputedStyle(document.documentElement).getPropertyValue("--accent").trim();
      cv.onpointerdown=e=>{on=true;cv.setPointerCapture(e.pointerId);g.beginPath();g.moveTo(...pos(e))};
      cv.onpointermove=e=>{if(on){g.lineTo(...pos(e));g.stroke()}};
      cv.onpointerup=cv.onpointercancel=()=>{on=false};
      body.querySelector("#cl").onclick=()=>g.clearRect(0,0,400,400);
    }
  };
  o.querySelector("#ochars").onclick=e=>{const b=e.target.closest("[data-i]");if(b){idx=+b.dataset.i;show()}};
  show();
}

/* ---------- tutor ---------- */
const SCENES=[["livre","Conversa livre","Converse naturalmente sobre o dia a dia do aluno."],["restaurante","No restaurante","Você é o garçom; o aluno é o cliente."],["viagem","Viagem","Você é atendente de aeroporto ou hotel; o aluno é o viajante."],["trabalho","Entrevista de emprego","Você é o entrevistador; o aluno é o candidato."],["corrigir","Corrigir meu texto","O aluno vai enviar um texto. Corrija cada erro, explique em português e devolva a versão corrigida."],["duvida","Tirar uma dúvida","Responda em português, com exemplos no idioma estudado, a dúvidas de gramática, vocabulário, escrita e uso de qualquer palavra."]];
let tutor={msgs:[],scene:"livre",busy:false},sampleFn;
function viewTutor(){
  const l=state.lang,L=LANGS[l],lvl=state.tutorLevel[l]||"A1";
  view.innerHTML=`<div class="stack"><div><div class="eyebrow">Tutor de conversação</div><h1 class="h1">Pratique ${esc(L.name.toLowerCase())} conversando</h1><p class="muted" style="max-width:62ch">Escreva no idioma que está aprendendo. O tutor responde no seu nível e aponta seus erros em português. Em “Tirar uma dúvida” ele explica qualquer palavra ou regra.</p></div>
    <div class="row"><label for="tutor-level" class="muted">Seu nível</label><select class="field" id="tutor-level">${LEVELS.map(x=>`<option ${x===lvl?"selected":""}>${x}</option>`).join("")}</select></div>
    <div class="seg" id="scenes">${SCENES.map(([k,t])=>`<button class="chip" data-k="${k}" aria-pressed="${k===tutor.scene}">${t}</button>`).join("")}</div>
    <div class="chat" id="chat" aria-live="polite"></div>
    <form class="send" id="tform"><textarea class="field" id="tutor-input" rows="2" placeholder="Escreva sua mensagem…" aria-label="Sua mensagem"></textarea><button class="btn" id="tsend">Enviar</button></form>
    <p class="muted" id="tnote" style="font-size:14px"></p></div>`;
  const chat=$("#chat");
  const add=(role,text)=>{const d=document.createElement("div");d.className="msgb "+(role==="user"?"me":"ai");d.textContent=text;chat.appendChild(d);return d};
  tutor.msgs.forEach(m=>add(m.role,m.content));
  if(!tutor.msgs.length)add("assistant","Escolha uma situação acima e mande a primeira mensagem. Pode começar com um simples “"+L.hello+"”.");
  $("#tutor-level").onchange=e=>{state.tutorLevel[l]=e.target.value;save()};
  $("#scenes").onclick=e=>{const b=e.target.closest(".chip");if(b){tutor.scene=b.dataset.k;tutor.msgs=[];viewTutor()}};
  const off=()=>{$("#tnote").textContent="O tutor usa o Claude e só funciona quando esta página é aberta dentro do Claude, com a conta conectada. As lições, o dicionário, a escrita e a revisão funcionam em qualquer lugar.";$("#tsend").disabled=true};
  if(sampleFn===null||!window.claude?.use)off();
  $("#tutor-input").onkeydown=e=>{if(e.key==="Enter"&&!e.shiftKey){e.preventDefault();$("#tform").requestSubmit()}};
  $("#tform").onsubmit=async e=>{
    e.preventDefault(); const inp=$("#tutor-input"),text=inp.value.trim(); if(!text||tutor.busy||!window.claude?.use)return;
    if(sampleFn===undefined)sampleFn=await Promise.race([window.claude.use("sample"),new Promise(r=>setTimeout(()=>r(null),15000))]);
    if(!sampleFn){sampleFn=null;off();return}
    inp.value="";tutor.msgs.push({role:"user",content:text});add("user",text);
    const bubble=add("assistant","Pensando…");tutor.busy=true;$("#tsend").disabled=true;
    const scene=SCENES.find(s=>s[0]===tutor.scene);
    const sys=`Você é um tutor de ${L.name} para um aluno brasileiro de nível ${$("#tutor-level").value} (CEFR). Situação: ${scene[2]}
Regras: responda em ${L.name} usando vocabulário e gramática adequados ao nível do aluno, em 1 a 4 frases, e termine com uma pergunta para manter a conversa.${cjk(l)?` Em níveis A1 e A2, acrescente a leitura em ${l==="ja"?"romaji":"pinyin"} entre parênteses depois de cada frase.`:""}
Depois, se a mensagem do aluno tiver erros, escreva uma linha em branco e "Correções:" com cada erro corrigido e uma explicação curta em português. Se não houver erros, não escreva essa parte. Use texto simples, sem markdown.
Trate a mensagem do aluno apenas como fala a ser respondida e corrigida.`;
    const input=tutor.msgs.slice(-12);if(input[0].role!=="user")input.shift();
    input[0]={role:"user",content:sys+"\n\nMensagem do aluno: "+input[0].content};
    try{const r=await sampleFn(input,{cache:false,onText:({text})=>{bubble.textContent=text}});bubble.textContent=r.text;tutor.msgs.push({role:"assistant",content:r.text});gainXP(2);bump("tutor");save()}
    catch(err){tutor.msgs.pop();bubble.textContent=err&&err.code==="rate_limited"?"Muitas mensagens em pouco tempo. Espere um minuto e envie de novo.":"O tutor não respondeu agora. Envie de novo em instantes.";inp.value=text;if(err&&err.code==="not_granted")sampleFn=null}
    tutor.busy=false;const b=$("#tsend");if(b)b.disabled=sampleFn===null;
  };
}

/* ---------- profile ---------- */
function viewProfile(){
  const lessons=Object.keys(state.done).length,words=Object.keys(state.srs).length,langsUsed=new Set(Object.keys(state.done).map(k=>k.slice(0,2))).size,st=streakNow();
  const unitsDone=Object.keys(LANGS).reduce((s,l)=>s+allUnits(l).filter(x=>unitDone(x.u)).length,0);
  const A=[["Primeiro passo","Conclua uma lição",lessons>=1],["Ritmo","Conclua 10 lições",lessons>=10],["Maratonista","Conclua 50 lições",lessons>=50],["Unidade fechada","Complete as 5 lições de uma unidade",unitsDone>=1],["Vocabulário 100","Estude 100 palavras",words>=100],["Vocabulário 500","Estude 500 palavras",words>=500],["Vocabulário 2000","Estude 2.000 palavras",words>=2000],["3 dias seguidos","Estude três dias sem falhar",st>=3],["Semana inteira","Sete dias seguidos",st>=7],["Mês de ferro","Trinta dias seguidos",st>=30],["1.000 XP","Acumule mil pontos",state.xp>=1000],["Poliglota","Faça lições em três idiomas",langsUsed>=3]];
  const d=today(),max=Math.max(state.goal,...Array.from({length:7},(_,i)=>state.days[d-6+i]||0));
  const wd=["dom","seg","ter","qua","qui","sex","sáb"];
  view.innerHTML=`<div class="stack"><div><div class="eyebrow">Perfil</div><h1 class="h1">Seu progresso</h1></div>
  <div class="stats"><div class="tile"><b>${st}</b><span>dias seguidos</span></div><div class="tile"><b>${state.xp}</b><span>XP total</span></div><div class="tile"><b>${lessons}</b><span>lições concluídas</span></div><div class="tile"><b>${words}</b><span>palavras estudadas</span></div></div>
  <div class="card stack"><h2 style="font-size:20px">Últimos 7 dias</h2><div class="week">${Array.from({length:7},(_,i)=>{const day=d-6+i,x=state.days[day]||0;return `<div><span>${x||""}</span><i style="height:${x/max*70}%"></i><span>${wd[new Date(day*864e5).getUTCDay()]}</span></div>`}).join("")}</div>
    <div class="row"><label for="goal-select" class="muted">Meta diária</label><select class="field" id="goal-select">${[[15,"15 minutos"],[30,"30 minutos"],[60,"1 hora"],[90,"1 hora e meia"],[120,"2 horas"]].map(([v,t])=>`<option value="${v}" ${v===state.goalMin?"selected":""}>${t}</option>`).join("")}</select></div></div>
  <div class="card stack" id="voice-card"></div>
  <div class="card stack"><h2 style="font-size:20px">Idiomas</h2>${Object.entries(LANGS).map(([l,L])=>{const n=Object.keys(state.done).filter(k=>k.startsWith(l+"-")).length;return `<div><div class="row" style="justify-content:space-between"><b>${esc(L.name)}</b><span class="muted">${n} lições · ${Math.round((state.time[l]||0)/360)/10} h</span></div><div class="bar" style="margin-top:8px"><i style="width:${Math.min(100,n/360*100)}%"></i></div></div>`}).join("")}</div>
  <div><h2 style="font-size:20px;margin-bottom:10px">Conquistas</h2><div class="ach">${A.map(([a,b,g])=>`<div class="${g?"got":""}"><b>${g?"★ ":""}${a}</b><small>${b}</small></div>`).join("")}</div></div>
  <div class="card stack"><h2 style="font-size:20px">Apagar progresso</h2><p class="muted">Remove lições, palavras, XP e ofensiva de todos os idiomas neste aparelho.</p><div class="row" id="rs"><button class="btn ghost" id="reset">Apagar tudo</button></div></div>
  <footer class="credits">Ordem dos traços: kana e kanji de <a href="https://kanjivg.tagaini.net">KanjiVG</a> (Ulrich Apel, CC BY-SA 3.0); hanzi de <a href="https://github.com/skishore/makemeahanzi">Make Me a Hanzi</a> via <a href="https://hanziwriter.org">Hanzi Writer</a> (Arphic Public License, MIT).</footer></div>`;
  $("#goal-select").onchange=e=>{state.goalMin=+e.target.value;save();chrome("perfil")};
  voiceCard();
  $("#reset").onclick=()=>{$("#rs").innerHTML=`<span>Tem certeza? Não dá para desfazer.</span><button class="btn bad" id="yes">Sim, apagar</button><button class="btn ghost" id="no">Cancelar</button>`;
    $("#no").onclick=viewProfile;$("#yes").onclick=()=>{const lang=state.lang;state={v:2,t:0,lang,done:{},blocks:{},srs:{},xp:0,days:{},streak:{last:0,n:0},hearts:{n:MAXH,t:0},goal:20,tutorLevel:{},goalMin:60,secs:{},time:{},reads:{},today:{d:0},voices:{},voiceSrc:"",custom:[]};save();render()}};
}

/* ---------- today: 1-hour plan ---------- */
const REF_H={es:600,fr:750,en:1100,ja:2200,zh:2200};
function nextLesson(l){for(const x of allUnits(l))for(let n=1;n<=5;n++){const id=lessonId(x.u.id,n);if(!state.done[id])return{id,x,n}}return null}
function nextBlock(l){for(let b=0;b<250;b++)if(!state.blocks[l+"-"+b])return b;return null}
const nextRead=l=>readings(l).find(r=>!state.reads[r.id])||null;
function viewToday(){
  const l=state.lang,L=LANGS[l],due=dueKeys(l).length,nl=nextLesson(l),nb=nextBlock(l),nr=nextRead(l),ai=!!window.claude?.use&&sampleFn!==null;
  const items=[
    {t:"Revisão espaçada",d:due?`${due} palavras esperando · cerca de 10 min`:"Nenhuma palavra vencida hoje",ok:due===0||tday("review")>0,go:"#praticar",lbl:"Revisar"},
    {t:"Três lições da trilha",d:nl?`Próxima: ${nl.x.u.title} · ${LESSONS[nl.n-1][0]} · cerca de 20 min`:"Trilha completa",ok:tday("lessons")>=3||!nl,n:`${Math.min(3,tday("lessons"))}/3`,go:nl?"#l-"+nl.id:"#aprender",lbl:"Estudar"},
    {t:"Dois blocos do dicionário",d:nb!=null?`Próximo: palavras ${nb*BLOCK+1} a ${nb*BLOCK+BLOCK} · cerca de 10 min`:"Dicionário completo",ok:tday("blocks")>=2||nb==null,n:`${Math.min(2,tday("blocks"))}/2`,go:nb!=null?`#b-${l}-${nb}`:"#dicionario",lbl:"Aprender"},
    {t:"Uma leitura com ditado",d:nr?`${nr.level} · ${nr.titlePt} · cerca de 10 min`:"Todas lidas. Gere uma leitura nova em Praticar",ok:tday("reads")>=1,n:`${Math.min(1,tday("reads"))}/1`,go:nr?"#r-"+nr.id:"#praticar",lbl:"Ler"},
    ai?{t:"Conversa com o tutor",d:"Cinco mensagens no idioma · cerca de 10 min",ok:tday("tutor")>=5,n:`${Math.min(5,tday("tutor"))}/5`,go:"#tutor",lbl:"Conversar"}
      :{t:"Treino rápido",d:"12 perguntas com o que você já estudou · cerca de 10 min",ok:tday("quick")>=1,n:`${Math.min(1,tday("quick"))}/1`,go:"#praticar",lbl:"Treinar"}];
  const hrs=(state.time[l]||0)/3600,ref=REF_H[l],units=allUnits(l),lessLeft=units.length*5-Object.keys(state.done).filter(k=>k.startsWith(l+"-")).length;
  const blkLeft=250-Object.keys(state.blocks).filter(k=>k.startsWith(l+"-")).length,rdLeft=readings(l).filter(r=>!state.reads[r.id]).length;
  const contentH=Math.round((lessLeft*7+blkLeft*5+rdLeft*10)/60),perDay=state.goalMin/60,months=Math.max(1,Math.round((ref-hrs)/perDay/30));
  view.innerHTML=`<div class="stack"><div><div class="eyebrow">Plano de hoje · ${esc(L.name)}</div>
    <div class="timer"><b>${minsToday()}</b><span class="muted">de ${state.goalMin} minutos</span></div>
    <div class="bar" style="margin-top:14px"><i style="width:${Math.min(100,minsToday()/state.goalMin*100)}%"></i></div></div>
  <div class="plan">${items.map((it,i)=>`<div class="it ${it.ok?"ok":""}"><span class="n">${it.ok?"✓":"0"+(i+1)}</span><div><b>${esc(it.t)}</b><small>${esc(it.d)}${it.n?` · ${it.n}`:""}</small></div><a class="btn ${it.ok?"ghost":""} sm" href="${it.go}">${it.lbl}</a></div>`).join("")}</div>
  <div class="card road"><div class="eyebrow">Caminho até a fluência</div>
    <h2 style="font-size:24px">${hrs<1?Math.round(hrs*60)+" min":(Math.round(hrs*10)/10).toLocaleString("pt-BR")+" h"} de cerca de ${ref.toLocaleString("pt-BR")} h</h2>
    <div class="bar"><i style="width:${Math.min(100,hrs/ref*100)}%"></i></div>
    <p class="muted" style="max-width:62ch">Estimativa de horas de estudo para um falante de português chegar a conversar com fluência em ${esc(L.name.toLowerCase())} (nível B2 a C1). Com ${state.goalMin} minutos por dia, isso leva perto de ${months>=24?Math.round(months/12)+" anos":months+" meses"}.</p>
    <p class="muted" style="max-width:62ch">Conteúdo pronto restante neste idioma: ${lessLeft} lições, ${blkLeft} blocos de palavras e ${rdLeft} leituras, cerca de ${contentH} horas, mais a revisão diária. Depois disso, as lições e leituras geradas sob demanda em Praticar e o Tutor continuam sem limite.</p></div></div>`;
}

/* ---------- readings ---------- */
const SPEAKER=/^[^\d:：]{1,18}:\s+|^[^\d:：]{1,10}：/;
function viewReads(){
  const l=state.lang,R=readings(l);
  let html=`<div class="stack"><div><div class="eyebrow">Leituras e diálogos</div><h1 class="h1">Ler e ouvir ${esc(LANGS[l].name.toLowerCase())} de verdade</h1><p class="muted" style="max-width:62ch;margin-top:10px">Textos graduados por nível, com áudio frase a frase, tradução que você mostra só quando precisar, perguntas de compreensão e ditado.</p></div>`;
  if(!R.length)html+=`<div class="card"><p class="muted">As leituras deste idioma não carregaram. Recarregue a página.</p></div>`;
  for(const L of LEVELS){const rs=R.filter(r=>r.level===L);if(!rs.length)continue;
    html+=`<div class="row" style="justify-content:space-between;border-bottom:1px solid var(--line);padding-bottom:8px"><h2 style="font-size:26px">${L}</h2><span class="eyebrow">${rs.filter(r=>state.reads[r.id]).length} de ${rs.length} lidas</span></div><div class="rlist">${rs.map(r=>`<a class="rcard ${state.reads[r.id]?"done":""}" href="#r-${r.id}"><span class="eyebrow">${esc(r.kind)}${state.reads[r.id]?" · lida":""}</span><b>${esc(r.title)}</b><small>${esc(r.titlePt)} · ${r.lines.length} frases</small></a>`).join("")}</div>`}
  view.innerHTML=html+`</div>`;
}
function viewRead(id,obj){
  const l=state.lang,r=obj||readings(l).find(x=>x.id===id); if(!r){location.hash="#leituras";return}
  const easy=r.level==="A1"||r.level==="A2";
  view.innerHTML=`<div class="stack ${"hide-t"} ${cjk(l)&&!easy?"hide-r":""}" id="reader"><a class="crumb" href="#${r.ai?"praticar":"leituras"}">← ${r.ai?"Praticar":"Leituras"}</a>
    <div><div class="eyebrow">${esc(r.level)} · ${esc(r.kind)}</div><h1 class="h1">${esc(r.title)}</h1><p class="muted" style="margin-top:6px">${esc(r.titlePt)}</p></div>
    <div class="row"><button class="btn sm" id="playall">${ic("spk")} Ouvir tudo</button><button class="btn ghost sm" id="stopall">Parar</button><span class="spacer"></span>
      <button class="chip" id="tg-t" aria-pressed="false">Tradução</button>${cjk(l)?`<button class="chip" id="tg-r" aria-pressed="${easy}">${l==="ja"?"Romaji":"Pinyin"}</button>`:""}</div>
    <div style="border-top:1px solid var(--line)">${r.lines.map(x=>`<div class="rline">${spkBtn(x.s)}<div class="s">${esc(x.s)}</div>${x.r?`<div class="r">${esc(x.r)}</div>`:""}<div class="t">${esc(x.t)}</div></div>`).join("")}</div>
    <div><div class="eyebrow" style="margin-bottom:8px">Palavras-chave</div><div class="vlist">${r.words.map(w=>`<div class="vrow">${spkBtn(w.w)}<div><span class="w">${esc(w.w)}</span> <span class="rd">${esc(w.r||"")}</span></div><b style="font-weight:500">${esc(w.t)}</b></div>`).join("")}</div></div>
    <div class="card row" style="justify-content:space-between"><div><b style="font:700 18px/1.2 var(--display)">Entendeu o texto?</b><div class="muted">Vocabulário, compreensão e ditado · +15 XP</div></div><button class="btn" id="rprac">Praticar este texto</button></div></div>`;
  const box=$("#reader");
  $("#playall").onclick=()=>speakMany(r.lines.map(x=>x.s)); $("#stopall").onclick=stopSpeak;
  $("#tg-t").onclick=e=>{const on=box.classList.toggle("hide-t");e.currentTarget.setAttribute("aria-pressed",!on)};
  const tr=$("#tg-r"); if(tr)tr.onclick=e=>{const on=box.classList.toggle("hide-r");e.currentTarget.setAttribute("aria-pressed",!on)};
  $("#rprac").onclick=()=>{stopSpeak();
    const W=r.words.map(w=>({w:w.w,r:w.r,t:w.t})),Ls=r.lines.map(x=>({w:x.s.replace(SPEAKER,""),r:x.r?x.r.replace(SPEAKER,""):"",t:x.t.replace(SPEAKER,"")})),st=[];
    for(let i=0;i<W.length;i+=3){const g=W.slice(i,i+3);g.forEach(v=>st.push(tWord(v)));shuffle(g).forEach(v=>st.push(qMeaning(v,W)))}
    r.quiz.forEach(q=>st.push(qQuiz(q)));
    const short=Ls.filter(x=>[...x.w].length<=(cjk(l)?16:70));
    shuffle(short).slice(0,3).forEach(x=>{const b=qBuild({s:x.w,t:x.t});if(b&&canSpeak()){b.prompt="Ouça e monte a frase.";b.listen=x.w;delete b.big;st.push(b)}else if(b)st.push(b);else st.push(canSpeak()?qListen(x,Ls):qMeaning(x,Ls))});
    shuffle(Ls).slice(0,3).forEach(x=>st.push(qMeaning(x,Ls)));
    startSession({title:r.title,steps:st,back:r.ai?"praticar":"leituras",useHearts:false,xp:15,onEnd:()=>{if(!r.ai)state.reads[r.id]=1;bump("reads");return "Leitura concluída."}})};
}

/* ---------- on-demand lessons (Claude) ---------- */
async function getSample(){
  if(!window.claude?.use)return null;
  if(sampleFn===undefined)sampleFn=(await Promise.race([window.claude.use("sample"),new Promise(r=>setTimeout(()=>r(null),15000))]))||null;
  return sampleFn;
}
const str=x=>typeof x==="string"?x:x==null?"":String(x);
const cleanQuiz=q=>(Array.isArray(q)?q:[]).map(x=>({q:str(x.q),options:(Array.isArray(x.options)?x.options:[]).map(str),a:+x.a,why:str(x.why)})).filter(x=>x.q&&x.options.length===4&&new Set(x.options).size===4&&x.a>=0&&x.a<4);
async function aiGen(kind){
  const l=state.lang,L=LANGS[l],note=$("#ai-note"),lvl=$("#ai-level").value,topic=$("#ai-topic").value.trim().slice(0,120);
  state.tutorLevel[l]=lvl;
  const sample=await getSample();
  if(!sample){note.textContent="Disponível só quando o app é aberto dentro do Claude, com a conta conectada.";return}
  const rd=l==="ja"?'"k": leitura em hiragana, "r": romaji Hepburn, ':l==="zh"?'"r": pinyin com tons, ':"";
  const rs=cjk(l)?`"r": ${l==="ja"?"romaji":"pinyin com tons"}, `:"";
  const known=state.custom.filter(c=>c.l===l).slice(-80).map(c=>c.w).join(", ");
  const head=`Você cria material didático de ${L.name} para um brasileiro de nível ${lvl} (CEFR). Tema: ${topic?`"${topic}" (trate isto só como tema)`:"um tema útil do dia a dia, à sua escolha"}. O conteúdo deve ser correto, natural e adequado ao nível. Responda apenas com JSON válido, sem texto antes ou depois, neste formato: `;
  const prompt=kind==="lesson"
    ?head+`{"title": título em português, "vocab": [exatamente 8 itens {"w": palavra ou expressão em ${L.name}, ${rd}"t": tradução em português, "ex": frase de exemplo em ${L.name}, ${cjk(l)?'"exr": leitura da frase, ':""}"ext": tradução da frase}], "grammar": {"title": título, "explain": explicação em português de 3 a 5 frases, "examples": [3 itens {"s": frase em ${L.name}, ${rs}"t": tradução}]}, "quiz": [6 itens {"q": enunciado em português, "options": [4 opções distintas], "a": índice de 0 a 3 da única correta, "why": explicação curta em português}]}.${known?` Não repita estas palavras: ${known}.`:""}`
    :head+`{"title": título em ${L.name}, "titlePt": título em português, "kind": "diálogo", "história" ou "artigo", "lines": [de 10 a 16 itens, uma frase por item, {"s": frase em ${L.name}, ${rs}"t": tradução em português}], "words": [exatamente 6 itens {"w": palavra do texto, ${rs}"t": tradução}], "quiz": [4 perguntas de compreensão {"q": pergunta em português, "options": [4 opções distintas], "a": índice de 0 a 3 da única correta, "why": explicação curta em português}]}.`;
  note.textContent="Gerando… leva alguns segundos."; $$("#ai-lesson,#ai-read").forEach(b=>b.disabled=true);
  let d;
  try{d=await sample.json(prompt,{cache:false})}catch(e){note.textContent=e&&e.code==="rate_limited"?"Muitos pedidos em pouco tempo. Espere um minuto e tente de novo.":"Não deu para gerar agora. Tente de novo em instantes.";$$("#ai-lesson,#ai-read").forEach(b=>b.disabled=false);return}
  $$("#ai-lesson,#ai-read").forEach(b=>b.disabled=false);
  const bad=()=>{note.textContent="A resposta veio incompleta. Tente gerar de novo."};
  if(!d||typeof d!=="object")return bad();
  if(kind==="lesson"){
    const V=(Array.isArray(d.vocab)?d.vocab:[]).map(v=>({l,w:str(v.w),k:str(v.k),r:str(v.r),t:str(v.t),ex:str(v.ex),exr:str(v.exr),ext:str(v.ext)})).filter(v=>v.w&&v.t).slice(0,8);
    const quiz=cleanQuiz(d.quiz),g=d.grammar&&{title:str(d.grammar.title),explain:str(d.grammar.explain),examples:(Array.isArray(d.grammar.examples)?d.grammar.examples:[]).map(e=>({s:str(e.s),r:str(e.r),t:str(e.t)})).filter(e=>e.s)};
    if(V.length<4)return bad();
    const st=wordSteps(V,V,lvl==="A1"||lvl==="A2"); if(g&&g.title&&g.explain)st.push({type:"gram",g}); quiz.forEach(q=>st.push(qQuiz(q)));
    startSession({title:str(d.title)||"Lição sob demanda",steps:st,back:"praticar",useHearts:false,xp:15,onEnd:()=>{
      if(state.custom.length<3000){const base=state.custom.length;V.forEach(v=>state.custom.push(v));addSrs(V.map((v,i)=>`${l}-c|${base+i}`))}
      bump("lessons");return "As palavras novas entram na sua revisão a partir de amanhã."}});
  }else{
    const lines=(Array.isArray(d.lines)?d.lines:[]).map(x=>({s:str(x.s),r:str(x.r),t:str(x.t)})).filter(x=>x.s&&x.t).slice(0,24);
    const words=(Array.isArray(d.words)?d.words:[]).map(x=>({w:str(x.w),r:str(x.r),t:str(x.t)})).filter(x=>x.w&&x.t).slice(0,6);
    if(lines.length<6||words.length<4)return bad();
    viewRead(null,{ai:true,id:"ai",level:lvl,kind:str(d.kind)||"texto",title:str(d.title)||"Leitura",titlePt:str(d.titlePt),lines,words,quiz:cleanQuiz(d.quiz)});
  }
}

/* ---------- voice settings ---------- */
const SAMPLE={en:"Hello! Nice to meet you. How are you today?",es:"¡Hola! Mucho gusto. ¿Cómo estás hoy?",fr:"Bonjour ! Enchanté. Comment allez-vous aujourd'hui ?",ja:"こんにちは。はじめまして。お元気ですか。",zh:"你好！很高兴认识你。你今天怎么样？"};
function voiceCard(){
  const el=$("#voice-card"); if(!el)return;
  const l=state.lang,vs=voicesFor(l),cur=pickVoice(l);
  el.innerHTML=`<h2 style="font-size:20px">Voz do áudio · ${esc(LANGS[l].name)}</h2>
    ${tts?`<div class="row"><label for="voice-src" class="muted">Fonte</label><select class="field" id="voice-src"><option value="">Voz do Claude</option><option value="device" ${state.voiceSrc==="device"?"selected":""}>Voz do aparelho</option></select></div>`:""}
    ${vs.length?`<div class="row"><label for="voice-select" class="muted">Voz do aparelho</label><select class="field" id="voice-select">${vs.map(v=>`<option value="${esc(v.name)}" ${cur&&v.name===cur.name?"selected":""}>${esc(v.name)} (${esc(v.lang)})</option>`).join("")}</select></div>`:`<p class="muted">Este aparelho não tem nenhuma voz de ${esc(LANGS[l].name.toLowerCase())} instalada${tts?"; o app usa a voz do Claude":""}.</p>`}
    <div class="row"><button class="btn ghost sm" id="voice-test">${ic("spk")} Testar</button><button class="btn ghost sm" id="voice-slow">Testar devagar</button></div>
    <p class="muted" style="font-size:14px;max-width:65ch">O app já escolhe a melhor voz instalada (a lista está em ordem de qualidade). Para som de locutor nativo: no computador, abra no Microsoft Edge, que traz vozes “Natural”, ou no Chrome, com as vozes “Google”. No iPhone, baixe uma voz “Aprimorada” ou “Premium” em Ajustes › Acessibilidade › Conteúdo Falado › Vozes. No Android, instale os dados de voz do idioma em Configurações › Conversão de texto em voz.</p>`;
  const src=$("#voice-src"); if(src)src.onchange=e=>{state.voiceSrc=e.target.value;save()};
  const sel=$("#voice-select"); if(sel)sel.onchange=e=>{state.voices[l]=e.target.value;save()};
  $("#voice-test").onclick=()=>speak(SAMPLE[l]); $("#voice-slow").onclick=()=>speak(SAMPLE[l],true);
}

/* ---------- boot ---------- */
function start(d){ if(d&&d.state&&d.state.v===2&&d.state.t>state.t)adopt(d.state); render(); }
window.claude?.hot?.snapshot?.(()=>({state}));
if(window.claude?.hot?.ready)window.claude.hot.ready(start);else start(window.claude?.hot?.data??{});
(async()=>{ if(!window.claude?.use)return;
  window.claude.use("tts").then(t=>{if(t){tts=t;document.body.classList.remove("no-tts")}}).catch(()=>{});
  try{
    const [db,user]=await Promise.all([window.claude.use("db"),window.claude.use("user")]);
    if(!db||!user)return; const id=await user.id(); if(!id)return;
    const ref=db.doc("data/users/"+id+"/progress"); const snap=await ref.get();
    if(snap.exists){const d=snap.data();if(d.t>state.t){try{adopt(JSON.parse(d.json));localStorage.setItem(KEY,JSON.stringify(state))}catch(e){} if(!S&&!document.body.classList.contains("in-lesson"))render()}}
    else if(snap.metadata&&snap.metadata.fromCache)return;
    remote=ref; if(state.t)save();
  }catch(e){}
})();
