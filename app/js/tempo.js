/* 35 net temposu: her gün süreli hız turu, hedefe giden takvim ve program bitince sınava kadar süren günlük düzen.
   Ayrıca saklanan tek şey turun başladığı program günü (ayar d90.hz); bitenler S.dn kayıtlarından sırayla günlere yazılır (d9Kayit). */
const HZAD='Hız turu',hzL=()=>S.dn.filter(d=>d.ad===HZAD&&d.gun>=(A().d90?.bas||''));
/* 10 soru 20 dakikayla başlar; 7 doğruya ulaşılan her turda bir dakika kısalır, en az 15 dakika */
const hzDk=()=>Math.max(15,20-hzL().filter(d=>d.d>=7).length);
/* görülen soru tiplerinden: önce yanlışı çok ve uzun süredir çözülmeyenler */
function hzSoru(n=10){const K=Object.entries(d9Kayit().K).filter(([p,k])=>DGS.SRN(p)&&k.n>=3).map(([p,k])=>({p,w:(1-k.L.reduce((a,b)=>a+b,0)/k.L.length)*2+Math.min(14,fark(k.son,gunS()))/7+Math.random()})).sort((a,b)=>b.w-a.w);if(K.length<2)return[];const Q=[],B=new Set;for(let t=0;Q.length<n&&t<6;t++)for(const{p}of K){if(Q.length>=n)break;const q=srBenzer(p,1)[0],h=anh(q);if(!B.has(h)){B.add(h);Q.push({...q,ek:1})}}return kar(Q)}
/* tur, sürümün geldiği günün ertesinden başlar: bitmiş güne sonradan iş eklenmez */
function hzBas(){const d=A().d90;if(!d?.on||!d.sr||d.hz!=null||!S.cz.length)return;const b=d9Bug();if(b.son)return;ayar({d90:{...d,hz:b.i+1}})}
/* kâğıt: yazdırılmış ama çözülmemiş aynı tür kâğıt varsa o açılır */
function hzKgt(ad,uret,m){let t=kgHepsi().find(k=>k.hz&&k.ad===ad&&!k.ok);if(!t){const Q=uret();if(!Q.length)return tost('Önce birkaç soru tipi çöz; tur onlardan kurulur.');goruldu(Q);t=ekKgt(ad,Q,{hz:1})}ekPen(t,m);ciz()}
const hzYz='Süre tut: “Başladım”a basıp başla, bitince “Bitirdim”e bas. Takıldığın soruda iki dakikadan fazla kalma, geç.';
const hzYorum=e=>`${e.d>=7?`${e.d} doğru. ${hzDk()<20?`Sıradaki tur ${hzDk()} dakika.`:''} Hedef 15 dakikada 7 doğru.`:`${e.d} doğru. Süre aynı kalıyor: önce 10 soruda 7 doğruya ulaş, sonra hızlan.`}`;
/* ---- hedefe giden takvim: ölçü yalnız gerçek denemedir ---- */
function hzTakvim(){const H=hdNetH(),E=ekle(A().sinav,-14),s0=d9Tempo().son,s=s0<ekle(E,-30)?s0:ekle(E,-30),n=fark(s,E),m=hdOkul(),P=[[s,.5,'50 soru tipinin hepsini en az bir kez çözmüş ol'],[ekle(s,Math.round(n/3)),.68,'Oturmayanları bitir, her pazar deneme çöz'],[ekle(s,Math.round(2*n/3)),.85,'Haftada iki deneme, hepsi süreli'],[E,1,'Denemede bu neti iki kez üst üste gör']].map(([g,k,t],i,L)=>({g,h:Math.round(H*k),t,i})),d=ilDen(),g=gunS(),en=x=>S.dn.filter(z=>(z.tam||(z.sn||0)>=50)&&z.gun<=x).reduce((a,z)=>Math.max(a,z.say),-1),si=P.findIndex(x=>x.g>=g);
return`<section class="kart" id="hztk"><h2>${H} nete giden yol</h2><p>${m?`Hedefin <b>${m[0]}</b>, ${MTR[m[2]]}. Son yıllarda girmek için ${hdAra(m)} sayısal net gerekti; en zor yıla göre çalışıyorsun.`:'Hedef okulunu seçersen net o okula göre ayarlanır.'} ${d?`Son denemen <b>${ilS(d.say)} sayısal net</b>.`:'Henüz gerçek deneme çözmedin; ilk pazar denemesi başlangıç noktanı gösterir.'}</p><ol class="hzk">${P.map((x,i)=>{const e=en(x.g),ok=e>=x.h,gec=x.g<g&&!ok;return`<li class="${ok?'ok':gec?'gec':i===si?'su':''}"><b>${tarih(x.g)}</b><strong>${x.h} net</strong><span>${x.t}${gec?`. <b>Tutmadı${e>=0?`, en iyin ${ilS(e)}`:''}.</b>`:ok?`. <b>Oldu: ${ilS(e)} net.</b>`:''}</span></li>`}).join('')}</ol>${m?'':btn('Hedef okulunu seç','git:hedef','ikin')}</section>`}
/* ---- program bitince: sınava kadar her gün ---- */
const YSAD='Yarım sınav',hzYar=()=>{const p=fark(A().d90.bas,gunS())%2;return Array.from({length:25},(_,i)=>({...srBenzer(DGS.SRI(2*i+1+p,0),1)[0],ek:1}))};
const hzZor=()=>Object.entries(d9Kayit().K).filter(([p,k])=>DGS.SRN(p)&&k.zor).sort((a,b)=>a[1].son<b[1].son?-1:1).slice(0,3).map(x=>x[0]);
function hzGun(){const g=gunS(),D=S.dn.filter(d=>d.gun===g),pz=gunD(g).getDay()===0,L=[],n=Math.min(20,bekleyen().length),z=hzZor();
if(n)L.push({ad:`Yanlış tekrarı: ${n} soru`,s:'Sayıları değişmiş',b:'d9B:r',y:'d9Yn'});
if(pz)L.push({ad:'Tam deneme: 100 soru',s:'135 dakika, gerçek sınav düzeni',b:'dnmBasla:tam',ok:D.some(d=>d.tam)});
else L.push({ad:'Yarım sınav: 25 sayısal soru',s:'50 dakika; bir gün tek, bir gün çift sıralar',b:'hzYr',y:'hzYrY',ok:D.some(d=>d.ad===YSAD)},{ad:HZAD+': 10 soru',s:`${hzDk()} dakika`,b:'d9B:h',y:'hzYaz',ok:D.some(d=>d.ad===HZAD)});
if(z.length)L.push({ad:`Oturmayanlar: ${z.length*3} soru`,s:z.map(p=>esc(DGS.byId[p].name)).join(', '),b:'hzOt'});return L}
d9Bugun=(f=>plan=>{const b=d9Bug();if(!b.son||!d9Sr()||fark(gunS(),A().sinav)<0)return f(plan);const L=hzGun(),n=L.filter(x=>x.ok).length;return`<section class="kart gorev d9"><div class="kbs"><h2>Bugün bitecekler</h2><span class="d9g">Sınava ${fark(gunS(),A().sinav)} gün</span></div>${pp(Math.round(100*n/L.length))}<ul class="gl d9l">${L.map(x=>`<li class="${x.ok?'ok':''}"><span class="kut">${x.ok?ic('tik'):''}</span><div><b>${x.ad}</b><span>${x.s}</span></div>${x.ok?'':(x.y?btn('Yazdır',x.y,'kucb','yaz'):'')+btn('Başla',x.b,'kucb')}</li>`).join('')}</ul>${d9Bekle()}${plan?'':ilSat()}</section>`})(d9Bugun);
pPlan=(f=>Object.assign(()=>{const h=f();return d9On()&&d9Sr()?h.replace('<section class="kart"><h2>Hafta hafta hedef</h2>',m=>hzTakvim()+m):h},{sonra:f.sonra}))(pPlan);
pSonuc=(f=>()=>{const h=f(),e=O?.e;return e&&O.oz&&e.ad===HZAD?h.replace('<section class="kart sonk">',()=>`<section class="kart yatay"><div><h2>10 soruda ${e.d} doğru${O.gec>6e4?`, ${dkMetin(O.gec)}`:''}</h2><p>${hzYorum(e)}</p></div></section><section class="kart sonk">`):h})(pSonuc);
ACT.d9B=(f=>(id,n)=>{if(id!=='h')return f(id,n);const dk=hzDk(),Q=hzSoru();if(!Q.length)return tost('Önce birkaç soru tipi çöz; tur onlardan kurulur.');BG.on=1;baslat({ad:HZAD,mod:'sinav',Q,lim:dk*60})})(ACT.d9B);
Object.assign(ACT,{hzYaz:()=>hzKgt(HZAD,hzSoru,`${hzDk()} dakikan var. ${hzYz}`),hzYr:()=>baslat({ad:YSAD,mod:'sinav',Q:hzYar(),lim:50*60}),hzYrY:()=>hzKgt(YSAD,hzYar,`50 dakikan var. ${hzYz}`),
hzOt:()=>baslat({ad:'Oturmayanlar, yeniden',mod:'test',Q:d9ZorQ(hzZor())})});
kocBaglam=(f=>()=>{const m=hdOkul();return f()+`\nHEDEF: ${m?`${m[0]} Mimarlık (${MTR[m[2]]}), son yıllarda ${hdAra(m)} sayısal net gerekti. `:''}Sayısal hedef ${hdNetH()} net. Öğrenci sıkı çalıştırılmak istiyor: geride kaldığında rakamla söyle ve bugün yapacağı tek somut işi ver.`})(kocBaglam);
