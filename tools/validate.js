// usage: node validate.js <lang>   — checks data/<lang>-{a1..c2}.js
const fs=require('fs'),path=require('path');const lang=process.argv[2];
global.window={};const seenW=new Map();let ok=true;const err=m=>{ok=false;console.log('ERRO: '+m)};
for(const L of ['A1','A2','B1','B2','C1','C2']){
  const f=path.join(__dirname,'..','data',`${lang}-${L.toLowerCase()}.js`);
  if(!fs.existsSync(f)){err('falta '+f);continue}
  try{eval(fs.readFileSync(f,'utf8'))}catch(e){err(f+': '+e.message);continue}
  const fx=f.replace(/\.js$/,'-x.js');if(fs.existsSync(fx)){try{eval(fs.readFileSync(fx,'utf8'))}catch(e){err(fx+': '+e.message)}}else if(process.argv[3]==='x')err('falta '+fx);
  const lv=window.COURSE_DATA?.[lang]?.[L];
  if(!lv){err(L+' não registrado');continue}
  if(!lv.title||!lv.goal)err(L+' sem title/goal');
  const want=process.argv[3]==='x'?12:(fs.existsSync(fx)?12:6);if(!Array.isArray(lv.units)||lv.units.length!==want)err(L+' precisa de '+want+' units, tem '+lv.units?.length);
  (lv.units||[]).forEach((u,i)=>{const id=`${L} u${i+1}`;
    if(!u.id||!u.title||!u.desc)err(id+' sem id/title/desc');
    if(u.id!==`${lang}-${L.toLowerCase()}-${i+1}`)err(id+' id errado: '+u.id);(u.vocab||[]).forEach(v=>{if(seenW.has(v.w))err(id+' palavra repetida: '+v.w+' (já em '+seenW.get(v.w)+')');else seenW.set(v.w,id)});
    if(u.vocab?.length!==14)err(id+' vocab='+u.vocab?.length+' (precisa 14)');
    (u.vocab||[]).forEach(v=>{if(!v.w||!v.t||!v.ex||!v.ext)err(id+' vocab incompleto '+JSON.stringify(v));if(lang==='zh'&&(!v.r||!v.exr))err(id+' vocab zh sem r/exr '+v.w);if(lang==='ja'&&(!v.r||!v.k||!v.exr))err(id+' vocab ja sem r/k/exr '+v.w)});
    if(u.grammar?.length!==2)err(id+' grammar='+u.grammar?.length);
    (u.grammar||[]).forEach(g=>{if(!g.title||!g.explain||g.examples?.length<3)err(id+' grammar incompleta');(g.examples||[]).forEach(e=>{if(!e.s||!e.t||((lang==='ja'||lang==='zh')&&!e.r))err(id+' exemplo incompleto')})});
    if(u.phrases?.length!==6)err(id+' phrases='+u.phrases?.length);
    (u.phrases||[]).forEach(p=>{if(!p.s||!p.t||((lang==='ja'||lang==='zh')&&!p.r))err(id+' frase incompleta')});
    if(u.quiz?.length!==6)err(id+' quiz='+u.quiz?.length);
    (u.quiz||[]).forEach(q=>{if(!q.q||q.options?.length!==4||!(q.a>=0&&q.a<4)||!q.why)err(id+' quiz inválido '+q.q)});
  });
}
console.log(ok?'OK '+lang:'FALHOU '+lang);process.exit(ok?0:1);
