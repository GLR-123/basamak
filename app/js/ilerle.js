/* İlerleme tablosu, haftanın sınavı ve açık yorum. Ayrıca saklanan bir şey yok: hepsi S.cz ve S.dn kayıtlarından çıkar.
   Net tahmini: DGS’nin 50 sayısal sırasının her biri için son 10 yanıt, (doğru − yanlış/4) / (yanıt + 2). Az soruyla yüksek net yazılmasın diye 2 eklenir.
   Hiç görülmemiş sırada net sıfırdır; yalnız o konu ayrıca en az 5 soruyla çalışıldıysa konu ortalamasının yarısı sayılır. */
const ILG={mat:'Matematik',prob:'Problem ve mantık',geo:'Geometri',tr:'Sözel'};
const ilOr=(L,on)=>{const S1=L.slice(-20),o=ozet(S1);return Math.max(0,(o.d-o.y/4)/(o.n+on))};
function ilHes(son=gunS()){const k=son+S.cz.length;if(ilHes.L!==S.cz){ilHes.L=S.cz;ilHes.m={}}if(ilHes.m[k])return ilHes.m[k];const T={},N={},U={};
for(const x of S.cz){if(x.mode==='cerez'||x.gun>son||!DGS.T[x.topic])continue;(T[x.topic]=T[x.topic]||[]).push(x);const n=DGS.SRN(x.pid);n?(N[n]=N[n]||[]).push(x):(U[x.topic]=U[x.topic]||[]).push(x)}
const K={};for(const t in DGS.T){const o=ozet(T[t]||[]),s=DGS.T[t].g==='tr';K[t]={t,g:DGS.T[t].g,n:o.n,d:o.d,s:s?DGS.T[t].w:0,net:s?DGS.T[t].w*ilOr(T[t]||[],8):0}}
let gor=0;for(let n=1;n<=50;n++){const t=DGS.byId[DGS.SRI(n,0)].topic,L=N[n];K[t].s++;if(L)gor++;K[t].net+=L?ilOr(L.slice(-10),2):U[t]?.length>=5?ilOr(U[t],4)/2:0}
const f=g=>Object.values(K).filter(x=>g(x.g)).reduce((a,x)=>a+x.net,0);return ilHes.m[k]={K,gor,say:f(g=>g!=='tr'),soz:f(g=>g==='tr')}}
/* bu hafta ve önceki haftanın sonu */
const ilHf=()=>{const h=pzt(gunS());return{h,L:S.cz.filter(x=>x.gun>=h&&x.mode!=='cerez'),once:ilHes(ekle(h,-1)),simdi:ilHes()}};
/* sıradaki eşik: 2026 Mimarlık tabanına yeten sayısal net */
function ilEsik(v){const n={say:v.say,soz:v.soz},E=[[247.09,20,'en düşük tabanlı ücretli vakıf'],[268.23,28,'en düşük tabanlı devlet'],[277.8,32,'devlet üniversitelerinin ortası']].map(([t,y,ad])=>({g:obp()==null?y:Math.ceil(v.say+ekNet(t,n)),ad})).filter(x=>x.g<hdNetH()),m=hdOkul();E.push({g:hdNetH(),ad:m?`hedefin ${m[0]}, en zor yıla göre`:'devletlerin çoğu'});return E.sort((a,b)=>a.g-b.g).find(x=>x.g>v.say)||null}
/* son gerçek ölçüm: en az 50 sayısal soruluk deneme */
const ilDen=()=>[...S.dn].reverse().find(d=>d.tam||(d.sn||0)>=50);
const ilS=x=>p1(Math.round(x*10)/10);
function ilYorum(){const{L,once,simdi:v}=ilHf(),o=ozet(L),f=v.say+v.soz-once.say-once.soz,R=[];
const art=Object.values(v.K).map(x=>({...x,a:x.net-once.K[x.t].net})).sort((a,b)=>b.a-a.a)[0],e=ilEsik(v),d=ilDen(),hk=Math.max(1,Math.floor(fark(gunS(),A().sinav)/7));
if(!o.n)R.push(['','Bu hafta henüz soru çözmedin. Bugünün ilk işiyle başla.']);
else R.push(['iyi',f>=.3?`Bu hafta ${o.n} soru çözdün, tahmini netin <b>+${ilS(f)}</b> arttı.${art.a>=.3?` En çok ${DGS.T[art.t].n} kazandırdı.`:''}`:`Bu hafta ${o.n} soru çözdün, ${o.d} doğru.${f<=-.3?` Tahmini netin ${ilS(-f)} düştü; son yanlışların bunu gösteriyor.`:' Tahmini netin yerinde duruyor.'}`]);
const z=Object.values(v.K).filter(x=>x.n>=8&&x.d/x.n<.6&&x.g!=='tr').sort((a,b)=>(b.s-b.net)-(a.s-a.net))[0],ge=Object.values(v.K).filter(x=>x.g==='geo').reduce((a,x)=>a+x.n,0);
if(d&&v.say-d.say>=4)R.push(['aci',`Tahmin ${ilS(v.say)} diyor ama son denemede ${ilS(d.say)} sayısal net yaptın. Denemeye güven: bildiğini süre altında da çözmen gerekiyor.`]);
if(z)R.push(['aci',`${DGS.T[z.t].n}: ${z.n} soruda ${z.d} doğru. Sınavda buradan yaklaşık ${z.s} soru geliyor, şimdilik ${ilS(z.net)} net alıyorsun.`]);
else if(ge<20&&v.gor>=8)R.push(['aci',`Geometri sınavda 7 soru, sen bugüne kadar ${ge} geometri sorusu çözdün. Ekstrada bekleyenlerden haftada iki tanesini yap.`]);
if(e){const h=(e.g-v.say)/hk;R.push(['',`Sıradaki eşik <b>${e.g} sayısal net</b> (${e.ad}). Sınava ${hk} hafta var, haftada ${h<.1?'0,1’den az':`yaklaşık ${ilS(h)}`} net eklemen yeter.`])}
return R}
/* haftanın sınavı: hafta içinde çözülen her soru tipinin sayıları değişmiş karşılığı, en çok 25 soru */
function hsTip(){const h=pzt(gunS()),al=(a,b)=>{const K={};for(const x of S.cz)if(x.gun>=a&&x.gun<=b&&x.mode!=='cerez'&&DGS.byId[x.pid]&&DGS.T[x.topic].g!=='tr'){const k=K[x.pid]=K[x.pid]||{p:x.pid,n:0,y:0};k.n++;k.y+=x.ok!==1}return Object.values(K)};
const bu=al(h,gunS()),L=bu.length>=5?bu:al(ekle(h,-7),ekle(h,-1));return{bu:L===bu,h:L===bu?h:ekle(h,-7),L:L.sort((a,b)=>b.y-a.y||b.n-a.n).slice(0,25)}}
const HSAD='Haftanın sınavı',hsSon=()=>[...S.dn].reverse().find(d=>d.ad?.startsWith(HSAD)),hsLst=d=>S.dn.filter(d=>d.ad?.startsWith(HSAD));
const hsSoru=()=>{const Q=hsTip().L.map(k=>({...(DGS.SRN(k.p)?srBenzer(k.p,1)[0]:DGS.make(k.p,sd())),ek:1}));const no=q=>DGS.SRN(q.pid)||99;return Q.sort((a,b)=>no(a)-no(b))};
function hsYorum(d){const p=d.net/d.n;return p>=.75?`Bu haftayı gerçekten öğrenmişsin. Bu ${d.n} soru tipini sınavda da yaparsın.`:p>=.5?`İyi gidiyor ama tam oturmadı. ${d.y+d.b} soruda takıldın; onlar yarın tekrarda başka sayılarla gelecek.`:`Dost acı söyler: bu haftanın soruları henüz oturmamış. Yeni konuya koşma, önce yanlışlarının “Neden böyle?” kısmını oku.`}
function hsKart(){const t=hsTip(),s=hsSon(),bk=kgHepsi().find(k=>k.hs&&!k.ok);return`<section class="kart"><h2>${HSAD}</h2>${t.L.length>=5?`<p>${t.bu?'Bu hafta':'Geçen hafta'} çalıştığın ${t.L.length} soru tipinden birer soru, sayıları değişmiş. Öğrendin mi, yoksa o an mı yaptın, burada belli olur. En iyisi haftanın sonunda çözmek.</p><div class="sira">${btn(bk?'Kâğıdı yeniden yazdır':'Yazdır','hsYaz','ana','yaz')}${btn('Ekranda çöz','hsBas','ikin')}</div>`:'<p class="bosy">Bir haftada en az 5 farklı sayısal soru tipi çözünce burada hazır olur.</p>'}
${s?`<ul class="gl hsl">${hsLst().slice(-6).reverse().map(d=>`<li><div><b>${tarih(d.gun)}: ${d.n} soruda ${sayi(d.net)} net</b><span>${d.d} doğru, ${d.y} yanlış, ${d.b} boş</span></div>${btn('Raporu aç',`git:rapor:${d.ts}`,'kucb')}</li>`).join('')}</ul><p>${hsYorum(s)}</p>`:''}</section>`}
/* tablo */
function ilKart(){const{L,simdi:v}=ilHf(),W={};L.forEach(x=>W[x.topic]=(W[x.topic]||0)+1);const ot=d9On()?new Set(Object.entries(d9Kayit().K).filter(([p,k])=>DGS.SRN(p)&&k.ok&&!k.zor).map(([p])=>DGS.SRN(p))).size:0,d=ilDen(),e=ilEsik(v),pu=obp()!=null&&v.say?puanHes(v.say,v.soz):null;
const H=[];for(let i=11;i>=0;i--){const g=ekle(pzt(gunS()),6-7*i);if(g<gcBas())continue;H.push({l:tarih(ekle(g,-6)).replace(/(\d+ \S{3}).*/,'$1'),v:Math.round(ilHes(g>gunS()?gunS():g).say*10)/10})}
return`<section class="kart" id="iltab"><h2>İlerleme tablon</h2>${v.say+v.soz?`<div class="g9o"><div><b>${ilS(v.say)} net</b><span>sayısal, 50 soruda</span></div><div><b>${ilS(v.soz)} net</b><span>sözel, 50 soruda</span></div><div><b>${v.gor} / 50</b><span>sayısal soru tipini gördün${ot?`, ${ot} tanesi oturdu`:''}</span></div></div>
<p>Çalıştıkların DGS’de yaklaşık bu neti getirir${pu?`, puanı ${ilS(pu.az)}–${ilS(pu.cok)} arası`:''}. Burada henüz çözmediğin tipler bilsen bile sayılmaz.${d?` Son denemende ${ilS(d.say)} sayısal net yapmıştın.`:''}</p>${e?`<div class="ilb"><span>Sıradaki eşik ${e.g} net</span>${pp(Math.round(100*v.say/e.g))}</div>`:''}
<div class="ily">${ilYorum().map(([k,t])=>`<p class="${k}">${k==='aci'?'<b>Dost acı söyler.</b> ':''}${t}</p>`).join('')}</div>
${H.length>1?`<h3>Haftalara göre sayısal net</h3>${gCizgi(H,{birim:'net'})}`:''}
<h3>Konu konu</h3>${Object.entries(ILG).map(([g,ad])=>{const X=Object.values(v.K).filter(x=>x.g===g),s=X.reduce((a,x)=>a+x.s,0),n=X.reduce((a,x)=>a+x.net,0);return`<details class="ilg"><summary><b>${ad}</b><span>${ilS(n)} / ${s} net</span>${pp(Math.round(100*n/s))}</summary><table class="tb"><thead><tr><th>Konu</th><th>Çözdüğün</th><th>Doğru</th><th>Net / soru</th></tr></thead><tbody>${X.filter(x=>x.s||x.n).sort((a,b)=>b.s-a.s).map(x=>`<tr><td><button class="lnk" data-do="konu:${x.t}">${DGS.T[x.t].n}</button></td><td>${x.n||'–'}${W[x.t]?`<small>bu hafta ${W[x.t]}</small>`:''}</td><td>${x.n?`%${Math.round(100*x.d/x.n)}`:'–'}</td><td>${x.s?`<b>${ilS(x.net)}</b> / ${x.s}`:'–'}</td></tr>`).join('')}</tbody></table></details>`}).join('')}
<p class="kucuk-y">Tahmindir. Son yanıtlarına bakar, az soruyla yüksek net yazmaz. Hiç çözmediğin soru tipi ve konu sıfır sayılır; bu yüzden yeni konu gördükçe netin yükselir.</p>`:'<p class="bosy">İlk sorularını çözünce konu konu netin burada görünür.</p>'}</section>`}
pKarne=(f=>Object.assign(()=>f().replace('<section class="kart" id="gcrap">',m=>ilKart()+hsKart()+m),{sonra:f.sonra}))(pKarne);
/* ana ekranda tek satır */
const ilSat=()=>{const{once,simdi:v}=ilHf();if(!v.say)return'';const f=v.say-once.say;return`<button class="ils" data-do="git:karne"><span>Çalıştıkların şu an yaklaşık</span><b>${ilS(v.say)} / ${hdNetH()} sayısal net</b><span>${f>=.1?`bu hafta +${ilS(f)}`:`${v.gor} / 50 soru tipini gördün`}</span>${ic('sag')}</button>`};
d9Bugun=(f=>plan=>{const h=f(plan),i=h.lastIndexOf('<div class="sira hizli">');return plan||i<0||D9.gz!=null&&D9.gz!==d9Bug().i?h:h.slice(0,i)+ilSat()+h.slice(i)})(d9Bugun);
pSonuc=(f=>()=>{const h=f(),e=O?.e;return e&&O.oz&&e.ad?.startsWith(HSAD)?h.replace('<section class="kart sonk">',()=>`<section class="kart yatay"><div><h2>${e.n} soruda ${sayi(e.net)} net</h2><p>${hsYorum(e)}</p></div>${btn('İlerleme tablom','git:karne','ikin')}</section><section class="kart sonk">`):h})(pSonuc);
Object.assign(ACT,{hsBas:()=>{const Q=hsSoru();if(Q.length<5)return tost('Haftanın sınavı için en az 5 soru tipi çözmüş olman gerekiyor.');baslat({ad:HSAD,mod:'sinav',Q,lim:Q.length*102})},
hsYaz:()=>{let t=kgHepsi().find(k=>k.hs&&!k.ok);const h=hsTip();if(!t||t.hs!==h.h&&!t.sr){const Q=hsSoru();if(Q.length<5)return tost('Haftanın sınavı için en az 5 soru tipi çözmüş olman gerekiyor.');goruldu(Q);t=ekKgt(HSAD,Q,{hs:h.h})}ekPen(t,`Süre tut: ${Math.round(t.Q.length*1.7)} dakika. Çözerken örneklere bakma; amaç aklında kalanı görmek.`);ciz()}});
kocBaglam=(f=>()=>{const v=ilHes(),s=hsSon();return f()+(v.say?`\nİLERLEME TABLOSU: bugünkü tahmin sayısal ${ilS(v.say)}, sözel ${ilS(v.soz)} net; 50 sayısal soru tipinin ${v.gor} tanesini gördü.${s?` Son haftanın sınavı: ${s.n} soruda ${sayi(s.net)} net.`:''} Geometri, günlük problem ve sözel ekstra iştir; yapılmaması günü eksik bırakmaz. Öğrenci hem moral hem açık söz istiyor: önce iyi gideni sayıyla söyle, sonra eksiği yumuşatmadan.`:'')})(kocBaglam);
