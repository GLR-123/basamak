/* Çözüm yolu: Emre'nin beğendiği hocanın (Çılgın Profesör) DGS ve ALES çözüm videoları izlenerek çıkarıldı.
   Burada hocanın sözleri ya da soru metinleri yoktur; yalnız hangi soruya nereden başlandığı kendi cümlelerimizle yazılıdır.
   D.HYT: videoda sorunun başladığı an. ~ yaklaşık demektir. D.HY: o yılın o sorusunda izlenen yol. */
(D=>{
const V={2026:['STm7EEoA908','Yc6DQmyAV6c'],2025:['Z2S-RXDBLus','ZsQF2U264eo'],2024:['hEVzX83RDyc','iEuFfdN9egQ'],2023:['wnyLQkwxFqw','JByxLTzbOKc']},KN='Çılgın Profesör';
const Z={2026:'0:12 1:02 2:09 3:19 4:35 5:47 7:04 7:54 9:35 11:56 13:09 14:14 15:41 16:38 17:57 18:54 23:03 25:15 27:45 28:32 30:32 32:20 33:25 35:06 36:53 0:10 1:10 2:44 4:31 5:49 7:03 8:24 11:05 12:54 13:48 14:30 15:17 16:16 16:48 17:20 18:44 21:14 24:11 25:16 27:35 29:26 30:32 31:43 33:15 35:16',
2025:'0:10 1:02 2:50 4:15 5:01 6:44 7:29 8:14 9:09 10:45 11:32 12:35 13:20 14:40 15:55 17:12 18:31 19:53 20:56 22:40 24:23 25:48 27:46 28:56 30:47 0:01 1:13 2:11 4:34 6:41 7:47 8:37 10:48 11:23 13:02 14:29 16:04 17:50 18:44 19:10 20:34 21:31 22:53 23:36 24:33 25:45 26:54 27:59 30:36 31:55',
2024:'0:11 1:06 2:20 3:43 4:43 5:52 7:54 9:32 11:21 12:24 13:50 15:48 17:24 18:25 20:23 21:51 23:32 25:56 27:08 28:35 30:22 32:03 34:43 35:33 37:19 0:01 0:55 1:43 3:01 5:12 7:03 7:44 9:36 10:25 11:31 13:03 14:41 17:45 18:59 24:06 25:51 26:44 27:37 29:01 30:29 31:21 32:32 33:59 35:33 36:46',
2023:'0:05 1:10 2:28 3:39 5:24 6:56 8:33 11:24 12:57 14:38 16:17 17:35 19:14 20:25 21:12 23:28 24:59 26:23 ~27:45 29:45 32:12 33:49 35:16 37:24 38:58 0:00 0:59 2:47 5:09 7:38 8:43 11:14 ~12:20 14:03 14:44 15:37 16:50 ~18:20 ~19:50 21:20 22:48 24:25 26:52 29:03 31:45 ~33:10 34:37 ~35:50 37:15 39:57'};
D.HYT={};for(const y in Z)Z[y].split(' ').forEach((s,i)=>{const[m,n]=s.replace('~','').split(':'),v=V[y][i<25?0:1],t=+m*60+ +n;D.HYT[`${y}-${i+1}`]={v,t};const k=`${y}-S${i+1}`;D.VID[k]=[{id:v,t,o:KN,b:`${y} DGS, ${i+1}. soru${s[0]==='~'?' (yaklaşık yeri)':''}`},...(D.VID[k]||[])]});
for(const y in V)(D.VIDY[y]=D.VIDY[y]||[]).unshift([V[y][0],KN,`${y} matematik, 1–25`],[V[y][1],KN,`${y} matematik, 26–50`]);
D.HY={};const Y=(y,s)=>s.trim().split('\n').forEach(l=>{const i=l.indexOf(' ');D.HY[`${y}-${l.slice(0,i)}`]=l.slice(i+1)});
Y(2026,`
1 Tam sayılı kısmı payda ile çarpıp paya ekle, tek kesir yap. Paydadakileri ortak paydada topla. Sonra ters çevirip çarp ve sadeleştir.
2 Önce eksiye bak: kuvvet çiftse eksi gider. Sonra bütün sayıları 2 tabanında yaz; üssün üssünü çarp, bölmede üsleri çıkar.
3 Kökleri dışarı çıkarmaya uğraşma. Paydadaki kökle uyumlu çarpanı bul, paydayı da payı da aynı sayıya böl; içerisi tam kareye döner.
4 Ondalıkları kesre çevirme. Pay ve paydada virgülü aynı sayıda kaydır, eksik kalan yere 0 koy; sonra sadeleştir.
5 Bilinmeyeni en az olan basamaktan başla, eldeyi hesaba kat. Bulduğun rakamı hemen her yere yaz.
6 Tek bilinmeyenli bilgiden başla: karesinden büyük olan sayı 0 ile 1 arasındadır. Yerine kolay bir kesir koy, ötekileri ona göre sırala.
7 Üç paydayı birden aynı sayıda eşitle ve paydaları sil. Kalan basit denklemi çöz.
8 Çarpım tekse iki çarpan da tektir. Bilinmeyen birine önce çift, sonra tek de; iki durumu yan yana yazıp öncülleri dene.
9 Her mutlak değerin içi artı mı eksi mi, küçükten büyüğü çıkarınca ne olur diye bak. Eksiyse işaret değiştirip çıkar; önündeki eksiyi ayrıca uygula.
10 Köklü ifadelerin karesini al, sıralama bozulmaz. Sonra ikişer ikişer karşılaştırıp ortak çarpanı götür.
11 En küçük üslü terimi ortak paranteze al; içerisi sayı olur. Kalan sayıyı karşı tarafla aynı tabana getir.
12 Eşitliği sağlayan katları k ile yaz (3K, 2K gibi). Venn şemasında önce kesişimi, sonra kalan bölgeleri doldur, toplamı evrensel kümeye eşitle.
13 Fonksiyonun içini istenen sayı yapan x’i bul, yerine yaz. Verilen bağıntıyı da yazıp tek bilinmeyenli denkleme indir.
14 5 ile bölünmeden başla: son basamak 0 ya da 5’tir, başa gelen harf 0 olamaz. Sonra rakam toplamına bakıp farklı rakam şartını uygula.
15 Sayıları basamak değerleriyle aç (100a, 10b). Aynı harfleri bir yana topla, sadeleşen oranda rakamları oku.
16 Tanımı küçük bir örnekle anla. Tam kareleri sırayla dene, üç farklı rakama ayrılmayanı ele. Hiç kullanılmayan rakamları işaretle.
17 Kesirle uğraşmamak için toplam sayıya paydanın katını ver (6x). İki durumdaki ürün sayısını eşitle. En sonda ne sorulduğuna dön.
18 Eşit olan toplama x de. Gönderileni birinden çıkar, ötekine ekle; oranları eşitleyip içler dışlar yap.
19 Toplama 100x de. Aynı parçanın iki farklı yüzde karşılığını yazıp %100’e tamamla.
20 En küçüğe x de, ötekilerin yaşını ondan yaz. Ortalamayı eşitle. Doğduğu andaki yaşı farktan bul.
21 Yolu çiz, iki kişinin gittiği toplam yolu yaz. Süreler eşitse yolların oranı hızların oranıdır; istenen sıraya dikkat et.
22 En az seçeneği olan sayıdan başla. Bir rakamı kullanınca işaretle, çakışırsa başka katı dene.
23 İki listeyi karşılaştır: yeni ortaya çıkan rakam kime ait olabilir? Onu yerleştirince ötekiler kendiliğinden gelir.
24 Sayıları tek ve çift diye iki gruba ayır. Toplamı çift olan ve tek olan eşleşmeleri ayrı say, oyun sayısıyla çarp, topla.
25 Tüm durumu yaz. İkinci sonucu 1’den 6’ya sırayla sabitleyip her birinde kaç uygun durum olduğunu say.
26 Kareleri ve küpleri 1’den başlayarak sırayla yaz, sınırı aştığında dur. Kaç tane yazdıysan değer odur.
27 İçteki değere bir sayı vererek başla, denklemi kur. Çıkan değer olanaksızsa verdiğin sayıyı değiştir.
28 Toplama 100x de. Bilinen yüzdeyi düş, kalanı kat ilişkisine göre eşit parçaya böl.
29 Önce yüzdeleri kişi sayısına çevir. “Aynı puan” sözünün hangi iki grubu kapsadığını yaz, kalanı toplamdan bul.
30 Bilinen paketin adedini hesapla, toplamdan çıkar, kalanı paketteki sayıya böl.
31 Adetler eşitse paket sayısını çarpımdan bul. Bilinen geliri toplamdan çıkar, kalanı öteki paket sayısına böl.
32 “Yeni eklenen” ile “toplam” sözlerini ayır. Önce ekleneni bul, sonra açıları orantıla.
33 Birinci grafikte açılara k, ikincide m ver ve sadeleştir. Eşit denen katı eşitle, tek harfe indir.
34 Kişileri iki gruba ayır: ikisine de ücret ödeyenler ve yalnız birini ödeyenler. Grup gelirlerini topla.
35 İki ücretin oranını al. İstenen kata ulaşmak için kişi oranının ne olması gerektiğini gör.
36 Fazladan gelen parayı birim ücrete böl, kişi sayısı çıkar. Bu, kalan kesrin karşılığıdır; bütüne tamamla.
37 Çarpımı en az seçenek bırakan satırdan başla. Kalan rakamlar öteki satırı verir.
38 Toplamı en küçük olan sütundan başla, kalan rakamları yerleştir. Farklı yerleşimler aynı sonucu veriyorsa durma, geç.
39 En dar şartı veren satır ya da sütundan başla. Rakamların yeri değişse de toplam değişmiyorsa birini yaz.
40 İki sütun aç, kim ne verdi diye sırayla yaz. Yalnız sorulan kişinin sayılarını topla.
41 Çift olsaydı onlar basamağı değişirdi diye düşün, tekliği bul. Küçük bir sayı ver, kuralı izleyip denetle.
42 Oyunu sondan başa doğru kur. Her adımda önceki sayının iki olasılığını yaz, oyunu erken bitireni ele; toplamları şıklarla karşılaştır.
43 Bütünler açıyla başla. Eşit kenarların karşısına eşit açı yaz, iç açılar toplamını ve “iki iç açı bir dış açı” kuralını kullan.
44 Aynı açıları alfa ve beta ile işaretle, benzerliği kur. Alan eşitliğinden kenarı x cinsinden yaz, Pisagor’la bitir.
45 Yardımcı çizgilerle yamuğu üçgenlere böl. Yükseklik aynıysa alanlar tabanlarla orantılıdır; her parçaya A’nın katını yaz.
46 Boyalı parçayı eş olduğu yere taşı. Şekli eş parçalara bölüp kaçta kaçının dolu olduğunu say.
47 Çevre açının yayı iki katı, merkez açının yayı kendisi kadardır. Eşit kirişlerin yayları eşittir; toplam 360°.
48 En üstte, hiç kesilmeden görünen parçadan başla. Sırayla bir alttakini bul, sonunda yönü sorulan sıraya çevir.
49 Küçük kenara x, büyüğe 2x de. Hacimden x’i bul. Yüzeyde yalnız üstteki küpün yan yüzleri eklenir.
50 İki doğruda da y’yi yalnız bırak, x’in katsayıları eğimdir. Paralelse eğimleri eşitle, noktayı yerine yaz.`);
Y(2025,`
1 Tam sayılı kısmı payda ile çarpıp paya ekle. Alttaki kesirleri tek tek ters çevirip çarp, büyük sayıları sadeleştir.
2 Üslerden birini ötekine benzet, ortak paranteze al. Üsler aynıysa tabanları çarp; en sonda tek tabanlı bölme kalsın.
3 Paydadaki kök hangi çarpanın katıysa onunla sadeleştir. Kalan eşlenik çarpımı iki kare farkıdır.
4 Küçük faktöriyeli büyüğe benzetip payda eşitle. Büyük faktöriyeli küçüğüne kadar aç, sadeleştir.
5 Çarpmada en sağdan başla: son basamağı veren rakamları yaz. Eldeyi kullanarak ucu kapalı olan basamakla kesinleştir.
6 İki sayıda aynı olan basamağı at, farklı olan rakamları karşılaştır. İki karşılaştırmayı birleştir.
7 Karekökü bir karedir: 2’nin karesi, 3’ün karesi diye başla, iki basamağı aşınca dur.
8 Çift katsayılı terim çifttir, onu sil. Kalanı tek ya da çift olarak yaz, öncülleri dene.
9 En küçüğe eksi bir sayı ver, ötekileri sıraya göre seç. Şıkları tek tek kendi sayılarınla dene.
10 Paydayı iki yana çarp, sabiti karşıya at, eksiye bölerken yönü çevir. Toplamda artı ve eksi sayılar birbirini götürür.
11 Tabanı parçala (18 = 3 · 6 gibi). Üsler aynı olunca tabanlar birleşir; bütün harfleri tek harf cinsinden yaz.
12 Ortadaki sayı sırayla her biri olabilir. Üç durumu da hesapla, bulduklarını topla.
13 İçini istenen sayıya eşitle, x’i bul. Karşı taraf aynı değeri verirse f’leri birleştir.
14 5’e bölümden kalanla son rakamı iki seçeneğe indir. 4 için son iki basamağa, 9 için rakam toplamına bak.
15 Bütün iki basamaklı sayıları alt alta say; rakamı tekrar edenleri unutma. Her harfin toplam katsayısını ortak çarpan yap.
16 Verilen örnekle kuralı anla. Rakamı bozmadan indiren toplam 10’un katıdır; oradan rakamı bul.
17 Bilinen kişilerin payını toplamdan düş. İstenene x, kalana (toplam − x) de, tek denklem kur.
18 Tablo yap: kırmızı x, mavi 2x. Boyananı birinden çıkar, ötekine ekle, oranı eşitle.
19 Yüzdelerdeki değişime bak: yüklemenin kalan kısmı kaç puan düşürdü? Oradan tamamına geç, boş yerin yüzdesini bulup orantı kur.
20 “Büyük” deyince yıl ne olur, kendi yaşınla dene. Doğum yıllarını alt alta yazıp basamak basamak çöz.
21 Yolu çiz, saatleri üstüne yaz. Dakikaları 60 dakikaya oranla; molayı yola katma.
22 Bilinen artış yüzdesini açıya çevir, %100’ü bul. Kalan açıya göre istenen artışı orantıla.
23 Cümlenin söylediği özellikleri tek tek al, uymayan şıkları sil.
24 “En az” şartını durumlara böl. Her durumda kalan krediyi kaç yolla tamamlayacağını say, topla.
25 Çiftleri 1’den başlayarak sırayla yaz. Her büyük sayı için bölenleri say, tüm duruma böl.
26 Tanımı örnekten anla, sayıyı tek tek yerine koy. 51 gibi asal sanılan sayılara dikkat et.
27 Hangi sayılar bu değeri verir diye geriye doğru sınırla. Bulduklarını istenen ifadeye sırayla yaz.
28 Rakam toplamının en çok kaç olabileceğine bak; onlar basamağı 1’dir. Birler basamağını toplamdan 10 çıkararak yaz.
29 Şıkları sırayla dene, kalan rakama uygun değer ver. Sağlamayan şıkta dur.
30 Boş ve dolu odaları toplamdan düş, tek kişilik odaları bul. Hasta sayısını toplam kişiden çıkar.
31 Boşalan odaları önce kesin olanlardan düş. Kalan odaları refakatçili ve iki hastalı diye ayır.
32 Açıları sadeleştirip gelire 2K, 2K, K de. Geliri adede böl, birim fiyatı bul, farkı eşitle.
33 Gelir oranlarını K ile topla, toplam gelire eşitle; K’yı bul.
34 %20 fazla için ucuza 5k, pahalıya 6k de. Adetlerle çarpıp toplam paraya eşitle.
35 Fiyata 100k ver, artışı ve indirimi üstünden yaz. İki siparişin tutarını eşitle.
36 Telefon ve internet, cam ve plastik diye küçük tablo yap. Tutarları k ile yazıp farktan k’yı bul.
37 Küçük sayıdan başlayıp dene, tekrar eden sayıda dur. İki kutunun yerini değiştirince ikinci değer çıkar.
38 Kullanılan rakamları sil. En az seçenekli toplamdan başla, kalanları yerleştir.
39 Bilinenleri alttan üste topla. Tepedeki sayıdan geriye giderek boşluğu bul.
40 Taşları sırayla koy, her adımda iki kefenin toplamını yaz, işareti oku.
41 Eşitlik olan adımdan başla. Kalan taşları koyup işaretleri denetle.
42 İlk işaretin zorunlu sonucunu düşün. Olanaksız olanı ele, olabileceğe bir örnek bul.
43 İkizkenarın eşit açılarını x ile yaz, dik açıdan kalanı bul. Üçgenin iç açılarını 180’e eşitle.
44 Dik açıdan inen kenarortay kenarın yarısıdır. Açıları A ve B diye işaretle, 3-4-5 benzerliğini kullan.
45 Paralel çizgide Z kuralıyla açıları taşı. Dik üçgende 1’e 2 oranını görünce 30-60 kullan.
46 Altıgeni köşegenle anlamlı üçgenlere böl. Orta çizgi kenarın iki katıdır; yükseklikleri 30-60’tan bul.
47 Kesişen kirişlerde parçaların çarpımı eşittir. Yarıçapla yazınca iki kare farkı çıkar.
48 Her parçayı kendi yönünde çevirip dene. Hangi rengin hangi yanda kalamayacağını bul, öncülü ele.
49 Orta nokta varsa kenara 2a de. Dik üçgenden uzunluğu bul, alandan a’yı çıkar, küpünü al.
50 Doğrunun y’sini yalnız bırak, eğimi bul. Dik doğrunun eğimiyle çarpımı −1’dir; noktayı şekilde yürü.`);
Y(2024,`
1 İçteki küçük işlemi yap, ortak paydaya getir. Alttaki kesri de tek kesir yapınca ters çevirip çarp.
2 Büyük üssü küçüğe benzet (6⁵ = 6 · 6⁴). Aynı terimleri elma gibi topla, sonra tabanları sadeleştir.
3 Paydadaki kökü kendisiyle genişlet. Üstü ve altı tek kesre indir, köklüleri sadeleştir.
4 Parantezin içiyle uğraşma. Dıştaki faktöriyeli içeri dağıt, her birini paydaki faktöriyele kadar aç.
5 Tek bilinmeyenli basamak iki değer alıyorsa eldesi belli olan basamağa geç. Bulduğunu yerine yazıp eldeyi denetle.
6 Üçlü eşitsizliği ikişer ikişer incele. Ortak terimi götür, işareti bul, kolay bir sayı vererek kesinleştir.
7 Çift katsayılı terimden başla, o kesin çifttir. Oradan harflerin tek mi çift mi olduğunu sırayla yaz.
8 x’i ve y’yi z cinsinden yaz. Kalan denklemde yerine koy, tek bilinmeyene in.
9 İki yanı aynı yapmayan tabanı yok et: üssünü 0 yap. Kalan taban eşitliğinden öteki harfi bul.
10 Çarpımın işaretine bak, kaçının eksi olabileceğini say. Sıralamaya göre en küçüğe eksi ver, sayı deneyip öncülleri yokla.
11 Harflerin işareti belli: her mutlak değeri buna göre aç. İki sade denklemden birini yok et.
12 Dört kümeyi çiz, boş kesişimleri karala. Kesişimleri yerleştir, her kümede kalanı tamamla.
13 Bilinen f değerlerini hesapla. İstenen değeri bulunca kökün içini tam kare yapan sayıyı gör.
14 Bölünme kurallarını sırayla uygula: 4 için son iki basamak, 2 için çiftlik. Az kalan seçenekleri 3 ve 7 ile dene.
15 Sayıları basamak değerleriyle aç. Götürülenleri sil, kalanı 10’a böl.
16 En büyük için 9 ve 8 ile, en küçük için 1 ve 0 ile başla. Farkları eşitleyecek en uygun rakamı seç.
17 Bir A ve iki B’yi tek grup say, grubun toplamını bul. Toplamı gruba böl, grup sayısından istenene geç.
18 Verince ikisi de değişir, bu yüzden eksilen verilenin iki katıdır. İki listede birbirinin iki katı olan sayıları ara.
19 Bir bardaktaki sütü bul. Kullanılanı toplamdan çıkar, kalanı öteki bardağın sütüne böl.
20 İkinci güne 3x de, almayan x olur. Almayanların toplama oranını eşitle, içler dışlar yap.
21 İki tabloda farkı değişmeyen yaş farkıdır. 5 artan bir kişinin yaşı, 10 artan yaşlar toplamıdır.
22 Yolu çiz, ilk parçayı bul. Kalan yolu yeni hıza böl, molayı ekle, saati dakikaya çevir.
23 Ok yönünde sırayla ilerle, geçtiğin her kapıyı numarala.
24 Birinci oyuncunun kartlarını puandan bul. Kalan kartlarla ikinci oyuncunun toplamlarını yaz, tekrar edeni bir kez say.
25 Bir sırayı seç, olasılığını azalan sayılarla çarp. Kaç farklı sıra varsa o kadarla çarp.`);
/* yalnız sırasıyla sorulan benzer sorular ve çıkmış sorular için: hangi yılın kaçıncı sorusu */
D.HYK=q=>{const u=q?.uid||'',n=D.SRN(q?.pid),y=n&&!q.os?D.SRY(u):0;if(y)return`${y}-${n}`;const m=/^(\d{4})-(\d+)$/.exec(q?.os||'');return m?`${+m[1]>2100?m[1]-100:m[1]}-${m[2]}`:''};
D.HYG=`SAYISAL VE GEOMETRİDE ÇÖZÜM YOLU (öğrenci soruların tam olarak bu yolla çözülmesini istiyor; başka bir yola kaçma):
1. İlk cümlede konuyu ve nereden başladığını söyle: soruda gözüne çarpan, işi kolaylaştıran bilgi nedir?
2. Genel formülle ya da x, y yığarak başlama. En az bilinmeyenli yerden, en çok kısıtlayan bilgiden başla.
3. Sınavda kısa olan yolu seç: sadeleştir, sayı ver, şıkları dene, sırayla yaz, sondan başa git. Denklem yalnız gerekince.
4. Kesir çıkmasın diye bilinmeyeni paydanın katı seç: 6x, 5k, 100x, 2a.
5. Her işlemi ayrı satırda yaz, yanına nedenini birkaç sözcükle söyle. Küçük sayılarla git, adım atlama. “Karşıya attım, işareti değişti” kadar sade konuş.
6. Sorunun ne istediğine geri dön: x’i mi, toplamı mı, oranın hangi sırasını mı? Düşülebilecek tuzağı tek cümleyle söyle.
7. Tek yol göster. “Uygulamadaki çözüm” yalnız sonucu denetlemen içindir; “Hocanın yolu” varsa onu izle. Sonucun yanıt anahtarıyla uyuşmuyorsa baştan hesapla.
KONULARA GÖRE BAŞLANGIÇ:
- Ondalık: kesre çevirme. Artı ve eksiyle ayrılan bütün terimlerde virgülü aynı sayıda kaydır, eksik yere 0 koy. Yalnız bölmede geçerlidir; bölme yoksa kullanma.
- Rasyonel: her kesri tek kesir yap, “payı aynen yaz, paydayı ters çevir, çarp”; çarpmadan önce sadeleştir.
- Üslü: tabanları ya da üsleri birbirine benzet. En küçük üslü terimi ortak paranteze al. Tabanlar eşitse üsler eşittir; üssü 0 olan 1’dir.
- Köklü: kökleri tek tek dışarı çıkarma. Pay ve paydadaki bütün terimlerin kök içini aynı sayıya böl, tam kare kalanı çıkar. Tek sayılarda önce 3’ü, sonra 5’i dene. Terim, artı ve eksiyle ayrılır; çarpımda yalnız bir çarpanı böl.
- Faktöriyel: en küçüğünü ortak paranteze al, büyüğü küçüğüne kadar aç. Ortak çarpan varken sayıları çarpma.
- Harfli işlem: bilinmeyeni az olan basamaktan başla, eldeyi unutma.
- Tek ve çift: çift katsayılı terim çifttir, oradan başla. Çarpım tekse hepsi tektir; bir çift çarpan çarpımı çift yapar.
- Bölünebilme: 5’ten, yoksa 4’ten başla, seçenekleri ikiye indir; sonra 3 ya da 9 için rakam toplamı.
- Sıralama, mutlak değer: tek bilinmeyenli bilgiden başla, uygun küçük sayı ver. Mutlak değerin içi eksiyse işaret değiştirip çıkar; küçükten büyük çıkarsa eksidir. Köklü sıralamada kareleri karşılaştır.
- Denklem sistemi: önce denklemleri topla ya da çıkar, istenen ifade doğrudan çıkıyor mu bak. Çıkmazsa bir harfi yok et.
- Fonksiyon: içini istenen sayı yapan x’i bul, yerine yaz.
- Küme: şema çiz, önce kesişimi doldur, oranı k ile yaz.
- Sayı ve kesir problemi: toplamı paydanın katı seç, önce ve sonra diye iki sütun yap, ne verildiyse birinden çıkarıp ötekine ekle.
- Yüzde ve satış: 100x ya da 5k ver. “100 al, %5 indirim” demek 95’inin parasını ödemektir; fiyat yerine adetle düşün.
- Yaş: en küçüğe x de. Yaş farkı değişmez, yaşlar toplamı kişi sayısı kadar artar.
- Hareket: yolu çiz, saatleri üstüne yaz. Süre eşitse yol oranı hız oranıdır.
- Grafik: açıları sadeleştirip k ver. Yeni eklenen ile toplam sözünü ayır.
- Sayma ve olasılık: durumlara böl, küçükten başlayıp sırayla yaz; istenen bölü tüm durum.
- Sayısal mantık: hemen denkleme dökme. Örnekle kuralı anla, en az seçenekli kutudan başla, dene, olmayanı ele; oyun sorusunda sondan başa git. Şıklara bakarak erken dur.
- Açı ve üçgen: bilinenleri şeklin üstüne yaz. Eşit kenara eşit açı, “iki iç açı bir dış açı”, 30-60-90, 3-4-5, dik açıdan inen kenarortay sırayla yokla.
- Alan: yardımcı çizgiyle üçgene böl. Yükseklik aynıysa alan tabanla orantılıdır. Eş parçayı taşı ve say.
- Çember: çevre açı yayın yarısı, merkez açı yayın kendisi; çapı gören açı 90°; kesişen kirişlerde parçaların çarpımı eşit.
- Katı cisim: orta nokta varsa kenara 2a de; birleşik cisimde kapanan ve eklenen yüzeyi ayrı düşün.
- Analitik: y’yi yalnız bırak, x’in katsayısı eğimdir. Paralelde eğimler eşit, dikte çarpımı −1.`})(DGS);
/* ---- koçun öğrendiği yollar: öğrenci bir çözüm anlatınca ya da dinletince saklanır. hcyol: {zaman:{t:konu,o:yol,g:gün}} ---- */
const hyL=()=>Object.entries(S.kv.hcyol||{}).filter(([,x])=>x?.o).sort((a,b)=>b[0]-a[0]);
const hyEk=()=>`\n\n${DGS.HYG}\n${hyL().length?`ÖĞRENCİNİN SANA ÖĞRETTİĞİ YOLLAR (aynı tür soruda önce bunları kullan):\n${hyL().slice(0,40).map(([,x])=>`- ${DGS.T[x.t]?.n||'Genel'}: ${x.o}`).join('\n')}\n`:''}YOL ÖĞRENME: Öğrenci bir hocanın çözümünü dinletir, yazar ya da videosunu verir ve böyle çözmeni isterse önce o çözümün mantığını kendi sözlerinle iki üç cümlede özetle, varsa eldeki soruyu o yolla çöz. Yanıtın en sonuna, ayrı satırda, tam şu biçimde yaz: {{ogret:konu kodu|benzer sorularda kullanılacak yol, en çok 30 sözcük}}. Başka durumda bu satırı yazma ve bu satırdan söz etme. Konuşma yazıya çevrilirken bozulmuş sayı olabilir; işlemi denetle.`;
const hyAl=r=>{let x=null;r.t=String(r.t||'').replace(/[ \t]*[\[{`(]*\bogret:[ \t]*([a-zçğıöşü\-]+)[ \t]*\|[ \t]*([^}\]\n`|]{8,400})[}\]`)]*/gi,(m,t,o)=>{x={t:DGS.T[t.toLowerCase()]?t.toLowerCase():'',o:o.replace(/[<>]/g,'').trim(),g:gunS()};return''}).trimEnd();if(!x||hyL().some(([,y])=>y.o===x.o))return null;put('hcyol',{...S.kv.hcyol,[Date.now()]:x});return x};
soNot=(f=>r=>{const x=hyAl(r);f(r);if(x)r.so=`Bu yolu öğrendim${x.t?`: ${DGS.T[x.t].n}`:''}. Benzer sorularda böyle çözeceğim.${r.so?' '+r.so:''}`})(soNot);
/* bilinen soruda hocanın yolu, soruyla birlikte gider */
duzQ=(f=>q=>{const y=DGS.HY[DGS.HYK(q)];return f(q)+(y?`\nHocanın yolu: ${y}`:'')})(duzQ);
/* sohbete yazılan YouTube bağlantısı: Gemini videonun o bölümünü kendisi izler */
function hyVid(t){const v=hcVid(t);if(!v)return null;const k=t.replace(/https?:\S+/g,' '),z=/[?&]t=(?:(\d+)h)?(?:(\d+)m)?(\d+)?/.exec(t),n=/(\d{1,2})\s*\.?\s*soru/i.exec(k),d=/(\d{1,3})[:.](\d\d)\b/.exec(k)||/(\d{1,3})\s*\.?\s*(?:dakika|dk)/i.exec(k);
const s=n&&Object.entries(DGS.HYT).find(([k,x])=>x.v===v&&k.endsWith('-'+ +n[1]))?.[1];
const bas=s?s.t:z&&(z[1]||z[2]||z[3])?(+z[1]||0)*3600+(+z[2]||0)*60+(+z[3]||0):d?+d[1]*60+(+d[2]||0):-1;return{ad:'YouTube videosu',video:'https://www.youtube.com/watch?v='+v,bas:Math.max(0,bas),son:bas<0?900:bas+(s?210:300)}}
aiGonder=(f=>async(t,g,ek)=>{if(!ek&&!EK){const v=hyVid(t);if(v){if(!hcGem())return tost('Koçun videoyu izleyebilmesi için Ayarlar’dan bir Gemini anahtarı ekle.','hat');ek=v;g=g||t;const d=s=>`${Math.floor(s/60)}.${String(s%60).padStart(2,'0')}`;t=`${t}\n\n(Videonun ${d(v.bas)}–${d(v.son)} arası ekte. Hocanın bu bölümde soruyu nasıl çözdüğünü anlat; istemim başkaysa onu yap.)`}}
const r=await f(t,g,ek);for(const m of CH)if(m.ek?.video)m.ek={ad:m.ek.ad};return r})(aiGonder);
/* ---- çözüm ekranında hocanın yolu ve videodaki yeri ---- */
const hyBt=q=>{const k=DGS.HYK(q);return DGS.HYT[k]?btn('Hoca bunu nasıl çözdü?',`hyVideo:${k}`,'kucb','oynat'):''};
cozum=(f=>(q,a,o)=>{let h=f(q,a,o);const k=DGS.HYK(q),y=DGS.HY[k];if(y)h=h.replace('<ol class="adm">',()=>`<div class="tkc hyc"><b>Hocanın yolu:</b> ${esc(y)}</div><ol class="adm">`);return!q.os&&DGS.HYT[k]?h.replace(btn('Video çözümü','videoKonu:'+q.topic,'kucb','oynat'),()=>hyBt(q)):h})(cozum);
Object.assign(ACT,{hyVideo:k=>{const v=k.replace('-','-S');video({b:`${k.replace('-',' DGS, ')}. soru. Sayılar değişik, çözüm yolu aynı`,L:ckV(v),k:v})},
hySil:k=>{const x=S.kv.hcyol?.[k];if(x)sor('Bu yolu unut',`“${esc(x.o)}”`,'Unut',()=>{put('hcyol',{...S.kv.hcyol,[k]:{t:x.t,g:x.g,o:''}});ciz()})}});
/* koç sayfasında: ne öğrettin */
pAi=(f=>Object.assign(function(){const L=hyL();return f().replace('</aside>',()=>`<div class="hyk"><h2>Öğrettiğin yollar</h2>${L.length?`<ul>${L.slice(0,12).map(([k,x])=>`<li><span><b>${esc(DGS.T[x.t]?.n||'Genel')}</b><br>${esc(x.o)}</span><button class="ib" data-do="hySil:${k}" aria-label="Bu yolu unut">${ic('car')}</button></li>`).join('')}</ul>`:'<p>Bir çözümü dinlet ya da YouTube bağlantısını yapıştırıp “böyle çöz” de. Koç yolu saklar, benzer sorularda kullanır.</p>'}</div></aside>`)},{sonra:f.sonra}))(pAi);
