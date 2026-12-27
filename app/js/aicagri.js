/* Claude ve Gemini çağrısı: masaüstü ve telefon sürümü aynı kodu kullanır */
(function(g){/* Gemini'de her iş tek sabit modelle yapılır: ücretsiz günlük hakkı en geniş olan budur. YEDEK yalnız sabit model hata verirse o soru için devreye girer */
const MODEL={claude:'claude-sonnet-5-6',gemini:'gemini-3.5-flash-lite'},YEDEK='gemini-3.1-flash-lite';
/* eski sürümlerin kendi seçtiği adlar sabit modele çevrilir; elle yazılan ada dokunulmaz */
const duzM=(sag,m)=>sag==='gemini'&&(!m||['gemini-flash-latest','gemini-flash-lite-latest'].includes(m))?MODEL.gemini:m||MODEL[sag];
/* yanıt yarıda mı kaldı: bitiş işareti yok ya da son kart/düğme kapanmamış */
const yarim=(t,fr)=>!t.trim()||!['STOP','MAX_TOKENS'].includes(fr)||/\[\[[^\]]*$|\{\{[^}]*$/.test(t);
async function cagir({sag,ad,model,key,sistem,mesajlar,web,hizli,parca}){
  model=duzM(sag,model);const G=sag==='gemini',video=mesajlar.some(m=>m.ek?.video),sesli=G&&mesajlar.some(m=>/^audio\//.test(m.ek?.mime||'')),sn=video?240:sesli?60:90,kim={ad,model},ctl=AbortSignal.timeout(sn*1000);
  if(video&&!G)return{kim,hata:'Video okumak için Gemini anahtarı gerekiyor.'};
  /* YouTube bağlantısını Gemini kendisi açar; video cihaza inmez. fps düşük: soru ekranda uzun kalır */
  const vid=e=>({file_data:{file_uri:e.video},video_metadata:{start_offset:e.bas+'s',end_offset:e.son+'s',fps:.25}});
  /* hizli: sohbette Gemini az düşünür ve yanıtı yazdıkça gönderir. parca(metin) her seferinde o ana kadarki metnin tamamını alır */
  const ekli=mesajlar.some(m=>m.ek),sohbet=!!(hizli&&parca&&G);let dus=G&&(sesli?'minimal':'medium');
  const metin=j=>(j?.candidates?.[0]?.content?.parts||[]).filter(p=>!p.thought).map(p=>p.text||'').join('');
  const akis=async res=>{const o=res.body.getReader(),z=new TextDecoder();let b='',t='',fr='';
    /* 20 saniye boyunca yeni parça gelmezse akış kopmuş sayılır */
    const oku=()=>{let k;return Promise.race([o.read(),new Promise((_,n)=>{k=setTimeout(()=>n(Error('dur')),20000)})]).finally(()=>clearTimeout(k))};
    try{for(;;){const{done,value}=await oku();b+=z.decode(value||new Uint8Array(),{stream:!done});const L=b.split(/\r?\n/);b=done?'':L.pop();for(const s of L){if(!s.startsWith('data:'))continue;let j;try{j=JSON.parse(s.slice(5))}catch{continue}fr=j.candidates?.[0]?.finishReason||fr;const y=metin(j);if(y){t+=y;parca(t)}}if(done)break}}catch{fr='';o.cancel().catch(()=>{});if(ctl.aborted)throw ctl.reason}
    return{st:200,yarim:yarim(t,fr),j:{candidates:[{finishReason:fr,content:{parts:[{text:t}]}}]}}};
  const sor=async(md,duz,dur)=>{
    /* ilk yanıt 15 saniyede (dosyalı soruda 30) başlamazsa, akışsız yanıt 40 saniyede bitmezse bu modeli bırak, yedeğe geç */
    const ilkS=new AbortController(),ak=G&&parca&&!duz,sig=AbortSignal.any([ctl,ilkS.signal,...(dur?[dur]:[])]),zt=G&&!video&&!sesli&&setTimeout(()=>ilkS.abort(),ak?(ekli?30000:15000):duz?20000:40000);
    const c=G?mesajlar.map(m=>({role:m.rol==='ai'?'model':'user',parts:[...(m.ek?[m.ek.video?vid(m.ek):{inline_data:{mime_type:m.ek.mime,data:m.ek.data}}]:[]),{text:m.t}]}))
      :mesajlar.map(m=>({role:m.rol==='ai'?'assistant':'user',content:[...(m.ek?[{type:m.ek.mime==='application/pdf'?'document':'image',source:{type:'base64',media_type:m.ek.mime,data:m.ek.data}}]:[]),{type:'text',text:m.t}]}));
    const res=G?await fetch(`https://generativelanguage.googleapis.com/v1beta/models/${encodeURIComponent(md)}:${ak?'streamGenerateContent?alt=sse':'generateContent'}`,{method:'POST',signal:sig,headers:{'content-type':'application/json','x-goog-api-key':key},body:JSON.stringify({systemInstruction:{parts:[{text:sistem}]},contents:c,...(dus?{generationConfig:{thinkingConfig:{thinkingLevel:dus}}}:{})})}).catch(e=>{if(ilkS.signal.aborted&&!ctl.aborted)return null;throw e}).finally(()=>{if(ak)clearTimeout(zt)})
      :await fetch('https://api.anthropic.com/v1/messages',{method:'POST',signal:ctl,headers:{'content-type':'application/json','x-api-key':key,'anthropic-version':'2023-06-01',...(web?{'anthropic-dangerous-direct-browser-access':'true'}:{})},body:JSON.stringify({model:md,max_tokens:4000,system:sistem,messages:c})});
    if(!res){clearTimeout(zt);return{st:504,j:null,gec:1}}if(ak&&res.ok)return akis(res);
    let j=null;try{j=await res.json()}catch(e){if(ctl.aborted)throw e}clearTimeout(zt);return{st:res.ok&&!j?502:res.status,j,...(ilkS.signal.aborted?{gec:1}:{})}};
  /* düşünme ayarını tanımayan model: ayarsız yeniden sor */
  const sorD=async(...a)=>{const c=await sor(...a);if(c.st===400&&dus&&/think/i.test(c.j?.error?.message||'')){dus=false;return sor(...a)}return c};
  const L=G&&model!==YEDEK?[model,YEDEK]:[model],kapali=c=>[400,401,403].includes(c.st);
  const hataY=c=>({kim,hata:c.st===429?'Bugünkü ücretsiz kullanım sınırı doldu.':c.st>=500?`${G?'Google':'Anthropic'} şu an yanıt vermiyor. Sorun anahtarında değil.`:({400:'İstek kabul edilmedi',401:'API anahtarı geçersiz',403:'Bu anahtarın yetkisi yok',404:'Model adı bulunamadı; Ayarlar’dan model adını kontrol et'}[c.st]||`Sunucu hatası (${c.st})`)+(c.j?.error?.message?` – ${c.j.error.message}`:'')});
  /* ses kaydı: 6 saniyede yanıt gelmezse ya da hata verirse yedek de başlar, ilk gelen kazanır */
  const yaris=()=>new Promise((bitti,hata)=>{const dur=new AbortController();let i=0,acik=0,ilk=null,son=false,z;
    const bitir=(f,x)=>{if(son)return;son=true;clearTimeout(z);dur.abort();f(x)};
    const basla=()=>{clearTimeout(z);if(son)return;if(i>=L.length){if(!acik)bitir(bitti,ilk);return}const md=L[i++];acik++;z=setTimeout(basla,6000);
      sorD(md,1,dur.signal).then(c=>{acik--;if(son)return;if(c.st===200&&metin(c.j).trim())return bitir(bitti,c);ilk||=c;kapali(c)?bitir(bitti,c):basla()},e=>{acik--;ctl.aborted||!/abort/i.test(e.name)?bitir(hata,e):basla()})};basla()});
  try{
    if(sesli){const c=await yaris();return c.st===200?{kim,t:metin(c.j)}:hataY(c)}
    let ilk=null,enUzun='';
    for(const md of L){let c;
      /* yoğunlukta (5xx) aynı modeli kısa aralıkla bir kez daha dene */
      for(const bek of[0,1200]){if(bek)await new Promise(z=>setTimeout(z,bek));c=await sorD(md);
        /* yarım kalan yanıt: aynı soruyu bir kez akışsız sor */
        if(c.yarim){const k=metin(c.j);if(k.length>enUzun.length)enUzun=k;const d=await sorD(md,1);c=d.st===200&&!yarim(metin(d.j),d.j?.candidates?.[0]?.finishReason)?d:{st:502,j:null,gec:1}}
        if(c.st<500||c.gec)break}
      if(c.st===200)return{kim,t:(G?metin(c.j):(c.j.content||[]).filter(p=>p.type==='text').map(p=>p.text).join(''))||'Yanıt boş geldi, soruyu yeniden gönder.'};
      ilk||=c;if(kapali(c))break}
    if(enUzun.length>40)return{kim,t:enUzun.replace(/\[\[[^\]]*$|\{\{[^}]*$/,'')+'\n\n(Yanıt burada kesildi. “Devam et” yazabilirsin.)'};
    return hataY(ilk);
  }catch(e){return{kim,hata:e.name==='TimeoutError'?`Yanıt ${sn} saniyede gelmedi, yeniden dene.`:'İnternete ulaşılamadı. Bağlantını kontrol et; uygulamanın geri kalanı çevrimdışı çalışır.'}}}
/* eşitleme deposuna istek: yalnız seçilen deponun adresine gider */
async function depo({depo,token},{m='GET',yol='',g}){if(!/^[\w.-]+\/[\w.-]+$/.test(depo)||!/^(|\/git\/[\w/.-]+(\?recursive=1)?|\/contents\/README\.md)$/.test(yol)||yol.includes('..')||!['GET','POST','PATCH','PUT'].includes(m))return{st:0};try{const r=await fetch(`https://api.github.com/repos/${depo}${yol}`,{method:m,cache:'no-store',signal:AbortSignal.timeout(45000),headers:{accept:'application/vnd.github+json',authorization:'Bearer '+token,'x-github-api-version':'2022-11-28',...(g?{'content-type':'application/json'}:{})},body:g?JSON.stringify(g):undefined});let b=null;try{b=await r.json()}catch{}return{st:r.status,b}}catch{return{st:0}}}
/* yapay zekâ hesaplarını eşitleme deposuna koymadan önce şifreler. Anahtar, iki cihazda da bulunan GitHub anahtarından türetilir ve depoya yazılmaz */
const sifA=async t=>crypto.subtle.importKey('raw',await crypto.subtle.digest('SHA-256',new TextEncoder().encode('etap-yapay-zeka|'+t)),'AES-GCM',false,['encrypt','decrypt']);
const b64=u=>btoa(String.fromCharCode(...u)),b64c=s=>Uint8Array.from(atob(s),c=>c.charCodeAt(0));
const kilitle=async(t,o)=>{const iv=crypto.getRandomValues(new Uint8Array(12)),v=await crypto.subtle.encrypt({name:'AES-GCM',iv},await sifA(t),new TextEncoder().encode(JSON.stringify(o)));return b64(iv)+'.'+b64(new Uint8Array(v))};
const ac=async(t,s)=>{try{const[i,v]=String(s).split('.');return JSON.parse(new TextDecoder().decode(await crypto.subtle.decrypt({name:'AES-GCM',iv:b64c(i)},await sifA(t),b64c(v))))}catch{return null}};
/* gelen listeyi yerelle birleştirir: aynı anahtar iki kez eklenmez, silinen geri gelmez. Döner: {L,ek:[yeni],sil:[id]} */
const birles=(yer,gel,sil)=>{const S=new Set(sil||[]),L=yer.filter(x=>!S.has(x.id)),ek=(Array.isArray(gel)?gel:[]).filter(x=>x&&['claude','gemini'].includes(x.sag)&&typeof x.key==='string'&&x.key.length>=10&&/^[\w-]{8,60}$/.test(x.id)&&!S.has(x.id)&&!L.some(y=>y.id===x.id||y.key===x.key)).slice(0,Math.max(0,8-L.length)).map(x=>({id:x.id,sag:x.sag,ad:String(x.ad||'').slice(0,30),model:String(duzM(x.sag,x.model)).slice(0,80),key:x.key}));return{L:[...L,...ek],ek,sil:yer.filter(x=>S.has(x.id)).map(x=>x.id)}};
const X={cagir,depo,MODEL,duzM,kilitle,ac,birles};if(typeof module!=='undefined'&&module.exports)module.exports=X;else g.AIC=X})(typeof window!=='undefined'?window:globalThis);
