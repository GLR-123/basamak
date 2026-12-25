/* Paragraf ve cümle sorularında çözme taktikleri. Konu sayfasında soru tipine göre listelenir,
   yanlış yapılan sorunun çözümünde o tipin tek satırı çıkar.
   ks: soru tipini kalıbın adından bulur; b: nereye bakılır; a: adımlar; y: ne zaman yanıltır;
   o: uygulamanın kendi metinlerinde sayılan sonuç; p, s, c: örnek parça (işaretli yer cevabı verir), soru, cevap */
const TKG=[
['Önce soru kökünü oku.','Kök, parçada ne arayacağını söyler. “Değinilmemiştir, çıkarılamaz, yanlıştır” gibi olumsuz sözlerin altını çiz.'],
['Ayrıntı sorusunda önce şıkları oku.','“Değinilmemiştir” ve “çıkarılamaz” sorularında şıkları bilerek okursan parçayı bir kez okuman yeter. Ana düşüncede ise önce parçayı oku; şıklar aklını karıştırır.'],
['Dönüş sözünü yakala.','“Oysa, ama, ancak, ne var ki” sözünden sonrası çoğu kez yazarın kendi görüşüdür. Öncesi, karşı çıktığı görüş olabilir.'],
['İki şıkta kaldıysan parçaya dön.','Hangisinin dayandığı cümleyi gösterebiliyorsan o doğrudur. Kendi bildiğin parçada yazmıyorsa sayılmaz.'],
['Bir parçaya birden çok soru bağlıysa ayrıntıdan başla.','Önce “değinilmemiştir, çıkarılamaz” sorusunu çöz. Şık ararken parçayı baştan sona taramış olursun, ana düşünce sorusu sonra kolay gelir.'],
['Takılırsan işaretle, geç.','Sınavda soru başına ortalama 81 saniyen var. Aynı parçayı üçüncü kez okuyorsan sonraki soruya geç.']];
const TKT={
pr:[
{k:'ana',ad:'Ana düşünce',ks:/ana düşünce|asıl anlat/,kk:'“Asıl anlatılmak istenen”, “vurgulanan”, “ana düşünce”',b:'Önce son iki cümleyi oku.',
a:['Son iki cümleyi kendi sözünle tek cümleye indir.','Şıklarda bu cümleye en yakın olanı bul.','Son cümle bir benzetme ya da örnekse “oysa, ama, kısacası, demek ki” sözünden sonraki cümleye bak.','İlk cümleyle karşılaştır. İkisi aynı yeri gösteriyorsa işaretle.'],
y:'Parça görüşünü başta söyleyip sonra örnekliyorsa son cümle yalnızca ayrıntıdır. O zaman ilk cümleye dön.',
o:'Bu uygulamadaki 44 parça tek tek okundu: 26’sında son cümle, 39’unda son iki cümle ana düşünceyi buldurdu. Kalan 5’inde cevap baştaki ya da ortadaki cümledeydi. ÖSYM’nin parçalarında oran farklı olabilir.',
p:'Yeni bir dile başlayanlar önce kalın bir dil bilgisi kitabı alır. Kitap birkaç hafta sonra rafa kalkar. <mark>Oysa çocuklar kuralı bilmeden konuşur, yanlış yapa yapa doğruyu bulur. Dil, kuralı ezberlendikçe değil, kullanıldıkça öğrenilir.</mark>',s:'Asıl anlatılmak istenen nedir?',c:'Bir dil, konuşularak öğrenilir. İlk iki cümleyi okumadan da bulunur.'},
{k:'konu',ad:'Konu ve başlık',ks:/konusu|başlık/,kk:'“Bu parçada neden söz edilmektedir?”, “En uygun başlık hangisidir?”',b:'İlk cümleyi oku, sonra en çok geçen sözcüğü bul.',
a:['İlk cümle çoğu kez neyin anlatılacağını söyler.','Parça boyunca yinelenen sözcüğü ya da onun yerine geçen “bu, o” sözlerini işaretle.','“Ne anlatılıyor?” sorusunu birkaç sözcükle yanıtla ve şıklarla karşılaştır.'],
y:'Parça genel bir girişle başlayıp “ama” ile daralıyorsa konu, daralan yerdedir. Yalnız bir cümlede geçen ayrıntı çok dar, bütün alanı anlatan şık çok geniştir. Konu “ne anlatılıyor”, ana düşünce “ne savunuluyor” sorusunun yanıtıdır.',
p:'<mark>Fenerler</mark> eskiden odun ateşiyle yakılırdı. Sonra <mark>ışık kaynağı</mark> olarak yağ lambaları kullanıldı. Bugün çoğunda elektrikli <mark>lambalar</mark> dönüyor.',s:'Konu hangisi: “Denizcilik” mi, “Fenerlerin ışık kaynağının değişimi” mi, “Yağ lambaları” mı?',c:'İkincisi. Birincisi çok geniş, üçüncüsü tek cümlenin konusu.'},
{k:'degin',ad:'Değinilmeyen',ks:/değinilme/,kk:'“Hangisine değinilmemiştir?”',b:'Önce şıkları oku, parçayı sonra tara.',
a:['Her şıktan bir anahtar sözcük seç.','Parçayı okurken karşılığını bulduğun şıkkın üstünü çiz.','Dört şık silinince dur; kalan cevaptır.'],
y:'Şıktaki sözcük parçada aynen geçmeyebilir. “Fiyatı” yerine “iki katına satılıyor” yazabilir. Sözcüğü değil, bilgiyi ara.',
p:'Bu köprü <mark>1890’da</mark>, <mark>kente gelen iki taş ustası</mark> tarafından yapıldı. <mark>Taşları yakındaki ocaktan kağnılarla</mark> taşındı. Bugün <mark>yalnız yayalar</mark> kullanıyor.',s:'Değinilmeyen hangisi: yapım yılı, yapanlar, taşların geldiği yer, bugünkü kullanımı, uzunluğu?',c:'Uzunluğu. Öteki dördü parçada işaretlendi.'},
{k:'ulas',ad:'Ulaşılabilen, çıkarılamayan',ks:/ulaşıl|çıkarılamayan|kişi hakkında|kişiden çıkar/,kk:'“Hangisine ulaşılabilir?”, “Hangisi çıkarılamaz?”, “Bu kişiyle ilgili hangisi söylenebilir?”',b:'Şıkkı al, parçada dayandığı cümleyi göster.',
a:['Kök olumlu mu olumsuz mu, önce onu belirle.','Her şık için parçada tek bir dayanak cümle ara.','“Çıkarılabilir” sorusunda dayanağı olan, “çıkarılamaz” sorusunda dayanağı olmayan şık cevaptır.','Kişi sorusunda yaptığı işe bak; davranış hangi özelliği gösteriyor?'],
y:'Mantıklı görünen ama yazmayan şık en sık düşülen tuzaktır. “Hiçbir, yalnız, bütün, en, her zaman” geçen şıktan kuşkulan ama yalnız bu yüzden eleme.',
o:'Bu uygulamanın ana düşünce ve çıkarım sorularında böyle kesin sözler yanlış şıkların yaklaşık %18’inde, doğru şıkların %7’sinde geçiyor. Yani ipucu verir ama tek başına yetmez.',
p:'Usta, <mark>çırağının yaptığı masayı söktü, tek söz etmeden yeniden kurmasını istedi.</mark> Üçüncü denemede başıyla onayladı.',s:'Usta için hangisi söylenebilir: “Çırağına kızmıştır” mı, “İşin yapılarak öğrenileceğine inanır” mı?',c:'İkincisi. Yeniden yaptırması bunu gösterir; kızdığını söyleyen bir cümle yok.'},
{k:'yakin',ad:'Yazarın yakındığı',ks:/yakın(dığı|ıl)/,kk:'“Yazar aşağıdakilerin hangisinden yakınmaktadır?”',b:'İlk cümlelerde olumsuz anlatılan şeyi ara.',
a:['Yazar rahatsız olduğu şeyi çoğu kez baştan söyler.','“Ne yazık ki, artık, bile, oysa” sözlerinin geçtiği cümleyi işaretle.','Aynı şeyi başka sözcüklerle söyleyen şıkkı seç.'],
y:'Yazar önce iyi bir örnek verip sonra yakınıyorsa cevap “ama” ya da “oysa”dan sonradır. Yakındığı şey ile önerdiği çözümü karıştırma.',
p:'<mark>Kitap tanıtan yazıların çoğu kitabı değil, yazarın yaşamını anlatıyor.</mark> Okur, sayfanın sonuna geldiğinde yapıtın ne söylediğini <mark>hâlâ bilmiyor</mark>. Birkaç satırlık bir alıntı bile daha yararlı olurdu.',s:'Yazar neden yakınıyor?',c:'Tanıtım yazılarında yapıtın içeriğine yer verilmemesinden. Alıntı ise önerisidir.'},
{k:'soz',ad:'Altı çizili söz',ks:/altı çizil/,kk:'“Altı çizili sözle anlatılmak istenen nedir?”',b:'Önce yalnız sözün geçtiği cümleyi oku.',
a:['Anlam çıkmıyorsa bir önceki ve bir sonraki cümleyi de oku.','Sözün neyi karşıladığını kendi sözünle söyle.','Şıkkı sözün yerine koy, cümleyi yeniden oku.','Anlam değişmiyorsa doğrudur.'],
y:'Sözün sözlükteki anlamını veren şık çoğu kez yanlıştır; soru, parçadaki anlamı ister. Söz bütün parçayı özetliyorsa bu cümleler yetmez, parçanın tamamını oku.',
p:'<mark>İlk romanını yayımlamadan önce on yıl bekledi. Yazdıklarını <u>çekmecede demledi</u>. Her yıl yeniden okuyup fazla sözcükleri attı.</mark>',s:'Altı çizili söz ne anlatır?',c:'Yazdıklarını olgunlaşsın diye bekletip düzelttiğini.'},
{k:'anlatim',ad:'Anlatım yolu',ks:/anlatım yolu/,kk:'“Anlatımında hangisine başvurulmamıştır?”',b:'Parçayı anlamaya çalışma, işaretleri ara.',
a:['Tırnak içinde bir uzmanın sözü: tanık gösterme.','Rakam, yüzde, tarih: sayısal veri.','“Örneğin, söz gelimi” ya da art arda adlar: örnekleme.','“Daha, en, ise, oysa” ile iki şeyi yan yana koyma: karşılaştırma.','“…dır, …denir” ile “Bu nedir?” sorusunu yanıtlama: tanımlama.','“Gibi, sanki” ya da bir varlığı başka bir şey sayma: benzetme.'],
y:'Her tırnak tanık gösterme değildir; konuşma da olabilir. Her “gibi” de benzetme değildir: “Elma, armut gibi meyveler” örnektir.',
p:'<mark>Mercan, deniz tabanına tutunarak yaşayan bir hayvandır.</mark> Kaya <mark>gibi</mark> görünür. Resifler deniz tabanının <mark>yüzde birinden azını</mark> kaplar.',s:'Hangi yollara başvurulmuştur?',c:'Tanımlama, benzetme, sayısal veri.'},
{k:'soru',ad:'Röportaj ve diyalog',ks:/yanıtladığı soru/,kk:'“Bu parça hangi soruya karşılık söylenmiştir?”, “Diyalogda boş bırakılan yere hangisi gelir?”',b:'Yanıtın ilk cümlesini oku, ona uyan soruyu bul.',
a:['İlk cümle çoğu kez sorunun doğrudan yanıtıdır.','Soruyu parçanın başına koyup yüksek sesle okur gibi dene.','Parçanın kalanı da o soruyu yanıtlıyor mu, bak.','Diyalogda birden çok boşluk varsa en kolayından başla; uymayan şıklar hemen elenir.'],
y:'Yanıtlayan söze dolaylı başlarsa ilk cümle yetmez. Yalnız bir ayrıntıyı soran şık da yanlıştır; soru parçanın bütününü istemelidir.',
p:'<mark>Hayır, sahneye çıkmadan önce hiç prova yapmadığım olmadı.</mark> Aynı oyunu yüz kez oynasam da o akşamın metnini baştan okurum.',s:'Hangi soruya yanıttır?',c:'“Oyunlara provasız çıktığınız oldu mu?”'},
{k:'iki',ad:'İki metin',ks:/iki metn|öteki/,kk:'“İki parçanın ortak yönü”, “Bir yazar ötekine ne der?”',b:'Birinci metni oku, şıkları ele, sonra ikinciye geç.',
a:['Ortak yön soruluyorsa birinci metinde olmayan şıkları hemen sil.','İkinci metni yalnız kalan şıklar için oku.','Fark soruluyorsa birinci metinde olup ikincide olmayan özelliği ara.','“Öteki yazar ne der?” sorusunda her yazarın görüşünü birer cümleyle yaz.'],
y:'İki metnin konusu aynı, görüşü zıt olabilir. Konu ortaklığını görüş ortaklığı sanma.',
p:'<b>I.</b> Kısa öykü, <mark>okura boşluk bıraktığı için</mark> güçlüdür. <b>II.</b> İyi bir film her şeyi göstermez; <mark>gerisini izleyen tamamlar.</mark>',s:'Ortak yön nedir?',c:'Söylenmeyeni karşıdakinin tamamlaması.'}],
pt:[
{k:'tamam',ad:'Boşluk doldurma',ks:/./,kk:'“Boş bırakılan yere hangisi getirilmelidir?”',b:'Boşluğun hemen önündeki söze, sonra iki yanındaki cümleye bak.',
a:['Boşluktan önceki bağlacı bul: “çünkü” neden, “oysa” karşıtlık, “kısacası” özet, “bu yüzden” sonuç ister.','Boşluktan sonra cümle varsa oradaki “bu, bunlar, böylece” neyi karşılıyor, ona bak.','Şıkkı yerine koy. Hem öncesine hem sonrasına bağlanan cevaptır.'],
y:'Boşluk parçanın başındaysa iki yan yetmez; bütün parçayı kapsayan genel yargı gerekir. Tek başına güzel duran şık da öncekine bağlanmıyorsa yanlıştır.',
p:'Bu bahçede her yıl aynı ürün ekilmez. <mark>Çünkü</mark> ----.',s:'Boşluk ne ister?',c:'Bir neden: “art arda ekilen ürün toprağı yorar”.'}],
cs:[
{k:'sira',ad:'Cümle sıralama',ks:/./,kk:'“Baştan ikinci hangisidir?”, “Doğru sıralanış hangisidir?”',b:'Önce ilk cümle olamayacakları ele.',
a:['“Bu, onlar, böylece, oysa, ise, ayrıca, artık” ile bir öncekine bağlanan cümle başa gelmez.','Kalan bir iki cümleden konuyu tanıtanı başa koy.','Birbirini kesin izleyen bir çift bul: biri “bir köprü” der, öteki “bu köprü”.','Hepsini dizmeden yalnız sorulan yere bak, sonra bir kez baştan oku.'],
y:'“Bu” her zaman geriye bağlanmaz: “Bu sabah yola çıktım.” ilk cümle olabilir. Birkaç cümlede bağ yoksa genelden özele doğru düşün.',
o:'Bu uygulamadaki 68 sıralama metninin 65’inde ilk cümlede böyle bir söz yok. Metinlerin 29’unda yalnız bu eleme en çok iki aday bırakıyor.',
p:'<b>I.</b> <mark>Bu</mark> ses yan evden geliyordu. <b>II.</b> Gece yarısı ince bir ıslık duydum. <b>III.</b> <mark>Oysa</mark> o ev yıllardır boştu.',s:'Hangi cümle başa gelir?',c:'II. Ötekiler “bu” ve “oysa” ile geriye bağlanıyor. Sıra: II, I, III.'}],
ab:[
{k:'bozan',ad:'Akışı bozan cümle',ks:/boz|aykırı/,kk:'“Hangisi düşüncenin akışını bozmaktadır?”',b:'İlk cümleden konuyu al, her cümleye “Aynı şeyi mi anlatıyor?” diye sor.',
a:['Öncekine “bu, onlar, ise, böylece” gibi bir sözle bağlanmayan, tek başına yeni bir yazıyı başlatabilecek cümleden kuşkulan.','Kuşkulandığın cümlenin üstünü kapat.','Öncesi ile sonrasını art arda oku.','Bağ daha düzgün kuruluyorsa cevap odur.'],
y:'Bozan cümle konuyla aynı sözcüğü taşır, bu yüzden tanıdık gelir. Sözcüğe değil, konunun hangi yönünü anlattığına bak. Bağlayıcı sözü olmayan her cümle de bozmaz; kararı konu verir.',
o:'Bu uygulamadaki 44 metnin 43’ünde bozan cümlede böyle bir bağ sözü yok. Ama ilk cümle dışındaki öteki cümlelerin de yaklaşık üçte birinde yok; bu yüzden üstünü kapatıp dene.',
p:'<b>(I)</b> Çömlekçi çamuru önce yoğurur. <b>(II)</b> Sonra tornaya koyup biçim verir. <b>(III)</b> <mark>Çömlekler müzelerde sergilenir.</mark> <b>(IV)</b> Biçim alan çamuru gölgede kurutur.',s:'Akışı hangisi bozar?',c:'III. Ötekiler yapım aşaması; II’den sonra IV düzgün bağlanıyor.'},
{k:'ikiye',ad:'İkiye bölme',ks:/ikiye|ikinci paragraf/,kk:'“İkinci paragraf hangi cümleyle başlar?”',b:'Konunun başka bir yönüne geçilen ilk cümleyi ara.',
a:['Önce yalnız cümle başlarını oku, tek başına bir yazıyı başlatabilecek olanları işaretle.','İşaretlediğin cümlelerin çevresinde neyin anlatıldığını iki sözcükle söyle: “yapılışı”, “yapılışı”, “kullanımı”.','İki sözcüğün değiştiği yer sınırdır.','Zaman değişimine de bak: “eskiden” bitip “bugün” başlıyorsa sınır orasıdır.'],
y:'“Ama” ya da “ise” görünce hemen bölme. Yeni paragraf bu sözlerle başlayabilir, ama aynı yönü sürdüren cümlede de geçerler.',
p:'<b>(I)</b> Kilimin ipi yünden eğrilir. <b>(II)</b> İp, kök boyayla renklendirilir. <b>(III)</b> <mark>Desenlerin her biri bir anlam taşır.</mark> <b>(IV)</b> Koçboynuzu gücü anlatır.',s:'İkinci paragraf nerede başlar?',c:'III. Yapılıştan desenlerin anlamına geçiliyor.'},
{k:'yer',ad:'Cümleyi yerine koyma',ks:/uygun yer|doğru yere|yerini bulma|yerine yerleş/,kk:'“Bu cümle nereye getirilmelidir?”',b:'Önce verilen cümledeki bağı bul, parçada onun karşılığını ara.',
a:['Verilen cümledeki “bu, onlar, o gün, sonra” neyi karşılıyor?','Karşılığının geçtiği cümlenin hemen ardını dene.','Bir de sonraki cümleye bak: o da senin cümlene bağlanıyor mu?'],
y:'Yalnız önceki cümleye bakarsan iki yer uygun görünebilir. Kararı sonraki cümle verir. Numara cümlenin başında mı sonunda mı, ona da dikkat et.',
p:'Eklenecek cümle: “<mark>Onu</mark> her sabah besliyordu.” Parça: Yaşlı adam parkta <mark>yaralı bir karga</mark> buldu. <b>(I)</b> Karga bir ay sonra uçtu. <b>(II)</b>',s:'Hangi yere gelir?',c:'I. “Onu” kargayı karşılar; uçtuktan sonra besleyemez.'},
{k:'degis',ad:'Yer değiştirme',ks:/yer değiştir/,kk:'“Hangi iki cümle yer değiştirmelidir?”',b:'Kendinden öncekine bağlanamayan ilk cümleyi bul.',
a:['İlk cümle girişe uygunsa onu, ikinci cümle onu sürdürüyorsa onu da yerinde bırak. Bu cümlelerin geçtiği şıkları ele.','Baştan oku, bağın koptuğu yerde dur.','O cümlenin beklediği sözü başka hangi cümle taşıyor, bul.','Şıktaki iki cümleyi değiştir, parçayı bir kez baştan oku.'],
y:'Bir kopukluğu düzelten değişiklik başka yerde yenisini açabilir. Bu yüzden son okumayı atlama.',
p:'<b>(I)</b> Kasabaya bir kütüphane açıldı. <b>(II)</b> <mark>Bu istek</mark> üzerine çalışma saatleri uzatıldı. <b>(III)</b> Öğrenciler akşam da açık kalmasını istedi.',s:'Hangi ikisi yer değiştirmeli?',c:'II ile III. “Bu istek” III. cümleyi bekliyor.'}],
ky:[
{k:'kesin',ad:'Kesin yargı',ks:/./,kk:'“Bu cümleden kesin olarak hangisi çıkarılır?”',b:'Cümledeki küçük sözü bul: “de, yine, artık, yalnızca, ilk kez, bile”.',
a:['Küçük sözün gizlice ne söylediğini yaz. “Artık gelmiyor” önceden geldiğini söyler.','Şıkkın tersini düşün. Tersi de cümleyle birlikte doğru olabiliyorsa o şık kesin değildir.','“Çıkarılamaz” sorusunda aynı işi yap, bu kez kesin olmayanı işaretle.'],
y:'Cümlede küçük söz yoksa koşula ve sayıya bak: “en az”, “-medikçe”, “ancak … ise”. Koşullu cümlede tersini de doğru sanma.',
p:'Selin, sınavı <mark>bu kez de</mark> ilk bitiren öğrenci oldu.',s:'Kesin olan nedir?',c:'Selin daha önce de en az bir sınavı ilk bitirmiştir. Yüksek not aldığı kesin değildir.'}]};
const tkTur=(t,ad)=>{const a=String(ad||'').toLocaleLowerCase('tr');return(TKT[t]||[]).find(x=>x.ks.test(a))};
const tkKal=(t,k)=>DGS.pat[t].filter(p=>!p.kamp&&tkTur(t,p.name)?.k===k);
function tkBol(t){const L=TKT[t];if(!L)return'';return`<section class="kart tkk"><div><h2>Çözme taktikleri</h2><p class="kucuk-y">Soru tipini seç, önce nereye bakacağını gör.</p></div>${t==='pr'?`<details class="tkd"><summary><b>Her paragraf sorusunda</b><span>Altı kısa kural</span></summary><ol class="tko">${TKG.map(([b,m])=>`<li><b>${b}</b> ${m}</li>`).join('')}</ol></details>`:''}${L.map(x=>`<details class="tkd"${L.length===1?' open':''}><summary><b>${x.ad}</b><span>${x.b}</span></summary><p class="kucuk-y">Soruda şöyle geçer: ${x.kk}</p><ol class="tko">${x.a.map(m=>`<li>${m}</li>`).join('')}</ol><div class="tkr"><p>${x.p}</p><p><b>${x.s}</b><br>${x.c}</p></div><div class="ntk"><b>Ne zaman yanıltır?</b><p>${x.y}</p></div>${x.o?`<p class="kucuk-y">${x.o}</p>`:''}${tkKal(t,x.k).length?`<div class="sira">${btn('Bu tipten soru çöz','tkTest:'+t+':'+x.k,'ikin','sag')}</div>`:''}</details>`).join('')}</section>`}
pKonu=(f=>function(){const h=f(),b=tkBol(AR),i=h.indexOf('<div class="iki kon">');return b&&i>0?h.slice(0,i)+b+h.slice(i):h})(pKonu);
cozum=(f=>function(q,a,ornek){const h=f(q,a,ornek);if(ornek||a===q.ans)return h;const x=tkTur(q.topic,q.name);return x?h.replace('<ol class="adm">',()=>`<div class="tkc"><b>${x.ad} taktiği:</b> ${x.b}</div><ol class="adm">`):h})(cozum);
ACT.tkTest=(t,k)=>{const P=kar(tkKal(t,k)),G=new Set(S.kv.gor),B=new Set,Q=[],yed=[];for(let i=0;i<200&&Q.length<10;i++){const q=DGS.make(P[i%P.length].id,sd()),h=anh(q);if(B.has(h))continue;B.add(h);(G.has(h)?yed:Q).push(q)}Q.push(...yed.slice(0,10-Q.length));baslat({ad:`${tkTur(t,P[0].name).ad}: ${Q.length} soru`,mod:'test',Q})};
