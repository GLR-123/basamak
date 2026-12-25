/* Son düzlük: sınava yaklaşırken çözülen hazır setler. Setler q_kamp.js içindeki D.KAMP'ta.
   Setin durumu ayrıca saklanmaz: S.cz kayıtlarındaki soru kimliklerinden çıkar, böylece cihazlar arasında kendiliğinden eşitlenir. */
const KMP={a:null};const kmpSet=id=>DGS.KAMP.find(s=>s.id===id);
const kmpQ=s=>s.q||(s.q=s.s.map(u=>{const[p,t]=u.split(':');return DGS.make(p,+t)}));
const kmpSn=s=>Math.round(kmpQ(s).reduce((a,q)=>a+(q.t||80),0)*DGS.KASAMA.find(a=>a[0]===s.a)[2]/60)*60;
/* Her setin çözümleri: aynı soru ikinci kez gelince yeni çözüm başlar. Yanlış tekrarı sayılmaz. */
function kmpDurum(){if(kmpDurum.n===S.cz.length&&kmpDurum.l===S.cz)return kmpDurum.d;const kim={},d={};for(const s of DGS.KAMP){d[s.id]=[];for(const u of s.s)kim[u]=s.id}
for(const x of S.cz){const k=kim[x.uid];if(!k||x.mode==='tekrar'||x.mode==='cerez')continue;const L=d[k];let c=L[L.length-1];if(!c||c.has(x.uid))L.push(c=new Map);c.set(x.uid,x)}
for(const s of DGS.KAMP){const L=d[s.id].map(c=>({tam:c.size===s.s.length,...ozet([...c.values()])})),T=L.filter(c=>c.tam);d[s.id]={L,T,son:T[T.length-1]||null,ilk:T[0]||null,yarim:L.length&&!L[L.length-1].tam?L[L.length-1]:null}}
Object.assign(kmpDurum,{n:S.cz.length,l:S.cz,d});return d}
/* Kalan güne göre aşama: 45–31, 30–21, 20–11, 10–8 ve son 7 gün. Daha erkense ya da sınav geçtiyse null. */
const kmpKal=()=>fark(gunS(),A().sinav);const kmpAsama=k=>k>45||k<0?null:k>30?45:k>20?30:k>10?20:k>7?10:7;
function kmpOner(){const d=kmpDurum(),a=kmpAsama(kmpKal()),sira=['kar','par','pro','sm','sz'],Y=a?[a]:DGS.KASAMA.map(x=>x[0]),bos=L=>L.find(s=>!d[s.id].T.length);
for(const g of Y){const L=DGS.KAMP.filter(s=>s.a===g),y=L.find(s=>d[s.id].yarim&&!d[s.id].T.length);if(y)return{s:y,n:'Bu seti yarım bırakmıştın, önce onu bitir.'};
/* aşamada önce karışık set, sonra ona göre en zayıf tür */
const ilk=bos(sira.map(t=>L.find(s=>s.tur===t)));if(ilk){const kar=d[g+'kar'].T.length;if(!kar)return{s:ilk,n:'Karışık setle başla; hangi türün eksik kaldığını gösterir.'};const M=ustalik(),grup={par:['pr','pt','cs','ab'],sz:['sz'],pro:['sk','ys','hr','ih','yz','kz','kr','gt'],sm:['sm']},puan=t=>{const V=grup[t].map(x=>M[x].p).filter(x=>x!=null);return V.length?sum0(V)/V.length:35};const z=L.filter(s=>s.tur!=='kar'&&!d[s.id].T.length).sort((x,y)=>puan(x.tur)-puan(y.tur))[0];return{s:z,n:'Bu aşamada kalan setler içinde başarının en düşük olduğu tür.'}}}
const T=DGS.KAMP.filter(s=>(!a||s.a===a)).sort((x,y)=>d[x.id].son.net/x.s.length-d[y.id].son.net/y.s.length)[0];return{s:T,n:'Bütün setler bitti. Netinin en düşük olduğu seti yeniden çöz.',tek:1}}
const sum0=L=>L.reduce((a,b)=>a+b,0);
const KMPR={par:'tr',sz:'tr',pro:'prob',sm:'prob',kar:'kar'};
const kmpAd=s=>`${DGS.KASAMA.find(a=>a[0]===s.a)[1]}: ${s.ad.toLocaleLowerCase('tr')}`;
const kmpAk=s=>S.kv.aktif?.kamp===s.id?S.kv.aktif:null;
function kmpKart(s,d,on){const x=d[s.id],n=s.s.length,b=x.son,ak=kmpAk(s);return`<article class="kms ${on?'on':''}"><div class="kmu"><h3>${s.ad}</h3>${b?`<span class="kmd ok">${ic('tik')}Çözüldü</span>`:ak||x.yarim?'<span class="kmd yr">Yarım</span>':''}</div><p>${n} soru, ${kmpSn(s)/60} dakika</p>
${b?`<div class="kmn"><b>${sayi(b.net)}</b><span>net<br>${b.d} doğru, ${b.y} yanlış${b.b?`, ${b.b} boş`:''}</span></div>${pp(Math.max(0,Math.round(100*b.net/n)))}${x.T.length>1?`<p class="kmk">İlk çözümünde ${sayi(x.ilk.net)} netti. ${x.T.length} kez çözdün.</p>`:''}`:x.yarim&&!ak?`<p class="kmk">Son denemende ${x.yarim.n} soruyu yanıtlayıp bıraktın.</p>`:''}
<div class="sira">${ak?btn('Devam et','devam','ana','oynat'):btn(b?'Yeniden çöz':'Çöz','kmpAc:'+s.id,on&&!b?'ana':'ikin')}</div></article>`}
function pKamp(){const k=kmpKal(),a=kmpAsama(k),d=kmpDurum(),o=kmpOner(),g=KMP.a||a||o.s.a,X=DGS.KASAMA.find(x=>x[0]===g),bt=DGS.KAMP.filter(s=>d[s.id].T.length).length,bas=ekle(A().sinav,-45),L=DGS.KAMP.filter(s=>s.a===g),ak=kmpAk(o.s);
const ust=k<0?'Sınav tarihi geçmiş görünüyor. Yeni tarihi Ayarlar’dan girince setler ona göre önerilir.':a?`Sınava ${k===0?'geldin, bugün':`${k} gün kaldı`}.`:`Sınava ${k} gün var. Bu setlerin asıl zamanı ${tarih(bas)} günü başlıyor; o güne kadar konuları bitirmen daha yararlı.`;
return`<div class="syf"><header class="bas"><div><h1>Son düzlük</h1><p>${ust} ${DGS.KAMP.length} hazır setin ${bt?`${bt} tanesini çözdün`:'hiçbirini henüz çözmedin'}.</p></div></header>
<section class="kart yatay kmo"><div><h2>${a||k<0?'Sıradaki set':'Şimdiden denemek istersen'}: ${kmpAd(o.s)}</h2><p>${o.s.s.length} soru, ${kmpSn(o.s)/60} dakika. ${o.n}</p></div>${ak?btn('Devam et','devam','ana','oynat'):btn(o.tek?'Yeniden çöz':'Başla','kmpAc:'+o.s.id,'ana','sag')}</section>
<div class="kma" role="tablist" aria-label="Aşamalar">${DGS.KASAMA.map(([z,ad])=>{const Z=DGS.KAMP.filter(s=>s.a===z),n=Z.filter(s=>d[s.id].T.length).length;return`<button role="tab" aria-selected="${z===g}" class="${z===g?'on':''}" data-do="kmpA:${z}"><b>${ad}</b><span>${n}/${Z.length} set${z===a?', şimdi buradasın':''}</span><i class="kmc">${Z.map(s=>`<i class="${d[s.id].T.length?'d':''}"></i>`).join('')}</i></button>`}).join('')}</div>
<p class="kmx">${X[3]}</p><div class="kmg">${L.map(s=>kmpKart(s,d,s===o.s)).join('')}</div>
<p class="kucuk-y">Sorular, sınava yakın yayımlanan kamp ve tekrar serilerinin düzeninde bu uygulama için yazıldı. Hiçbir hocanın ya da ÖSYM’nin sorusu değildir. Yanlışların ve boşların yanlış defterine eklenir.</p></div>`}
const kmpBasla=(s,sur)=>{const Q=kmpQ(s).map(q=>({...q})),n=Q.findIndex(q=>DGS.T[q.topic].g==='tr');baslat({ad:'Son düzlük, '+kmpAd(s),mod:sur?'sinav':'test',Q,kamp:s.id,...(sur?{lim:kmpSn(s),...(s.tur==='kar'?{bol:[['Sayısal',0,n],['Sözel',n,Q.length]]}:{})}:{})})};
Object.assign(ACT,{kmpA:z=>{KMP.a=+z;const m=$('.ana-k'),y=m.scrollTop;ciz();$('.ana-k').scrollTop=y},
kmpAc:id=>{const s=kmpSet(id),ak=S.kv.aktif;pencereAc(`<h2>${kmpAd(s)}</h2><p>${s.s.length} soru. Nasıl çözmek istersin?</p><div class="kmp"><button data-do="kmpBas:${id}:1"><b>Süreli çöz</b><span>${kmpSn(s)/60} dakika. Yanıtlar ve netin en sonda.</span></button><button data-do="kmpBas:${id}:0"><b>Çözümlü ilerle</b><span>Süre yok. Her sorudan sonra çözümü gör.</span></button></div>${ak?`<p class="kucuk-y">Yarım kalan “${esc(ak.ad)}” çalışman silinir.</p>`:''}<div class="sira son">${btn('Vazgeç','kapat','ikin')}</div>`,'kucuk')},
kmpBas:(id,s)=>{kapat();const x=kmpSet(id);KMP.a=x.a;kmpBasla(x,s==='1')}});
/* Süreli set bittiğinde karşılaştırma başka testle değil, aynı setin önceki çözümüyle yapılır; sonuçtan sete dönülür. */
pSonuc=(f=>function(){if(!O?.kamp)return f();if(O.e){const E=S.dn.filter(x=>x!==O.e&&x.ad===O.ad&&!x.kagit);O.on=E[E.length-1]||null}return f().replace(btn('Ana ekran','git:ev','ikin'),btn('Son düzlük','git:kamp','ikin')).replace('Önceki denemene göre','Bu setin önceki çözümüne göre').replace('Sınav sonucu','Set sonucu').replace('Test bitti','Set bitti')})(pSonuc);
