/* Optik form yanlış okunduysa sonucu düzeltme. Çözüm kaydına dokunulmaz; düzeltme ayar.dz içinde "zaman|soru" -> yeni sonuç diye durur,
   açılışta ve eşitlemeden sonra kayıtların üstüne uygulanır. Eşitleme dosyalarına özgün sonuç (ok0) gider, yoksa öteki cihazda soru iki kez sayılırdı */
const dzK=x=>x.ts+'|'+x.uid;
const dzDn=u=>[...S.dn].reverse().find(d=>d.kagit&&d.ui?.includes(u));
/* bu sorunun kâğıttan işlenen kaydı */
const dzCz=(u,d)=>d&&[...S.cz].reverse().find(x=>x.uid===u&&x.mode!=='tekrar'&&Math.abs(x.ts-d.ts)<6e4);
S.czG=[];/* geri alınan kayıtlar: hesaba girmez, eşitleme dosyasında durur */
function dzUygula(){const Z=A().dz||{};if(!Object.keys(Z).length)return;const F={};
if(S.cz.some(x=>Z[dzK(x)]===null)){const G=S.cz.filter(x=>Z[dzK(x)]===null);S.czG.push(...G);S.cz=S.cz.filter(x=>Z[dzK(x)]!==null)}
const gz=new Set(S.czG.map(x=>x.uid+'|'+Math.floor(x.ts/6e4)));
for(const d of S.dn){if(!d.kagit||!d.ui||!d.sr)continue;const t=d.ui.map((u,i)=>[-1,0,1].some(k=>gz.has(u+'|'+(Math.floor(d.ts/6e4)+k)))?-1:i).filter(i=>i>=0);if(t.length===d.ui.length)continue;for(const k of['ui','sr','tp'])if(d[k])d[k]=t.map(i=>d[k][i]);d.n=t.length;for(const k in d.T||{}){const n=d.tp.filter(x=>x===k).length;if(n)d.T[k][0]=n;else delete d.T[k]}dzTop(d)}
for(const x of S.cz){const v=Z[dzK(x)];if(v==null)continue;x.ok0??=x.ok;x.ok=v;(F[x.uid]=F[x.uid]||[]).push(x)}
for(const d of S.dn){if(!d.kagit||!d.ui||!d.sr)continue;let k=0;d.ui.forEach((u,i)=>{const x=(F[u]||[]).find(x=>Math.abs(x.ts-d.ts)<6e4);if(x&&d.sr[i]){d.sr[i][0]=x.ok;k=1}});if(k)dzTop(d)}
mTemiz();d9Kayit.n=-1}
/* denemenin toplamlarını soru sonuçlarından yeniden hesaplar */
function dzTop(d){const o=L=>{const r=n=>L.filter(x=>x[0]===n).length,a=r(1),y=r(0);return{d:a,y,b:r(-1),net:a-y/4}},sec=f=>o(d.sr.filter((_,i)=>f(d.tp[i]))),h=sec(()=>1);
Object.assign(d,{d:h.d,y:h.y,b:h.b,net:h.net,say:sec(t=>DGS.T[t].g!=='tr').net,soz:sec(t=>DGS.T[t].g==='tr').net});for(const t in d.T||{}){const z=sec(q=>q===t);d.T[t]=[d.T[t][0],z.d,z.y,z.b,d.T[t][4]]}}
/* --- boş bırakılan bölüm: kâğıdın bir bölümü baştan sona boşsa o bölüm çözülmemiş sayılır; sonucu işlenmez, sonra girilmek üzere bekler --- */
function boAyir(t,a){if(t.dnm||t.yn||t.d9==null||t.bol||t.esk||!t.grup)return null;const K=[...new Set([0,...Object.keys(t.grup).map(Number),...t.Q.flatMap((q,i)=>i&&geoM(q.pid)!==geoM(t.Q[i-1].pid)?[i]:[])])].sort((x,y)=>x-y);if(K.length<2)return null;const G=K.map((b,i)=>Array.from({length:(K[i+1]??t.Q.length)-b},(_,j)=>b+j)),B=G.filter(g=>g.every(i=>a[i]==null));return B.length&&B.length<G.length?B:null}
/* bekleyen bölüm kendi kâğıdı olur; esk.ix sorunun eldeki çıktıdaki sırasıdır */
function boDevam(t,B){const S1={};for(const g of B){const s=geoM(t.Q[g[0]].pid)?'geo':t.d9b||'say';(S1[s]=S1[s]||[]).push(g)}const dv=[];for(const s in S1){const ix=S1[s].flat(),grup={};let n=0;for(const g of S1[s]){grup[n]=t.grup[g[0]];n+=g.length}const kod=kodUret();put('kagit_'+kod,{kod,ad:d9KgAd(t.d9,s),Q:ix.map(i=>t.Q[i]),ts:Date.now(),g:gunS(),d9:t.d9,d9b:s,pr:d9Pr(),os:t.os,grup,ay:{...t.ay},esk:{kod:t.kod,ix}});dv.push(kod)}return dv}
const boAd=t=>t.esk&&!t.bs?`elindeki çıktının ${t.esk.ix[0]+1}–${t.esk.ix.at(-1)+1}. soruları`:'',boNo=(t,i)=>t.esk&&!t.bs?t.esk.ix[i]+1:i+1;
/* eski çıktının formu yeniden okununca bekleyen bölümün satırları alınır */
const boBul=t=>(t?.dv||[]).map(kgG).find(z=>z&&!z.ok),boEs=(t,r)=>({...r,a:t.esk.ix.map(i=>r.a[i]??null),sup:t.esk.ix.map(i=>!!r.sup[i])});
/* 1.22'den önce boş bölümü de işlenmiş kâğıtları onarır. İki cihaz aynı anda yapmasın diye yalnız bilgisayarda */
async function boOnar(){if(API.web||!d9On()||!d9Sr())return;let n=0;for(const t of kgHepsi()){if(!t.ok||t.dv||t.d9==null||!String(t.pr||'').startsWith('s')||t.ok.g<ekle(gunS(),-14))continue;const d=[...S.dn].reverse().find(d=>d.kagit===t.kod);if(!d?.sr||d.sr.length!==t.Q.length||d.ui?.some((u,i)=>u!==t.Q[i].uid))continue;const B=boAyir(t,d.sr.map(x=>x[0]===-1?null:1));if(!B)continue;
const Z={...(A().dz||{})};for(const i of B.flat()){const u=t.Q[i].uid,x=dzCz(u,d);if(x)Z[dzK(x)]=null;if(S.df[u]?.tur==='bos'){delete S.df[u];API.defterSil(u)}}await ayar({dz:Z});dzUygula();const dv=boDevam(t,B);t.dv=dv;t.ok={...t.ok,b:t.ok.b-B.flat().length};put('kagit_'+t.kod,t);n++}return n}
/* bir günün bölümü bitti mi: bittiyse o bölümün bekleyen kâğıdı artık gösterilmez */
const d9Bitti=(i,p)=>{const L=(d9Kayit().B[i]?.L||[]).filter(x=>p==='geo'?x.bol==='geo':p==='prb'?x.id==='p':p==='soz'?x.id==='s':!x.bol&&(x.tip==='kalip'||x.id==='t'));return L.length>0&&L.every(x=>x.ok)};
const d9Fazla=t=>d9On()&&t.d9!=null&&!t.dnm&&!t.esk&&!!t.d9b&&(t.pr||'')===d9Pr()&&(d9Bitti(t.d9,t.d9b)||kgHepsi().some(z=>z.esk&&!z.ok&&z.d9===t.d9&&z.d9b===t.d9b));
yukle=(f=>async()=>{S.czG=[];await f();dzUygula();try{await boOnar()}catch(e){console.error(e)}})(yukle);
esYaz=(f=>async D=>{const r=await f(D);if(D.cz.length||D.dn.length||D.kv.has('ayar'))dzUygula();if([...D.kv].some(k=>k.startsWith('kagit_')))await boOnar();return r})(esYaz);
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
