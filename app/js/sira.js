/* Soru sırası: ÖSYM her yıl aynı sırada aynı tipi sorar. Her sırada önce sınavın gerçek sorusu, ardından sayıları değişmiş hâlleri çözülür.
   Gerçek sorular uygulamada taşınmaz: kullanıcının kendi PDF’lerinden (q_kendi.js) ya da ÖSYM’nin açık kitapçığından kesilir. */
for(const y of Object.keys(DGS.OK))for(const[n,c,...B]of DGS.OK[y].s){const k=`${+y+100}-${n}`;osD[k]={key:k,y:+y+100,n,k:DGS.SRI(n,y<2025?1:0),c,b:B.at(-1),no:null,g:B.slice(0,-1)}}
const srYl=p=>DGS.SRI(DGS.SRN(p),0)===p?[2026,2025]:[2024,2023],SRY=[2026,2025,2024,2023];
const srGercek=(p,y)=>{const n=DGS.SRN(p),k=osVar.has(y+100)&&osD[`${y+100}-${n}`]?`${y+100}-${n}`:osVar.has(y)&&osD[`${y}-${n}`]?`${y}-${n}`:'';return k?osQ(p,osD[k]):null};
/* daha önce ekranda ya da kâğıtta sorulmuş mu: iki kaynaktan hangisiyle sorulduğu önemli değil */
const srGor=()=>{const G=new Set,e=u=>{const s=+u.split(':')[1];if(s>=OSB){const x=s-OSB,y=Math.floor(x/100);G.add(`${y>2100?y-100:y}-${x%100}`)}};for(const x of S.cz)if(x.uid&&x.uid.includes(':9000'))e(x.uid);for(const t of kgHepsi())for(const q of t.Q)if(q.os)e(q.uid);return G};
/* sayıları değişmiş hâller; tohumun teki ya da çifti yılı seçer */
function srBenzer(p,n,y){const G=new Set(S.kv.gor),B=new Set,Q=[],E=[];for(let k=0;k<150&&Q.length<n;k++){let s=sd();if(y)s=s-s%2+y%2;const q=DGS.make(p,s),h=anh(q);if(B.has(h))continue;B.add(h);(G.has(h)?E:Q).push(q)}return[...Q,...E].slice(0,n)}
/* bir turluk beş soru: gerçek + sayıları değişmişi, yeni yıldan eskiye */
function srSet(p){const G=srGor(),n=DGS.SRN(p),[a,b]=srYl(p),g=y=>G.has(`${y}-${n}`)?null:srGercek(p,y),A1=g(a),B1=g(b),x=srBenzer(p,A1?2:3,a),y=srBenzer(p,B1?1:2,b);return[A1,x[0],B1,y[0],x[1],x[2],y[1]].filter(Boolean).slice(0,5)}
/* 50 soruluk test: y verilirse o sınavın, verilmezse her sırada başka bir yılın sorusu, sayıları değişmiş olarak */
const srTest=y=>{const T=y?0:kar(Array.from({length:50},(_,i)=>SRY[i%4]));return Array.from({length:50},(_,i)=>{const z=y||T[i];return srBenzer(DGS.SRI(i+1,z<2025?1:0),1,z)[0]})};
const srTam=y=>Array.from({length:50},(_,i)=>srGercek(DGS.SRI(i+1,y<2025?1:0),y)).filter(Boolean);
/* tam denemelerin sayısalı da soru sırasıyla gelir */
denemeKur=(f=>k=>{const d=f(k);return k||!d9On()||!d9Sr()?d:{...d,say:srTest()}})(denemeKur);
function srGec(oto){const d=A().d90||{bas:gunS()},yeni=d.sr?0:1;ayar({d90:{bas:d.es||gunS(),on:1,sr:yeni,es:d.bas},d9ert:A().d9es?.e||[],d9izin:A().d9es?.i||[],d9es:{e:A().d9ert||[],i:A().d9izin||[]}});if(!oto){ciz();$('.ana-k').scrollTop=0;tost(yeni?'Soru sırası programı açıldı.':'90 günlük kalıp programı açıldı.')}}
/* ---- kendi PDF’leri ---- */
const srEksik=()=>API.web?[]:SRY.filter(y=>!osVar.has(y+100));
const srBul=async sec=>{if(API.web||!API.osymKendi)return null;const r=await API.osymKendi(sec).catch(()=>null);for(const y of await API.osymVar())osVar.add(y);return r};
setTimeout(async()=>{if(!srEksik().length)return;const r=await srBul(0);if(r?.n){tost(`${r.n} yılın gerçek DGS soruları bu bilgisayarda bulundu ve programına eklendi.`);if(SF==='sira')ciz()}},2500);
/* ---- sayfa ---- */
const SRG={y:0};
function pSira(){const E=srEksik(),d=A().d90?d9Kayit():{K:{}},T={};for(const x of S.cz){const n=DGS.SRN(x.pid);if(!n)continue;const z=T[n]=T[n]||{n:0,L:[]};z.n++;z.L.push(x.ok===1?1:0);if(z.L.length>5)z.L.shift()}
const drm=n=>{const z=T[n];if(!z)return['','Çözülmedi'];const v=z.L.reduce((a,b)=>a+b,0);return z.L.length>=5&&v>=4?['t-d',`Oturdu, son 5'te ${v} doğru`]:['t-y',`Son ${z.L.length} soruda ${v} doğru`]},ot=Object.keys(T).filter(n=>drm(n)[0]==='t-d').length;
return`<div class="syf"><header class="bas"><div><h1>DGS soru sırası</h1><p>ÖSYM her yıl aynı sırada aynı soru tipini soruyor. Burada 2023–2026 sınavlarının 50 sayısal sorusunu, sayıları değişmiş olarak çözersin. ${ot} / 50 sıra oturdu.</p></div></header>
<section class="kart"><h2>Sayıları değişmiş DGS testi</h2><p>50 sayısal soru, gerçek sınavdaki sırayla, 85 dakika. Her açışında sayılar yeniden değişir.</p><div class="seg">${[0,...SRY].map(y=>`<button class="${SRG.y===y?'on':''}" data-do="srY:${y}" aria-pressed="${SRG.y===y}">${y||'Karışık'}</button>`).join('')}</div><div class="sira">${btn('Yazdır, optik formuyla','srKgt','ana','yaz')}${btn('Ekranda çöz','srEkr','ikin','oynat')}</div>${SRG.y&&!E.includes(SRG.y)&&!API.web?`<p class="kucuk-y">Gerçek ${SRG.y} sınavı da bu bilgisayarda hazır, ${srTam(SRG.y).length} soru. ${btn('Gerçeğini yazdır','srKgt:g','kucb','yaz')}</p>`:''}</section>
${API.web?'<p class="kucuk-y">Gerçek sınav soruları bilgisayarda ve bastığın kâğıtta çıkar; telefonda sayıları değişmiş hâlleri çözersin.</p>':E.length?`<section class="kart yatay"><div><h2>Gerçek sorular: ${E.join(', ')} eksik</h2><p>Elindeki 2023–2026 DGS soru PDF’lerini uygulama İndirilenler, Masaüstü ve Belgeler klasörlerinde arar. Başka yerdeyse dosyaları sen göster. PDF’ler bilgisayarından çıkmaz.</p></div>${btn('PDF’leri göster','srPdf','ikin','indir')}</section>`:'<p class="kucuk-y">2023, 2024, 2025 ve 2026’nın gerçek soruları bu bilgisayarda hazır. Her sırada önce gerçek soru gelir.</p>'}
<section class="kart"><h2>Sıra sıra çalış</h2><ul class="gl">${Array.from({length:50},(_,i)=>i+1).map(n=>{const[a,,b]=DGS.SRA[n],[s,y]=drm(n);return`<li><div><b>${n}. ${esc(a)}</b><span>${a===b?'':`2023 ve 2024’te: ${esc(b[0].toLocaleLowerCase('tr')+b.slice(1))}. `}<i class="${s}" style="font-style:normal">${y}</i></span></div>${btn('Çöz',`d9K:${DGS.SRI(n,0)}`,'kucb')}${a===b?'':btn('2023–24',`d9K:${DGS.SRI(n,1)}`,'kucb sade')}</li>`}).join('')}</ul></section></div>`}
const srAdi=g=>g?`${SRG.y} DGS sayısal`:SRG.y?`${SRG.y} DGS, sayıları değişmiş`:'DGS testi, sayıları değişmiş';
Object.assign(ACT,{srGec:()=>srGec(),srY:y=>{SRG.y=+y;const t=$('.ana-k').scrollTop;ciz();$('.ana-k').scrollTop=t},
srEkr:()=>{const Q=srTest(SRG.y);baslat({ad:srAdi(),mod:'sinav',Q,lim:85*60,bol:[['Sayısal',0,50]]})},
srKgt:g=>{const Q=g==='g'?srTam(SRG.y):srTest(SRG.y),kod=kodUret(),ad=srAdi(g==='g');goruldu(Q.filter(q=>!q.os));put('kagit_'+kod,{kod,ad,Q,ts:Date.now(),g:gunS(),grup:{0:{ad:'Sayısal, 85 dakika'}},bol:[['Sayısal',0,Q.length]],ay:{alan:true,optik:true,cev:false,coz:false,duzen:'cift'}});
pencereAc(`<div class="vbas"><h2>${ad}</h2><button class="ib" data-do="kapat" aria-label="Kapat">${ic('car')}</button></div><p>${Q.length} soru hazır, kod ${kgKisa(kod)}. Yanıtlarını son sayfadaki optik forma işaretle; bitince Deneme altındaki “Optik okut” sayfasından telefonla okut ya da elle gir.</p><div class="sira">${btn('Yazdır',`d9Y:y:${kod}`,'ana','yaz')}${btn('PDF kaydet',`d9Y:p:${kod}`,'ikin','indir')}</div>`,'orta')},
srPdf:async()=>{let r=await srBul(0);if(srEksik().length&&!r?.n)r=await srBul(1);if(!r||r.iptal)return;tost(r.n?`${r.n} dosya tanındı.${srEksik().length?` Eksik: ${srEksik().join(', ')}.`:' Dört yılın gerçek soruları hazır.'}`:'Seçtiğin dosya, tanıdığım DGS soru PDF’lerinden biri değil.',r.n?'':'hat');ciz()}});
