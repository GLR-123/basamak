/* kısa yüreklendirme cümleleri: duruma göre seçilir */
const MOT={sabah:['Güne beş soruyla başlayan, günün yarısını kazanır.','Sabahın ilk yarım saati senin. Kimse istemeden kullan.','Zihnin en taze hâlinde. Zor konuyu şimdi aç.'],
gun:['Mükemmel anı bekleme. Kalemi al, gerisi gelir.','Bugün çözdüğün soru, sınavda tanıdık bir yüz olacak.','Yavaş gitmek durmaktan her zaman ileridir.','Zorlandığın yer, netin saklandığı yerdir.','Bir soruyu gerçekten anlamak, on soruyu geçiştirmekten iyidir.','Bugünkü sen, sınavdaki sana iyilik yapıyor.','Hedefin büyük olabilir. Bugünün işi küçük: bir test.','Başlamak için istekli olman gerekmez. Başlayınca istek gelir.','Yanlış yaptığın soru kayıp değil, adresi belli bir net.'],
aksam:['Yorgun olman normal. On beş dakika bile bugünü kurtarır.','Günün son basamağı kısa olsun ama boş kalmasın.','Bu akşamki emek, temmuzda karşına çıkacak.','Herkesin yorulduğu saatte çözülen beş soru fark yaratır.'],
gece:['Bugünlük yetti. İyi uyku da çalışmanın parçası.','Yarın için tek bir konu seç ve dinlen.'],
tamam:['Bugünkü sözünü tuttun. Bununla gurur duyabilirsin.','Hedef tamam. Şimdi dinlenmeyi hak ettin.','Bir gün daha sağlam bitti. Böyle böyle oluyor.'],
seri:n=>[`${n} gündür bırakmadın. Alışkanlık böyle kuruluyor.`,`${n} günlük serin var. Bugün de bir basamak ekle.`],
bolum:b=>[`${b} için bir adım daha.`,`${b} sıralarında bugünleri hatırlayacaksın.`],
kal:k=>[`Sınava ${k} gün var. Her gün 20 soru, ${sayi(k*20)} soru eder.`],
durt:[['Kısa bir mola uzadı mı?','Beş soru çöz, sonra devam et ya da bırak. Karar senin.'],['Masan seni bekliyor','On dakika yeter. Sayaç kur ve tek bir konu aç.'],['Bugün henüz soru çözmedin','İlk soruyu aç. En zor kısmı bu.'],['Küçük bir adım','Bir hafıza kartı ya da üç soru. Yeter ki gün boş geçmesin.'],['Hedefini hatırla','Bu akşam çözeceğin test, sınavdaki netlerinden biri olabilir.'],['Telefonu kenara koy','25 dakika odaklan, sonra beş dakika mola.']]};
let MI=Math.floor(Math.random()*97);
function motCumle(){const h=new Date().getHours(),n=bugunku().length,L=[],k=fark(gunS(),A().sinav),s=seri();if(n>=A().hedefSoru)L.push(...MOT.tamam);else{L.push(...(h<5||h>=23?MOT.gece:h<11?MOT.sabah:h<18?MOT.gun:[...MOT.aksam,...MOT.gun]));if(s>=2)L.push(...MOT.seri(s));if(A().bolum&&h>=5&&h<23)L.push(...MOT.bolum(esc(A().bolum)));if(k>7&&h>=5&&h<23)L.push(...MOT.kal(k))}return L[MI%L.length]}
const motKart=()=>`<button class="mot" data-do="motYeni" title="Başka bir cümle"><span>${motCumle()}</span></button>`;
ACT.motYeni=()=>{MI++;const e=$('.mot');if(e)e.innerHTML=`<span>${motCumle()}</span>`};
/* çalışma saatinde uzun süre soru çözülmezse bildirim: günde en çok 4 */
const DR={son:Date.now()};
function durtGerek(now=new Date()){const a=A();if(!a?.kurulum||!a.bildirim||!+a.durt||SF==='coz'||SF==='ksinav'||PM.on)return false;const g=gunS(now),w=(gunD(g).getDay()+6)%7,m=now.getHours()*60+now.getMinutes(),[x,y]=a.saat[w].split(':').map(Number);if(!gunDk(g)||m<x*60+y||m>=22*60+45)return false;if(bugunku(g).length>=a.hedefSoru)return false;const D=S.kv.durtler?.g===g?S.kv.durtler.n:0;if(D>=4)return false;const son=Math.max(S.cz.length?S.cz[S.cz.length-1].ts:0,DR.son,+gunD(g)+(x*60+y)*6e4-a.durt*36e5+15*6e4);return+now-son>=a.durt*36e5}
function durt(){if(!durtGerek())return;const g=gunS(),D=S.kv.durtler?.g===g?S.kv.durtler.n:0,n=bugunku().length,L=MOT.durt.filter(x=>n===0||x[0]!=='Bugün henüz soru çözmedin'),s=seri();let[b,m]=L[(MI++)%L.length];if(D===0&&s>=2&&!n){b=`${s} günlük serin var`;m='Bugün beş soru çöz, seri bozulmasın.'}else if(n&&A().hedefSoru-n<=15){b=`Hedefe ${A().hedefSoru-n} soru kaldı`;m='Bu kadar yaklaşmışken bitir.'}DR.son=Date.now();put('durtler',{g,n:D+1});bildir(`${A().ad}, ${b.slice(0,1).toLocaleLowerCase('tr')+b.slice(1)}`,m)}
setInterval(durt,6e4);
