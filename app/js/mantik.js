/* Öğrenerek ilerleme: her sayısal çözümde yolun neden işe yaradığı ve küçük bir “ya şöyle olsaydı” sorusu.
   Yanlış tekrarında aynı soru değil, aynı mantığın sayıları değişmiş hâli gelir; yanıt ezberlenemez.
   Metinler bu uygulama için yazıldı. Satır biçimi: numara neden | soru | yanıt */
(D=>{D.MN={};const M=(y,s)=>s.trim().split('\n').forEach(l=>{const i=l.indexOf(' ');D.MN[(y?y+'-':'')+l.slice(0,i)]=l.slice(i+1).split(' | ').map(x=>x.trim())});
M(2026,`
1 Bölmek, kaç tane sığdığını sormaktır. Yarıma bölünce sayı iki katına çıkar; ters çevirip çarpmak bunun kısa yazımıdır. | 3 sayısını 1/4’e bölersen kaç olur, neden büyür? | 12. Çünkü 3’ün içinde 12 tane çeyrek vardır.
2 Üs, tabanın kaç kez çarpıldığını sayar. Bölerken ortak çarpanlar götürüldüğü için üsler çıkarılır; eksiler ikişer ikişer çarpılınca artı olur. | (−2)⁴ ile −2⁴ aynı mı? | Hayır. İlki 16, ikincisi −16; ikincisinde kuvvet yalnız 2’nindir.
3 √a, kendisiyle çarpılınca a veren sayıdır. Payı ve paydayı aynı sayıya bölmek kesrin değerini değiştirmez, bu yüzden kök içini de birlikte küçültebilirsin. | √50 : √2 kaçtır? | √25, yani 5.
4 Pay ve paydayı aynı sayıyla çarpmak kesri değiştirmez. Virgülü ikisinde de aynı kadar kaydırmak, ikisini de 10’un aynı kuvvetiyle çarpmaktır. | 0,6 : 0,03 kaçtır? | 60 : 3, yani 20.
5 Her basamakta en çok 9 durabilir, fazlası soldakine elde olarak geçer. Bilinmeyeni az olan basamakta seçenek de azdır, bu yüzden oradan başlanır. | İki rakamın toplamının birler basamağı 3 ise toplam kaç olabilir? | 3 ya da 13. Rakamlar toplamı 18’i geçemez.
6 0 ile 1 arasındaki bir sayıyı kendisiyle çarpmak onun bir parçasını almaktır, sonuç küçülür. 1’den büyük sayıda ise büyür. | x = 1/2 için x, x² ve x³ nasıl sıralanır? | x³ < x² < x: 1/8, 1/4, 1/2.
7 Paydalar aynıysa parçaların boyu aynıdır; eşitlik için parça sayılarının, yani payların eşit olması yeter. | x/3 = 5/6 ise x kaçtır? | 2x/6 = 5/6 olur; x = 5/2.
8 Çift sayının içinde 2 çarpanı vardır, çarpıma girince sonuç da çift olur. Çarpımın tek çıkması için hiçbirinde 2 bulunmaması gerekir. | a · b tek ise a + b nedir? | Çift. İkisi de tektir, iki tekin toplamı çifttir.
9 Mutlak değer sıfıra uzaklıktır, uzaklık eksi olamaz. İçi eksiyse işaretini değiştirmek onu artı yapar. | x < 3 ise |x − 3| nasıl açılır? | 3 − x. Çünkü x − 3 eksidir.
10 Artı sayılarda büyük olanın karesi de büyüktür. Kare almak kökü kaldırır ama sırayı bozmaz. | 2√3 mü büyük, 3√2 mi? | 3√2. Kareleri 12 ve 18.
11 Aynı üslü sayı ortak nesne gibidir: 3 elma ile 6 elma 9 elmadır. Ortak paranteze almak bu saymadır. | 2⁵ + 2⁶ kaç tane 2⁵ eder? | 3 tane. 2⁶, iki tane 2⁵’tir.
12 Kesişimdeki eleman iki kümede de sayılır. Önce orayı doldurmak, aynı kişiyi iki kez saymanı önler. | 10 kişi çay, 8 kişi kahve, 3 kişi ikisini de içiyorsa kaç kişi vardır? | 15. 10 + 8 − 3.
13 Fonksiyon bir makinedir: parantezin içi girendir. İçini istediğin sayı yapan x’i bulursan makineye tam o sayıyı vermiş olursun. | f(2x + 1) = 5x ise f(7) kaçtır? | 15. 2x + 1 = 7 için x = 3 olur.
14 10, 5’e tam bölündüğü için kalanı yalnız birler basamağı belirler. 10, 100, 1000 sayılarının 9’dan kalanı 1 olduğundan 3 ve 9’da rakam toplamına bakılır. | Bir sayının 4’e bölünmesinde neden son iki basamak yeter? | 100, 4’e tam bölünür; gerisi yüzlüktür.
15 Rakamın değeri yerine bağlıdır: ab sayısı a tane onluk, b tane birliktir. Açınca basamak sorusu sıradan bir denkleme döner. | ab + ba neyin katıdır? | 11’in. 10a + b + 10b + a = 11(a + b).
16 Yeni tanım, bir kuralın kısa adıdır. Küçük örnek kuralı gösterir; sırayla denemek de hiçbir olasılığı atlamamanı sağlar. | Rakamları toplamı kendisinin yarısı olan iki basamaklı sayı kaçtır? | 18. 10a + b = 2(a + b), yani 8a = b.
17 Kesir bir bütünün parçasıdır. Bütünü paydanın katı seçince her parça tam sayı çıkar, bütün hesabı bozmaz. | Yarısı ve üçte biri sorulan bir bütüne ne dersin? | 6x. Yarısı 3x, üçte biri 2x olur.
18 Birinden çıkan ötekine gider, toplam değişmez. Değişmeyeni bulmak denklemi kuran şeydir. | Ali Can’a 5 verince eşitleniyorlarsa Ali’nin fazlası kaçtı? | 10. Biri 5 azalır, öteki 5 artar.
19 Yüzde, bütünün 100 eş parçaya bölünmüş hâlidir. Bütüne 100x deyince %30 doğrudan 30x olur. | Bir şeyin %40’ı 12 ise tamamı kaçtır? | 30. %10’u 3’tür.
20 Herkes aynı hızda yaşlanır, bu yüzden yaş farkı hiç değişmez. Farkı bilen geçmişi de geleceği de bilir. | Baba 40, oğul 10 yaşında. Baba kaç yaşındayken oğlunun 3 katıdır? | 45. Fark hep 30’dur; oğul 15 olur.
21 Yol, hız ile sürenin çarpımıdır. Süreler aynıysa iki kat hızlı giden iki kat yol alır. | İki kişi karşı karşıya yürürse aradaki yol neden hızların toplamı kadar kapanır? | Bir saatte ikisi de kendi hızı kadar yaklaşır.
22 Az seçenek az deneme demektir. En kısıtlı yerden başlamak yanlış yolu erken gösterir. | 7’nin katı olan iki basamaklı sayılardan birler basamağı 5 olan hangisidir? | 35. Tek seçenek odur.
23 İki durumda değişen tek şey, sonucu değiştiren şeydir. Listeleri karşılaştırmak bu farkı bulmaktır. | Üç kişiden ikisinin yeri belliyse üçüncü için neden bilgi gerekmez? | Geriye tek yer kalır.
24 Aynı anda olamayan durumlar toplanır, arka arkaya yapılan seçimler çarpılır. | 3 gömlek ve 2 pantolonla kaç kıyafet olur? | 6. Her gömlek 2 pantolonla giyilir.
25 Olasılık, istediğin durumların bütün durumlar içindeki payıdır. İkisini aynı biçimde saymak gerekir. | İki zarda toplamın 3 olma olasılığı kaçtır? | 2/36. (1,2) ve (2,1) ayrı durumlardır.
26 “En çok kaç tane” sorusunda sayılar sırayla büyür, sınırı bir kez aşınca gerisi de aşar. Durmak bu yüzden güvenlidir. | 50’den küçük kaç tane sıfırdan büyük tam kare vardır? | 7. 7² = 49, 8² = 64.
27 İçteki işlemin sonucu dıştakinin girdisidir. İç değeri tek bir harf sayınca iki basamaklı soru iki kolay soruya ayrılır. | Her sayıya 1 fazlasını veren işlem iki kez uygulanıp 9 çıktıysa başta kaç vardı? | 7. 9’dan geriye iki adım.
28 Yüzdelerin toplamı hep 100’dür. Bilineni düşünce kalan yüzde, kalan kişilerin payıdır. | %40’ı çıkınca kalan, biri ötekinin 2 katı iki parçaysa bunlar yüzde kaçtır? | %40 ve %20.
29 Yüzde oran, kişi sayısı miktardır. Farklı bütünlerin yüzdeleri toplanamaz, kişi sayıları toplanır. | 20 kişinin %50’si ile 40 kişinin %25’i eşit mi? | Evet, ikisi de 10 kişidir.
30 Toplam, parçaların toplamıdır. Bilinen parçayı çıkarınca kalan yalnız bilinmeyene aittir. | 3 kutu 6’lı, kalanı 4’lü paketten 38 ürün varsa kaç 4’lü paket vardır? | 5. 38 − 18 = 20.
31 Gelir, adet ile birim fiyatın çarpımıdır. Üçünden ikisi belliyse üçüncüsü bölmeyle çıkar. | 120 lira gelir 8 paketten geldiyse biri kaç liradır? | 15 lira.
32 Yeni toplam, eskiye ekleneni katınca çıkar. Dairede açılar da miktarlarla aynı oranda büyür. | 200’e 100 eklenirse eklenenin yeni dairedeki açısı kaçtır? | 120°. 300’ün üçte biridir.
33 İki dairenin 360 derecesi farklı bütünlerdir. Bu yüzden aynı açı aynı miktar demek değildir, iki ayrı harf kullanılır. | 90° bir dairede 50 kişi, ötekinde 80 kişiyse toplamlar kaçtır? | 200 ve 320.
34 Herkesi yalnız bir gruba koyunca kimse iki kez sayılmaz, grup gelirleri rahatça toplanır. | 12 kişi 10, 5 kişi 10 + 20 lira ödediyse gelir kaçtır? | 270 lira. 120 + 150.
35 Gelir, kişi ile ücretin çarpımıdır. Ücret 3 kat olunca aynı gelir için kişi üçte bire iner. | Ücreti 2 kat olan yerin geliri 6 katsa kişi sayısı kaç kattır? | 3 kat.
36 Fazla para, fazladan ödeyen kişiler yüzünden oluşur. Kişi başı farka bölmek o kişileri saymaktır. | Kişi başı 5 lira fazla, toplam 60 lira fazlaysa kaç kişidir? Bunlar grubun üçte biriyse grup kaç kişidir? | 12 kişi; grup 36 kişi.
37 Çarpım, çarpanlarını ele verir. 7 ya da 5 varsa hangi rakamın kullanıldığı hemen bellidir. | Üç farklı rakamın çarpımı 35 ise rakamlar nedir? | 1, 5 ve 7.
38 En küçük toplam, en az farklı biçimde yazılır. Az biçim kesin bilgi demektir. | İki farklı sıfırsız rakamın toplamı 3 ise rakamlar kesin mi? | Evet, 1 ve 2.
39 Toplamada sıra sonucu değiştirmez. Yalnız toplam soruluyorsa hangi rakamın hangi kutuda olduğu önemsizdir. | a + b = 9 biliniyorsa a’yı bilmeden 2a + 2b bulunur mu? | Evet, 18.
40 Her hamle bir öncekine bağlıdır. Yazarak ilerlemek ara sonucu kaybetmeni önler. | İki kişi sırayla 1’den 9’a kadar sayıları alırsa ilk başlayan kaç sayı alır? | 5. Tek sıralar onundur.
41 Tek ve çift ayrımı, kuralın hangi kolunun çalışacağını söyler. Sonuçtan bu kolu tanıyınca seçenek yarıya iner. | Tekse 1 ekle, çiftse 2’ye böl kuralında 8 hangi sayılardan gelir? | 7’den ve 16’dan.
42 Sondan geri gidince yalnız gerçekten sonuca varan yollar kalır. Baştan gidince boş yolları da denersin. | Her adımda sayıyı 2 katına çıkarıp 3 adımda 40’a varan oyun kaçla başladı? | 5. 40, 20, 10, 5.
43 Üçgende eşit kenarların karşısındaki açılar eşittir. Dış açı ile yanındaki iç açı 180° eder, öteki iki iç açı da onu 180°’ye tamamlar; bu yüzden dış açı ikisinin toplamıdır. | Tepe açısı 40° olan ikizkenarın taban açısı kaçtır? | 70°.
44 Açıları aynı olan üçgenler birbirinin büyütülmüşüdür, kenarlar aynı oranda büyür. Alan iki yönde büyüdüğü için oranın karesi kadar artar. | Kenarları 3 katına çıkan üçgenin alanı kaç katına çıkar? | 9 katına.
45 Üçgenin alanı taban ile yüksekliğin çarpımının yarısıdır. Yükseklik aynıysa farkı yalnız taban yaratır. | Aynı yükseklikte tabanı 2 ve 5 olan iki üçgenin alan oranı nedir? | 2/5.
46 Eş parçayı taşımak şeklin alanını değiştirmez. Altıgen, merkezinden 6 eşkenar üçgene ayrıldığı için her alan üçgen sayısıyla anlatılır. | Altıgende merkezden çizilen 6 üçgenin 2’si boyalıysa boyalı oran kaçtır? | 1/3.
47 Merkez açı yayın kendisini görür. Çevre açıyı yarıçaplarla ikizkenar üçgenlere bölersen onun yarısı çıkar. | Çapı gören çevre açı neden 90°? | Çap 180°’lik yayı görür, yarısı 90°’dir.
48 En son konan parçanın üstünde başka bir şey yoktur, bu yüzden bütün hâlde görünür. | Tam görünen iki parça varsa hangisi en son kondu? | Bilinemez. Birbirine değmiyorlarsa ikisi de olabilir.
49 Yapışan iki yüz görünmez olur. Küpü üste koyunca üst yüzü kapattığı kadar alanı açar, artan yalnız yan yüzleridir. | Büyük küpün üstüne kenarı 2 olan küp konursa yüzey ne kadar artar? | 16. 4 yan yüz, her biri 4.
50 Eğim, sağa bir adım gidince ne kadar yükseldiğindir. Paralel doğrular aynı biçimde yükseldiği için eğimleri eşittir. | y = 3x + 2 ile 6x − 2y = 5 paralel mi? | Evet. İkincide de eğim 3’tür.`);
M(2025,`
1 Ters çevirip çarpmak, alttaki parçadan üsttekinin içinde kaç tane olduğunu saymaktır. İç içe kesirde bunu en alttan yukarı tekrarlarsın. | 1 : (1 + 1/2) kaçtır? | 2/3. 1 : 3/2.
2 Üsler aynıysa çarpanları eşleştirebilirsin: 2³ · 5³ içinde üç tane 2 · 5 vardır, yani 10³. | 4⁵ · 25⁵ kaçın kuvvetidir? | 100⁵, yani 10¹⁰.
3 (a − b)(a + b) çarpımında ortadaki terimler birbirini götürür. Köklü ifadede geriye kalan kareler kökü yok eder. | (√7 − 2)(√7 + 2) kaçtır? | 3. 7 − 4.
4 Faktöriyel, küçüğünü içinde taşır: 7! = 7 · 6!. Büyüğü küçüğe kadar açınca ortak kısım sadeleşir. | 8! : 6! kaçtır? | 56. 8 · 7.
5 Çarpımın son rakamını yalnız son rakamların çarpımı belirler; ötekiler onluktur, birlere dokunmaz. | 37 · 48 işleminin son rakamı kaçtır? | 6. 7 · 8 = 56.
6 Aynı basamaktaki eşit rakamlar farkı değiştirmez. Büyük küçük ilişkisini soldan ilk farklı basamak belirler. | 4A7 < 457 ise A en çok kaç olabilir? | 4. A = 5 olsa sayılar eşit olurdu.
7 Tam karenin kökü tam sayıdır. Kareler hep büyüyerek gittiği için sınırı aşınca durabilirsin. | √x tam sayı ve x iki basamaklıysa kaç x vardır? | 6. 16, 25, 36, 49, 64, 81.
8 Çift bir terim eklemek tekliği değiştirmez. Bu yüzden 2a gibi terimleri silip kalana bakabilirsin. | 2a + b tek ise b nedir? | Tek. 2a hep çifttir.
9 Bir ifadenin her zaman doğru olmadığını göstermek için tek bir ters örnek yeter. Sayı vermek bu örneği aramaktır. | “a < b ise a² < b²” hep doğru mu? | Hayır. a = −3, b = 1 için 9 < 1 olmaz.
10 Eksiyle çarpınca sayılar sıfırın öte yanına geçer; büyük olan küçük olur. Yön bu yüzden değişir. | −2x < 6 ise x için ne dersin? | x > −3.
11 Taban çarpanlarına ayrılınca üs her çarpana dağılır: 6ˣ = 2ˣ · 3ˣ. Böylece verilen parçaları yerine koyabilirsin. | 2ˣ = a, 3ˣ = b ise 12ˣ nedir? | a² · b. 12 = 2 · 2 · 3.
12 Ortadaki sayı, sıralayınca iki yanında eşit sayıda sayı kalandır. Bilinmeyenin yeri belli değilse her yer ayrı durumdur. | 3, 8, x sayılarının ortancası x ise x hangi aralıktadır? | 3 ile 8 arasında, uçlar dahil.
13 f(3) tek bir sayıdır, hangi yoldan gelirsen gel aynı çıkar. İki ayrı yazımı bu yüzden birbirine eşitleyebilirsin. | f(x) + f(2) = 3x ise f(2) kaçtır? | 3. x = 2 koyunca 2f(2) = 6.
14 Bölünebilme kuralları 10’un kuvvetlerinden gelir. 5 için birler, 4 için son iki basamak yeter, gerisi tam bölünür. | Son rakamı 7 olan sayının 5’ten kalanı kaçtır? | 2.
15 Her rakam onlar basamağında 10, birler basamağında 1 kat sayılır. Bütün sayıları toplayınca katsayılar ortak çıkar. | a, b, c farklı rakamlarıyla yazılan rakamları farklı bütün iki basamaklı sayıların toplamı nedir? | 22(a + b + c). Her rakam 2 kez onlar, 2 kez birler olur.
16 Rakam toplamı 10 olunca birler 0 yazılır, 1 elde gider. Bu eşik, hangi rakamın değişeceğini söyler. | 5 eklenince onlar basamağı değişen rakamlar hangileridir? | 5, 6, 7, 8 ve 9.
17 Bütün ikiye ayrılırsa biri x, öteki toplam − x olur. Böylece iki bilinmeyen yerine tek harf kalır. | 30 kişinin x’i kızsa ve kız, erkeğin 2 katıysa x kaçtır? | 20. x = 2(30 − x).
18 Boyayınca bilye yok olmaz, renk değiştirir. Biri ne kadar azalırsa öteki o kadar artar, toplam aynı kalır. | 6 kırmızı ve 12 mavi var. Eşitlemek için kaç mavi kırmızıya boyanır? | 3. Toplam 18, her biri 9 olur.
19 İki durumun farkı, arada değişen parçanın etkisidir. Etkiyi bilince tamamını orantıyla bulursun. | Dosyanın yarısı doluluğu %6 artırdıysa tamamı ne kadar artırır? | %12.
20 Yıl, doğum yılı ile yaşın toplamıdır. Büyük olan daha önce doğduğu için doğum yılı daha küçüktür. | Biri 5 yaş büyükse doğum yılı ne kadar farklıdır? | 5 küçüktür.
21 Yol yalnız hareket ederken alınır. Mola süreyi uzatır ama yolu uzatmaz, bu yüzden ayrı yazılır. | Saatte 60 km hızla 90 km giden ve 20 dakika mola veren kaç dakikada varır? | 110 dakika.
22 Açı da yüzde de bütünün payını gösterir: 360° ile %100 aynı şeydir. Birinden ötekine orantıyla geçilir. | 72° yüzde kaçtır? | %20.
23 Bir şıkkı elemek için bir özelliği tutmaması yeter. Doğru şık ise bütün özellikleri tutmalıdır. | Çift ve 3’ün katı olan sayı neyin katıdır? | 6’nın.
24 “En az 2”, 2 ya da daha çok demektir. Bu durumlar aynı anda olamaz, bu yüzden ayrı sayılıp toplanır. | 4 kişiden en az 3’ünü seçmenin kaç yolu vardır? | 5. 4 + 1.
25 Payda bütün durumları, pay istenenleri sayar. İki sayımda da sıraya bakıp bakmadığın aynı olmalıdır. | 1’den 6’ya kadar sayılarda 6’yı bölen seçme olasılığı kaçtır? | 4/6. 1, 2, 3 ve 6.
26 Asal sayının 1 ve kendisinden başka böleni yoktur. Rakam toplamı 3’ün katıysa sayı 3’e bölünür, asal olamaz. | 57 asal mı? | Hayır. 3 · 19.
27 Sonuçtan geriye gitmek, kuralı tersine çalıştırmaktır. Birden çok başlangıç aynı sonucu verebilir, hepsini yazmak gerekir. | Rakamları toplamı 2 olan iki basamaklı sayılar hangileridir? | 11 ve 20.
28 İki rakamın toplamı en çok 18’dir. İki basamaklı bir toplamın onlar basamağı bu yüzden yalnız 1 olabilir. | Üç rakamın toplamının onlar basamağı en çok kaç olabilir? | 2. En çok 27.
29 Şıklar olası bütün yanıtlardır, biri kesin doğrudur. Koşulu bozan bir şıkkı görünce onu yeniden düşünmene gerek kalmaz. | Dört şıkkı kesin elediysen beşinciyi denemen gerekir mi? | Gerekmez. İşlemlerin doğruysa yanıt odur.
30 Dolu oda sayısı ile hasta sayısı farklı şeylerdir. Her oda türünün kaç kişi aldığını ayrı yazınca karışmaz. | 10 dolu odanın 4’ü çift kişilik ve hepsi tam doluysa kaç kişi vardır? | 14. 4 · 2 + 6.
31 Kesin bilgiyi önce kullanınca bilinmeyen azalır. Kalan için tek ilişki yeter. | 12 odadan 5’i kesin boşaldı, kalanın 3’ü çift kişilikse tek kişilik kaç oda var? | 4.
32 Aynı oranı taşıyan sayılar tek harfin katlarıdır. Gelir açıları 2’ye 1 ise gelirler de 2K ve K’dır. | Geliri 2K, adedi 4 olan ile geliri K, adedi 1 olanın hangisi pahalıdır? | İkincisi. Birim fiyatlar K/2 ve K.
33 Oran yalnız payları söyler, miktarı toplam verir. Payları toplayıp toplama eşitlemek bir payın değerini bulmaktır. | 90 lira 2’ye 3’e 4 oranında bölünürse en küçük pay kaçtır? | 20. 9 pay, her biri 10.
34 %20 fazla, 100 yerine 120 demektir; sadeleşince 5’e 6 olur. Küçük sayılar işlemi hafifletir. | %25 fazla hangi orandır? | 4’e 5.
35 İndirim, artmış fiyatın üstünden yapılır. Bütün değiştiği için aynı yüzde aynı parayı vermez. | 100 liraya %10 zam, sonra %10 indirim gelirse fiyat kaç olur? | 99 lira.
36 Tablo her bilgiye bir yer verir. Satır ve sütun toplamları birbirini denetler. | İki satırın toplamı 40, bir satır 25 ise öteki kaçtır? | 15.
37 Hiçbir sayı iki kez kullanılamaz. Tekrar görünce o yolun yanlış olduğu kesinleşir. | Farklı iki rakam için a = b + b ve b = 4 ise a kaçtır, b = 5 neden olmaz? | 8. b = 5 olsa a = 10 olur, rakam değildir.
38 Kullanılan rakam öteki kutulardan silinir. Her silme öteki kutuların seçeneğini azaltır, soru kendiliğinden daralır. | 1, 2, 3 yerleşecek; ilk kutu 1 değil, son kutu 2 ve ilk kutu 3 ise ortası kaçtır? | 1.
39 Üstteki sayı alttakilerin toplamıysa, alttaki de üstteki ile komşusunun farkıdır. Toplama ve çıkarma birbirini geri alır. | Tepe 20, alt komşulardan biri 13 ise öteki kaçtır? | 7.
40 Terazide önemli olan iki yanın farkıdır. Aynı ağırlığı iki yana koymak yönü değiştirmez. | Sol 7, sağ 9 iken sola kaç koyarsan sol ağır basar? | 2’den fazla.
41 Eşitlik en güçlü bilgidir: iki yan aynı sayıdır. Eşitsizlik yalnız yön söyler. | a + 3 = 8 ve a > b ise b en çok kaç tam sayı olabilir? | 4. a = 5.
42 Bir şeyin “kesin” olması için hiç ters örneği olmamalıdır. “Olabilir” için ise bir örnek yeter. | İki farklı rakamın toplamı 4 ise biri kesin 1 mi? | Hayır. 0 ve 4 de olur; 2 ve 2 farklı değildir.
43 Bir düz çizgideki açılar 180° eder, üçgenin iç açıları da. İki toplam birlikte bilinmeyeni verir. | Taban açıları x, tepe açısı 2x olan üçgende x kaçtır? | 45°.
44 Dik üçgen, köşeleri çemberde ve hipotenüsü çap olan üçgendir. Dik açıdan orta noktaya çizilen doğru yarıçaptır, bu yüzden hipotenüsün yarısıdır. | Hipotenüsü 10 olan dik üçgende bu kenarortay kaçtır? | 5.
45 Paralel doğruları kesen çizgi ikisiyle de aynı açıyı yapar. 30-60-90 üçgeni ise ikiye bölünmüş eşkenar üçgendir; kısa kenar bu yüzden hipotenüsün yarısıdır. | Hipotenüsü 8 olan 30-60-90 üçgeninde kısa kenar kaçtır? | 4.
46 Düzgün altıgen 6 eşkenar üçgenden oluşur. Uzun köşegen iki üçgen kenarı, yani kenarın iki katıdır. | Kenarı 5 olan düzgün altıgenin uzun köşegeni kaçtır? | 10.
47 Kesişen kirişlerin uçlarını birleştirince iki benzer üçgen çıkar. Parçaların çarpımının eşitliği bu benzerlikten gelir. | Parçaları 3 ve 8 olan kirişi kesen kirişin bir parçası 4 ise öteki kaçtır? | 6.
48 Bir şekli döndürmek komşuluk sırasını bozmaz. Hiçbir dönüşte yan yana gelmeyen renkler o parçada yan yana olamaz. | Karşılıklı duran iki renk döndürünce yan yana gelir mi? | Gelmez.
49 Hacim üç yönde büyür. Kenar 2 katına çıkınca hacim 2 · 2 · 2, yani 8 katına çıkar. | Kenarı 3 katına çıkan küpün yüzey alanı kaç katına çıkar? | 9 katına. Yüzey iki yönde büyür.
50 Bir doğruyu 90° döndürünce sağa gidiş ile yukarı çıkış yer değiştirir, birinin işareti de döner. Eğimlerin çarpımı bu yüzden −1’dir. | Eğimi 2 olan doğruya dik olanın eğimi kaçtır? | −1/2.`);
/* öteki yıllar ve sırasız sorular: konunun ana fikri */
M('',`
tk Sayılarla ilgili kuralların çoğu küçük örnekte görünür. Çift sayı 2’nin katıdır, çarpıma girince sonucu da çift yapar. | Ardışık iki sayının çarpımı neden hep çifttir? | İkisinden biri kesin çifttir.
sb Rakamın değeri durduğu yere bağlıdır. ab sayısı 10a + b diye açılınca soru denkleme döner. | ab − ba neyin katıdır? | 9’un. 10a + b − 10b − a = 9(a − b).
bb Bölünebilme kuralları 10’un kuvvetlerinin kalanından gelir. 2 ve 5 için birler, 4 için son iki basamak, 3 ve 9 için rakam toplamı yeter. | 6 için neden hem 2 hem 3 kuralına bakılır? | 6 = 2 · 3; ikisine de bölünmelidir.
rs Kesri genişletmek parçaları daha küçük dilimlere ayırmaktır, miktar değişmez. Toplamak için dilimlerin boyu aynı olmalıdır. | 1/2 + 1/3 neden 2/5 değildir? | Dilim boyları farklıdır. 3/6 + 2/6 = 5/6 olur.
os Virgülü kaydırmak 10 ile çarpmaktır. Pay ve paydada aynı kadar kaydırınca kesir değişmez. | 1,2 : 0,4 kaçtır? | 3. 12 : 4.
uk Üs çarpma sayısıdır, kök bunun tersidir. Aynı tabanı çarpınca sayılar yan yana dizilir, üsler bu yüzden toplanır. | a⁰ neden 1’dir? | a³ : a³ hem a⁰ hem 1’dir.
md Mutlak değer uzaklıktır. |x − 3| = 5, 3’e uzaklığı 5 olan sayıları sorar; bu yüzden iki yanıt vardır. | |x − 3| = 5 ise x kaçtır? | 8 ya da −2.
es Eşitsizlikte iki yana aynı sayıyı eklemek sırayı bozmaz. Eksiyle çarpınca sayılar sıfırın öte yanına geçer, yön döner. | 3 < 5 ise −3 ile −5 nasıl sıralanır? | −5 < −3.
ca Çarpanlara ayırmak, toplamayı çarpmaya çevirmektir. Yalnız çarpanlar sadeleşebildiği için işe yarar. | (x² − 9) : (x − 3) nedir? | x + 3, x 3 olmadıkça.
dn Denklem bir terazidir. İki yana aynı şeyi yaparsan denge bozulmaz; amaç bilinmeyeni yalnız bırakmaktır. | x + y = 10 ve x − y = 4 ise neden toplarsın? | y’ler götürür: 2x = 14, x = 7.
oo Doğru orantıda oran, ters orantıda çarpım değişmez. Neyin sabit kaldığını bulunca denklem hazırdır. | 4 işçi 6 günde bitirirse 3 işçi kaç günde bitirir? | 8. Çarpım 24’te sabittir.
km Kesişim iki kümede de sayılır, bu yüzden toplarken bir kez çıkarılır. | A’da 7, B’de 5, birleşimde 9 eleman varsa kesişimde kaç vardır? | 3.
fn Fonksiyon her girene tek bir sonuç veren makinedir. Parantezin içi makineye girendir. | f(x) = 2x + 1 ise f(f(1)) kaçtır? | 7. f(1) = 3, f(3) = 7.
pk Arka arkaya seçimler çarpılır. Sıra önemsizse aynı grubu birden çok saydığın için bölersin. | 5 kişiden 2 kişilik kaç grup çıkar? | 10. 5 · 4 her grubu 2 kez sayar.
ol Olasılık istenen durumların bütün durumlara oranıdır. “En az bir” sorusunda hiç olmamasını 1’den çıkarmak kısadır. | İki parada en az bir tura gelme olasılığı kaçtır? | 3/4. Hiç tura gelmeme 1/4’tür.
sk Problem, bir cümleyi denkleme çevirmektir. Bütünü paydanın katı seçmek kesirleri yok eder; değişmeyen toplam ya da fark denklemi kurar. | Üçte biri harcanıp 40 lira kaldıysa para kaçtı? | 60. Kalan üçte ikidir.
ys Yaş farkı hiç değişmez. Yıllar geçince toplam, kişi sayısı kadar kat artar. | 3 kişinin yaşları toplamı 5 yılda kaç artar? | 15.
ih Bir günde yapılan iş, işin kaçta kaçının bittiğini söyler. Birlikte çalışınca bu parçalar toplanır, günler toplanmaz. | Biri 3, öteki 6 günde yapıyorsa birlikte kaç günde yaparlar? | 2. 1/3 + 1/6 = 1/2.
hr Yol, hız ile sürenin çarpımıdır. Karşılıklı gidenler hızlarının toplamıyla yaklaşır, arkadan gelen hız farkıyla yetişir. | Aradaki 30 km’yi saatte 90 ve 80 ile giden iki araçtan arkadaki kaç saatte kapatır? | 3. Fark saatte 10 km’dir.
yz Yüzde, bütünün 100’e bölünmüş hâlidir. Bütün değişince aynı yüzde başka bir miktar eder. | %50 artan sayı eski hâline yüzde kaç azalınca döner? | Yaklaşık %33. 150’den 50 düşer.
kz Kâr maliyetin, indirim etiketin üstünden hesaplanır. Maliyete 100 demek yüzdeleri doğrudan sayıya çevirir. | Maliyeti 100, etiketi 150 olan ürün %20 indirimle satılırsa kâr yüzde kaçtır? | %20. 120’ye satılır.
kr Karıştırınca saf madde miktarı kaybolmaz, yalnız bütün büyür. Bu yüzden tuzlar toplanır, yüzdeler toplanmaz. | %20’lik 100 gram tuzlu suya 100 gram su eklenirse oran kaç olur? | %10. 20 gram tuz, 200 gram karışım.
gt Grafik yalnız payı ya da miktarı gösterir. Hangisini gösterdiğini bilmeden iki grafiği karşılaştıramazsın. | %30’luk dilim her zaman %20’likten çok kişi midir? | Aynı bütündeyse evet, farklı bütünlerde olmayabilir.
sm Sayısal mantıkta kural verilir, sen uygularsın. En az seçenekli yerden başlamak yanlış yolları erken kapatır. | İki farklı rakamın çarpımı 15 ise rakamlar kesin mi? | Evet, 3 ve 5. 15 rakam değildir.
ac Düz çizgi 180° eder. Paralel doğruları kesen bir çizgi ikisiyle de aynı açıyı yapar. | Üçgenin iç açıları neden 180°? | Tepeden tabana paralel çizince üç açı düz çizgide yan yana gelir.
uc Üçgeni açıları belirler, boyunu kenarları. Açıları aynı olan iki üçgenin kenarları aynı oranda büyür. | Kenarları 3, 4, 5’in 2 katı olan üçgen dik mi? | Evet. 6, 8, 10; açılar değişmez.
dg Her dörtgen köşegeniyle iki üçgene ayrılır; açı ve alan bilgisi buradan gelir. | Dörtgenin iç açıları toplamı neden 360°? | İki üçgen, 180° + 180°.
cg Bir köşeden çizilen köşegenler n kenarlı şekli n − 2 üçgene böler. Dış açılar ise tam bir tur, yani 360° eder. | Düzgün beşgenin bir dış açısı kaçtır? | 72°. 360 : 5.
cd Merkez açı yayın kendisi, çevre açı yarısıdır. Yarıçapların hepsi eşit olduğu için çemberde ikizkenar üçgen çoktur. | 80°’lik yayı gören çevre açı kaçtır? | 40°.
ag Koordinat, noktanın sağa ve yukarı kaç adım olduğunu söyler. Uzaklık bu iki adımın dik üçgenidir. | (0, 0) ile (3, 4) arası kaçtır? | 5.
kc Hacim taban alanının yükseklik kadar üst üste konmasıdır. Yüzey ise dışarıdan görünen bütün yüzlerin toplamıdır. | İki küp yan yana yapışınca hacim ve yüzey ne olur? | Hacim toplanır, yüzeyden iki yüz eksilir.`)})(DGS);
DGS.MNB=q=>q&&!q.foto&&(DGS.MN[DGS.HYK(q)]||DGS.MN[q.topic])||null;
/* çözümün altında: yanlışta açık, doğruda kapalı durur */
const mnKut=(q,ac)=>{const m=DGS.MNB(q);return m?`<details class="mnk" ${ac?'open':''}><summary><b>Neden böyle?</b></summary><p>${esc(m[0])}</p><details class="mns"><summary><b>Kendini dene:</b> ${esc(m[1])}</summary><p>${esc(m[2])}</p></details>${O?.mod!=='ornek'?btn('Ben anlatayım, koç dinlesin','mnAnlat','kucb','ai'):''}</details>`:''};
cozum=(f=>(q,a,o)=>{const h=f(q,a,o),k=!o||(O.adim||1)>=q.steps.length?mnKut(q,o||a!==q.ans):'';const i=h.indexOf('<div class="hata">'),j=i>=0?i:h.lastIndexOf('<div class="sira ce">');return k&&j>=0?h.slice(0,j)+k+h.slice(j):h})(cozum);
/* yanlış tekrarı: aynı mantık, başka sayılar. Fotoğraf, metin ve tek biçimli sorular olduğu gibi kalır; sonuç asıl soruya yazılır */
function mnBenzer(w){const q=w.q,p=DGS.byId[q.pid];if(!p||q.foto||DGS.T[q.topic]?.g==='tr')return q;const y=DGS.SRN(q.pid)?+(DGS.HYK(q).split('-')[0]||0):0;
for(let i=0;i<12;i++){let z;try{z=DGS.SRN(q.pid)?srBenzer(q.pid,1,y)[0]:DGS.make(q.pid,sd())}catch{return q}if(z&&anh(z)!==anh(q)&&(z.q!==q.q||z.opts.join()!==q.opts.join()||z.svg!==q.svg||z.tbl!==q.tbl))return{...z,asil:w.uid}}return q}
ACT.tekrarBasla=()=>{const L=ynL();if(!L.length)return tost('Bugün bekleyen tekrar yok.');baslat({ad:'Yanlış tekrarı',mod:'tekrar',Q:L.map(mnBenzer)})};
/* öğrenci kendi sözüyle anlatır, koç eksik yeri bulur */
ACT.mnAnlat=()=>{const q=O?.Q[O.i],m=DGS.MNB(q);if(!q)return;aiPen('Sen anlat, koç dinlesin',`${duzQ(q)}${m?`\nBu sorunun mantığı: ${m[0]}`:''}\n\nBu soruyu sana ben anlatacağım. Şimdi çözme ve ipucu verme. Yalnız kısa bir cümleyle hangi adımdan ve neden başladığımı sor. Ben anlatınca doğru olan yeri tek cümleyle söyle, eksik ya da yanlış yeri göster, neden öyle olduğunu açıkla. Mantığı kurduysam sayıları değişmiş tek bir küçük soru sor.`,null,'Bu soruyu ben anlatayım, sen dinle.')};
/* koçun öğretme biçimi */
DGS.HYG+=`
ÖĞRETME BİÇİMİ: Öğrenci ezberlemek değil, anlamak istiyor.
- Soruyu tek seferde sonuna kadar çöz, yarım bırakma. Çözüme tek cümlelik ana fikirle başla: bu soruda ne değişmiyor ya da neyi arıyoruz?
- Bir kural kullanınca neden doğru olduğunu bir cümleyle, küçük bir sayıyla göster. Yalnız “kural böyle” deme.
- Çözüm bitince tek bir küçük “ya şöyle olsaydı?” sorusu sor: sayıyı ya da koşulu değiştir. Yanıtını yazma, öğrenciyi bekle. Yanıtlarsa doğruysa kısa onayla ve konuyu kapat, yanlışsa hangi düşüncenin kaydığını göster.
- Plan, puan, uygulama ve sözel sorularında bu soruyu sorma. Öğrenci acele ettiğini ya da yalnız yanıtı istediğini söylerse de sorma.`;
