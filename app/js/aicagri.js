/* Claude ve Gemini çağrısı: masaüstü ve telefon sürümü aynı kodu kullanır */
(function(g){async function cagir({sag,ad,model,key,sistem,mesajlar,web}){
  const G=sag==='gemini',video=mesajlar.some(m=>m.ek?.video),sn=video?240:90,kim={ad,model},ctl=AbortSignal.timeout(sn*1000);
  if(video&&!G)return{kim,hata:'Video okumak için Gemini anahtarı gerekiyor.'};
  /* YouTube bağlantısını Gemini kendisi açar; video cihaza inmez. fps düşük: soru ekranda uzun kalır */
  const vid=e=>({file_data:{file_uri:e.video},video_metadata:{start_offset:e.bas+'s',end_offset:e.son+'s',fps:.25}});
  const sor=async md=>{
    const c=G?mesajlar.map(m=>({role:m.rol==='ai'?'model':'user',parts:[...(m.ek?[m.ek.video?vid(m.ek):{inline_data:{mime_type:m.ek.mime,data:m.ek.data}}]:[]),{text:m.t}]}))
      :mesajlar.map(m=>({role:m.rol==='ai'?'assistant':'user',content:[...(m.ek?[{type:m.ek.mime==='application/pdf'?'document':'image',source:{type:'base64',media_type:m.ek.mime,data:m.ek.data}}]:[]),{type:'text',text:m.t}]}));
    const res=G?await fetch(`https://generativelanguage.googleapis.com/v1beta/models/${encodeURIComponent(md)}:generateContent`,{method:'POST',signal:ctl,headers:{'content-type':'application/json','x-goog-api-key':key},body:JSON.stringify({systemInstruction:{parts:[{text:sistem}]},contents:c})})
      :await fetch('https://api.anthropic.com/v1/messages',{method:'POST',signal:ctl,headers:{'content-type':'application/json','x-api-key':key,'anthropic-version':'2023-06-01',...(web?{'anthropic-dangerous-direct-browser-access':'true'}:{})},body:JSON.stringify({model:md,max_tokens:4000,system:sistem,messages:c})});
    let j=null;try{j=await res.json()}catch(e){if(e.name==='TimeoutError')throw e}return{st:res.ok&&!j?502:res.status,j}};
  try{
    /* yoğunlukta (5xx) aynı modeli bekleyip yeniden dene; Gemini'de sonra aynı anahtarla yedek modellere geç */
    const yedek=G?[...new Set([model,'gemini-flash-lite-latest','gemini-3.5-flash'])]:[model];let ilk=null;
    for(const md of yedek){let c;for(const bek of md===model?[0,1500,4000]:[0]){if(bek)await new Promise(z=>setTimeout(z,bek));c=await sor(md);if(c.st<500)break}
      if(c.st===200){const t=G?(c.j.candidates?.[0]?.content?.parts||[]).filter(p=>!p.thought).map(p=>p.text||'').join(''):(c.j.content||[]).filter(p=>p.type==='text').map(p=>p.text).join('');return{kim:{ad,model:md},t:t||'Yanıt boş geldi, soruyu yeniden gönder.'}}
      ilk||=c;if(c.st<500&&c.st!==429&&md===model)break}
    if(ilk.st>=500)return{kim,hata:`${G?'Google':'Anthropic'} sunucuları şu an çok yoğun. ${G?'Yedek modeller de yanıt vermedi. ':''}Sorun anahtarında değil; birkaç dakika sonra yeniden gönder.`};
    const m={400:'İstek kabul edilmedi',401:'API anahtarı geçersiz',403:'Bu anahtarın yetkisi yok',404:'Model adı bulunamadı; Ayarlar’dan model adını kontrol et',429:'Kullanım sınırına ulaşıldı, biraz sonra yeniden dene'}[ilk.st]||`Sunucu hatası (${ilk.st})`;return{kim,hata:m+(ilk.j?.error?.message&&ilk.st!==429?` – ${ilk.j.error.message}`:'')};
  }catch(e){return{kim,hata:e.name==='TimeoutError'?`Yanıt ${sn} saniyede gelmedi, yeniden dene.`:'İnternete ulaşılamadı. Bağlantını kontrol et; uygulamanın geri kalanı çevrimdışı çalışır.'}}}
const MODEL={claude:'claude-sonnet-5-6',gemini:'gemini-flash-latest'};
/* eşitleme deposuna istek: yalnız seçilen deponun adresine gider */
async function depo({depo,token},{m='GET',yol='',g}){if(!/^[\w.-]+\/[\w.-]+$/.test(depo)||!/^(|\/git\/[\w/.-]+(\?recursive=1)?|\/contents\/README\.md)$/.test(yol)||yol.includes('..')||!['GET','POST','PATCH','PUT'].includes(m))return{st:0};try{const r=await fetch(`https://api.github.com/repos/${depo}${yol}`,{method:m,cache:'no-store',signal:AbortSignal.timeout(45000),headers:{accept:'application/vnd.github+json',authorization:'Bearer '+token,'x-github-api-version':'2022-11-28',...(g?{'content-type':'application/json'}:{})},body:g?JSON.stringify(g):undefined});let b=null;try{b=await r.json()}catch{}return{st:r.status,b}}catch{return{st:0}}}
const X={cagir,depo,MODEL};if(typeof module!=='undefined'&&module.exports)module.exports=X;else g.AIC=X})(typeof window!=='undefined'?window:globalThis);
