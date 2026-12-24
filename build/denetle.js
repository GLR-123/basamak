// Bütün sayfa betikleri tek genel alanı paylaşır: ad çakışması uygulamayı açılmaz yapar. Yayından önce yakalar.
const fs=require('fs'),path=require('path'),vm=require('vm'),K=path.join(__dirname,'..','app');
for(const h of['index.html','yazdir.html']){const s=fs.readFileSync(path.join(K,h),'utf8');const L=[...s.matchAll(/<script src="(js\/[^"]+)"/g)].map(m=>m[1]);if(!L.length)throw Error(h+': betik bulunamadı');new vm.Script(L.map(f=>fs.readFileSync(path.join(K,f),'utf8')).join('\n;'),{filename:h})}
console.log('betikler temiz');
