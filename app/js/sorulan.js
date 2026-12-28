/* Koça sorulan sorular: hangi kâğıdın hangi sorusu olduğu kendiliğinden bulunur, deftere eklenir, ertesi gün hatırlatılır, raporda listelenir.
   sordu: {zaman: {g:gün, u:soru, p:kalıp, t:konu, k:kâğıdın adı, n:sıra, o:özet, c:kaç kez, h:hatırlatma kapandı}} */
const SO={q:null,ctx:null};
const soAd=t=>t.replace(/^(\d+)\. gün: /,'$1. gün ');
/* son günlerin kâğıtları; aynı soru iki kâğıttaysa ilki */
function soK(){const s=ekle(gunS(),-3),B=new Set,L=[];for(const t of kgHepsi()){if(t.on||t.dnm||!(t.g>=s||t.ok?.g>=s))continue;const Q=t.Q.map((q,i)=>({q,n:boNo(t,i)})).filter(x=>!B.has(x.q.uid)&&B.add(x.q.uid));if(Q.length)L.push({t,Q});if(L.length>7)break}return L}
const soMet=q=>q.q.replace(/^\*\([^)]*\)\*\s*/,'').replace(/<[^>]+>/g,' ');
const soSay=s=>(s.replace(/(\d)[.](\d{3})(?!\d)/g,'$1$2').match(/\d+/g)||[]);
const soKel=s=>[...new Set(sadeM(s.replace(/\$[^$]*\$/g,' ')).split(/[^a-z]+/).filter(w=>w.length>3).map(w=>w.slice(0,5)))];
const soOrt=(a,b)=>{const m={};for(const x of b)m[x]=(m[x]||0)+1;return a.filter(x=>m[x]-->0).length};
/* üsler düz yazılınca rakamlar yapışır; yalnız rakam ve eksi dizisi karşılaştırılır */
const soCiz=s=>s.replace(/\\[a-z]+/g,'').replace(/[−–]/g,'-').replace(/[^\d-]/g,'').replace(/^-+(?=$)/,'');
const SOB=[['geo',/geometri/],['prb',/problem/],['soz',/sozel|paragraf/],['say',/sayisal|matematik/]];
/* yazılan metinden soruyu bulur: önce "2. gün problem 5. soru", sonra metnin kendisi. Emin değilse null */
function soBul(m){const L=soK(),z=sadeM(m);if(!L.length)return null;
const no=/(\d{1,2})\s*[.'’]?\s*(?:inci|nci|uncu|ncu)?\s*(?:soru|numara)/.exec(z),gun=/(\d{1,2})\s*[.'’]?\s*(?:inci|nci|uncu|ncu)?\s*gun/.exec(z),bol=SOB.find(b=>b[1].test(z))?.[0];
if(no&&(bol||gun)){const T=L.filter(x=>(!bol||x.t.d9b===bol)&&(!gun||x.t.d9!=null&&gnS(x.t.d9)===+gun[1])).filter(x=>x.Q.some(y=>y.n===+no[1])),b=new Set(T.map(x=>x.t.d9b));if(T.length&&b.size===1){const y=T[0].Q.find(y=>y.n===+no[1]);return{t:T[0].t,...y}}}
const s=soSay(z.replace(/\d{1,2}\s*[.'’]?\s*(?:gun|soru)\w*/g,' ')),k=soKel(m),cz=soCiz(m);let R=[];for(const x of L)for(const y of x.Q){if(y.q.os)continue;const M=soMet(y.q),a=soSay(M),b=soKel(M);let p=0;const os=a.length?soOrt(s,a)/Math.max(s.length,a.length):0;
if(a.length>=4&&s.length>=4&&b.length<6)p=os>=.85?os:0;else if(k.length>=5&&b.length>=5){const o=soOrt(k,b)/k.length;p=o>=.6&&(a.length<2||soOrt(a,s)/a.length>=.6)?o:0}if(a.length>=3&&(','+s.join()+',').includes(','+a.join()+',')&&(b.length<6||p))p=2;const c=soCiz(M);if(c.length>=2&&c===cz&&(c.length>=6||soOrt(b,k)/(b.length||1)>=.6))p=3;if(p)R.push({p,t:x.t,...y})}
R.sort((a,b)=>b.p-a.p);return R[0]&&(!R[1]||R[0].p-R[1].p>.04)?R[0]:null}
const soYer=(t,n)=>`${soAd(t.ad)}, ${n}. soru`;
/* yapay zekânın soruyu tanıması için kısa liste ve not isteği */
function soEk(){const L=soK();let n=0;return`\n\nNOT TUTMA: Öğrenci bir soruyu ya da konuyu anlamadığı için sorduysa yanıtının en sonuna, ayrı satırda, tam şu biçimde bir not yaz: {{not:KOD|konu kodu|ne sordu, en çok 8 sözcük}}. KOD aşağıdaki listeden sorduğu sorunun kodudur; listede yoksa ya da emin değilsen - yaz. Aynı soruyu sürdürüyorsa aynı notu yaz. Uygulama, plan ya da sohbet sorularında not yazma. Nottan öğrenciye söz etme. Öğrenciden hangi günün sorusu olduğunu söylemesini isteme; listeden kendin bul.\nSON GÜNLERİN KÂĞITLARI:\n${L.map((x,i)=>`${soAd(x.t.ad)}:\n${x.Q.filter(()=>n++<60).map(y=>`K${i+1}.${y.n} [${y.q.topic}] ${y.q.os?`${y.q.name}, ÖSYM çıkmış soru ${y.q.os}`:soMet(y.q).replace(/\s+/g,' ').slice(0,130)}`).join('\n')}`).join('\n')||'yok'}`}
const soKod=k=>{const m=/^K(\d+)\.(\d+)$/i.exec(k||''),x=m&&SO.L?.[+m[1]-1],y=x?.Q.find(y=>y.n===+m[2]);return y?{t:x.t,...y}:null};
/* kaydet: aynı gün aynı soru bir kez yazılır */
function soYaz({b,q,t,o,g=gunS(),id}){const D=S.kv.sordu=S.kv.sordu||{},u=(b?.q||q)?.uid||'',Q=b?.q||q;if(!Q&&!DGS.T[t])return null;const on=Object.entries(D).find(([k,x])=>x.g===g&&(u?x.u===u:!x.u&&x.t===t&&Date.now()-k<36e5));
const x=on?on[1]:{g,u,p:Q?.pid||'',t:Q?.topic||t,k:b?soAd(b.t.ad):'',n:b?.n||0,o:'',c:0};x.c++;if(o)x.o=o;put('sordu',{...D,[on?on[0]:id||Date.now()]:x});
if(Q){const du=S.df[Q.asil]?Q.asil:Q.uid,w=S.df[du]||{uid:Q.uid,q:Q,topic:Q.topic,ek:g,tur:'ipucu',secim:null,err:''};if(!S.df[du]||w.durum==='ogrenildi'){Object.assign(w,{kutu:0,durum:'tekrar',due:ekle(gunS(),1)})}w.sor=1;S.df[du]=w;API.defter(w)}return x}
/* yanıt gelince çağrılır: notu ayıklar, kaydeder */
function soNot(r){const c=SO.ctx||{};SO.ctx=null;let k='',t='',o='';r.t=String(r.t||'').replace(/[ \t]*[\[{`(]*\bnot:[ \t]*([\w.\-]+)[ \t]*\|[ \t]*([a-zçğıöşü\-]+)[ \t]*\|[ \t]*([^}\]\n`|]{2,110})[}\]`)]*/gi,(m,a,b,d)=>{k=a;t=b.toLowerCase();o=d.trim();return''}).trimEnd();
if(!c.b&&!c.q&&!o)return;try{const x=soYaz({b:c.b||soKod(k),q:c.q,t,o:o.replace(/[<>]/g,'')});if(x)r.so=x.u?`Not ettim: ${x.k?`${x.k}, ${x.n}. soru`:DGS.T[x.t].n}. Yarın tekrar soracağım.`:`Not ettim: ${DGS.T[x.t].n}.`}catch(e){console.error(e)}}
aiGonder=(f=>async(t,g,ek)=>{SO.ctx=null;SO.L=soK();const q=SO.q;SO.q=null;if(q)SO.ctx={q,b:SO.L.flatMap(x=>x.Q.map(y=>({t:x.t,...y}))).find(y=>y.q.uid===q.uid)};else{const kb=!ek&&!EK&&kgBaglam(t);if(kb)SO.ctx={q:kb.q,b:{t:kgG(KG.kod),q:kb.q,n:boNo(kgG(KG.kod),kb.i)}};else{const b=soBul(g||t);if(b){SO.ctx={b};const w=S.df[b.q.uid];g=g||t;t=`Bu, öğrencinin elindeki kâğıttaki soru (${soYer(b.t,b.n)}):\n${duzQ(b.q)}${w?.secim!=null?`\nÖğrencinin işareti: ${HRF[w.secim]}`:''}\n\nÖğrencinin yazdığı: ${t}`;if(b.q.os&&!ek&&!EK)ek=await osEk(b.q)||undefined;KT=b.q.topic}}}return f(t,g,ek)})(aiGonder);
for(const k of['aiSoru','aiCiz'])ACT[k]=(f=>(...a)=>{SO.q=O?.Q[O.i]||null;return f(...a)})(ACT[k]);
/* --- hatırlatma ve rapor --- */
const soBas=x=>x.o||DGS.byId[x.p]?.name||DGS.T[x.t].n;
const soAlt=x=>[x.k&&`${x.k}, ${x.n}. soru`,DGS.T[x.t].n].filter(Boolean).join(', ');
const soL=(a,b)=>Object.entries(S.kv.sordu||{}).filter(([,x])=>x.g>=a&&x.g<=b&&DGS.T[x.t]).sort((x,y)=>y[1].g.localeCompare(x[1].g)||String(y[0]).localeCompare(String(x[0])));
const soDur=([k,x])=>{const L=x.u?S.cz.filter(z=>z.uid===x.u&&z.gun>x.g):[],w=S.df[x.u];return L.length&&L.at(-1).ok===1?['t-d','Sonra doğru çözdün']:w&&w.durum!=='ogrenildi'&&w.due<'9999'?['',w.due<=gunS()?'Bugünkü tekrarda':`${tarih(w.due)} günü tekrar gelecek`]:x.h?['','Hatırlattım']:['','']};
function soHat(){const L=soL(ekle(gunS(),-7),ekle(gunS(),-1)).filter(([,x])=>!x.h).slice(0,3);return L.length?`<div class="d9e soh"><b>Koça sormuştun, hatırlıyor musun?</b>${L.map(([k,x])=>`<div><span><b>${esc(soBas(x))}</b><br>${x.g===ekle(gunS(),-1)?'Dün':tarih(x.g)}, ${esc(soAlt(x))}</span>${btn('Benzerini çöz',`soBen:${k}`,'kucb')}${btn('Hatırlıyorum',`soTm:${k}`,'kucb sade')}</div>`).join('')}</div>`:''}
function soRap(a,b){const L=soL(a,b);return`<section class="kart" id="sorap"><h2>Koça sordukların</h2>${L.length?`<p>${L.length} soruda takılıp koça sordun.${(K=>K.length?` En çok: ${K.slice(0,3).map(([t,n])=>`<b>${DGS.T[t].n}</b>${n>1?` (${n})`:''}`).join(', ')}.`:'')(Object.entries(L.reduce((o,[,x])=>(o[x.t]=(o[x.t]||0)+1,o),{})).sort((x,y)=>y[1]-x[1]))}</p><ul class="gl">${L.slice(0,40).map(z=>{const x=z[1],d=soDur(z);return`<li><div><b>${esc(soBas(x))}</b><span>${tarih(x.g)}, ${esc(soAlt(x))}.${d[1]?` <b class="${d[0]}">${d[1]}.</b>`:''}</span></div><div class="okl">${S.df[x.u]||S.cz.some(c=>c.uid===x.u)?btn('Soruyu aç','soruAc:'+x.u,'kucb'):''}${btn('Benzerini çöz',`soBen:${z[0]}`,'kucb')}</div></li>`}).join('')}</ul>`:'<p class="bosy">Bu tarihlerde koça sorduğun soru yok. Kâğıttaki bir soruyu koça yazınca ya da fotoğrafını atınca burada görünür.</p>'}</section>`}
const soKapat=k=>{const D=S.kv.sordu||{};if(D[k])put('sordu',{...D,[k]:{...D[k],h:gunS()}})};
Object.assign(ACT,{soTm:k=>{soKapat(k);ciz()},soBen:k=>{const x=S.kv.sordu?.[k];if(!x)return;soKapat(k);const Q=DGS.byId[x.p]?srBenzer(x.p,3):sec([x.t],3,0);goruldu(Q);baslat({ad:`Koça sorduğun: ${soBas(x)}`,mod:'test',Q:Q.map(q=>({...q,ek:1}))})}});
/* önceki sohbetteki, kâğıtta bulunan sorular bir kez aktarılır */
yukle=(f=>async()=>{await f();if(S.kv.sorduE||!S.kv.koc?.L)return;try{for(const m of S.kv.koc.L)if(m.rol==='ben'){const b=soBul(m.g||m.t);if(b&&!Object.values(S.kv.sordu||{}).some(x=>x.u===b.q.uid))soYaz({b,g:b.t.ok?.g||b.t.g,id:'e'+hsh(b.q.uid)})}}catch(e){console.error(e)}put('sorduE',1)})(yukle);
