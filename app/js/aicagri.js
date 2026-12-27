/* Claude ve Gemini çağrısı: masaüstü ve telefon sürümü aynı kodu kullanır */
(function(g){/* takılan ya da yoğun olan model 10 dakika sıranın sonuna geçer; sohbet her seferinde onu beklemez */
const YAV={};async function cagir({sag,ad,model,key,sistem,mesajlar,web,hizli,parca}){
  const G=sag==='gemini',video=mesajlar.some(m=>m.ek?.video),sn=video?240:90,kim={ad,model},ctl=AbortSignal.timeout(sn*1000);
  if(video&&!G)return{kim,hata:'Video okumak için Gemini anahtarı gerekiyor.'};
  /* YouTube bağlantısını Gemini kendisi açar; video cihaza inmez. fps düşük: soru ekranda uzun kalır */
  const vid=e=>({file_data:{file_uri:e.video},video_metadata:{start_offset:e.bas+'s',end_offset:e.son+'s',fps:.25}});
  /* hizli: sohbette Gemini az düşünür ve yanıtı yazdıkça gönderir. parca(metin) her seferinde o ana kadarki metnin tamamını alır */
  const ekli=mesajlar.some(m=>m.ek),sohbet=!!(hizli&&parca&&G);let dus=!!hizli&&!ekli;
  const metin=j=>(j?.candidates?.[0]?.content?.parts||[]).filter(p=>!p.thought).map(p=>p.text||'').join('');
  const akis=async(res,md)=>{const o=res.body.getReader(),z=new TextDecoder();let b='',t='';for(;;){const{done,value}=await o.read();b+=z.decode(value||new Uint8Array(),{stream:!done});const L=b.split(/\r?\n/);b=done?'':L.pop();for(const s of L){if(!s.startsWith('data:'))continue;let j;try{j=JSON.parse(s.slice(5))}catch{continue}const y=metin(j);if(y){t+=y;parca(t)}}if(done)return{st:200,j:{candidates:[{content:{parts:[{text:t}]}}]}}}};
  const sor=async md=>{
    /* ilk yanıt 7 saniyede (dosyalı soruda 30) başlamazsa bu modeli bırak, yedeğe geç */
    const ilkS=new AbortController(),ak=G&&parca,sig=ak?AbortSignal.any([ctl,ilkS.signal]):ctl,zt=ak&&setTimeout(()=>ilkS.abort(),ekli?30000:7000);
    const c=G?mesajlar.map(m=>({role:m.rol==='ai'?'model':'user',parts:[...(m.ek?[m.ek.video?vid(m.ek):{inline_data:{mime_type:m.ek.mime,data:m.ek.data}}]:[]),{text:m.t}]}))
      :mesajlar.map(m=>({role:m.rol==='ai'?'assistant':'user',content:[...(m.ek?[{type:m.ek.mime==='application/pdf'?'document':'image',source:{type:'base64',media_type:m.ek.mime,data:m.ek.data}}]:[]),{type:'text',text:m.t}]}));
    const res=G?await fetch(`https://generativelanguage.googleapis.com/v1beta/models/${encodeURIComponent(md)}:${ak?'streamGenerateContent?alt=sse':'generateContent'}`,{method:'POST',signal:sig,headers:{'content-type':'application/json','x-goog-api-key':key},body:JSON.stringify({systemInstruction:{parts:[{text:sistem}]},contents:c,...(dus&&!/lite/.test(md)?{generationConfig:{thinkingConfig:{thinkingLevel:'low'}}}:{})})}).catch(e=>{if(ilkS.signal.aborted&&!ctl.aborted)return null;throw e}).finally(()=>clearTimeout(zt))
      :await fetch('https://api.anthropic.com/v1/messages',{method:'POST',signal:ctl,headers:{'content-type':'application/json','x-api-key':key,'anthropic-version':'2023-06-01',...(web?{'anthropic-dangerous-direct-browser-access':'true'}:{})},body:JSON.stringify({model:md,max_tokens:4000,system:sistem,messages:c})});
    if(!res)return{st:504,j:null,gec:1};if(ak&&res.ok)return akis(res,md);
    let j=null;try{j=await res.json()}catch(e){if(e.name==='TimeoutError')throw e}return{st:res.ok&&!j?502:res.status,j}};
  try{
    /* yoğunlukta (5xx) aynı modeli bekleyip yeniden dene; Gemini'de sonra aynı anahtarla yedek modellere geç */
    const yedek=G?[...new Set([model,'gemini-flash-lite-latest','gemini-3.5-flash'])]:[model];if(sohbet&&!ekli)yedek.sort((a,b)=>(Date.now()-(YAV[a]||0)<6e5)-(Date.now()-(YAV[b]||0)<6e5));let ilk=null;
    for(const md of yedek){let c;for(const bek of md===model&&!sohbet?[0,1500,4000]:[0]){if(bek)await new Promise(z=>setTimeout(z,bek));c=await sor(md);/* düşünme ayarını tanımayan model: ayarsız yeniden sor */if(c.st===400&&dus&&/think/i.test(c.j?.error?.message||'')){dus=false;c=await sor(md)}if(c.st<500||c.gec)break}
      if(c.st>=500||c.st===429)YAV[md]=Date.now();
      if(c.st===200){const t=G?metin(c.j):(c.j.content||[]).filter(p=>p.type==='text').map(p=>p.text).join('');return{kim:{ad,model:md},t:t||'Yanıt boş geldi, soruyu yeniden gönder.'}}
      ilk||=c;if(c.st<500&&c.st!==429&&md===model)break}
    if(ilk.st>=500)return{kim,hata:`${G?'Google':'Anthropic'} sunucuları şu an çok yoğun. ${G?'Yedek modeller de yanıt vermedi. ':''}Sorun anahtarında değil; birkaç dakika sonra yeniden gönder.`};
    const m={400:'İstek kabul edilmedi',401:'API anahtarı geçersiz',403:'Bu anahtarın yetkisi yok',404:'Model adı bulunamadı; Ayarlar’dan model adını kontrol et',429:'Kullanım sınırına ulaşıldı, biraz sonra yeniden dene'}[ilk.st]||`Sunucu hatası (${ilk.st})`;return{kim,hata:m+(ilk.j?.error?.message&&ilk.st!==429?` – ${ilk.j.error.message}`:'')};
  }catch(e){return{kim,hata:e.name==='TimeoutError'?`Yanıt ${sn} saniyede gelmedi, yeniden dene.`:'İnternete ulaşılamadı. Bağlantını kontrol et; uygulamanın geri kalanı çevrimdışı çalışır.'}}}
const MODEL={claude:'claude-sonnet-5-6',gemini:'gemini-flash-latest'};
/* eşitleme deposuna istek: yalnız seçilen deponun adresine gider */
async function depo({depo,token},{m='GET',yol='',g}){if(!/^[\w.-]+\/[\w.-]+$/.test(depo)||!/^(|\/git\/[\w/.-]+(\?recursive=1)?|\/contents\/README\.md)$/.test(yol)||yol.includes('..')||!['GET','POST','PATCH','PUT'].includes(m))return{st:0};try{const r=await fetch(`https://api.github.com/repos/${depo}${yol}`,{method:m,cache:'no-store',signal:AbortSignal.timeout(45000),headers:{accept:'application/vnd.github+json',authorization:'Bearer '+token,'x-github-api-version':'2022-11-28',...(g?{'content-type':'application/json'}:{})},body:g?JSON.stringify(g):undefined});let b=null;try{b=await r.json()}catch{}return{st:r.status,b}}catch{return{st:0}}}
/* yapay zekâ hesaplarını eşitleme deposuna koymadan önce şifreler. Anahtar, iki cihazda da bulunan GitHub anahtarından türetilir ve depoya yazılmaz */
const sifA=async t=>crypto.subtle.importKey('raw',await crypto.subtle.digest('SHA-256',new TextEncoder().encode('etap-yapay-zeka|'+t)),'AES-GCM',false,['encrypt','decrypt']);
const b64=u=>btoa(String.fromCharCode(...u)),b64c=s=>Uint8Array.from(atob(s),c=>c.charCodeAt(0));
const kilitle=async(t,o)=>{const iv=crypto.getRandomValues(new Uint8Array(12)),v=await crypto.subtle.encrypt({name:'AES-GCM',iv},await sifA(t),new TextEncoder().encode(JSON.stringify(o)));return b64(iv)+'.'+b64(new Uint8Array(v))};
const ac=async(t,s)=>{try{const[i,v]=String(s).split('.');return JSON.parse(new TextDecoder().decode(await crypto.subtle.decrypt({name:'AES-GCM',iv:b64c(i)},await sifA(t),b64c(v))))}catch{return null}};
/* gelen listeyi yerelle birleştirir: aynı anahtar iki kez eklenmez, silinen geri gelmez. Döner: {L,ek:[yeni],sil:[id]} */
const birles=(yer,gel,sil)=>{const S=new Set(sil||[]),L=yer.filter(x=>!S.has(x.id)),ek=(Array.isArray(gel)?gel:[]).filter(x=>x&&['claude','gemini'].includes(x.sag)&&typeof x.key==='string'&&x.key.length>=10&&/^[\w-]{8,60}$/.test(x.id)&&!S.has(x.id)&&!L.some(y=>y.id===x.id||y.key===x.key)).slice(0,Math.max(0,8-L.length)).map(x=>({id:x.id,sag:x.sag,ad:String(x.ad||'').slice(0,30),model:String(x.model||MODEL[x.sag]).slice(0,80),key:x.key}));return{L:[...L,...ek],ek,sil:yer.filter(x=>S.has(x.id)).map(x=>x.id)}};
const X={cagir,depo,MODEL,kilitle,ac,birles};if(typeof module!=='undefined'&&module.exports)module.exports=X;else g.AIC=X})(typeof window!=='undefined'?window:globalThis);
