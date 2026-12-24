/* başlangıç: önce veriler, sonra (açıksa) eşitleme, sonra günün planı */
(async()=>{await yukle();gorunum();if(A().arka)API.tepsi(true);if(!API.web||S.kv.es_durum)$('#app').innerHTML=S.kv.es_durum?'<p class="acl">Veriler eşitleniyor</p>':'';await esBasla();if(!A().kurulum)SF='kur';else planYap();ciz()})();
