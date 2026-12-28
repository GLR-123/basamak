/* ÖSYM’nin gerçek çıkmış soruları. Dizin q_osym.js içindedir; sorunun kendisi uygulamada taşınmaz: kitapçık ÖSYM’nin sitesinden
   bu bilgisayara iner, soru oradan kesilip gösterilir ve basılır. Telefona ÖSYM’nin sitesi izin vermediği için orada görüntü yerine bağlantı çıkar. */
/* yalnız son altı sınav sorulur ve gösterilir (düzen 2022’de değişti). Daha eskilerin yeri dizinde durur: önceden basılmış kâğıtlar açılabilsin */
const OSE=2021,osYL=Object.keys(DGS.OS).map(Number).filter(y=>y>=OSE);
const OSB=9e10,osD={},osK={},osV={},osVar=new Set;
for(const y of Object.keys(DGS.OS))for(const[n,k,c,b,no,...g]of DGS.OS[y].s){const key=`${y}-${n}`;osD[key]={key,y:+y,n,k,c,b,no,g};if(+y>=OSE&&k.includes('_'))(osK[k]=osK[k]||[]).push(key)}
for(const k in osK)osK[k].sort((a,b)=>osD[b].y-osD[a].y||osD[a].n-osD[b].n);
for(const k in DGS.OSV)if(!osD[k.replace('S','')])(osV[DGS.OSV[k]]=osV[DGS.OSV[k]]||[]).push(k);
/* kesitin özgün boyu (pt): yer önceden ayrılır, görüntü gelince sayfa oynamaz */
const osW=x=>Math.max(...[...x.g,x.b].map(b=>b[3]-b[1])),osH=x=>[...x.g,x.b].reduce((a,b)=>a+b[4]-b[2],0)+5*x.g.length;
/* 21xx: kullanıcının kendi PDF’i. Ekranda gerçek yılı yazar */
const osYg=x=>x.y>2100?x.y-100:x.y,osAd=x=>`${osYg(x)}-DGS, ${x.n}. soru`;
/* tohum, soruyu da taşır: 90000201914 -> 2019, 14. Böylece uid’den yeniden kurulabilir */
DGS.make=(f=>(id,s)=>s>=OSB?osQ(id,osD[`${Math.floor((s-OSB)/100)}-${(s-OSB)%100}`]):f(id,s))(DGS.make);
const osYer=x=>`<div class="osg" data-os="${x.key}" style="width:${(osW(x)*.5).toFixed()}mm;aspect-ratio:${osW(x)}/${osH(x)}"></div>`;
function osQ(id,x){const P=DGS.byId[id];if(!P||!x)return null;const o=x.k===id||DGS.SRN(id)===x.n;return{uid:`${id}:${OSB+x.y*100+x.n}`,pid:o?id:'',topic:P.topic,lv:P.lv,osym:true,os:x.key,name:o?P.name:'Çıkmış soru',q:`**ÖSYM çıkmış soru: ${osAd(x)}**`,svg:osYer(x),tbl:'',opts:[...HRF].map(h=>h+' şıkkı'),why:['','','','',''],ans:x.c,
steps:[...(o?[`Bu soru “${P.name}” kalıbından. Kalıbın çözümlü örneğindeki adımları bu soruya uygula.`]:[]),`Yanıt anahtarına göre doğru yanıt ${HRF[x.c]}.`],hint:o&&P.tn?P.tn:'',alt:'',set:'',t:100}}
const osSoru=key=>{const x=osD[key];return osQ(x.k.includes('_')?x.k:DGS.pat[x.k][0].id,x)};
/* bu kalıptan, daha önce sorulmamış en yeni çıkmış sorular; kitapçığı inmemiş yıl atlanır */
function osSec(p,m){if(!osInen())return[];const G=new Set(S.cz.filter(x=>x.pid===p).map(x=>x.uid));for(const t of kgHepsi())for(const q of t.Q)if(q.os)G.add(q.uid);return(osK[p]||[]).filter(k=>osVar.has(osD[k].y)).map(osSoru).filter(q=>!G.has(q.uid)).slice(0,m)}
/* ---- kitapçığı indirme ---- */
let _osi=null;
const osIndir=()=>API.web||!API.osymIndir?Promise.resolve():_osi||(_osi=(async()=>{for(const y of await API.osymVar())osVar.add(y);const K=osYL.filter(y=>!osVar.has(y)).sort((a,b)=>b-a);await Promise.all([1,2,3,4].map(async()=>{while(K.length){const y=K.shift(),r=await API.osymIndir(y).catch(()=>null);if(r?.ok)osVar.add(y);else if(r?.ag)K.length=0}}))})().finally(()=>{_osi=null;if(SF==='cikmis')ciz()}));
const osInen=()=>osYL.filter(y=>osVar.has(y)).length,osTam=()=>osInen()>=osYL.length;
setTimeout(osIndir,4000);setInterval(()=>{if(!osTam())osIndir()},30*6e4);
/* ---- sayfadan soruyu kesme ---- */
const osBel=src=>new Promise((ok,no)=>{const s=document.createElement('script');s.src=src;s.onload=ok;s.onerror=no;document.head.append(s)});
let _osl=null;const osKit=()=>_osl||(_osl=osBel('lib/pdf.worker.min.js').then(()=>osBel('lib/pdf.min.js')).catch(e=>{_osl=null;throw e}));
const osP=new Map,osC=new Map,osG=new Map,OSO=2.7;
const osSakla=(M,k,f,n)=>{if(!M.has(k)){const p=f();M.set(k,p);p.catch(()=>M.delete(k));while(M.size>n)M.delete(M.keys().next().value)}return M.get(k)};
const osPdf=y=>osSakla(osP,y,async()=>{await osKit();const r=await API.osym(y);if(!r?.b)throw Error('kitapçık yok');osVar.add(y);return pdfjsLib.getDocument({data:new Uint8Array(r.b),isEvalSupported:false,disableFontFace:y<2100,verbosity:0}).promise},2);
const osSyf=(y,s)=>osSakla(osC,y+'/'+s,async()=>{const p=await(await osPdf(y)).getPage(s),v=p.getViewport({scale:OSO}),ciz1=async m=>{const c=document.createElement('canvas');c.width=v.width;c.height=v.height;await p.render({canvasContext:c.getContext('2d'),viewport:v,background:'#fff',annotationMode:m}).promise;return c};/* kimi yıllarda ÖSYM filigranı beyaz zeminli bir katmandır ve yazıyı soldurur: filigran yerinde kalır, yazı koyu kalır */const c=await ciz1(0),g=c.getContext('2d');g.setTransform(1,0,0,1,0,0);g.globalCompositeOperation='darken';g.drawImage(await ciz1(1),0,0);return c},3);
/* {url, w}: w, özgün kâğıttaki genişlik (pt). Ortak bilgi, sorunun üstüne eklenir; özgün numara, kâğıttaki numarayla karışmasın diye örtülür */
const osGor=key=>API.web?Promise.reject(Error('telefon')):osSakla(osG,key,async()=>{const x=osD[key],L=[...x.g.map(b=>[b,0]),[x.b,x.no]],R=[];for(const[b,no]of L)R.push({c:await osSyf(x.y,b[0]),b,no});
const w=osW(x),ar=5,h=osH(x),c=document.createElement('canvas');c.width=w*OSO;c.height=h*OSO;const g=c.getContext('2d');g.fillStyle='#fff';g.fillRect(0,0,c.width,c.height);let y=0;
for(const{c:s,b,no}of R){const W=b[3]-b[1],H=b[4]-b[2];g.drawImage(s,b[1]*OSO,b[2]*OSO,W*OSO,H*OSO,0,y*OSO,W*OSO,H*OSO);if(no)g.fillRect((no[0]-b[1])*OSO,(y+no[1]-b[2])*OSO,(no[2]-no[0])*OSO,(no[3]-no[1])*OSO);y+=H+ar}
return{url:c.toDataURL('image/png'),w}},60);
const osImg=(r,x)=>`<img class="osi" src="${r.url}" style="width:${(r.w*.3).toFixed(1)}mm" alt="${osAd(x)}">`;
const osYok=x=>x.y>2100?`<div class="osy"><p>${API.web?'Bu sorunun görüntüsü yalnız bilgisayarda ve bastığın kâğıtta çıkar.':`${osYg(x)} sorularının PDF’i bu bilgisayarda bulunamadı.`}</p>${API.web?'':`<div class="sira">${btn('PDF’i göster','srPdf','kucb','indir')}</div>`}</div>`:`<div class="osy"><p>${API.web?'Bu sorunun görüntüsü yalnız bilgisayarda ve bastığın kâğıtta çıkar.':'Soru ÖSYM’nin sitesinden alınamadı. İnternetini kontrol et.'}</p><div class="sira">${API.web?'':btn('Yeniden dene',`osDene:${x.key}`,'kucb','yenile')}<button class="btn kucb" data-url="${DGS.OS[x.y].u}#page=${x.b[0]}"><span>ÖSYM kitapçığında aç, sayfa ${x.b[0]}</span></button></div></div>`;
async function osKoy(e){const x=osD[e.dataset.os];if(!x||e.dataset.d)return;e.dataset.d=1;const yok=()=>{e.removeAttribute('style');e.innerHTML=osYok(x)};if(API.web)return yok();e.innerHTML='<p class="osy">Soru hazırlanıyor.</p>';try{const r=await osGor(x.key);e.innerHTML=osImg(r,x)}catch(z){console.warn('ösym',x.key,z?.message);yok();if(SF==='coz'&&O)tuval()}}
new MutationObserver(()=>{for(const e of $$('.osg:not([data-d])'))osKoy(e)}).observe(document.body,{childList:true,subtree:true});
/* yazdırılacak veride yer tutucuların yerine görüntü */
async function osDol(d){let eks=0;for(const v of d.L||[d])for(const s of v.S||[])if(s.os){const x=osD[s.os];try{s.svg=osImg(await osGor(s.os),x)}catch{eks++;s.svg=`<p>${API.web?'Bu sorunun görüntüsü için kâğıdı bilgisayardan yazdır.':'Bu soru yüklenemedi.'} ÖSYM ${osYg(x)}-DGS, ${x.n}. soru.</p>`}}if(eks)tost(API.web?'Çıkmış soruların görüntüsü telefonda çıkmaz; kâğıdı bilgisayardan yazdır.':`${eks} çıkmış soru yüklenemedi. İnternetini kontrol edip yeniden yazdır.`,'hat');return d}
/* ---- çözme ekranı, koç, kalıp penceresi ---- */
const osVid=k=>({k,b:`${k.slice(0,4)}-DGS, ${k.split('S')[1]}. soru`,id:DGS.VID[k]?.[0]?.id});
const osYil=p=>{const Y=[...(osK[p]||[]).map(k=>osD[k]),...(osV[p]||[]).map(k=>({y:+k.slice(0,4),n:+k.split('S')[1]}))].sort((a,b)=>b.y-a.y||a.n-b.n);return Y.length?`Bu kalıp son altı sınavdan şunlarda çıktı: ${Y.slice(0,8).map(x=>`${x.y} (${x.n}. soru)`).join(', ')}${Y.length>8?' ve diğerleri':''}.`:''};
cozum=(f=>(q,a,o)=>{const h=f(q,a,o);return q.os?h.replace(btn('Video çözümü','videoKonu:'+q.topic,'kucb','oynat'),()=>btn('Bu sorunun video çözümü',`osVd:${q.os}`,'kucb','oynat')+(q.pid?btn('Kalıbın çözümlü örneği',`osOr:${q.pid}`,'kucb','ampul'):'')):h})(cozum);
const osEk=async q=>{try{const r=await osGor(q.os);return{ad:osAd(osD[q.os]),mime:'image/png',data:r.url.split(',')[1]}}catch{return null}};
aiGonder=(f=>async(t,g,ek)=>{const q=!ek&&!EK&&kgBaglam(t)?.q;if(q?.os&&S.anahtar)ek=await osEk(q)||undefined;return f(t,g,ek)})(aiGonder);
ACT.aiSoru=(f=>async()=>{const q=O.Q[O.i];if(!q.os||!S.anahtar)return f();const a=O.A[O.i],e=await osEk(q),x=osD[q.os];aiPen('Yapay zekâ koçu',`${osAd(x)}. ${e?'Soru ekteki görselde.':'Sorunun görseli bu cihazda yok; önce benden sorunun fotoğrafını iste.'} ÖSYM’nin yanıt anahtarına göre doğru yanıt ${HRF[q.ans]}. Benim yanıtım: ${a==null?'boş':HRF[a]}.\n\nSoruyu adım adım, en basit hâliyle çöz. Yanlışımın olası nedenini de söyle.`,e?.data,'Bu çıkmış soruyu adım adım çöz.')})(ACT.aiSoru);
Object.assign(ACT,{osVd:k=>{const x=osD[k],v=`${osYg(x)}-S${x.n}`;video({b:osAd(x),L:ckV(v),k:v,ara:ckV(v).length?'':`${osYg(x)} DGS matematik ${x.n}. soru çözümü`})},osOr:p=>{d9Ornek(p);const e=$('.pen .sira:last-child');if(e)e.innerHTML=btn('Başka örnek','osOr:'+p,'ikin')},
osDene:k=>{for(const e of $$(`.osg[data-os="${k}"]`)){e.innerHTML='';delete e.dataset.d;osKoy(e)}},osCoz:k=>baslat({ad:osAd(osD[k]),mod:'test',Q:[osSoru(k)]}),osInd:async()=>{tost('ÖSYM kitapçıkları indiriliyor.');await osIndir();tost(osTam()?'Kitapçıkların tamamı indi.':'İnternetten alınamayan yıllar var. Biraz sonra yeniden dene.',osTam()?'':'hat')}});
/* ekranda kalıp çözerken: önce uygulamanın soruları, ardından ÖSYM’nin aynı kalıptan sordukları */
ACT.d9C=p=>{kapat();BG.on=1;if(DGS.SRN(p))return baslat({ad:DGS.byId[p].name,mod:'test',Q:srSet(p),d9:p});const R=osSec(p,2);baslat({ad:DGS.byId[p].name,mod:'test',Q:[...d9Yeni(p,R.length?4:5),...R],d9:p})};
d9Ornek=(f=>p=>{const r=f(p),y=osYil(p),V=(osV[p]||[]).slice(0,4).map(osVid).filter(v=>v.id),e=$('.pen .kucuk-y');if(y&&e)e.insertAdjacentHTML('afterend',`<div class="osb"><b>Çıkmış soru</b><p>${y}</p>${V.length?`<div class="sira">${V.map(v=>btn(`${v.b}: video`,`ckVid:${v.k}`,'kucb','oynat')).join('')}</div>`:''}</div>`);return r})(d9Ornek);
/* çıkmış sorular sayfasında sorunun kendisi */
const osCk=()=>{if(CK.b!=='S')return'';const x=osD[`${CK.y}-${CK.n}`];if(!x)return`<p class="bosy">${CK.y>=2022?'ÖSYM bu yıl sayısaldan yalnız birkaç soruyu açtı; bu soru açılanlar arasında değil.'+(ckV(ckA()).length?' Sorunun kendisini aşağıdaki videoda görebilirsin.':''):'Bu soru artık sınavda sorulmayan bir konudan.'}</p>`;return`${osYer(x)}<div class="sira ce">${btn('Bu soruyu çöz',`osCoz:${x.key}`,'ana')}${x.k.includes('_')?btn('Kalıbın çözümlü örneği',`osOr:${x.k}`,'ikin','ampul'):''}</div>`};
const osDur=()=>API.web?'Soruların kendisi bilgisayarda ve basılı kâğıtta görünür.':osTam()?`${osYL.length} yılın kitapçığı bu bilgisayarda hazır.`:`${osInen()} / ${osYL.length} yılın kitapçığı indi. ${btn('Kalanını indir','osInd','kucb','indir')}`;
/* çıkmış sorulardan önce hazırlanmış, çözülmeye başlanmamış günlük sayısal kâğıdı isteyince yenilenir */
const osEski=t=>(t.pr||'')===d9Pr()&&t.d9b!=='soz'&&t.d9b&&t.d9!=null&&!d9G[t.d9].o&&(!t.os||t.Q.some(q=>q.os&&osD[q.os].y<OSE))&&!t.ok&&!t.sr&&!t.sure&&osInen()>0;
ACT.d9Yen=k=>{const t=kgG(k);if(!t||!osEski(t))return;delete S.kv['kagit_'+k];API.sil('kagit_'+k);d9KgtUret(t.d9b,t.d9);d9KgtPen(d9Bug().i===t.d9?'':t.d9);tost('Yeni kâğıt hazır. Eskisini bastıysan artık kullanma.')};
