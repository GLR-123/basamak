const { app, BrowserWindow, ipcMain, dialog, shell, safeStorage, Tray, Menu, session, net, crashReporter } = require('electron');
const crypto = require('crypto');
const path = require('path'), fs = require('fs'), { spawn } = require('child_process');
const { DatabaseSync } = require('node:sqlite');
let win, splash, db, tray, arka = false, cikis = false;
if (process.env.BASAMAK_VERI) app.setPath('userData', process.env.BASAMAK_VERI);
app.commandLine.appendSwitch('lang', 'tr');
app.setAppUserModelId('com.basamak.dgs');
/* ikinci kez açılırsa açık pencereye yönlendirip hiçbir şey başlatmadan hemen kapan */
const tek = app.requestSingleInstanceLock(); if (!tek) app.exit(0);
/* çökme kayıtları yalnız bu bilgisayarda kalır, hiçbir yere gönderilmez */
if (tek) crashReporter.start({ uploadToServer: false });
const hataYaz = (...a) => { try { const f = path.join(app.getPath('userData'), 'hata.log'); if (fs.existsSync(f) && fs.statSync(f).size > 2e5) fs.rmSync(f); fs.appendFileSync(f, `${new Date().toISOString()} ${app.getVersion()} ${a.join(' ')}\n`); } catch {} };
app.on('child-process-gone', (e, d) => { if (d.reason !== 'clean-exit') hataYaz('süreç', d.type, d.name || '', d.reason, d.exitCode); });
let yenile = 0;
app.on('render-process-gone', (e, wc, d) => { if (d.reason === 'clean-exit' || cikis) return; hataYaz('pencere', wc === win?.webContents ? 'ana' : wc.getType(), d.reason, d.exitCode); if (wc === win?.webContents && Date.now() - yenile > 3e4) { yenile = Date.now(); wc.reload(); } });
app.on('second-instance', () => { if (win) { win.show(); if (win.isMinimized()) win.restore(); win.focus(); } });
const dbYol = () => path.join(app.getPath('userData'), 'basamak.db');
function dbAc() {
  db = new DatabaseSync(dbYol());
  db.exec(`PRAGMA journal_mode=WAL;
  CREATE TABLE IF NOT EXISTS kv(k TEXT PRIMARY KEY, v TEXT NOT NULL);
  CREATE TABLE IF NOT EXISTS cozum(id INTEGER PRIMARY KEY, ts INTEGER, gun TEXT, topic TEXT, pid TEXT, uid TEXT, lv INTEGER, ok INTEGER, ms INTEGER, ipucu INTEGER, mode TEXT, err TEXT);
  CREATE INDEX IF NOT EXISTS i1 ON cozum(topic, ts);
  CREATE TABLE IF NOT EXISTS defter(uid TEXT PRIMARY KEY, v TEXT NOT NULL);
  CREATE TABLE IF NOT EXISTS deneme(id INTEGER PRIMARY KEY, v TEXT NOT NULL);
  CREATE TABLE IF NOT EXISTS gizli(id TEXT PRIMARY KEY, v TEXT NOT NULL);`);
  goc();
}
const kvAl = k => { const r = db.prepare('SELECT v FROM kv WHERE k=?').get(k); return r ? JSON.parse(r.v) : null; };
const kvKoy = (k, v) => db.prepare('INSERT INTO kv VALUES(?,?) ON CONFLICT(k) DO UPDATE SET v=excluded.v').run(k, JSON.stringify(v));
const MODEL = { claude: 'claude-sonnet-5-6', gemini: 'gemini-flash-latest' };
/* 1.0'daki tek anahtarı yeni listeye taşır; çözülemezse eski kayıt yerinde kalır */
function goc() {
  const e = kvAl('anahtar'); if (!e) return;
  try { const k = safeStorage.decryptString(Buffer.from(e, 'base64')), a = kvAl('ayar') || {}; const sag = /^sk-ant/.test(k) ? 'claude' : /^(AIza|AQ\.)/.test(k) ? 'gemini' : a.ai || 'claude'; const id = crypto.randomUUID(); const L = kvAl('aiList') || []; L.push({ id, sag, ad: sag === 'claude' ? 'Claude' : 'Gemini', model: a.ai === sag && a.model ? a.model : MODEL[sag], son: k.slice(-4) });
    db.exec('BEGIN'); db.prepare('INSERT INTO gizli VALUES(?,?)').run(id, JSON.stringify(e)); kvKoy('aiList', L); if (!kvAl('aiAktif')) kvKoy('aiAktif', id); db.prepare("DELETE FROM kv WHERE k='anahtar'").run(); db.exec('COMMIT');
  } catch (x) { console.error('göç', x.message); try { db.exec('ROLLBACK'); } catch {} }
}
function otoYedek() { try { const d = path.join(app.getPath('userData'), 'yedekler'); fs.mkdirSync(d, { recursive: true }); const f = path.join(d, `basamak-${new Date().toISOString().slice(0, 10)}.db`); if (!fs.existsSync(f)) db.exec(`VACUUM INTO '${f.replace(/'/g, "''")}'`); const L = fs.readdirSync(d).filter(x => /^basamak-.*\.db$/.test(x)).sort(); while (L.length > 7) fs.unlinkSync(path.join(d, L.shift())); } catch (e) { console.error('yedek', e.message); } }
function pencere() {
  const hizli = process.argv.includes('--hizli');
  if (!hizli) { splash = new BrowserWindow({ width: 560, height: 340, frame: false, resizable: false, transparent: true, center: true, skipTaskbar: true, icon: path.join(__dirname, 'icon.png'), webPreferences: { sandbox: true } }); splash.loadFile(path.join(__dirname, 'splash.html')); }
  win = new BrowserWindow({ width: 1360, height: 860, minWidth: 1040, minHeight: 680, show: false, backgroundColor: '#E8EFEC', icon: path.join(__dirname, 'icon.png'), title: 'Basamak', autoHideMenuBar: true, webPreferences: { preload: path.join(__dirname, 'preload.js'), contextIsolation: true, sandbox: true, webviewTag: true, backgroundThrottling: false } });
  win.removeMenu(); win.loadFile(path.join(__dirname, 'index.html'));
  const t0 = Date.now();
  win.once('ready-to-show', () => setTimeout(() => { if (splash && !splash.isDestroyed()) splash.destroy(); if (!hizli) win.maximize(); win.show(); win.focus(); }, hizli ? 0 : Math.max(0, 2600 - (Date.now() - t0))));
  win.webContents.setWindowOpenHandler(({ url }) => { if (/^https:\/\//.test(url)) shell.openExternal(url); return { action: 'deny' }; });
  win.webContents.on('will-navigate', e => e.preventDefault());
  win.webContents.on('will-attach-webview', (e, wp, pr) => { delete wp.preload; wp.nodeIntegration = false; wp.contextIsolation = true; if (!/^https:\/\/(www|m)\.youtube\.com\//.test(pr.src)) e.preventDefault(); });
  win.webContents.on('did-attach-webview', (e, wc) => { wc.setWindowOpenHandler(({ url }) => { if (/^https:\/\//.test(url)) shell.openExternal(url); return { action: 'deny' }; }); wc.on('will-navigate', (ev, url) => { if (!/^https:\/\/([\w-]+\.)*(youtube\.com|google\.com|google\.com\.tr)\//.test(url)) { ev.preventDefault(); if (/^https:\/\//.test(url)) shell.openExternal(url); } }); });
  win.on('close', e => { if (arka && !cikis) { e.preventDefault(); win.hide(); } });
  win.webContents.on('before-input-event', (e, i) => { if (i.type === 'keyDown' && i.key === 'F11') { win.setFullScreen(!win.isFullScreen()); e.preventDefault(); } });
  for (const [ev, v] of [['enter-full-screen', true], ['leave-full-screen', false]]) win.on(ev, () => win.webContents.send('tam', v));
}
function tepsi(on) { arka = on; if (on && !tray) { tray = new Tray(path.join(__dirname, 'icon.png')); tray.setToolTip('Basamak'); tray.setContextMenu(Menu.buildFromTemplate([{ label: 'Basamak’ı aç', click: () => win.show() }, { label: 'Çıkış', click: () => { cikis = true; app.quit(); } }])); tray.on('click', () => win.show()); } if (!on && tray) { tray.destroy(); tray = null; } }
if (tek) app.whenReady().then(() => { dbAc(); otoYedek(); session.fromPartition('persist:video').setPermissionRequestHandler((w, p, cb) => cb(p === 'fullscreen')); pencere(); });
app.on('before-quit', () => { cikis = true; });
app.on('window-all-closed', () => { try { db.close(); } catch {} app.quit(); });
const H = (n, f) => ipcMain.handle(n, async (e, ...a) => { if (e.sender !== win.webContents) throw new Error('yetkisiz'); return f(...a); });
H('yukle', () => ({ kv: Object.fromEntries(db.prepare('SELECT k,v FROM kv').all().filter(r => r.k !== 'anahtar').map(r => [r.k, JSON.parse(r.v)])), cozum: db.prepare('SELECT * FROM cozum ORDER BY id').all().map(r => ({ ...r })), defter: db.prepare('SELECT v FROM defter').all().map(r => JSON.parse(r.v)), deneme: db.prepare('SELECT v FROM deneme ORDER BY id').all().map(r => JSON.parse(r.v)), surum: app.getVersion() }));
H('put', (k, v) => { if (['anahtar', 'aiList', 'aiAktif'].includes(k)) return; db.prepare('INSERT INTO kv VALUES(?,?) ON CONFLICT(k) DO UPDATE SET v=excluded.v').run(k, JSON.stringify(v)); });
H('cozum', L => { const s = db.prepare('INSERT INTO cozum(ts,gun,topic,pid,uid,lv,ok,ms,ipucu,mode,err) VALUES(?,?,?,?,?,?,?,?,?,?,?)'); db.exec('BEGIN'); try { for (const a of L) s.run(a.ts, a.gun, a.topic, a.pid || '', a.uid, a.lv || 0, a.ok, Math.round(a.ms || 0), a.ipucu ? 1 : 0, a.mode || '', a.err || ''); db.exec('COMMIT'); } catch (e) { db.exec('ROLLBACK'); throw e; } });
H('defter', w => { db.prepare('INSERT INTO defter VALUES(?,?) ON CONFLICT(uid) DO UPDATE SET v=excluded.v').run(w.uid, JSON.stringify(w)); });
H('defterSil', u => { db.prepare('DELETE FROM defter WHERE uid=?').run(u); });
H('deneme', d => { db.prepare('INSERT INTO deneme(v) VALUES(?)').run(JSON.stringify(d)); });
H('yedekle', async () => { const r = await dialog.showSaveDialog(win, { title: 'Yedeği kaydet', defaultPath: path.join(app.getPath('documents'), `Basamak yedek ${new Date().toISOString().slice(0, 10)}.db`), filters: [{ name: 'Basamak yedeği', extensions: ['db'] }] }); if (r.canceled) return null; if (fs.existsSync(r.filePath)) fs.unlinkSync(r.filePath); db.exec(`VACUUM INTO '${r.filePath.replace(/'/g, "''")}'`); /* anahtar yedeğe girmez */ const y = new DatabaseSync(r.filePath); y.exec("DELETE FROM kv WHERE k IN ('anahtar','aiList','aiAktif'); DROP TABLE IF EXISTS gizli; VACUUM"); y.close(); return r.filePath; });
H('geriYukle', async () => { const r = await dialog.showOpenDialog(win, { title: 'Yedek seç', filters: [{ name: 'Basamak yedeği', extensions: ['db'] }], properties: ['openFile'] }); if (r.canceled) return null; let t; try { t = new DatabaseSync(r.filePaths[0], { readOnly: true }); t.prepare('SELECT count(*) FROM cozum').get(); t.prepare('SELECT count(*) FROM kv').get(); t.close(); } catch { return { hata: 'Bu dosya bir Basamak yedeği değil.' }; } const giz = db.prepare('SELECT id,v FROM gizli').all(), aL = kvAl('aiList'), aA = kvAl('aiAktif'); db.close(); for (const s of ['', '-wal', '-shm']) { try { fs.renameSync(dbYol() + s, dbYol() + s + '.onceki'); } catch {} } fs.copyFileSync(r.filePaths[0], dbYol()); dbAc(); db.exec('DELETE FROM gizli'); for (const g of giz) db.prepare('INSERT INTO gizli VALUES(?,?)').run(g.id, g.v); kvKoy('aiList', aL || []); kvKoy('aiAktif', aA || ''); win.reload(); return { ok: 1 }; });
H('guncelle', async () => { const r = await dialog.showOpenDialog(win, { title: 'Yeni sürümün kurulum dosyasını seç', filters: [{ name: 'Basamak kurulumu', extensions: ['exe'] }], properties: ['openFile'] }); if (r.canceled) return null; if (!/^Basamak/i.test(path.basename(r.filePaths[0]))) return { hata: 'Dosya adı “Basamak” ile başlamalı.' }; otoYedek(); spawn(r.filePaths[0], [], { detached: true, stdio: 'ignore' }).unref(); cikis = true; app.quit(); });
H('paketAc', async () => { const r = await dialog.showOpenDialog(win, { title: 'Soru paketi seç', filters: [{ name: 'Soru paketi', extensions: ['json'] }], properties: ['openFile'] }); if (r.canceled) return null; try { return JSON.parse(fs.readFileSync(r.filePaths[0], 'utf8')); } catch { return { hata: 'Dosya okunamadı; geçerli bir JSON değil.' }; } });
H('aiEkle', ({ sag, ad, model, key }) => { if (!['claude', 'gemini'].includes(sag) || typeof key !== 'string' || key.length < 10) return { hata: 'Anahtar geçersiz görünüyor.' }; if (!safeStorage.isEncryptionAvailable()) return { hata: 'Bu bilgisayarda şifreli saklama kullanılamıyor; anahtar kaydedilmedi.' }; const L = kvAl('aiList') || []; if (L.length >= 8) return { hata: 'En çok 8 yapay zekâ eklenebilir.' }; const id = crypto.randomUUID(); db.prepare('INSERT INTO gizli VALUES(?,?)').run(id, JSON.stringify(safeStorage.encryptString(key).toString('base64'))); L.push({ id, sag, ad: String(ad || '').slice(0, 30) || (sag === 'claude' ? 'Claude' : 'Gemini'), model: String(model || MODEL[sag]).slice(0, 80), son: key.slice(-4) }); kvKoy('aiList', L); kvKoy('aiAktif', id); return { L, aktif: id }; });
H('aiSil', id => { db.prepare('DELETE FROM gizli WHERE id=?').run(id); const L = (kvAl('aiList') || []).filter(x => x.id !== id); kvKoy('aiList', L); let k = kvAl('aiAktif'); if (k === id) { k = L[0]?.id || ''; kvKoy('aiAktif', k); } return { L, aktif: k }; });
H('aiSec', id => { const L = kvAl('aiList') || []; if (L.some(x => x.id === id)) kvKoy('aiAktif', id); return { L, aktif: kvAl('aiAktif') }; });
H('aiModel', (id, m) => { const L = kvAl('aiList') || []; const x = L.find(x => x.id === id); if (x && m) x.model = String(m).slice(0, 80); kvKoy('aiList', L); return { L, aktif: kvAl('aiAktif') }; });
H('sil', k => { if (/^(kagit_|ck_)/.test(k)) db.prepare('DELETE FROM kv WHERE k=?').run(k); });
/* --- yazdırma / PDF --- */
async function sayfa(data) { const w = new BrowserWindow({ show: false, webPreferences: { sandbox: true } }); await w.loadFile(path.join(__dirname, 'yazdir.html')); await w.webContents.executeJavaScript(`kur(${JSON.stringify(data).replace(/\u2028|\u2029/g, '')})`); return w; }
H('pdf', async (data, ad) => { const t = String(ad).replace(/[^\p{L}\p{N} _.-]/gu, '').slice(0, 80) || 'Basamak'; const r = await dialog.showSaveDialog(win, { title: 'PDF olarak kaydet', defaultPath: path.join(app.getPath('documents'), t + '.pdf'), filters: [{ name: 'PDF', extensions: ['pdf'] }] }); if (r.canceled) return null; const w = await sayfa(data); try { fs.writeFileSync(r.filePath, await w.webContents.printToPDF({ pageSize: 'A4', printBackground: true, preferCSSPageSize: true })); } catch (e) { return { hata: 'PDF yazılamadı: ' + e.message }; } finally { w.destroy(); } shell.openPath(r.filePath); return { yol: r.filePath }; });
H('yazdir', async data => { const w = await sayfa(data); return new Promise(ok => w.webContents.print({ printBackground: true, pageSize: 'A4' }, (b, e) => { w.destroy(); ok(b || /cancel/i.test(e || '') ? { ok: b } : { hata: 'Yazıcıya gönderilemedi: ' + e }); })); });
/* --- GitHub güncellemesi --- */
const DEPO = 'GLR-123/basamak'; let bulunan = null, indirilen = null, iniyor = false;
const surumK = (a, b) => { const x = a.split('.').map(Number), y = b.split('.').map(Number); for (let i = 0; i < 3; i++) if ((x[i] || 0) !== (y[i] || 0)) return (x[i] || 0) - (y[i] || 0); return 0; };
const gunKlasor = () => path.join(app.getPath('userData'), 'guncelleme');
const ozetle = f => new Promise((ok, no) => { const h = crypto.createHash('sha256'); fs.createReadStream(f).on('data', d => h.update(d)).on('end', () => ok(h.digest('hex'))).on('error', no); });
H('gunKontrol', async () => {
  const simdi = app.getVersion();
  try {
    const q = await net.fetch(`https://api.github.com/repos/${DEPO}/releases/latest`, { headers: { accept: 'application/vnd.github+json' }, cache: 'no-store', signal: AbortSignal.timeout(20000) });
    if (q.status === 404) return { simdi, yok: 1 }; if (q.status === 403 || q.status === 429) return { simdi, hata: 'GitHub şu an çok istek aldı. Biraz sonra yeniden dene.' }; if (!q.ok) return { simdi, hata: `GitHub yanıt vermedi (${q.status}).` };
    const j = await q.json(), v = String(j.tag_name || '').replace(/^v/, ''); if (!/^\d+\.\d+\.\d+$/.test(v)) return { simdi, yok: 1 };
    if (surumK(v, simdi) <= 0) return { simdi, guncel: 1 };
    const d = (j.assets || []).find(x => x.name === `Basamak-Kurulum-${v}.exe` && x.state === 'uploaded'); const oz = /^sha256:([0-9a-f]{64})$/.exec(d?.digest || '')?.[1];
    if (!d || !oz) return { simdi, hata: `${v} sürümü yayımlanmış ama kurulum dosyası henüz hazır değil. Biraz sonra yeniden dene.` };
    bulunan = { v, url: d.browser_download_url, oz, boyut: d.size }; const f = path.join(gunKlasor(), `Basamak-Kurulum-${v}.exe`); const hazir = fs.existsSync(f) && fs.statSync(f).size === d.size && await ozetle(f) === oz; if (hazir) indirilen = f;
    return { simdi, yeni: v, not: String(j.body || '').slice(0, 3000), mb: Math.round(d.size / 1048576), hazir };
  } catch { return { simdi, hata: 'GitHub’a ulaşılamadı. İnternet bağlantını kontrol et.' }; }
});
H('gunIndir', async () => {
  if (!bulunan) return { hata: 'Önce güncellemeleri kontrol et.' }; if (iniyor) return { hata: 'İndirme sürüyor.' }; iniyor = true; const b = bulunan, f = path.join(gunKlasor(), `Basamak-Kurulum-${b.v}.exe`), t = f + '.iniyor';
  try {
    if (!b.url.startsWith(`https://github.com/${DEPO}/releases/download/`)) throw new Error('adres'); fs.rmSync(gunKlasor(), { recursive: true, force: true }); fs.mkdirSync(gunKlasor(), { recursive: true });
    const q = await net.fetch(b.url); if (!q.ok) throw new Error('durum ' + q.status); const w = fs.createWriteStream(t), h = crypto.createHash('sha256'); let n = 0, son = 0;
    for await (const p of q.body) { h.update(p); n += p.length; if (!w.write(p)) await new Promise(z => w.once('drain', z)); const y = Math.floor(100 * n / b.boyut); if (y !== son) { son = y; win.webContents.send('gun', y); } }
    await new Promise((ok, no) => w.end(e => e ? no(e) : ok())); if (h.digest('hex') !== b.oz) { fs.rmSync(t, { force: true }); return { hata: 'İnen dosya doğrulanamadı, silindi. Yeniden dene.' }; }
    fs.renameSync(t, f); indirilen = f; return { ok: 1 };
  } catch (e) { console.error('indirme', e.message); return { hata: 'İndirme yarıda kaldı. İnternetini kontrol edip yeniden dene.' }; } finally { iniyor = false; }
});
H('gunKur', async () => { if (!indirilen || !bulunan || !fs.existsSync(indirilen) || await ozetle(indirilen) !== bulunan.oz) return { hata: 'Kurulum dosyası bulunamadı. Yeniden indir.' }; if (process.platform !== 'win32') return { hata: 'Güncelleme yalnız Windows’ta kurulur.' }; otoYedek(); const c = spawn(indirilen, ['/GUNCELLE'], { detached: true, stdio: 'ignore' }); const ok = await new Promise(z => { c.once('spawn', () => z(true)); c.once('error', () => z(false)); }); if (!ok) return { hata: 'Kurulum başlatılamadı. Windows engellemiş olabilir.' }; c.unref(); cikis = true; app.quit(); });
H('disari', u => { if (/^https:\/\//.test(u)) shell.openExternal(u); });
H('tam', () => win.setFullScreen(!win.isFullScreen()));
H('olcek', v => { const k = [0.9, 1, 1.1, 1.25].includes(v) ? v : 1; win.webContents.setZoomFactor(k); });
H('tepsi', v => tepsi(!!v));
H('goster', () => { win.show(); win.focus(); });
H('ai', async ({ id, sistem, mesajlar }) => {
  const L = kvAl('aiList') || [], z = L.find(x => x.id === (id || kvAl('aiAktif'))) || L[0]; if (!z) return { hata: 'Önce Ayarlar’dan bir yapay zekâ ekle.' };
  const saglayici = z.sag, model = z.model, kim = { ad: z.ad, model }, r = db.prepare('SELECT v FROM gizli WHERE id=?').get(z.id);
  let key; try { key = safeStorage.decryptString(Buffer.from(JSON.parse(r.v), 'base64')); } catch { return { kim, hata: 'Kayıtlı anahtar bu bilgisayarda açılamadı. Ayarlar’dan silip yeniden ekle.' }; }
  const ctl = AbortSignal.timeout(90000), G = saglayici === 'gemini';
  const sor = async md => {
    const c = G ? mesajlar.map(m => ({ role: m.rol === 'ai' ? 'model' : 'user', parts: [...(m.ek ? [{ inline_data: { mime_type: m.ek.mime, data: m.ek.data } }] : []), { text: m.t }] }))
      : mesajlar.map(m => ({ role: m.rol === 'ai' ? 'assistant' : 'user', content: [...(m.ek ? [{ type: m.ek.mime === 'application/pdf' ? 'document' : 'image', source: { type: 'base64', media_type: m.ek.mime, data: m.ek.data } }] : []), { type: 'text', text: m.t }] }));
    const res = G ? await fetch(`https://generativelanguage.googleapis.com/v1beta/models/${encodeURIComponent(md)}:generateContent`, { method: 'POST', signal: ctl, headers: { 'content-type': 'application/json', 'x-goog-api-key': key }, body: JSON.stringify({ systemInstruction: { parts: [{ text: sistem }] }, contents: c }) })
      : await fetch('https://api.anthropic.com/v1/messages', { method: 'POST', signal: ctl, headers: { 'content-type': 'application/json', 'x-api-key': key, 'anthropic-version': '2023-06-01' }, body: JSON.stringify({ model: md, max_tokens: 4000, system: sistem, messages: c }) });
    let j = null; try { j = await res.json(); } catch (e) { if (e.name === 'TimeoutError') throw e; } return { st: res.ok && !j ? 502 : res.status, j };
  };
  try {
    /* yoğunlukta (5xx) aynı modeli bekleyip yeniden dene; Gemini'de sonra aynı anahtarla yedek modellere geç */
    const yedek = G ? [...new Set([model, 'gemini-flash-lite-latest', 'gemini-3.5-flash'])] : [model]; let ilk = null;
    for (const md of yedek) {
      let c; for (const bek of md === model ? [0, 1500, 4000] : [0]) { if (bek) await new Promise(z => setTimeout(z, bek)); c = await sor(md); if (c.st < 500) break; }
      if (c.st === 200) { const t = G ? (c.j.candidates?.[0]?.content?.parts || []).filter(p => !p.thought).map(p => p.text || '').join('') : (c.j.content || []).filter(p => p.type === 'text').map(p => p.text).join(''); return { kim: { ad: z.ad, model: md }, t: t || 'Yanıt boş geldi, soruyu yeniden gönder.' }; }
      ilk ||= c; if (c.st < 500 && c.st !== 429 && md === model) break;
    }
    if (ilk.st >= 500) return { kim, hata: `${G ? 'Google' : 'Anthropic'} sunucuları şu an çok yoğun. ${G ? 'Yedek modeller de yanıt vermedi. ' : ''}Sorun anahtarında değil; birkaç dakika sonra yeniden gönder.` };
    const m = { 400: 'İstek kabul edilmedi', 401: 'API anahtarı geçersiz', 403: 'Bu anahtarın yetkisi yok', 404: 'Model adı bulunamadı; Ayarlar’dan model adını kontrol et', 429: 'Kullanım sınırına ulaşıldı, biraz sonra yeniden dene' }[ilk.st] || `Sunucu hatası (${ilk.st})`; return { kim, hata: m + (ilk.j?.error?.message && ilk.st !== 429 ? ` – ${ilk.j.error.message}` : '') };
  } catch (e) { return { kim, hata: e.name === 'TimeoutError' ? 'Yanıt 90 saniyede gelmedi, yeniden dene.' : 'İnternete ulaşılamadı. Bağlantını kontrol et; uygulamanın geri kalanı çevrimdışı çalışır.' }; }
});
