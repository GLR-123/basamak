const { contextBridge, ipcRenderer } = require('electron');
const o = {}; for (const k of ['yukle', 'put', 'cozum', 'defter', 'defterSil', 'deneme', 'yedekle', 'geriYukle', 'guncelle', 'paketAc', 'aiEkle', 'aiSil', 'aiSec', 'aiModel', 'sil', 'pdf', 'yazdir', 'gunKontrol', 'gunIndir', 'gunKur', 'disari', 'tam', 'tepsi', 'olcek', 'goster', 'ai']) o[k] = (...a) => ipcRenderer.invoke(k, ...a);
o.tamDinle = f => ipcRenderer.on('tam', (e, v) => f(v)); o.gunDinle = f => ipcRenderer.on('gun', (e, v) => f(v)); contextBridge.exposeInMainWorld('api', o);
