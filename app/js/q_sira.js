/* Soru sırası: son dört sınavda 1.–50. sıralarda sorulan soru tiplerinin, sayıları her seferinde değişen hâlleri.
   Her sıranın iki kalıbı vardır: sr_NN (2026 ve 2025 tipi), st_NN (2024 ve 2023 tipi). Tohumun tek ya da çift oluşu yılı seçer.
   Metinlerin tamamı bu uygulama için yazıldı; ÖSYM’nin metni burada yoktur. Yayımlandıktan sonra var olan üreteci değiştirme. */
(function(){const D=DGS,{F,gcd,fr,sq,tx:T}=D,rad=Math.PI/180;
const SR=D.SR={2026:{},2025:{},2024:{},2023:{}};
const H=D.SH={
/* kesir işlemleri */
ad:(a,b)=>F(a.n*b.d+b.n*a.d,a.d*b.d),sb:(a,b)=>F(a.n*b.d-b.n*a.d,a.d*b.d),mu:(a,b)=>F(a.n*b.n,a.d*b.d),dv:(a,b)=>F(a.n*b.d,a.d*b.n),
fk:n=>{let v=1;for(let i=2;i<=n;i++)v*=i;return v},kom:(n,k)=>{let v=1;for(let i=1;i<=k;i++)v=v*(n-k+i)/i;return Math.round(v)},
/* k ile çarpılmış harf: 1x -> x */
ks:(k,x)=>k===1?x:k===-1?'-'+x:k+x,ek:(n)=>n<0?`-${-n}`:`+${n}`,
kok:n=>{let a=1,b=n;for(let i=2;i*i<=b;i++)while(b%(i*i)===0){b/=i*i;a*=i}return[a,b]},
kt:n=>{const[a,b]=H.kok(n);return b===1?String(a):(a===1?'':a)+sq(b)},
/* üç ifadeli soru: doğruluk dizisinden beş şık */
rom(r,B){const L=['Yalnız I','Yalnız II','Yalnız III','I ve II','I ve III','II ve III','I, II ve III'],i=['100','010','001','110','101','011','111'].indexOf(B.map(x=>x?1:0).join(''));if(i<0)return null;const s=[i,...r.n([0,1,2,3,4,5,6].filter(x=>x!==i),4)].sort((a,b)=>a-b);return{opts:s.map(x=>L[x]),ans:s.indexOf(i),fix:1}},
satir:L=>L.map((x,i)=>`${['I','II','III'][i]}. ${x}`).join('\n'),
/* üç gerçel sayının sırası: koşulları sağlayan bütün denemelerde aynıysa döner */
sirala(K){const V=[-4,-3,-2,-1.5,-.7,-.4,.2,.4,.6,.9,1.3,1.7,2.5,4,6];let s='';for(const a of V)for(const b of V)for(const c of V){if(a===b||b===c||a===c||!K(a,b,c))continue;const t=[[a,0],[b,1],[c,2]].sort((x,y)=>x[0]-y[0]).map(x=>x[1]).join('');if(s&&s!==t)return'';s=t}return s},
siraSik(r,h,s){const P=['012','021','102','120','201','210'],y=p=>'$'+[...p].map(i=>h[+i]).join('<')+'$';return{opts:[s,...r.n(P.filter(p=>p!==s),4)].map(y),ans:0}},
/* tek-çift: tam sayı değişkenlerin bütün durumlarında */
par(n,K,L){const D=[];for(let m=0;m<2**n;m++){const v=[0,1,2].map(i=>(m>>i&1)+2);if(K(...v)%2===0)continue;D.push(v)}return D.length?L.map(f=>{const s=new Set(D.map(v=>f(...v)%2));return s.size>1?-1:[...s][0]}):null},
tam:x=>Math.abs(x-Math.round(x))<1e-9,top:n=>[...String(n)].reduce((a,c)=>a+ +c,0),car:n=>[...String(n)].reduce((a,c)=>a*+c,1),fark:n=>new Set(String(n)).size===String(n).length,
perm:L=>L.length<2?[L]:L.flatMap((x,i)=>H.perm([...L.slice(0,i),...L.slice(i+1)]).map(p=>[x,...p])),
saat:d=>`${String(Math.floor(d/60)%24).padStart(2,'0')}.${String(d%60).padStart(2,'0')}`,
sut:(L,alt)=>`$\\begin{array}{r}${L.join('\\\\')}\\\\\\hline ${alt}\\end{array}$`,
liste:L=>L.map(x=>'• '+x).join('\n'),
/* çizim */
S:(w,h,...e)=>`<svg viewBox="0 0 ${w} ${h}" class="fig">${e.join('')}</svg>`,
L:(a,b,c)=>`<line x1="${a[0].toFixed(1)}" y1="${a[1].toFixed(1)}" x2="${b[0].toFixed(1)}" y2="${b[1].toFixed(1)}"${c?` class="${c}"`:''}/>`,
G:(p,c)=>`<polygon points="${p.map(x=>x.map(v=>v.toFixed(1)).join(',')).join(' ')}" class="${c||'poly'}"/>`,
X:(p,t,dx=0,dy=0)=>`<text x="${(p[0]+dx).toFixed(1)}" y="${(p[1]+dy+4).toFixed(1)}">${t}</text>`,
C:(c,R,k)=>`<circle cx="${c[0].toFixed(1)}" cy="${c[1].toFixed(1)}" r="${R}" class="${k||'poly'}"/>`,
dot:p=>`<circle cx="${p[0].toFixed(1)}" cy="${p[1].toFixed(1)}" r="3" class="dot"/>`,
M:(a,b,k=.5)=>[a[0]+(b[0]-a[0])*k,a[1]+(b[1]-a[1])*k],
yay(o,a,b,R=20){const t=p=>Math.atan2(p[1]-o[1],p[0]-o[0]);let x=t(a),y=t(b),d=y-x;while(d<=-Math.PI)d+=2*Math.PI;while(d>Math.PI)d-=2*Math.PI;return`<path d="M${(o[0]+R*Math.cos(x)).toFixed(1)} ${(o[1]+R*Math.sin(x)).toFixed(1)}A${R} ${R} 0 0 ${d>0?1:0} ${(o[0]+R*Math.cos(y)).toFixed(1)} ${(o[1]+R*Math.sin(y)).toFixed(1)}" class="arc"/>`},
aci(o,a,b,t,R=20,q=16){const u=p=>{const d=Math.hypot(p[0]-o[0],p[1]-o[1])||1;return[(p[0]-o[0])/d,(p[1]-o[1])/d]},A=u(a),B=u(b),m=[A[0]+B[0],A[1]+B[1]],d=Math.hypot(...m)||1;return H.yay(o,a,b,R)+H.X([o[0]+m[0]/d*(R+q),o[1]+m[1]/d*(R+q)],t)},
dik(o,a,b,k=10){const u=p=>{const d=Math.hypot(p[0]-o[0],p[1]-o[1])||1;return[(p[0]-o[0])/d*k,(p[1]-o[1])/d*k]},A=u(a),B=u(b);return`<path d="M${(o[0]+A[0]).toFixed(1)} ${(o[1]+A[1]).toFixed(1)}l${B[0].toFixed(1)} ${B[1].toFixed(1)}L${(o[0]+B[0]).toFixed(1)} ${(o[1]+B[1]).toFixed(1)}" class="arc"/>`},
/* noktaları çerçeveye sığdırır */
sig(P,w=300,h=190,m=24){const V=Object.values(P),x=V.map(p=>p[0]),y=V.map(p=>p[1]),a=Math.min(...x),b=Math.max(...x),c=Math.min(...y),d=Math.max(...y),k=Math.min((w-2*m)/(b-a||1),(h-2*m)/(d-c||1)),X0=(w-k*(b-a))/2,Y0=(h-k*(d-c))/2,R={};for(const n in P)R[n]=[X0+(P[n][0]-a)*k,Y0+(d-P[n][1])*k];R.k=k;return R},
/* köşe adları, şeklin ortasından dışarı doğru */
ad2(P,L,c){const K=L.map(n=>P[n]);c=c||[K.reduce((a,p)=>a+p[0],0)/K.length,K.reduce((a,p)=>a+p[1],0)/K.length];return L.map(n=>{const d=[P[n][0]-c[0],P[n][1]-c[1]],u=Math.hypot(...d)||1;return H.X(P[n],n,d[0]/u*13,d[1]/u*13)}).join('')},
/* daire grafiği: [açı, ad]; baştan saat yönünde */
pasta(c,R,L){let t=-90,o=H.C(c,R);for(const[a,ad,yz]of L){const p=[c[0]+R*Math.cos(t*rad),c[1]+R*Math.sin(t*rad)];o+=H.L(c,p);const m=(t+a/2)*rad;o+=H.X([c[0]+R*.62*Math.cos(m),c[1]+R*.62*Math.sin(m)],ad,0,yz?-7:0)+(yz?H.X([c[0]+R*.62*Math.cos(m),c[1]+R*.62*Math.sin(m)],yz,0,8):'');t+=a}return o},
/* ızgara: hücreler, sağ ve alt yazılar */
izg(M,sag,alt,b=38,boya){const n=M.length,m=M[0].length,w=m*b+80,h=n*b+(alt?32:10),x0=20;let o='';for(let i=0;i<n;i++)for(let j=0;j<m;j++){o+=`<rect x="${x0+j*b}" y="${5+i*b}" width="${b}" height="${b}" class="${boya&&boya[i][j]?'fill':'poly'}"/>`;if(M[i][j]!==''&&M[i][j]!=null)o+=H.X([x0+j*b+b/2,5+i*b+b/2],M[i][j])}if(sag)sag.forEach((s,i)=>{if(s!=='')o+=H.X([x0+m*b+20,5+i*b+b/2],s)});if(alt)alt.forEach((s,j)=>{if(s!=='')o+=H.X([x0+j*b+b/2,5+n*b+15],s)});return`<svg viewBox="0 0 ${w} ${h}" class="fig" style="max-width:${Math.round(w*1.15)}px">${o}</svg>`},
not:'\n\n*(Şekil ölçekli çizilmemiştir.)*'};
/* [ad (2026-2025), konu, ad (2024-2023), konu, düzey] */
D.SRA=[0,['Merdivenli kesir işlemi','rs','Merdivenli kesir işlemi','rs',1],['Üslü sayılarda bölme','uk','Üslü sayılarda bölme, ondalık kesir','uk',1],['Köklü sayılarda bölme','uk','Köklü kesir, üslü sayı','uk',1],['Ondalık kesir ve faktöriyel','os','Faktöriyel ve köklü kesir','tk',1],['ABC rakamlarıyla işlem','sb','ABC rakamlarıyla toplama ve bölme','sb',2],['Üç sayıyı sıralama','es','Üç sayıyı sıralama','es',2],['Denklem ve karekök','dn','Tek ve çift sayılar','tk',2],['Tek ve çift sayılar','tk','Orantılı denklem ve tam kare oran','oo',2],['Mutlak değer','md','Üslü denklem ve tam sayı çözümü','uk',2],['Köklü sıralama ve eşitsizlik','es','İşaret inceleme ve üslü denklem','es',2],['Üslü denklem','uk','Mutlak değer ve eşitsizlik','md',2],['Küme elemanı ve ortalama','km','Küme elemanı ve mutlak değer','km',2],['Fonksiyon değeri','fn','Fonksiyon değeri ve Venn şeması','fn',2],['Bölünebilme ile rakam bulma','bb','Bölünebilme ve yeni işlem','bb',2],['İki ve üç basamaklı sayılarda çözümleme','sb','Çözümleme ve bölünebilme','sb',2],['Kurallı sayı tanımı','sb','Kurallı sayı ve çözümleme','sb',3],['Sayı problemi','sk','Sayı ve saat problemi','sk',2],['Oran problemi','sk','Eşitleme ve fiyat problemi','sk',2],['Yüzde problemi','yz','Yüzde problemi','yz',2],['Yaş problemi','yz','Kesir problemi ve tablo','sk',2],['Hareket problemi','hr','Yaş problemi','yz',2],['Rakam dağıtma ve yüzde','bb','Hareket problemi','hr',2],['Eşleştirme ve mantık','sm','Geçiş ve lamba düzeni','sm',2],['Sayma','pk','Sayma','pk',2],['Olasılık','ol','Olasılık','ol',2],['Yeni tanımlı işlem, değer bulma','sm','Yeni tanımlı işlem, değer bulma','fn',2],['Yeni tanımlı işlem, bilinmeyen bulma','sm','Yeni tanımlı işlem, bilinmeyen bulma','fn',2],['Puan yüzdesi ve kurallı sayı','sm','Kitap ve bilet problemi, 1. soru','sk',2],['Puan farkı ve kurallı sayı','sm','Kitap ve bilet problemi, 2. soru','sk',2],['Tablo yorumlama, 1. soru','gt','Daire grafiği, 1. soru','gt',2],['Tablo yorumlama, 2. soru','gt','Daire grafiği, 2. soru','gt',2],['Grafik yorumlama, 1. soru','gt','Şifre ve kurallı sayı, 1. soru','sm',2],['Grafik yorumlama, 2. soru','gt','Şifre ve kurallı sayı, 2. soru','sm',2],['Satış problemi, 1. soru','sk','Rakam kuralı, 1. soru','sm',2],['Satış problemi, 2. soru','sk','Rakam kuralı, 2. soru','sm',3],['Satış problemi, 3. soru','sk','Rakam kuralı, 3. soru','sm',3],['Sayı düzeneği, 1. soru','sm','Oyun kuralı, 1. soru','sm',2],['Sayı düzeneği, 2. soru','sm','Oyun kuralı, 2. soru','sm',2],['Sayı düzeneği, 3. soru','sm','Oyun kuralı, 3. soru','sm',3],['Sıralı oyun, 1. soru','sm','Tablo doldurma, 1. soru','sm',2],['Sıralı oyun, 2. soru','sm','Tablo doldurma, 2. soru','sm',3],['Sıralı oyun, 3. soru','sm','Tablo doldurma, 3. soru','sm',3],['Üçgende açı','uc','Üçgende açı ve uzunluk','uc',2],['Dik üçgende uzunluk','uc','Dik üçgende uzunluk','uc',3],['Yamukta alan ve uzunluk','dg','Dikdörtgende alan','dg',2],['Düzgün altıgen','cg','Düzgün altıgen','cg',3],['Çemberde açı ve kiriş','cd','Çemberde uzunluk ve alan','cd',3],['Şekil düzeni','sm','Şekil düzeni','sm',2],['Küpte alan ve hacim','kc','Katı cisimde alan ve hacim','kc',2],['Analitik düzlemde doğru','ag','Analitik düzlemde nokta','ag',2]];
/* üreteçler ayrı dosyalarda; burada kaydolurlar */
let yil=0;const iki=n=>String(n).padStart(2,'0');D.SRN=p=>/^\w+_s[rt]\d\d$/.test(p||'')?+p.slice(-2):0;D.SRI=(n,e)=>`${D.SRA[n][e?3:1]}_s${e?'t':'r'}${iki(n)}`;D.SRY=u=>{const[p,t]=u.split(':'),n=D.SRN(p);return n?(p.at(-3)==='r'?2026:2024)-t%2:0};
for(let n=1;n<=50;n++)for(const e of[0,1]){const A=D.SRA[n],b=e?2024:2026;D.P(A[e?3:1],`s${e?'t':'r'}${iki(n)}`,A[4],`${n}. soru: ${A[e?2:0]}`,r=>SR[b-yil][n](r),{kamp:true,osym:true,sira:n})}
D.make=(f=>(id,s)=>{if(!D.SRN(id))return f(id,s);yil=s%2;const q=f(id,s);q.sy=D.SRY(q.uid);q.q=`*(${q.sy}-DGS ${D.SRN(id)}. sorunun sayıları değişmiş hâli)*\n\n`+q.q;return q})(D.make);
/* 49 günlük program: her gün iki sayısal sıra, bir geometri sırası, sözel; yedinci günler ölçüm. Geometri (43–47, 49, 50) ayrı ilerler ve aralıklı üç tur döner.
   Yayımlandıktan sonra değiştirme. Satır: [sayısal kalıplar, karma, sözel, geometri kalıbı:tur] */
const s0=D.D90?D.D90.filter(Boolean).map(x=>x[2]):[],MS=[],GS=[];
for(const e of[0,1]){const a=[],b=[48];for(let n=1;n<=27;n++)a.push(n);for(let n=28;n<=42;n++)b.push(n);b.push(b.shift());MS.push(...a.splice(0,2).map(n=>D.SRI(n,e)));while(a.length||b.length)for(const L of[a,b])if(L.length)MS.push(D.SRI(L.shift(),e))}
const gs=[43,49,50,45,47,46,44];for(const[e,t]of[[0,1],[0,2],[1,1],[1,2],[0,3],[1,3]])for(const n of gs)GS.push(`${D.SRI(n,e)}:${t}`);
const G=Array.from({length:42},(_,i)=>MS.splice(0,i>39?3:2));if(MS.length)throw Error('sıra dağılımı '+MS);
/* günlük problem: her gün bir konudan kolaydan zora dört normal soru, ardından dört DGS problemi. Sayıları sabit tohumdan gelir; kâğıtta ve ekranda aynıdır */
const PT='sk sk yz sk ys hr sk yz sk kz gt hr sk ys ih sk yz gt sk hr sk ys kz yz sk sk gt hr kz ys yz sk ih hr kr sk sk ys kz yz hr gt'.split(' '),PH={},PI={};
for(const p of D.D90.filter(Boolean).flatMap(r=>r[0].split(' '))){const P=D.byId[p];if(P&&PT.includes(P.topic)&&!(PH[P.topic]=PH[P.topic]||[]).includes(p))PH[P.topic].push(p)}
for(const t in PH)PH[t]=PH[t].map((p,i)=>[p,i]).sort((a,b)=>D.byId[a[0]].lv-D.byId[b[0]].lv||a[1]-b[1]).map(x=>x[0]);
const DP=[];for(let n=17;n<=21;n++)DP.push(D.SRI(n,0),D.SRI(n+1,1));for(const n of[30,34,28,32,35,31,29,36,33])DP.push(D.SRI(n,0));for(const n of[17,28,30,29,31])DP.push(D.SRI(n,1));
const prb=i=>{const t=PT[i],H=PH[t],s=PI[t]||0;PI[t]=s+4;return[...[0,1,2,3].map(j=>H[(s+j)%H.length]),...[0,1,2,3].map(j=>DP[(i*4+j)%DP.length])].map((p,j)=>`${p}:${800000+i*10+j+(Math.floor(i/6)%2)}`).join(' ')};
D.D42=[];G.forEach((g,i)=>{/* karma: dünün iki sırası, üç ve yedi gün öncekiler; ilk günlerde dünden ikişer */const t=(i<3?[1,1,...(i>1?[2]:[])]:[1,3,7]).filter(d=>i-d>=0).flatMap(d=>G[i-d].slice(0,2)).map((p,j)=>`${p}:${700000+i*10+j}`);D.D42.push([g.join(' '),t.join(' '),s0[i]||'',GS[i],prb(i)]);if(i%6===5)D.D42.push(0)});
})();
