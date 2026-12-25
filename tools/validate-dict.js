// usage: node validate-dict.js <lang> — checks data/dict-<lang>-{1..5}.js
const fs=require('fs'),path=require('path');const lang=process.argv[2];global.window={};let ok=true;const seen=new Set();let n=0;
const cols=(lang==='ja'||lang==='zh')?3:2;
for(let i=1;i<=5;i++){const f=path.join(__dirname,'..','data',`dict-${lang}-${i}.js`);
 if(!fs.existsSync(f)){console.log('falta',f);ok=false;continue}
 const before=(window.DICT?.[lang]||[]).length;
 try{eval(fs.readFileSync(f,'utf8'))}catch(e){console.log(f,e.message);ok=false;continue}
 const part=window.DICT[lang].slice(before);
 if(part.length!==500){console.log(f,'tem',part.length,'entradas (precisa 500)');ok=false}
 part.forEach(e=>{n++;if(!Array.isArray(e)||e.length!==cols||e.some(x=>typeof x!=='string'||!x.trim())){console.log('entrada inválida',JSON.stringify(e));ok=false}
  else if(seen.has(e[0])){console.log('duplicada',e[0]);ok=false} else seen.add(e[0])})}
console.log(ok?`OK dict ${lang} (${n})`:`FALHOU dict ${lang}`);process.exit(ok?0:1);
