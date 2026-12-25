// usage: node validate-read.js <lang> — checks data/read-<lang>-{1,2,3}.js
const fs=require('fs'),path=require('path');const lang=process.argv[2];global.window={};let ok=true;const err=m=>{ok=false;console.log('ERRO: '+m)};
const cjk=lang==='ja'||lang==='zh';
for(let i=1;i<=3;i++){const f=path.join(__dirname,'..','data',`read-${lang}-${i}.js`);if(!fs.existsSync(f)){err('falta '+f);continue}
 try{eval(fs.readFileSync(f,'utf8'))}catch(e){err(f+': '+e.message)}}
const R=window.READINGS?.[lang]||[];const ids=new Set();
for(const L of ['A1','A2','B1','B2','C1','C2']){const n=R.filter(r=>r.level===L).length;if(n!==6)err(L+' tem '+n+' textos (precisa 6)')}
R.forEach(r=>{const id=r.id||'?';if(ids.has(id))err('id repetido '+id);ids.add(id);
 if(!r.id||!r.level||!r.title||!r.titlePt||!r.kind)err(id+' sem id/level/title/titlePt/kind');
 if(!(r.lines?.length>=8&&r.lines.length<=24))err(id+' lines='+r.lines?.length+' (8 a 24)');
 (r.lines||[]).forEach(l=>{if(!l.s||!l.t||(cjk&&!l.r))err(id+' linha incompleta '+JSON.stringify(l).slice(0,60))});
 if(r.words?.length!==6)err(id+' words='+r.words?.length);(r.words||[]).forEach(w=>{if(!w.w||!w.t||(cjk&&!w.r))err(id+' word incompleta')});
 if(r.quiz?.length!==4)err(id+' quiz='+r.quiz?.length);(r.quiz||[]).forEach(q=>{if(!q.q||q.options?.length!==4||new Set(q.options).size!==4||!(q.a>=0&&q.a<4)||!q.why)err(id+' quiz inválido')})});
console.log(ok?`OK read ${lang} (${R.length})`:`FALHOU read ${lang}`);process.exit(ok?0:1);
