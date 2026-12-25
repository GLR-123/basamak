/* Soru havuzu denetimi.
   node build/havuz.js              bütün kalıplar
   node build/havuz.js q_say3.js    yalnız o dosyanın kalıpları
   node build/havuz.js q_say3.js 3  her kalıptan 3 örneği okunur biçimde yazar
   Eski kalıpların aynı tohumla aynı soruyu verdiğini de origin/main ile karşılaştırır: kayıtlı yanlışlar bozulmasın. */
const fs=require('fs'),path=require('path'),vm=require('vm'),{execFileSync}=require('child_process');
const K=path.join(__dirname,'..'),katex=require(path.join(K,'app/lib/katex.min.js')),[,,dosya,ornek]=process.argv;
function yukle(oku){const c=vm.createContext({console});c.window=c;const L=[...oku('app/index.html').matchAll(/<script src="(js\/(?:engine|q_\w+|content)\.js)"/g)].map(m=>m[1]),kim={};for(const f of L){const o=new Set(c.DGS?.patterns.map(p=>p.id));vm.runInContext(oku('app/'+f),c,{filename:f});c.DGS.patterns.forEach(p=>{if(!o.has(p.id))kim[p.id]=path.basename(f)})}return{D:c.DGS,kim}}
const{D,kim}=yukle(f=>fs.readFileSync(path.join(K,f),'utf8')),hata=[],az=[];let say=0,top=0;
const N=300,duz=q=>q.q+q.svg+q.tbl+q.opts.slice().sort().join('|');
for(const p of D.patterns){if(dosya&&kim[p.id]!==dosya)continue;say++;const H=m=>hata.push(p.id+': '+m),g=new Set;if(!D.T[p.topic])H('konu yok');
  for(let t=1;t<=N;t++){let q;try{q=D.make(p.id,t)}catch(e){H(e.message);break}
    const m=[q.q,q.hint,q.alt,q.tbl,q.svg,...q.opts,...q.steps,...q.why].join('\n');g.add(duz(q));
    if(q.opts.length!==5||new Set(q.opts).size!==5)H(t+' şıklar beş ayrı seçenek değil');if(q.ans<0||q.ans>4)H(t+' doğru şık yok');
    if(!q.steps.length)H(t+' çözüm yok');const k=m.match(/undefined|NaN|\[object|Infinity|null/);if(k)H(t+' metinde '+k[0]);
    if(t<=40)for(const x of m.matchAll(/\$([^$]+)\$/g))try{katex.renderToString(x[1],{throwOnError:true,strict:false})}catch(e){H(t+' formül: '+x[1].slice(0,60))}
    if(hata.length>60)break}
  top+=g.size;if(g.size<20)az.push(p.id+':'+g.size);
  if(ornek)for(let t=1;t<=+ornek;t++){const q=D.make(p.id,t);console.log(`\n### ${q.uid} (${q.name}, düzey ${q.lv}, ${q.t} sn)\n${q.q}${q.svg?'\n[şekil]':''}${q.tbl?'\n'+q.tbl:''}\n${q.opts.map((o,i)=>(i===q.ans?'*':' ')+'ABCDE'[i]+') '+o+(q.why[i]?'   — '+q.why[i]:'')).join('\n')}\nÇözüm: ${q.steps.join(' / ')}\nİpucu: ${q.hint}`)}}
let eski=null;try{eski=yukle(f=>execFileSync('git',['show','origin/main:'+f],{cwd:K,encoding:'utf8',maxBuffer:1e8,stdio:['ignore','pipe','ignore']})).D}catch(e){console.log('origin/main okunamadı, eski soru karşılaştırması atlandı')}
if(eski)for(const p of eski.patterns){if(!D.byId[p.id]){hata.push(p.id+': kalıp silinmiş');continue}for(let t=1;t<=40;t++)if(JSON.stringify(eski.make(p.id,t))!==JSON.stringify(D.make(p.id,t))){hata.push(p.id+': yayındaki soru değişmiş (tohum '+t+')');break}}
console.log(`\n${say} kalıp, ${N} tohumda ${top} ayrı soru`);if(az.length)console.log('20’den az ayrı soru: '+az.join(' '));
if(hata.length){console.log('\nHATA '+hata.length+'\n'+hata.slice(0,60).join('\n'));process.exit(1)}console.log('hata yok');
