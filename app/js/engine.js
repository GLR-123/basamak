/* Soru motoru: her kalıp, tohumdan (seed) aynı soruyu yeniden üretir. */
(function (g) {
  const D = (g.DGS = { patterns: [], byId: {} });
  function mul(a) { return function () { a |= 0; a = (a + 0x6d2b79f5) | 0; let t = Math.imul(a ^ (a >>> 15), 1 | a); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }; }
  class R {
    constructor(s) { this.f = mul(s); for (let i = 0; i < 3; i++) this.f(); }
    i(a, b) { return a + Math.floor(this.f() * (b - a + 1)); }
    p(a) { return a[Math.floor(this.f() * a.length)]; }
    sh(a) { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = this.i(0, i); [a[i], a[j]] = [a[j], a[i]]; } return a; }
    n(a, k) { return this.sh(a).slice(0, k); }
    b() { return this.f() < 0.5; }
  }
  D.R = R;
  const gcd = (a, b) => { a = Math.abs(a); b = Math.abs(b); while (b) [a, b] = [b, a % b]; return a; };
  D.gcd = gcd; D.lcm = (a, b) => (a / gcd(a, b)) * b;
  D.isP = (n) => { if (n < 2) return false; for (let i = 2; i * i <= n; i++) if (n % i === 0) return false; return true; };
  D.F = (n, d) => { if (d < 0) { n = -n; d = -d; } const k = gcd(n, d) || 1; return { fr: 1, n: n / k, d: d / k, v: n / d }; };
  const num = (x) => { const r = Math.round(x * 10000) / 10000; let s = String(r).replace('.', '{,}'); const m = s.match(/^(-?)(\d{5,})(.*)$/); if (m) s = m[1] + m[2].replace(/\B(?=(\d{3})+(?!\d))/g, '.') + m[3]; return s; };
  D.num = num;
  D.fr = (a, b) => `\\dfrac{${a}}{${b}}`; D.sq = (x) => `\\sqrt{${x}}`;
  D.tx = (x) => (x.fr ? (x.d === 1 ? num(x.n) : `${x.n < 0 ? '-' : ''}\\dfrac{${Math.abs(x.n)}}{${x.d}}`) : typeof x === 'number' ? num(x) : x);
  const cell = (x, u) => typeof x === 'string' ? { s: x, v: null } : { s: '$' + D.tx(x) + '$' + (u || ''), v: x.fr ? x.v : x };
  D.P = (topic, id, lv, name, fn, o) => { const p = Object.assign({ topic, id: topic + '_' + id, lv, name, fn, osym: false }, o || {}); if (D.byId[p.id]) throw new Error('çift kalıp ' + p.id); D.patterns.push(p); D.byId[p.id] = p; };
  D.make = (id, seed) => {
    const p = D.byId[id]; if (!p) return null; const r = new R(seed * 7919 + 13);
    for (let t = 0; t < 400; t++) {
      let q; q = p.fn(r); if (!q) continue;
      if (q.opts) { // hazır şıklı
        if (new Set(q.opts).size !== q.opts.length || q.opts.some((x) => typeof x !== 'string' || !x.trim())) continue;
        let o = q.opts.map((s, i) => ({ s, w: q.why && q.why[i], a: i === q.ans })); if (!q.fix) o = r.sh(o);
        return fin(p, seed, q, o);
      }
      const A = cell(q.a, q.u); if (A.v !== null && !isFinite(A.v)) continue;
      const nice = A.v !== null && Number.isInteger(A.v) ? 10 : 1e5; const o = [{ ...A, a: true }], seen = new Set([A.s]);
      for (const e of q.d || []) { const [x, w] = Array.isArray(e) ? e : [e]; if (x === undefined || x === null) continue; const c = cell(x, q.u); if (c.v !== null && (!isFinite(c.v) || (!x.fr && Math.abs(c.v * nice - Math.round(c.v * nice)) > 1e-6) || (p.topic === 'ol' && q.a.fr && c.v > 1))) continue; if (A.v !== null && A.v > 0 && c.v <= 0 && !q.neg) continue; if (seen.has(c.s) || o.length >= 5) continue; seen.add(c.s); o.push({ ...c, w }); }
      let guard = 0;
      while (o.length < 5 && guard++ < 200) {
        if (A.v === null) break;
        let x; const k = r.i(1, 3 + (guard >> 3)) * (r.b() ? 1 : -1);
        if (q.a.fr && q.a.d !== 1) x = D.F(q.a.n + k, q.a.d); else { const v = A.v; const isI = Number.isInteger(v); const st = q.st || (!isI ? 0.1 : v % 100 === 0 && Math.abs(v) >= 400 ? 50 : v % 10 === 0 && Math.abs(v) >= 40 ? 10 : v % 5 === 0 && Math.abs(v) >= 25 ? 5 : Math.abs(v) >= 100 ? 4 : v % 2 === 0 && Math.abs(v) >= 20 ? 2 : 1); x = Math.round((v + k * st) * 1e4) / 1e4; }
        const c = cell(x, q.u); if (A.v > 0 && c.v <= 0 && !q.neg) continue; if (seen.has(c.s) || (p.topic === 'ol' && q.a.fr && c.v > 1)) continue; seen.add(c.s); o.push(c);
      }
      if (o.length < 5) continue;
      const so = o.every((x) => x.v !== null) ? o.sort((a, b) => a.v - b.v) : r.sh(o);
      return fin(p, seed, q, so);
    }
    throw new Error('üretilemedi ' + id + ' ' + seed);
  };
  function fin(p, seed, q, o) {
    return { uid: p.id + ':' + seed, pid: p.id, topic: p.topic, lv: p.lv, osym: p.osym, name: p.name, q: q.q, svg: q.svg || '', tbl: q.tbl || '', opts: o.map((x) => x.s), why: o.map((x) => x.w || ''), ans: o.findIndex((x) => x.a), steps: q.s || [], hint: q.h || '', alt: q.alt || '', set: q.set || '', t: p.t || [55, 80, 115][p.lv - 1] };
  }
  D.tbl = (rows, head) => `<table class="qt">${head ? '<thead><tr>' + head.map((x) => `<th>${x}</th>`).join('') + '</tr></thead>' : ''}<tbody>${rows.map((r) => '<tr>' + r.map((c) => `<td>${c}</td>`).join('') + '</tr>').join('')}</tbody></table>`;
  /* kişi adları: yalın, ilgi, yönelme */
  D.names = [['Elif', "Elif'in", "Elif'e"], ['Mert', "Mert'in", "Mert'e"], ['Zeynep', "Zeynep'in", "Zeynep'e"], ['Kerem', "Kerem'in", "Kerem'e"], ['Selin', "Selin'in", "Selin'e"], ['Burak', "Burak'ın", "Burak'a"], ['Nehir', "Nehir'in", "Nehir'e"], ['Ozan', "Ozan'ın", "Ozan'a"], ['Defne', "Defne'nin", "Defne'ye"], ['Arda', "Arda'nın", "Arda'ya"]];
  if (typeof module !== 'undefined') module.exports = D;
})(typeof window !== 'undefined' ? window : globalThis);
