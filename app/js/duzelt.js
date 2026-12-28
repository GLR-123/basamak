/* Optik form yanlış okunduysa sonucu düzeltme. Çözüm kaydına dokunulmaz; düzeltme ayar.dz içinde "zaman|soru" -> yeni sonuç diye durur,
   açılışta ve eşitlemeden sonra kayıtların üstüne uygulanır. Eşitleme dosyalarına özgün sonuç (ok0) gider, yoksa öteki cihazda soru iki kez sayılırdı */
const dzK=x=>x.ts+'|'+x.uid;
const dzDn=u=>[...S.dn].reverse().find(d=>d.kagit&&d.ui?.includes(u));
/* bu sorunun kâğıttan işlenen kaydı */
const dzCz=(u,d)=>d&&[...S.cz].reverse().find(x=>x.uid===u&&x.mode!=='tekrar'&&Math.abs(x.ts-d.ts)<6e4);
function dzUygula(){const Z=A().dz||{};if(!Object.keys(Z).length)return;const F={};
for(const x of S.cz){const v=Z[dzK(x)];if(v===undefined)continue;x.ok0??=x.ok;x.ok=v;(F[x.uid]=F[x.uid]||[]).push(x)}
for(const d of S.dn){if(!d.kagit||!d.ui||!d.sr)continue;let k=0;d.ui.forEach((u,i)=>{const x=(F[u]||[]).find(x=>Math.abs(x.ts-d.ts)<6e4);if(x&&d.sr[i]){d.sr[i][0]=x.ok;k=1}});if(!k)continue;
const o=L=>{const r=n=>L.filter(x=>x[0]===n).length,a=r(1),y=r(0);return{d:a,y,b:r(-1),net:a-y/4}},sec=f=>o(d.sr.filter((_,i)=>f(d.tp[i]))),h=sec(()=>1);
Object.assign(d,{d:h.d,y:h.y,b:h.b,net:h.net,say:sec(t=>DGS.T[t].g!=='tr').net,soz:sec(t=>DGS.T[t].g==='tr').net});for(const t in d.T||{}){const z=sec(q=>q===t);d.T[t]=[d.T[t][0],z.d,z.y,z.b,d.T[t][4]]}}
mTemiz();if(typeof d9Kayit==='function')d9Kayit.n=-1}
yukle=(f=>async()=>{await f();dzUygula()})(yukle);
esYaz=(f=>async D=>{const r=await f(D);if(D.cz.length||D.dn.length||D.kv.has('ayar'))dzUygula();return r})(esYaz);
/* düğme: yanlış ya da boş sayılan, kâğıttan gelen sorularda */
const dzBt=u=>{const d=dzDn(u),x=dzCz(u,d);return x&&x.ok!==1?btn('Optik yanlış okudu','dzAc:'+u,'kucb sade','kamera'):''};
Object.assign(ACT,{
dzAc:(...a)=>{const u=a.filter(x=>typeof x==='string').join(':'),q=(S.df[u]||S.kv.fav[u])?.q||O?.Q.find(q=>q.uid===u);if(!q)return;const s=S.df[u]?.secim;
pencereAc(`<div class="vbas"><h2>Kâğıtta hangisini işaretledin?</h2><button class="ib" data-do="kapat" aria-label="Kapat">${ic('car')}</button></div><p>Form ${s==null?'boş':`<b>${HRF[s]}</b>`} okundu. Kâğıttaki gerçek işaretini seç; sonucun, netin ve yanlış defterin düzelir.</p><div class="dzs">${q.opts.map((o,i)=>`<button data-do="dzOk:${i}:${u}" class="${s===i?'on':''}"><b>${HRF[i]}</b><span>${q.os?'':md(o)}</span></button>`).join('')}</div>`,'kucuk')},
dzOk:async(i,...a)=>{const u=a.filter(x=>typeof x==='string').join(':'),q=(S.df[u]||S.kv.fav[u])?.q||O?.Q.find(q=>q.uid===u),d=dzDn(u),x=dzCz(u,d);if(!q||!x)return;const ok=+i===q.ans?1:0;
await ayar({dz:{...(A().dz||{}),[dzK(x)]:ok}});dzUygula();
const t=kgG(d.kagit);if(t?.ok&&!t.par){t.ok={...t.ok,d:d.d,y:d.y,b:d.b};put('kagit_'+t.kod,t)}
if(ok){delete S.df[u];API.defterSil(u)}else if(S.df[u]){Object.assign(S.df[u],{secim:+i,tur:'yanlis'});API.defter(S.df[u])}
if(O?.Q){const j=O.Q.findIndex(q=>q.uid===u);if(j>=0)O.A[j]=+i}
ACT.kapat();if(SF==='coz')yeni();else ciz();tost(ok?'Düzeltildi. Bu soru artık doğru sayılıyor.':`Düzeltildi. İşaretin ${HRF[+i]} oldu, doğru yanıt ${HRF[q.ans]}.`)}});
