/* Uygulama rehberi: koçun bildiği yerlerin tek listesi. "Nerede", "aç", "bul" isteklerine internet beklemeden buradan yanıt verilir;
   aynı liste yapay zekâya da gider, böylece var olmayan bir sayfaya yönlendiremez.
   [eylem, ad, bulunduğu yer, ne işe yarar, arama sözleri (sadeleştirilmiş kökler)] */
const YER=[
['git:ev','Ana ekran','menüde en üstte','günün işleri ve kalan gün','ana ekran|ana sayfa|anasayfa|basa don'],
['bgun','Bugünün işlerine başla','Ana ekran, sarı kutu, Ekranda çöz','günün işlerini ekranda sırayla açar','nerden basla|nereden basla|bugun ne|bugunun is|gunun is|calismaya basla|ne calis|ne yap|basliyorum|ekranda coz'],
['git:optik','Optik okut','telefonda alttaki Optik sekmesi; bilgisayarda Deneme, Optik okut sekmesi','işaretlenen optik formun fotoğrafını okur, doğru ve yanlışı gösterir','optik|optigi|formu oku|form oku|okut'],
['d9Kg','Bugünün sorularını yazdır','Ana ekran, sarı kutu, Soruları yazdır','günün sorularını kâğıda döker; sayısal ve sözel ayrı çıkar, PDF de olur','yazdir|cikti|kagida dok|pdf al|print|yazici'],
['d9Cok','Birden çok günü yazdır','Plan ve hedef, Sonraki günler','bugün, yarın ve sonraki günlerin kâğıtlarını birlikte basar','yarinin sorulari|yarini yazdir|birden cok gun|toplu yazdir|sonraki gun'],
['d9Yn','Yanlışlarını yazdır','Plan ve hedef, Ek kâğıtlar','tekrar zamanı gelen yanlışları kâğıda döker','yanlislarimi yazdir|yanlislari yazdir|yanlis kagid'],
['d9Tlf','Haftanın telafisini yazdır','Plan ve hedef, Ek kâğıtlar','son 7 günde en çok zorlanılan kalıplardan yeni sorular','telafi'],
['gnGit','Kaç günde ne biter','Rapor ve ilerleme, Böyle devam edersen','hangi haftanın sonunda hangi soruların ve konuların biteceği, beklenen net','kac gunde|ne zaman bit|hangi konular bit|konular ne zaman'],
['d9Gir','Kâğıttaki yanıtları gir','Ana ekran, sarı kutu, Yanıtları gir','kâğıtta çözülen günü klavyeyle ya da optik form fotoğrafıyla işler','yanitlari gir|yanitlari nere|cevaplari nere|yanitlarimi nere|cevaplarimi nere|cevaplari gir|yanitlarimi gir|cevaplarimi gir|sonuc gir'],
['git:ders','Dersler','menüde Dersler','39 konunun listesi','dersler|konu listesi|konular nere|butun konular|konu anlatim'],
['git:kutup','Kütüphane','Dersler, Kütüphane sekmesi','eski kâğıt testler, bütün notların PDF’i, favoriler, kayıtlı videolar','kutuphane|ders not|notlar|konu notu|kayitli video|eski kagit|kagit testlerim'],
['favGor','Favori sorular','Yanlış defteri, Favoriler','yıldızladığın sorular','favori|yildiz'],
['git:cerez','Çerez sorular','Soru çöz, Çerez sekmesi','kâğıtsız, bir dakikalık sorular','cerez|soru coz sayfa|kisa soru|zihinden'],
['git:kamp','Son düzlük','Soru çöz, Son düzlük sekmesi','sınava kalan güne göre hazır setler','son duzluk|hazir set|kamp'],
['git:hiz','Hız ve tuzak','Soru çöz, Hız ve tuzak sekmesi','konu konu soru süresi, dikkat hatası testleri','hiz ve tuzak|soru suresi|hizlan|dikkat hata'],
['hzTur','Süreli 10 soruluk tur','Soru çöz, Hız ve tuzak','süre tutarak 10 karışık soru','sureli tur|sureli soru|hiz turu|sureli coz'],
['tzBas:hepsi','Karışık tuzak testi','Soru çöz, Hız ve tuzak','tuzaklı sorular','tuzak'],
['git:cikmis','Çıkmış sorular','Soru çöz, Çıkmış sorular sekmesi','ÖSYM kitapçıklarına bağlantı ve yanıt girişi','cikmis|osym sorulari|gecmis yil|onceki yil'],
['git:deneme','Deneme sınavı','menüde Deneme','tam ve bölüm denemeleri, eski sonuçlar ve raporlar','deneme|sinav coz|rapor'],
['git:kagit','Kâğıt test hazırla','Deneme, Kâğıt test sekmesi','istediğin konulardan yazdırılacak test','kagit test|test hazirla|kendi test|konu test yazdir'],
['git:plan','Çalışma planı','menüde Plan ve hedef','Günlük program, bütün günler ve soru sıraları','90 gun|program|calisma plan|planim|takvim'],
['git:yol','Sınava kadar','Plan ve hedef, Sınava kadar sekmesi','hafta hafta konular ve deneme takvimi','sinava kadar|calisma yolu|hafta hafta|deneme takvim'],
['git:hedef','Puan hedefi','Plan ve hedef, Puan hedefi sekmesi','puan tahmini, bölüm tabanları, tercih listesi','puan|taban|tercih|onlisans|ortalama gir|obp'],
['git:defter','Yanlış defteri','menüde Yanlış defteri','yanlış ve boş sorular, süzme, silme','yanlis defter|yanlislarim|yanlis yaptig|yanlis soru|hatalarim|bos biraktig|defter'],
['tekrarBasla','Yanlış tekrarına başla','Yanlış defteri','bugün tekrarı gelen yanlışlar','tekrar et|yanlis tekrar|tekrar coz'],
['ftAc','Kitaptan soru ekle','Yanlış defteri','kitaptaki sorunun fotoğrafını deftere ekler','kitaptan soru|soru ekle|fotografla soru'],
['git:iler','İlerleme','Rapor ve ilerleme, İlerleme sekmesi','başarı grafikleri, tahmini net','ilerleme|istatistik|grafik|tahmini net|kac soru cozdum|netim'],
['git:karne','Günlerim ve rapor','menüde Rapor ve ilerleme','seçilen tarihlerde ne yapıldığı, haftalık rapor, başlanan gün','karne|haftalik ozet|haftalik rapor|rapor|gecmis gun|onceki gun|dun ne yap|ne zaman basla|tarih araligi'],
['dinAc','Dinleyerek tekrar','konu sayfasındaki Dinle düğmesi','konu özetlerini sesli okur','dinle|sesli tekrar|sesli oku'],
['git:ai','Yapay zekâ koçu','menüde Yapay zekâ koçu','koç sohbeti','koc sayfa|yapay zeka kocu|sohbet'],
['ayarAc:gorunum','Görünüm ayarları','Ayarlar, Görünüm','tema, renk, menü rengi, yazı boyutu','tema|renk|yazi boyut|gorunum|menu reng|yazi buyu|yazi kucul|karanlik|koyu mod'],
['ayarAc:profil','Profil ve hedef ayarları','Ayarlar, Profil ve hedef','ad, sınav tarihi, günlük soru ve net hedefi','profil|gunluk hedef|hedef net|sinav tarih|adimi degis|soru hedef'],
['ayarAc:bildirim','Bildirim ayarları','Ayarlar, Bildirimler','hatırlatma saati ve sıklığı','bildirim|hatirlat'],
['ayarAc:yz','Yapay zekâ ayarları','Ayarlar, Yapay zekâ','Gemini ya da Claude anahtarı ekleme, model seçme','api anahtar|gemini|claude|yapay zeka ekle|yapay zeka ayar|yapay zeka anahtar|model degis'],
['ayarAc:esit','Telefon ve eşitleme','Ayarlar, Telefon ve eşitleme','bağlantı kodu, bağlı cihazlar','telefon|esitle|baglanti kod|qr|iphone|cihaz'],
['ayarAc:surum','Sürüm ve güncelleme','Ayarlar, Sürüm ve güncelleme','yeni sürüm denetleme','guncelle|surum|yenilik'],
['ayarAc:yedek','Yedek ve veri','Ayarlar, Yedek ve veri','yedek alma, geri yükleme, sıfırlama','yedek|geri yukle|sifirla|verilerimi sil'],
['ayarAc:kisayol','Klavye kısayolları','Ayarlar, Klavye kısayolları','kısayol listesi','kisayol|klavye'],
['git:ayar','Ayarlar','menüde Ayarlar','bütün ayarlar','ayarlar']];
/* koçun doğrudan yapabildiği, geri alınabilen değişiklikler. Silme, sıfırlama ve bağlantı kesme burada yoktur; onlar için yalnız sayfası açılır */
const YAPAR=/^(gorS:mod:(acik|koyu|sistem)|gorS:renk:(mavi|turkuaz|yesil|mor|grafit)|gorS:yan:(mavi|lacivert|turkuaz|yesil|mor|grafit)|gorS:olcek:(0\.9|1|1\.1|1\.25)|hedefKoy:(hedefSoru|hedefNet):\d{1,3}|esElle|gunBak|soruAc:[\w.-]+:\d+|kalip:\w+|notPdf:[a-z]{2}|kapat)$/;
const yerAd=e=>YER.find(y=>y[0]===e);
Object.assign(ACT,{
ayarAc:k=>{if(!AYB.some(x=>x[0]===k))k='gorunum';AY.s=k;git('ayar')},
hedefKoy:(k,v)=>{const n=k==='hedefNet'?Math.min(120,Math.max(5,+v)):Math.min(300,Math.max(5,+v));if(!n||!['hedefSoru','hedefNet'].includes(k))return;const e=A()[k];ayar({[k]:n});ciz();tost(`${k==='hedefNet'?'Hedef net':'Günlük soru hedefi'} ${e} yerine ${n} oldu. Ayarlar, Profil ve hedef bölümünden değiştirebilirsin.`)},
soruAc:(...a)=>{const u=a.filter(x=>typeof x==='string').join(':'),q=soruBulU(u);if(!q)return tost('Bu soru bulunamadı.','hat');const e=S.cz.filter(x=>x.uid===u).pop();pencereAc(`<div class="vbas"><h2>${esc(q.name||DGS.T[q.topic].n)}</h2><button class="ib" data-do="kapat" aria-label="Kapat">${ic('car')}</button></div><p class="kucuk-y">${esc(DGS.T[q.topic].n)}${e?`, ${tarih(e.gun)} tarihinde ${e.ok===1?'doğru':e.ok===0?'yanlış':'boş'}`:''}</p><div class="soa"><div class="m">${qh(q)}</div>${q.svg?`<div class="sk">${q.svg}</div>`:''}${q.tbl||''}<ol class="soo">${q.opts.map((o,i)=>`<li><b>${HRF[i]})</b> ${oh(q,o)}</li>`).join('')}</ol><details class="gnn"><summary>Çözümü göster</summary>${q.steps.map(s=>`<p>${qh({...q,q:s})}</p>`).join('')}<p><b>Yanıt: ${HRF[q.ans]}</b></p></details></div><div class="sira son">${btn('Bu soruyu çöz','soruCoz:'+u,'ana')}${DGS.byId[q.pid]?btn('Aynı kalıptan 10 soru','kalip:'+q.pid,'ikin'):''}</div>`)},
soruCoz:(...a)=>{const q=soruBulU(a.filter(x=>typeof x==='string').join(':'));if(!q)return;kapat();baslat({ad:q.name||'Bulunan soru',mod:'test',Q:[q]})}});
/* --- daha önce karşılaşılan soruyu bulma --- */
const _sb=new Map;
function soruBulU(u){if(S.df[u])return S.df[u].q;if(S.kv.fav[u]?.q)return S.kv.fav[u].q;if(_sb.has(u))return _sb.get(u);let q=null;const i=u.lastIndexOf(':'),p=u.slice(0,i);if(DGS.byId[p])try{q=DGS.make(p,+u.slice(i+1))}catch{}_sb.set(u,q);return q}
const soruDuz=q=>duz2(q.q);const duz2=s=>String(s).replace(/<[^>]+>/g,' ').replace(/\$|\\[a-zA-Z]+|[{}]/g,' ').replace(/\*\*/g,'').replace(/\s+/g,' ').trim();
const BOS=new Set('bir bu su o ve ile icin mi mu ben bana beni benim sen hani var vardi olan soru soruyu sorusu sorusunu sorular sorulari sorularini bul bulur bulamiyorum bulamadim bulsana nerede nerde nereden nerden ac acar misin acsana goster gotur git gitmek istiyorum lazim nasil hangi sayfasi sayfasini sayfayi yer yeri konu konusu konusunu konusuna cozdugum cozmustum cozdum gecen dun bugun daha once ara arat tane bi de da ne en cok kalip kalibi kalibini test testi tikla coz cozmek cozeyim cozelim ornek ornegi uygulama uygulamada icinde'.split(' '));
const kokler=v=>sadeM(v).split(/[^a-z0-9]+/).filter(w=>(w.length>2||/^\d+$/.test(w))&&!BOS.has(w)&&!/^problem/.test(w)).map(w=>/^\d+$/.test(w)||w.length<5?w:w.slice(0,Math.max(4,w.length-2)));
/* bütün köklerin en az üçte ikisi geçmeli; tek kök varsa o geçmeli */
const puanla=(K,m,e=.66)=>{const z=sadeM(m);let n=0;for(const k of K)if(/^\d+$/.test(k)?new RegExp(`(^|\\D)${k}(\\D|$)`).test(z):new RegExp('(^|[^a-z0-9])'+k).test(z))n++;return n/K.length>=e?n/K.length:0};
function kalipAra(v,n=6,e=.5){const K=kokler(v);if(!K.length)return[];return DGS.patterns.map(p=>[puanla(K,p.name,e)*2+puanla(K,p.name+' '+DGS.T[p.topic].n,e),p]).filter(x=>x[0]).sort((a,b)=>b[0]-a[0]).slice(0,n).map(x=>x[1])}
function soruAra(v,n=4){const K=kokler(v);if(!K.length)return[];const U=[...new Set([...S.cz.slice(-1500).reverse().map(x=>x.uid),...Object.keys(S.df),...Object.keys(S.kv.fav)])].filter(Boolean),L=[];for(const u of U){const q=soruBulU(u);if(!q)continue;const p=puanla(K,soruDuz(q)+' '+q.opts.map(duz2).join(' '));if(p)L.push([p,u,q])}return L.sort((a,b)=>b[0]-a[0]).slice(0,n)}
/* --- anında yanıt --- */
const eyB=(e,y)=>`{{${e}|${String(y).replace(/[{}|$]/g,' ').replace(/\s+/g,' ').trim().slice(0,58)}}}`;
function yerAra(v){const z=' '+sadeM(v).replace(/[^a-z0-9]+/g,' ')+' ';return YER.map(y=>[Math.max(0,...y[4].split('|').map(k=>z.includes(' '+k)?k==='ayarlar'?1:k==='yazdir'?5:k.length:0)),y]).filter(x=>x[0]).sort((a,b)=>b[0]-a[0]).map(x=>x[1])}
/* döner: {t:yanıt, git:eylem} ya da null (o zaman yapay zekâya sorulur) */
function yonYerel(v){const z=sadeM(v).replace(/[^a-z0-9]+/g,' ').trim();if(z.length>110)return null;
const git=/(^| )(ac|acar misin|acsana|acabilir misin|gotur|goturur musun|gidelim|gir|git|gec|goster|gostersene)$/.test(z),ner=git||/(^| )(nerede|nerde|nereden|nerden|neresi|nereye|hangi sayfa\w*|hangi bolum\w*|bulam\w*|goremiyorum|goremedim|nasil (ac|gid|gir|bul|yazdir|degis|ulas|al)\w*|gitmek ist\w*|acmak ist\w*|neyi sec\w*)( |$)/.test(z);
/* doğrudan yapılabilen ayarlar */
let m;const emir=/(^| )(yap|yapar misin|yapsana|olsun|gec|ayarla|ac|cevir|degistir)$/.test(z);
if(emir&&/(koyu|karanlik|gece)/.test(z)&&/(tema|mod|ekran|yap|gec|ac)/.test(z))return{t:'Koyu temaya geçtim. Geri almak istersen:\n\n'+eyB('gorS:mod:acik','Açık temaya dön'),git:'gorS:mod:koyu'};
if(emir&&/(acik|aydinlik|beyaz) (tema|mod)/.test(z))return{t:'Açık temaya geçtim. Geri almak istersen:\n\n'+eyB('gorS:mod:koyu','Koyu temaya dön'),git:'gorS:mod:acik'};
if(emir&&(m=/gunluk\D*hedef\D*(\d{1,3})|gunde (\d{1,3}) soru/.exec(z))){const n=+(m[1]||m[2]);if(n>=5&&n<=300)return{t:`Günlük soru hedefini ${n} yaptım.\n\n`+eyB('ayarAc:profil','Hedef ayarlarını aç'),git:'hedefKoy:hedefSoru:'+n}}
/* soru arama */
const soruMu=/(^| )(soru|soruyu|sorusu|sorusunu|sorular\w*|kalip\w*)( |$)/.test(z),ara=/(^| )(bul|bulur musun|bulsana|ara|arat|bulam\w*|nerede|nerde|hani|goster|ac|cozmustum|cozdugum|lazim|istiyorum)( |$)/.test(z);
const Y=yerAra(v);
if(soruMu&&ara&&kokler(v).length&&!(Y.length&&/cikmis|yanlis|favori|cerez|tuzak|kitaptan|yazdir|cikti|bugun|gunun/.test(z))){const E=soruAra(v,3),P=kalipAra(v,E.length?2:4);if(E.length||P.length)return{t:`${E.length?'Daha önce karşılaştığın şu sorular uyuyor:\n\n'+E.map(x=>eyB('soruAc:'+x[1],soruDuz(x[2]))).join('\n')+'\n\n':''}${P.length?(E.length?'Aynı türden yeni soru çözmek istersen:':'Şu soru kalıpları uyuyor. Bastığın kalıptan 10 soru açılır:')+'\n\n'+P.map(p=>eyB('kalip:'+p.id,p.name)).join('\n'):''}`}}
if(!ner&&!(/(^| )(yazdir\w*|cikti al\w*)( |$)/.test(z)&&Y.length))return null;
/* konu sayfası: adı geçen konu, bir sayfa adından daha belirginse */
const KK=kokler(v).filter(k=>!/^(anlat|ders)/.test(k)),TL=Object.values(DGS.T).map(t=>[puanla(kokler(t.n),z,1)||(KK.length?puanla(KK,t.n,1):0),t]).filter(x=>x[0]).sort((a,b)=>b[1].n.length-a[1].n.length).map(x=>x[1]),tam=TL.find(t=>puanla(kokler(t.n),z,1)),T=tam||TL[0]||(KK.length&&!Y.length?DGS.T[kalipAra(v,1,1)[0]?.topic]:null);
if(!tam&&TL.length>1&&!Y.length)return{t:'Bu ada uyan birden çok konu var:\n\n'+TL.slice(0,4).map(t=>eyB('git:konu:'+t.id,t.n)).join('\n')};
if(T&&!(Y.length&&Y[0][4].split('|').some(k=>k.length>7&&z.includes(k))))return{t:`**${T.n}**, Dersler sayfasında.\n\n${eyB('git:konu:'+T.id,T.n+' konusunu aç')}\n${eyB('adim:'+T.id,'Adım adım anlatım')}\n${eyB('konuTest:'+T.id+':10:0','10 soru çöz')}`,...(git?{git:'git:konu:'+T.id}:{})};
if(!Y.length)return null;const y=Y[0];
return{t:`**${y[1]}**: ${y[2]}. ${y[3][0].toLocaleUpperCase('tr')+y[3].slice(1)}.\n\n${Y.slice(0,git?1:3).map(a=>eyB(a[0],a[1])).join('\n')}`,...(git?{git:y[0]}:{})}}
/* yapay zekâya giden kılavuz: yerlerin tamamı ve o mesaja uyan kalıplarla sorular */
const yonKilav=()=>`UYGULAMANIN YERLERİ (eylem = ad; yeri; ne işe yarar). Menü: ${MENU.map(x=>x[1]).join(', ')}; telefonda bir bölümü “Diğer” altındadır.\n${YER.map(y=>`${y[0]} = ${y[1]}; ${y[2]}; ${y[3]}`).join('\n')}\nKONU EYLEMLERİ (KONU yerine kimlik): git:konu:KONU (konu sayfası), adim:KONU (adım adım anlatım), ornek:KONU (çözümlü örnek), konuTest:KONU:10:0 (10 soru), notPdf:KONU (not çıktısı), kalip:KALIP (o kalıptan 10 soru), karma:20.\nAYAR DEĞİŞTİREN EYLEMLER: gorS:mod:acik|koyu|sistem yerine tek seçenek yaz (ör. gorS:mod:koyu), gorS:renk:mavi, gorS:yan:lacivert, gorS:olcek:1.1 (yazı boyutu: 0.9, 1, 1.1, 1.25), hedefKoy:hedefSoru:50, hedefKoy:hedefNet:45, esElle (şimdi eşitle), gunBak (güncelleme denetle).\nKURALLAR: Öğrenci bir yeri, soruyu ya da ayarı soruyorsa ilk cümlede nerede olduğunu söyle ve hemen altına düğmesini koy; öğrenci düğmeye basınca oraya gider. En çok 3 düğme, her biri ayrı satırda ve tam olarak {{eylem|Düğme yazısı}} biçiminde; örnek: {{git:plan|Planı aç}}. Listede olmayan sayfa, düğme ya da özellik uydurma; yoksa “bu uygulamada yok” de ve en yakın yeri göster. Silme ve sıfırlama işlemini kendin yapma, sayfasını aç. Konu sorusunda düğme koyma; önce kısa ve doğrudan yanıtı ver, sonra gerekiyorsa açıkla. “Neden” diye sorulursa kart kullanma: nedenini günlük dille iki üç cümleyle anlat, öğrencinin yazdığı sayılarla küçük bir örnek ver. Öğrenci önceki yanıtını soruyorsa ona bağlı kal, yazdığı sayı öncekiyle uyuşmuyorsa bunu nazikçe belirt. Selamlaşmaya bir iki cümleyle karşılık ver.\nKONU kimlikleri: `;
function yonEk(v){const P=kalipAra(v,8,.3),E=/soru|coz/.test(sadeM(v))?soruAra(v,4):[];return(P.length?`\nBU MESAJA UYAN KALIPLAR: ${P.map(p=>`kalip:${p.id} = ${p.name}`).join('; ')}`:'')+(E.length?`\nÖĞRENCİNİN DAHA ÖNCE GÖRDÜĞÜ UYAN SORULAR: ${E.map(x=>`soruAc:${x[1]} = ${soruDuz(x[2]).slice(0,90)}`).join('; ')}`:'')}
