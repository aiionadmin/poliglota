// Gera strokes/<lang>-<n>.json a partir dos caracteres usados em data/*.js.
// uso: node tools/build-strokes.js <pasta hanzi-writer-data> <pasta kanjivg/kanji>
const fs=require('fs'),path=require('path');const [HW,KVG]=process.argv.slice(2);
const root=path.join(__dirname,'..'),out=path.join(root,'strokes');fs.mkdirSync(out,{recursive:true});
const chars={ja:new Set(),zh:new Set()};
for(const f of fs.readdirSync(path.join(root,'data'))){const m=f.match(/^(?:dict-|read-|writing-|verbs-)?(ja|zh)[-.]/);if(!m)continue;
  for(const c of fs.readFileSync(path.join(root,'data',f),'utf8'))if(/[\u3041-\u3096\u30a1-\u30fa\u4e00-\u9fff]/.test(c)){if(m[1]==='ja')chars.ja.add(c);else if(/[\u4e00-\u9fff]/.test(c))chars.zh.add(c)}}
for(const l of ['ja','zh']){const sh=Array.from({length:32},()=>({}));let ok=0,miss=[];
  for(const c of chars[l]){let d=null;
    if(l==='zh'){const f=path.join(HW,c+'.json');if(fs.existsSync(f)){const j=JSON.parse(fs.readFileSync(f,'utf8'));d={strokes:j.strokes,medians:j.medians};if(j.radStrokes)d.radStrokes=j.radStrokes}}
    else{const f=path.join(KVG,c.codePointAt(0).toString(16).padStart(5,'0')+'.svg');if(fs.existsSync(f)){d=[...fs.readFileSync(f,'utf8').matchAll(/<path[^>]*\sd="([^"]+)"/g)].map(m=>m[1])}}
    if(d){sh[c.codePointAt(0)%32][c]=d;ok++}else miss.push(c)}
  sh.forEach((m,i)=>fs.writeFileSync(path.join(out,`${l}-${i}.json`),JSON.stringify(m)));
  console.log(l,ok,'caracteres; sem dados:',miss.join('')||'nenhum')}
