'use strict';
/* Le mie spese. Tutti i dati stanno in IndexedDB su questo dispositivo: l'app non invia nulla. */
const $ = id => document.getElementById(id);
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => '&#' + c.charCodeAt(0) + ';');
const icon = n => `<svg aria-hidden="true"><use href="#i-${esc(n)}"/></svg>`;

const ICONS = {
  left: 'M15 5l-7 7 7 7', right: 'M9 5l7 7-7 7', plus: 'M12 5v14M5 12h14', search: 'M11 4a7 7 0 1 0 0 14 7 7 0 0 0 0-14M16 16l4.5 4.5',
  pie: 'M12 3a9 9 0 1 0 9 9h-9zM16 3.500a9 9 0 0 1 4.500 4.500H16z', bars: 'M5 20v-7M10 20V5M15 20v-10M20 20v-5', up: 'M6 15l6-6 6 6', down: 'M6 9l6 6 6-6', back: 'M9 6h12v12H9l-6-6zM13 10l4 4M17 10l-4 4', cal: 'M4 6h16v14H4zM4 10h16M8 3v4M16 3v4', card: 'M3 6h18v12H3zM3 10h18', pen: 'M4 20l1-4L16 5l3 3L8 19z',
  chart: 'M4 20h16M6 16l4-5 4 3 5-8', list: 'M8 6h12M8 12h12M8 18h12M4 6h.01M4 12h.01M4 18h.01',
  repeat: 'M4 11V9a3 3 0 0 1 3-3h12M16 3l3 3-3 3M20 13v2a3 3 0 0 1-3 3H5M8 21l-3-3 3-3',
  gear: 'M4 7h9M17 7h3M4 17h3M11 17h9M15 5a2 2 0 1 0 0 4 2 2 0 0 0 0-4M9 15a2 2 0 1 0 0 4 2 2 0 0 0 0-4',
  cart: 'M3 4h2.5l2.3 11h10l2.2-8H6.3M9 19.5h.01M17 19.5h.01', home: 'M4 11l8-7 8 7v9h-5v-6H9v6H4z', bolt: 'M13 3L5 14h6l-1 7 8-11h-6z',
  bus: 'M6 4h12a1 1 0 0 1 1 1v12H5V5a1 1 0 0 1 1-1M5 11h14M8 14h.01M16 14h.01M7.5 17v3M16.5 17v3', car: 'M4 16v-4l2-6h12l2 6v4zM4 12h16M7 16v3M17 16v3',
  fork: 'M7 3v18M4 3v5a3 3 0 0 0 6 0V3M17 21V3c-3 2-4 6-3 10h3', heart: 'M12 20C5 15 3 12 3 8.8A4.6 4.6 0 0 1 12 7a4.6 4.6 0 0 1 9 1.8C21 12 19 15 12 20z',
  ticket: 'M3 7h18v3.5a1.5 1.5 0 0 0 0 3V17H3v-3.500a1.500 1.500 0 0 0 0-3zM14 7v10', shirt: 'M8 4L3 7l2 4 2-1v10h10V10l2 1 2-4-5-3a4 4 0 0 1-8 0z',
  plane: 'M10 14l-6-2 1-2 7 .5L16 5c1-1.300 3-2 4-1s.3 3-1 4l-5.500 4 .5 7-2 1zM10 14l-3 4', loop: 'M20 12a8 8 0 1 1-2.500-5.800M20 3v4h-4', book: 'M4 5h6a2 2 0 0 1 2 2v13a2 2 0 0 0-2-2H4zM20 5h-6a2 2 0 0 0-2 2v13a2 2 0 0 1 2-2h6z',
  gift: 'M4 11h16v9H4zM3 7h18v4H3zM12 7v13M12 7C9 7 7 6 8 4s4 0 4 3M12 7c3 0 5-1 4-3s-4 0-4 3', dots: 'M6 12h1M11.500 12h1M17 12h1',
  ball: 'M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18M5.500 6c4 3 4 9 0 12M18.500 6c-4 3-4 9 0 12', cup: 'M5 8h11v6a5 5 0 0 1-5 5h-1a5 5 0 0 1-5-5zM16 9h2a2.500 2.500 0 0 1 0 5h-2M9 3v2M12 3v2',
  phone: 'M7 3h10v18H7zM11 18h2', paw: 'M12 12c-3 0-5 3-5 5.500S9 20 12 20s5 0 5-2.500S15 12 12 12M6 10h.01M10 6h.01M14 6h.01M18 10h.01', baby: 'M12 4a8 8 0 1 0 0 16 8 8 0 0 0 0-16M9 11h.01M15 11h.01M9 15c2 1.500 4 1.500 6 0',
  tool: 'M14 6a4 4 0 0 1 5-1l-3 3 1 1 3-3a4 4 0 0 1-5.500 5L8 18a2 2 0 0 1-3-3l7-6.500A4 4 0 0 1 14 6', bank: 'M3 10l9-6 9 6zM5 10v8M10 10v8M14 10v8M19 10v8M3 20h18', fuel: 'M5 20V5h8v15zM5 11h8M13 9l4 1v6a1.500 1.500 0 0 0 3 0V9l-3-3'
};
const PICK = ['cart','fork','cup','home','bolt','phone','bus','car','fuel','heart','ball','ticket','shirt','plane','loop','book','gift','paw','baby','tool','bank','dots'];
$('sprite').innerHTML = Object.entries(ICONS).map(([k, d]) => `<symbol id="i-${k}" viewBox="0 0 24 24"><path d="${d}"/></symbol>`).join('');

const COL = ['#3fbf7f', '#ff8a4c', '#5b9dff', '#f2c230', '#2cc4c9', '#ef6461', '#ff7eb0', '#9bcf3c', '#b07cf5', '#d99a6c', '#7d8cff', '#38b6f0', '#d8b4fe', '#e0559a', '#9a9aa6'];
const CATS = [['super','Supermercato','cart'],['bar','Bar e ristoranti','fork'],['casa','Casa','home'],['boll','Bollette','bolt'],['tras','Trasporti','bus'],['auto','Auto','car'],['sal','Salute','heart'],['sport','Sport','ball'],['svago','Svago','ticket'],['abb','Vestiti','shirt'],['abbon','Abbonamenti','loop'],['viag','Viaggi','plane'],['stud','Studio','book'],['reg','Regali','gift'],['altro','Altro','dots']]
  .map(([id, n, i], k) => ({ id, n, i, b: 0, k: COL[k] }));
/* Grafici disponibili: [nome, descrizione, icona, acceso all'inizio] */
const W = {
  torta: ['Torta per categoria', 'Dove vanno i soldi', 'pie', 1], giorni: ['Istogramma dei giorni', 'Quanto spendi ogni giorno', 'bars', 1], linea: ['Andamento', 'Confronto con il periodo prima', 'chart', 1],
  mesi: ['Istogramma dei mesi', 'Gli ultimi 12 mesi', 'bars', 1], barre: ['Barre per categoria', 'Con i budget di ogni categoria', 'list', 0], pila: ['Categorie nel tempo', 'Istogramma colorato, mese per mese', 'bars', 0],
  paga: ['Torta dei pagamenti', 'Carta, contanti, buoni pasto', 'pie', 0], fisse: ['Torta fisse e variabili', 'Quanto è già impegnato', 'pie', 0], sett: ['Giorni della settimana', 'In quali giorni spendi di più', 'bars', 0], ultime: ['Ultime spese', 'Le 5 più recenti', 'list', 1]
};
/* Completa i dati salvati da versioni precedenti */
function fix(s) {
  s.cats.forEach((c, i) => { c.k ??= CATS.find(x => x.id === c.id)?.k ?? COL[i % COL.length]; });
  s.w = [...(s.w || []).filter(x => W[x.k]), ...Object.keys(W).filter(k => !s.w?.some(x => x.k === k)).map(k => ({ k, on: !!W[k][3] }))];
  return s;
}
const METHODS = ['Carta', 'Contanti', 'Buoni pasto', 'Bonifico', 'App'];
const FREQ = { '': 'Mai', w: 'Ogni settimana', m1: 'Ogni mese', m2: 'Ogni 2 mesi', m3: 'Ogni 3 mesi', m6: 'Ogni 6 mesi', y: 'Ogni anno' };
const MULT = { m1: 1, m2: 2, m3: 3, m6: 6, y: 12 };

/* ---------- date e importi (sempre centesimi interi) ---------- */
const p2 = n => String(n).padStart(2, '0');
const iso = d => `${d.getFullYear()}-${p2(d.getMonth() + 1)}-${p2(d.getDate())}`;
const day = s => { const [y, m, d] = s.split('-').map(Number); return new Date(y, m - 1, d); };
const today = () => iso(new Date());
const isDate = s => /^\d{4}-\d\d-\d\d$/.test(s) && iso(day(s)) === s && s >= '1990-01-01' && s <= '2099-12-31';
const addM = (mk, n) => { const [y, m] = mk.split('-').map(Number); return iso(new Date(y, m - 1 + n, 1)).slice(0, 7); };
const dim = mk => { const [y, m] = mk.split('-').map(Number); return new Date(y, m, 0).getDate(); };
const nf = new Intl.NumberFormat('it-IT', { minimumFractionDigits: 2, maximumFractionDigits: 2, useGrouping: 'always' });
const eur = c => nf.format(c / 100) + '\u00a0€';
const eur0 = c => new Intl.NumberFormat('it-IT', { maximumFractionDigits: 0, useGrouping: 'always' }).format(c / 100) + '\u00a0€';
const inp = c => c ? (c / 100).toFixed(2).replace('.', ',') : '';
const fmt = (s, o) => day(s).toLocaleDateString('it-IT', o);
const mname = (mk, y = true) => fmt(mk + '-01', y ? { month: 'long', year: 'numeric' } : { month: 'long' });
function cents(s) {
  s = s.replace(/[\s€\u00a0]/g, '');
  if (s.includes(',')) s = s.replace(/\./g, '').replace(',', '.');
  else if (!/^\d*\.\d{1,2}$/.test(s)) s = s.replace(/\./g, '');
  if (!/^(\d+(\.\d{0,2})?|\.\d{1,2})$/.test(s)) return NaN;
  const c = Math.round(parseFloat(s) * 100);
  return c <= 99999999 ? c : NaN;
}
const uid = () => Date.now().toString(36) + Math.random().toString(36).slice(2, 8);

/* ---------- archivio ---------- */
let idb, S = { v: 1, exp: [], rec: [], cats: CATS, budget: 0, backup: '', w: Object.keys(W).map(k => ({ k, on: !!W[k][3] })) };
const openDB = () => new Promise((ok, no) => {
  const r = indexedDB.open('spese', 1);
  r.onupgradeneeded = () => r.result.createObjectStore('kv');
  r.onsuccess = () => ok(r.result); r.onerror = () => no(r.error);
});
const load = () => new Promise((ok, no) => { const r = idb.transaction('kv').objectStore('kv').get('state'); r.onsuccess = () => ok(r.result); r.onerror = () => no(r.error); });
const write = s => new Promise((ok, no) => {
  const t = idb.transaction('kv', 'readwrite'); t.objectStore('kv').put(s, 'state');
  t.oncomplete = () => ok(); t.onerror = t.onabort = () => no(t.error);
});
/* iOS può chiudere la connessione quando l'app resta in background: si riapre e si riprova una volta. */
async function commit(change) {
  const next = structuredClone(S); change(next);
  try { await write(next); }
  catch { try { idb = await openDB(); await write(next); } catch { toast('Non salvato: controlla lo spazio libero e riprova.'); return false; } }
  S = next; render(); return true;
}

/* ---------- spese fisse ---------- */
function occ(r, k) {
  const s = day(r.start);
  if (r.freq === 'w') return iso(new Date(s.getFullYear(), s.getMonth(), s.getDate() + 7 * k));
  const mk = addM(r.start.slice(0, 7), k * MULT[r.freq]);
  return mk + '-' + p2(Math.min(s.getDate(), dim(mk)));
}
function dates(r, after, to) { const o = []; for (let k = 0; k < 6000; k++) { const d = occ(r, k); if (d > to) break; if (d > after) o.push(d); } return o; }
const nextOf = r => { const from = r.last || ''; for (let k = 0; k < 6000; k++) { const d = occ(r, k); if (d > from) return d; } return r.start; };
const monthly = r => r.freq === 'w' ? r.a * 52 / 12 : r.a / MULT[r.freq];
function generate(s) {
  const t = today(); let n = 0;
  for (const r of s.rec) {
    if (!r.on) continue;
    for (const d of dates(r, r.last || '', t)) {
      const id = r.id + '_' + d;
      if (!s.exp.some(e => e.id === id)) { s.exp.push({ id, d, a: r.a, c: r.c, t: r.t, m: r.m, r: r.id, u: Date.now() }); n++; }
      r.last = d;
    }
  }
  return n;
}
const due = () => S.rec.some(r => r.on && nextOf(r) <= today());
async function tick() {
  if (!due()) return;
  let n = 0; if (await commit(s => { n = generate(s); }) && n) toast(n === 1 ? 'Registrata 1 spesa fissa.' : `Registrate ${n} spese fisse.`);
}

/* ---------- viste ---------- */
let per = 'm', view = 'mese', mk = today().slice(0, 7), shown = 200, fm = '', fc = '';
const cat = id => S.cats.find(c => c.id === id) || { id, n: 'Altro', i: 'dots', b: 0, k: COL[14] };
const ico = c => `<span class="ico" style="--c:${esc(c.k)}">${icon(c.i)}</span>`;
const live = () => S.cats.filter(c => !c.x);
const sum = l => l.reduce((t, e) => t + e.a, 0);
const inM = k => S.exp.filter(e => e.d.startsWith(k));
const newest = () => S.exp.reduce((m, e) => e.d.slice(0, 7) > m ? e.d.slice(0, 7) : m, today().slice(0, 7));
const oldest = () => S.exp.reduce((m, e) => e.d.slice(0, 7) < m ? e.d.slice(0, 7) : m, today().slice(0, 7));

function go(v) {
  view = v;
  for (const x of ['mese', 'mov', 'ric', 'imp']) $('v-' + x).hidden = x !== v;
  document.querySelectorAll('nav [data-v]').forEach(b => b.dataset.v === v ? b.setAttribute('aria-current', 'page') : b.removeAttribute('aria-current'));
  scrollTo(0, 0); render();
}
function render() { ({ mese: rMese, mov: rMov, ric: rRic, imp: rImp })[view](); }

function row(e) {
  const c = cat(e.c);
  return `<button class="row" data-e="${esc(e.id)}">${ico(c)}<span><b>${esc(e.t || c.n)}</b><small>${esc([e.t ? c.n : '', e.m, e.r ? 'fissa' : ''].filter(Boolean).join(', '))}</small></span><strong>${eur(e.a)}</strong></button>`;
}

const yk = () => mk.slice(0, 4);
function rMese() {
  const Y = per === 'y', key = Y ? yk() : mk, pk = Y ? String(+key - 1) : addM(mk, -1), now = today().slice(0, 7), nk = Y ? now.slice(0, 4) : now, cur = key === nk;
  $('mname').textContent = Y ? key : mname(mk);
  $('next').disabled = Y ? key >= newest().slice(0, 4) : mk >= newest(); $('prev').disabled = Y ? key <= oldest().slice(0, 4) : mk <= addM(oldest(), -1);
  document.querySelectorAll('#per button').forEach(b => b.setAttribute('aria-pressed', b.dataset.p === per));
  if (!S.exp.length) {
    $('mbody').innerHTML = `<div class="empty"><h2>Registra la prima spesa</h2><p>Bastano importo e categoria. I grafici si riempiono da soli.</p><button class="btn solid" data-do="add">Aggiungi una spesa</button><button class="btn" data-do="budget">Imposta un budget mensile</button></div>`; return;
  }
  const L = inM(key), P = inM(pk), tot = sum(L), td = today(), B = Y ? 0 : S.budget, left = B - tot, pn = Y ? pk : mname(pk, false);
  let lead;
  if (B) lead = left < 0 ? `<span class="bad">${eur(-left)} oltre il budget</span> di ${eur0(B)}` : cur ? `Restano <b>${eur(left)}</b>, cioè ${eur(Math.floor(left / (dim(mk) - +td.slice(8) + 1)))} al giorno` : `<b>${eur(left)}</b> sotto il budget di ${eur0(B)}`;
  else if (P.length) {
    const lim = d => !cur || d.slice(Y ? 5 : 8) <= td.slice(Y ? 5 : 8), x = sum(L.filter(e => lim(e.d))) - sum(P.filter(e => lim(e.d)));
    lead = x === 0 ? `Come ${Y ? 'nel' : 'a'} ${pn}` : `<b>${eur(Math.abs(x))}</b> in ${x > 0 ? 'più' : 'meno'} rispetto ${Y ? 'al' : 'a'} ${pn}${cur ? ', stesso giorno' : ''}`;
  } else lead = L.length ? `${L.length} ${L.length === 1 ? 'spesa registrata' : 'spese registrate'}` : 'Nessuna spesa in questo periodo';
  const up = cur && !Y ? S.rec.filter(r => r.on).reduce((t, r) => t + r.a * dates(r, [r.last || '', td].sort()[1], mk + '-31').length, 0) : 0;
  const [int, dec] = nf.format(tot / 100).split(',');
  const G = { torta: gTorta, giorni: gGiorni, linea: gLinea, mesi: gMesi, barre: gBarre, pila: gPila, paga: gPaga, fisse: gFisse, sett: gSett, ultime: gUltime }, on = S.w.filter(w => w.on);
  $('mbody').innerHTML = `<div class="hero"><p class="total">${int}<small>,${dec} €</small></p>${B ? `<div class="prog${left < 0 ? ' over' : ''}"><i style="width:${Math.min(100, tot / B * 100)}%"></i></div>` : ''}<p class="lead">${lead}</p>${up ? `<p class="muted">Entro fine mese arrivano ${eur(up)} di spese fisse</p>` : ''}</div>` +
    on.map(w => { const h = G[w.k](L, P, { Y, key, pk, cur, pn }); return `<section class="card" data-w="${w.k}">${h || `<h2>${W[w.k][0]}</h2><p class="muted none">Niente da mostrare in questo periodo.</p>`}</section>`; }).join('') +
    `<button class="btn" data-do="charts">${on.length ? 'Scegli i grafici' : 'Aggiungi un grafico'}</button>`;
  if (on.some(w => w.k === 'linea') && $('chart')) chart(L, P, { Y, key, pk, cur, pn });
}
const head = (t, r = '') => `<header><h2>${t}</h2><p class="rd" data-def="${esc(r)}">${esc(r)}</p></header>`;

/* Torta: fette con spazio tra loro, nomi e valori sempre scritti sotto */
function pie(title, items) {
  items = items.filter(x => x.v > 0).sort((a, b) => b.v - a.v); const T = items.reduce((t, x) => t + x.v, 0); if (!T) return '';
  let P = items; if (P.length > 8) { const o = P.slice(7); P = [...P.slice(0, 7), { n: 'Altre', v: o.reduce((t, x) => t + x.v, 0), k: '#6b6b76' }]; }
  const pc = v => { const p = v / T * 100; return p > 0 && p < 1 ? '<1%' : Math.round(p) + '%'; }; let at = 0;
  const arcs = P.map(x => { const w = x.v / T * 100, g = P.length > 1 ? Math.min(.9, w / 2) : 0, h = `<circle data-s="${esc(x.n)}" data-v="${eur(x.v)}" data-pc="${pc(x.v)}" cx="100" cy="100" r="78" pathLength="100" stroke="${esc(x.k)}" stroke-dasharray="${w - g} ${100 - w + g}" stroke-dashoffset="${-at}"/>`; at += w; return h; }).join('');
  return `<header><h2>${title}</h2></header><div class="pie"><svg viewBox="0 0 200 200" role="img" aria-label="${esc(title)}: ${esc(P.map(x => x.n + ' ' + pc(x.v)).join(', '))}"><g transform="rotate(-90 100 100)">${arcs}</g></svg><p data-n="Totale" data-v="${eur(T)}"><span>Totale</span><b>${eur(T)}</b><span></span></p></div>
    <div class="list">${items.map(x => `<${x.id ? `button data-c="${esc(x.id)}"` : 'div'} class="row">${x.i ? ico(x) : `<span class="sw" style="background:${esc(x.k)}"></span>`}<span><b>${esc(x.n)}</b>${x.s || ''}</span><span class="pc">${pc(x.v)}</span><strong>${eur(x.v)}</strong></${x.id ? 'button' : 'div'}>`).join('')}</div>`;
}
/* Istogramma: si legge scorrendo il dito sopra le colonne */
function cols(title, items, def, legend = '') {
  const M = Math.max(...items.map(x => x.v)); if (!(M > 0)) return '';
  return head(title, def) + `<div class="cols${items.length > 14 ? ' thin' : ''}" role="img" aria-label="${esc(title + ': ' + items.filter(x => x.v).map(x => `${x.n} ${eur(x.v)}`).join(', '))}">${items.map(x => `<div data-r="${esc(x.n)}: ${eur(x.v)}" class="${x.on ? 'on' : ''}${x.v ? '' : ' z'}"><i style="height:${x.v / M * 130}px">${(x.p || []).map(q => `<u style="flex:${q.v};background:${esc(q.k)}"></u>`).join('')}</i><span>${x.l}</span></div>`).join('')}</div>${legend}`;
}
const byCat = L => { const o = {}; L.forEach(e => o[e.c] = (o[e.c] || 0) + e.a); return o; };
const left = (c, v) => c.b && per === 'm' ? `<small${v > c.b ? ' class="bad"' : ''}>${v > c.b ? `${eur(v - c.b)} oltre i ${eur0(c.b)}` : `restano ${eur(c.b - v)}`}</small>` : '';
const gTorta = L => pie('Per categoria', Object.entries(byCat(L)).map(([id, v]) => ({ ...cat(id), v, s: left(cat(id), v) })));
const gPaga = L => pie('Come paghi', METHODS.map((m, i) => ({ n: m, k: COL[[2, 0, 3, 8, 1][i]], v: sum(L.filter(e => e.m === m)) })));
const gFisse = L => pie('Fisse e variabili', [{ n: 'Fisse', k: COL[8], v: sum(L.filter(e => e.r)) }, { n: 'Variabili', k: COL[4], v: sum(L.filter(e => !e.r)) }]);
function gGiorni(L, P, { Y, key, cur }) {
  if (Y) return cols('Mese per mese', [...Array(12)].map((_, i) => { const m = key + '-' + p2(i + 1); return { n: mname(m, false), l: mname(m, false)[0].toUpperCase(), v: sum(inM(m)), on: m === today().slice(0, 7) }; }), 'Scorri per i valori');
  const n = dim(key), t = +today().slice(8), a = Array(n + 1).fill(0); L.forEach(e => a[+e.d.slice(8)] += e.a);
  return cols('Giorno per giorno', a.slice(1).map((v, i) => ({ n: `${i + 1} ${mname(key, false)}`, l: i % 7 ? '' : i + 1, v, on: cur && i + 1 === t })), `Media ${eur(Math.round(sum(L) / (cur ? Math.max(t, ...L.map(e => +e.d.slice(8))) : n)))}`);
}
function gMesi() {
  const now = today().slice(0, 7), y = per === 'y';
  if (y) { const e = +newest().slice(0, 4); return cols('Anno per anno', [...Array(5)].map((_, i) => { const k = String(e - 4 + i); return { n: k, l: k, v: sum(inM(k)), on: k === yk() }; }), 'Scorri per i valori'); }
  const end = mk > addM(now, -6) ? (mk > now ? mk : now) : addM(mk, 5), done = [...new Set(S.exp.map(e => e.d.slice(0, 7)))].filter(m => m < now);
  return cols('Ultimi 12 mesi', [...Array(12)].map((_, i) => { const m = addM(end, i - 11); return { n: mname(m), l: mname(m, false)[0].toUpperCase(), v: sum(inM(m)), on: m === mk }; }), done.length ? `Media ${eur0(Math.round(sum(S.exp.filter(e => e.d.slice(0, 7) < now)) / done.length))}` : '');
}
function gPila(L, P, { Y, key }) {
  const ms = Y ? [...Array(12)].map((_, i) => key + '-' + p2(i + 1)) : [...Array(6)].map((_, i) => addM(mk, i - 5)), A = S.exp.filter(e => ms.includes(e.d.slice(0, 7))), t = byCat(A), top = Object.keys(t).sort((a, b) => t[b] - t[a]).slice(0, 5);
  const K = [...top.map(cat), ...(Object.keys(t).length > 5 ? [{ id: '', n: 'Altre', k: '#6b6b76' }] : [])];
  return cols('Categorie nel tempo', ms.map(m => { const M = inM(m), b = byCat(M); return { n: mname(m), l: fmt(m + '-01', { month: 'short' }).slice(0, Y ? 1 : 3), v: sum(M), p: K.map(c => ({ k: c.k, v: c.id ? b[c.id] || 0 : sum(M.filter(e => !top.includes(e.c))) })).filter(x => x.v).reverse() }; }), '', `<p class="leg">${K.map(c => `<span><i style="background:${esc(c.k)}"></i>${esc(c.n)}</span>`).join('')}</p>`);
}
function gSett(L) {
  const a = Array(7).fill(0); L.filter(e => !e.r).forEach(e => a[(day(e.d).getDay() + 6) % 7] += e.a); const N = ['Lunedì', 'Martedì', 'Mercoledì', 'Giovedì', 'Venerdì', 'Sabato', 'Domenica'], M = Math.max(...a);
  return cols('Giorni della settimana', N.map((n, i) => ({ n, l: n.slice(0, 3), v: a[i], on: a[i] === M })), 'Senza spese fisse');
}
const gUltime = L => L.length ? `<header><h2>Ultime spese</h2><button class="link" data-do="all">Vedi tutte</button></header><div class="list">${[...L].sort((a, b) => b.d.localeCompare(a.d) || b.u - a.u).slice(0, 5).map(row).join('')}</div>` : '';
function gBarre(L) {
  const by = byCat(L), ids = [...new Set([...Object.keys(by), ...(per === 'm' ? live().filter(c => c.b).map(c => c.id) : [])])].sort((a, b) => (by[b] || 0) - (by[a] || 0)), bg = c => per === 'm' ? c.b : 0;
  const max = Math.max(1, ...ids.map(i => Math.max(by[i] || 0, bg(cat(i)))));
  return ids.length ? `<header><h2>Classifica categorie</h2></header><div class="list">${ids.map(i => { const c = cat(i), v = by[i] || 0; return `<button class="row" data-c="${esc(i)}">${ico(c)}<span><b>${esc(c.n)}</b>${left(c, v)}<span class="bar"><i style="width:${v / max * 100}%;background:${esc(c.k)}"></i>${bg(c) ? `<u style="left:calc(${c.b / max * 100}% - 2px)"></u>` : ''}</span></span><strong>${eur(v)}</strong></button>`; }).join('')}</div>` : '';
}
const gLinea = (L, P) => L.length || P.length ? `<header><h2>Andamento</h2></header><svg id="chart" role="img"></svg><div id="read"></div>` : '';

function chart(L, P, { Y, key, pk, cur, pn }) {
  const at = e => +(Y ? e.d.slice(5, 7) : e.d.slice(8)), n = Y ? 12 : dim(key), B = Y ? 0 : S.budget;
  const upto = cur ? Math.max(+(Y ? today().slice(5, 7) : today().slice(8)), ...L.map(at)) : n, svg = $('chart'), W = svg.clientWidth, H = 180;
  const cum = (l, k) => { const o = [0]; for (let d = 1; d <= k; d++) o.push(o[d - 1] + sum(l.filter(e => at(e) === d))); return o; };
  const c = cum(L, upto), pv = P.length ? cum(P, Y ? 12 : dim(pk)).slice(0, n + 1) : null, me = Y ? key : mname(key, false);
  const top = Math.max(100, c.at(-1), pv ? pv.at(-1) : 0, B) * 1.06, T = 10, Z = H - 24, x = d => d / n * (W - 10) + 3, y = v => Z - v / top * (Z - T), path = a => a.map((v, i) => (i ? 'L' : 'M') + x(i).toFixed(1) + ' ' + y(v).toFixed(1)).join('');
  svg.setAttribute('viewBox', `0 0 ${W} ${H}`); svg.setAttribute('aria-label', `Spesa accumulata, ${me}: ${eur(c.at(-1))}`);
  svg.innerHTML = `<defs><linearGradient id="fade" x1="0" y1="0" x2="0" y2="1"><stop stop-color="var(--blue)" stop-opacity=".38"/><stop offset="1" stop-color="var(--blue)" stop-opacity="0"/></linearGradient></defs><path d="M0 ${Z}H${W}" stroke="var(--line)" stroke-width="1"/>` +
    (Y ? [1, 4, 8, 12] : [1, 10, 20, n]).map(d => `<text x="${x(d)}" y="${H - 4}" text-anchor="${d === n ? 'end' : d === 1 ? 'start' : 'middle'}">${Y ? fmt(`2026-${p2(d)}-01`, { month: 'short' }) : d}</text>`).join('') +
    (B ? `<path d="M0 ${y(B)}H${W}" stroke="var(--red)" stroke-dasharray="4 6" stroke-width="1.6"/>` : '') + (pv ? `<path d="${path(pv)}" stroke="#7a7a86" stroke-width="2"/>` : '') +
    `<path d="${path(c)}L${x(upto)} ${Z}L${x(0)} ${Z}Z" fill="url(#fade)" stroke="none"/><path d="${path(c)}" stroke="var(--blue)" stroke-width="3"/><circle cx="${x(upto)}" cy="${y(c.at(-1))}" r="5" fill="var(--blue)" stroke="var(--panel)" stroke-width="2"/><path id="cur" stroke="var(--ink)" stroke-width="1.2"/>`;
  const show = d => {
    const f = d == null, k = (col, t, dash) => `<span><i style="--c:${col}"${dash ? ' class="dash"' : ''}></i>${t}</span>`;
    $('read').innerHTML = (f ? '' : `<b class="cap">${Y ? mname(`${key}-${p2(d)}`, false) : `Giorno ${d}`}</b>`) + k('var(--blue)', f ? `<span class="cap">${me}</span>` : d <= upto ? eur(c[d]) : 'non ancora') + (pv ? k('#7a7a86', f ? `<span class="cap">${pn}</span>` : pv[d] == null ? '' : eur(pv[d])) : '') + (B && f ? k('var(--red)', 'Budget', 1) : '');
  };
  show();
  const move = e => { const b = svg.getBoundingClientRect(), d = Math.min(n, Math.max(1, Math.round((e.clientX - b.left - 3) / (W - 10) * n))); $('cur').setAttribute('d', `M${x(d)} ${T}V${Z}`); show(d); };
  svg.onpointerdown = svg.onpointermove = move; svg.onpointerleave = svg.onpointercancel = () => { $('cur').removeAttribute('d'); show(); };
}
function scrub(e) {
  const g = e.target.closest?.('.cols'); if (!g) return;
  const b = g.getBoundingClientRect(), i = Math.min(g.children.length - 1, Math.max(0, Math.floor((e.clientX - b.left) / b.width * g.children.length)));
  [...g.children].forEach((c, k) => c.classList.toggle('sel', k === i)); g.classList.add('act'); g.closest('.card').querySelector('.rd').textContent = g.children[i].dataset.r;
}
$('mbody').addEventListener('pointerdown', scrub); $('mbody').addEventListener('pointermove', scrub);
$('mbody').addEventListener('click', e => {
  const c = e.target.closest('.pie circle'), box = e.target.closest('.pie'); if (!box) return;
  const p = box.querySelector('p'), off = !c || c.classList.contains('sel'); box.querySelectorAll('circle').forEach(x => x.classList.toggle('sel', x === c && !off)); box.classList.toggle('act', !off);
  const [a, b, d] = p.children; a.textContent = off ? p.dataset.n : c.dataset.s; b.textContent = off ? p.dataset.v : c.dataset.v; d.textContent = off ? '' : c.dataset.pc;
});

/* ---------- scelta dei grafici ---------- */
function rCharts() {
  $('wlist').innerHTML = S.w.map((w, i) => { const [n, d, ic] = W[w.k]; return `<div class="row"><span class="ico" style="--c:${w.on ? 'var(--blue)' : '#7a7a86'}">${icon(ic)}</span><span><b>${n}</b><small>${d}</small></span><button type="button" class="ic" data-mv="${i}" data-by="-1" aria-label="Sposta su ${n}"${i ? '' : ' disabled'}>${icon('up')}</button><button type="button" class="ic" data-mv="${i}" data-by="1" aria-label="Sposta giù ${n}"${i < S.w.length - 1 ? '' : ' disabled'}>${icon('down')}</button><input type="checkbox" role="switch" class="switch" data-sw="${w.k}" aria-label="Mostra ${n}"${w.on ? ' checked' : ''}></div>`; }).join('');
}
$('wlist').onclick = async e => { const b = e.target.closest('[data-mv]'); if (!b) return; const i = +b.dataset.mv, j = i + +b.dataset.by; if (await commit(s => { [s.w[i], s.w[j]] = [s.w[j], s.w[i]]; })) rCharts(); };
$('wlist').onchange = async e => { const k = e.target.dataset.sw, on = e.target.checked; await commit(s => { s.w.find(w => w.k === k).on = on; }); rCharts(); $('wlist').querySelector(`[data-sw=${k}]`).focus(); };

function rMov() {
  const ms = [...new Set([...S.exp.map(e => e.d.slice(0, 7)), today().slice(0, 7), ...(fm ? [fm] : [])])].sort().reverse();
  $('fm').innerHTML = `<option value="">Tutti i mesi</option>` + ms.map(m => `<option value="${m}">${mname(m)}</option>`).join(''); $('fm').value = fm;
  const used = new Set(S.exp.map(e => e.c));
  $('fc').innerHTML = `<option value="">Tutte le categorie</option>` + S.cats.filter(c => !c.x || used.has(c.id)).map(c => `<option value="${esc(c.id)}">${esc(c.n)}</option>`).join(''); $('fc').value = fc;
  const norm = s => s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, ''), q = norm($('q').value.trim());
  const L = S.exp.filter(e => (!fm || e.d.startsWith(fm)) && (!fc || e.c === fc) && (!q || norm(`${e.t} ${cat(e.c).n} ${e.m} ${inp(e.a)}`).includes(q))).sort((a, b) => b.d.localeCompare(a.d) || b.u - a.u);
  if (!L.length) {
    $('movbody').innerHTML = `<div class="empty"><h2>${S.exp.length ? 'Nessuna spesa trovata' : 'Ancora nessuna spesa'}</h2><p>${S.exp.length ? 'Prova con un altro periodo o un\'altra categoria.' : 'Tocca il pulsante + per registrare la prima.'}</p>${q || fc || fm ? '<button class="btn" data-do="clear">Togli i filtri</button>' : ''}</div>`; return;
  }
  const tot = {}; L.forEach(e => tot[e.d] = (tot[e.d] || 0) + e.a);
  let h = `<p class="sum"><span>${L.length} ${L.length === 1 ? 'spesa' : 'spese'}</span><span>${eur(sum(L))}</span></p>`, d = '';
  for (const e of L.slice(0, shown)) {
    if (e.d !== d) { h += `${d ? '</div>' : ''}<p class="day"><b class="cap">${e.d === today() ? 'Oggi' : fmt(e.d, { weekday: 'long', day: 'numeric', month: 'long', ...(e.d.slice(0, 4) !== today().slice(0, 4) && { year: 'numeric' }) })}</b><span>${eur(tot[e.d])}</span></p><div class="panel">`; d = e.d; }
    h += row(e);
  }
  $('movbody').innerHTML = h + '</div>' + (L.length > shown ? `<button class="btn" data-do="more">Mostra altre ${Math.min(200, L.length - shown)}</button>` : '');
}

function rRic() {
  const L = [...S.rec].sort((a, b) => b.on - a.on || nextOf(a).localeCompare(nextOf(b)));
  $('ricbody').innerHTML = (L.length ? `<p class="total">${eur0(Math.round(L.filter(r => r.on).reduce((t, r) => t + monthly(r), 0)))}</p><p class="lead">al mese, in media. Si registrano da sole alla scadenza.</p><div class="block panel">` +
    L.map(r => { const c = cat(r.c); return `<button class="row${r.on ? '' : ' off'}" data-r="${esc(r.id)}">${ico(c)}<span><b>${esc(r.t || c.n)}</b><small>${r.on ? `${FREQ[r.freq]}, prossima ${fmt(nextOf(r), { day: 'numeric', month: 'short', year: nextOf(r).slice(0, 7) >= addM(today().slice(0, 7), 11) ? 'numeric' : undefined })}` : 'In pausa'}</small></span><strong>${eur(r.a)}</strong></button>`; }).join('') + '</div>'
    : `<div class="empty"><h2>Affitto, bollette, abbonamenti</h2><p>Inseriscili una volta: l'app li registra da sola a ogni scadenza.</p></div>`) + '<button class="btn solid" data-do="addrec">Aggiungi una spesa fissa</button>';
}

function rImp() {
  $('impbody').innerHTML = `<div class="panel pad"><label class="field" style="margin:0">Budget totale al mese, in euro<input id="bud" inputmode="decimal" placeholder="Nessun limite" autocomplete="off" maxlength="12" value="${inp(S.budget)}"></label></div>
    <div class="block"><h2>Categorie</h2><div class="panel">${live().map(c => `<button class="row" data-k="${esc(c.id)}">${ico(c)}<span><b>${esc(c.n)}</b></span><small>${c.b ? eur0(c.b) + ' al mese' : ''}</small>${icon('right')}</button>`).join('')}</div><button class="btn" data-do="addcat">Aggiungi una categoria</button></div>
    <div class="block"><h2>Grafici</h2><button class="btn" data-do="charts" style="margin-top:0">Scegli i grafici della schermata iniziale</button></div>
    <div class="block"><h2>Copia di sicurezza</h2><p class="muted">I dati sono solo su questo iPhone. Se togli l'icona dalla schermata Home o perdi il telefono, li recuperi soltanto da una copia. ${S.backup ? `Ultima copia: ${fmt(S.backup, { day: 'numeric', month: 'long', year: 'numeric' })}.` : 'Non ne hai ancora fatta una.'}</p>
    <button class="btn solid" data-do="backup">Salva una copia</button><button class="btn" data-do="restore">Ripristina da una copia</button><button class="btn" data-do="csv">Esporta per Excel</button></div>`;
}

/* ---------- foglio spesa ---------- */
let ed = null, touched = false, amt = '';
$('m').innerHTML = METHODS.map(m => `<option>${m}</option>`).join('');
$('pad').innerHTML = ['1', '2', '3', '4', '5', '6', '7', '8', '9', ',', '0', 'x'].map(k => `<button type="button" data-n="${k}"${k === 'x' ? ' aria-label="Cancella"' : ''}>${k === 'x' ? icon('back') : k}</button>`).join('');
function show() {
  const [i, d] = amt.split(','); $('a').innerHTML = `<b${amt ? '' : ' class="ph"'}>${(i || '0').replace(/\B(?=(\d{3})+$)/g, '.')}${d === undefined ? '' : ',' + d}</b> €`;
}
function press(k) {
  if (k === 'x') amt = amt.slice(0, -1);
  else if (k === ',') { if (!amt.includes(',')) amt = (amt || '0') + ','; }
  else if (amt.includes(',') ? amt.split(',')[1].length < 2 : amt.replace(/^0/, '').length < 6) amt = (amt === '0' ? '' : amt) + k;
  $('err').textContent = ''; show();
}
$('pad').onclick = e => { const b = e.target.closest('[data-n]'); if (b) press(b.dataset.n); };
$('sheet').addEventListener('keydown', e => { if (/INPUT|SELECT/.test(e.target.tagName) && e.target.type !== 'radio' || e.metaKey || e.ctrlKey) return; const k = e.key === 'Backspace' ? 'x' : e.key === '.' ? ',' : e.key; if (/^([0-9,x])$/.test(k) && e.key !== 'x') { e.preventDefault(); press(k); } });
const plain = c => c ? inp(c).replace(/,00$/, '') : '';
function openSheet(kind, o) { // kind: 'exp' | 'rec'
  ed = { kind, o }; touched = !!o;
  $('stitle').textContent = o ? (kind === 'rec' ? 'Modifica spesa fissa' : 'Modifica spesa') : kind === 'rec' ? 'Nuova spesa fissa' : 'Nuova spesa';
  const lastE = S.exp.reduce((m, e) => !m || e.u > m.u ? e : m, null), c = o?.c ?? '', use = {}, since = iso(new Date(Date.now() - 90 * 864e5));
  S.exp.forEach(e => { if (e.d >= since && !e.r) use[e.c] = (use[e.c] || 0) + 1; }); // le categorie più usate per prime
  $('cats').innerHTML = S.cats.filter(x => !x.x || x.id === c).sort((a, b) => (b.id === c) - (a.id === c) || (use[b.id] || 0) - (use[a.id] || 0)).map(x => `<label style="--c:${esc(x.k)}"><input type="radio" name="c" value="${esc(x.id)}"><span class="ico">${icon(x.i)}</span>${esc(x.n)}</label>`).join('');
  $('cats').scrollLeft = 0; setCat(c);
  amt = plain(o?.a); show(); $('t').value = o?.t ?? ''; $('d').value = (kind === 'rec' ? o?.start : o?.d) ?? today(); $('m').value = o?.m ?? lastE?.m ?? 'Carta';
  $('r').innerHTML = Object.entries(FREQ).filter(([k]) => k || kind === 'exp').map(([k, v]) => `<option value="${k}">${k ? v : 'Non si ripete'}</option>`).join('');
  $('r').value = o?.freq ?? (kind === 'rec' ? 'm1' : ''); $('rwrap').hidden = kind === 'exp' && !!o;
  $('del').hidden = !o; $('pause').hidden = !(o && kind === 'rec'); $('pause').textContent = o?.on ? 'Metti in pausa' : 'Riattiva'; $('again').hidden = !!o || kind === 'rec';
  $('err').textContent = '';
  // Suggerimenti: le spese descritte più ripetute degli ultimi 120 giorni
  const g = {}, from = iso(new Date(Date.now() - 120 * 864e5));
  if (!o && kind === 'exp') S.exp.filter(e => e.t && !e.r && e.d >= from && !cat(e.c).x).forEach(e => { const k = e.t.toLowerCase() + e.c; g[k] ??= { n: 0, e }; g[k].n++; if (e.u > g[k].e.u) g[k].e = e; });
  const Q = Object.values(g).sort((a, b) => b.n - a.n || b.e.u - a.e.u).slice(0, 6).map(x => x.e);
  $('quick').innerHTML = Q.map((e, i) => `<button type="button" data-q="${i}">${esc(e.t)} <b>${eur(e.a)}</b></button>`).join('');
  $('quick').onclick = ev => { const b = ev.target.closest('[data-q]'); if (!b) return; const e = Q[b.dataset.q]; amt = plain(e.a); $('t').value = e.t; $('m').value = e.m; setCat(e.c); show(); };
  hint(); if (!$('sheet').open) $('sheet').showModal(); $('sheet').querySelector('.scroll').scrollTop = 0; $('stitle').focus();
}
const setCat = c => { document.querySelectorAll('#cats input').forEach(i => { i.checked = i.value === c; }); document.querySelector('#cats input:checked')?.parentNode.scrollIntoView({ block: 'nearest', inline: 'center' }); };
$('cats').onchange = () => { $('err').textContent = ''; };
function hint() {
  const f = $('r').value, d = $('d').value, rec = ed.kind === 'rec' || f, y = iso(new Date(Date.now() - 864e5));
  $('dlab').textContent = rec ? 'Prima scadenza' : 'Quando';
  document.querySelectorAll('#days [data-day]').forEach(b => b.setAttribute('aria-pressed', d === (b.dataset.day === '0' ? today() : y)));
  let t = '';
  if (f && isDate(d) && !(ed.kind === 'rec' && ed.o)) { const n = dates({ start: d, freq: f }, '', today()).length; t = n > 1 ? `Registro subito anche le ${n} scadenze già passate da questa data.` : n ? 'Registro la prima adesso, le prossime da sole alla scadenza.' : 'Registro la prima quando arriva la data.'; }
  if (ed.kind === 'rec' && ed.o) t = 'Le modifiche valgono per le prossime scadenze.';
  $('rhint').textContent = t;
}
$('days').onclick = e => { const b = e.target.closest('[data-day]'); if (!b) return; const n = +b.dataset.day; $('d').value = n ? iso(new Date(Date.now() - 864e5)) : today(); touched = !!n; hint(); };
$('d').oninput = () => { touched = true; hint(); }; $('r').onchange = hint;
$('t').onchange = () => { // stessa descrizione, stessa categoria dell'ultima volta
  if (document.querySelector('#cats input:checked')) return;
  const v = $('t').value.trim().toLowerCase(), e = v && S.exp.filter(e => e.t.toLowerCase() === v).sort((a, b) => b.u - a.u)[0]; if (e) setCat(e.c);
};
let busy = false;
$('f').onsubmit = async ev => {
  ev.preventDefault(); if (busy) return;
  const more = ev.submitter === $('again');
  const a = cents(amt), c = document.querySelector('#cats input:checked')?.value, freq = $('r').value, d = touched ? $('d').value : today();
  const bad = !(a > 0) ? ['Scrivi un importo.'] : !c ? ['Scegli una categoria.'] : !isDate(d) ? ['Scegli una data valida.', $('d')] : null;
  if (bad) { $('err').textContent = bad[0]; $('sheet').querySelector('.scroll').scrollTop = 0; bad[1]?.focus(); return; }
  const v = { a, c, t: $('t').value.trim(), m: $('m').value }, { kind, o } = ed;
  busy = true; let n = 0;
  const ok = await commit(s => {
    if (kind === 'exp' && !freq) { const e = { ...v, d, u: o?.u ?? Date.now(), id: o?.id ?? uid(), ...(o?.r && { r: o.r }) }; s.exp = s.exp.filter(x => x.id !== e.id); s.exp.push(e); }
    else if (o) Object.assign(s.rec.find(r => r.id === o.id), v, { start: d, freq });
    else s.rec.push({ ...v, id: uid(), start: d, freq, last: '', on: true });
    n = generate(s);
  });
  busy = false; if (!ok) return;
  if (more) openSheet('exp'); else $('sheet').close();
  toast(o ? 'Modifica salvata.' : kind === 'exp' && !freq ? `${eur(a)} in ${cat(c).n}.` : n > 1 ? `Spesa fissa aggiunta, ${n} registrate.` : 'Spesa fissa aggiunta.');
};
$('del').onclick = async () => {
  const { kind, o } = ed, k = kind === 'rec' ? 'rec' : 'exp';
  if (await commit(s => { s[k] = s[k].filter(x => x.id !== o.id); })) { $('sheet').close(); toast(kind === 'rec' ? 'Spesa fissa eliminata. Quelle già registrate restano.' : 'Spesa eliminata.', () => commit(s => { if (!s[k].some(x => x.id === o.id)) s[k].push(o); })); }
};
$('pause').onclick = async () => {
  const { o } = ed;
  if (await commit(s => { const r = s.rec.find(r => r.id === o.id); r.on = !r.on; if (r.on) { const y = iso(new Date(Date.now() - 864e5)); if ((r.last || '') < y) r.last = y; generate(s); } })) { $('sheet').close(); toast(o.on ? 'In pausa.' : 'Riattivata.'); }
};

/* ---------- categorie e budget ---------- */
let ck = null;
function openCat(c) {
  ck = c; $('ctitle').textContent = c ? 'Modifica categoria' : 'Nuova categoria'; $('cn').value = c?.n ?? ''; $('cb').value = inp(c?.b); $('cerr').textContent = '';
  $('cicons').innerHTML = PICK.map((i, n) => `<label><input type="radio" name="ci" value="${i}" aria-label="Icona ${n + 1}"${i === (c?.i ?? 'dots') ? ' checked' : ''}>${icon(i)}</label>`).join('');
  $('ccol').innerHTML = COL.map((k, n) => `<label style="--c:${k}"><input type="radio" name="ck" value="${k}" aria-label="Colore ${n + 1}"${k === (c?.k ?? COL[live().length % COL.length]) ? ' checked' : ''}><i></i></label>`).join('');
  $('cdel').hidden = $('cdelh').hidden = !c || live().length < 2; $('catdlg').showModal();
}
$('cf').onsubmit = async ev => {
  ev.preventDefault();
  const n = $('cn').value.trim(), b = $('cb').value.trim() ? cents($('cb').value) : 0, i = document.querySelector('#cicons input:checked').value, k = document.querySelector('#ccol input:checked')?.value ?? ck?.k ?? COL[14];
  const e = !n ? 'Scrivi un nome.' : isNaN(b) ? 'Il budget non è un importo valido.' : live().some(c => c.id !== ck?.id && c.n.toLowerCase() === n.toLowerCase()) ? 'Esiste già una categoria con questo nome.' : '';
  if (e) { $('cerr').textContent = e; return; }
  if (await commit(s => { ck ? Object.assign(s.cats.find(c => c.id === ck.id), { n, b, i, k }) : s.cats.push({ id: uid(), n, b, i, k }); })) { $('catdlg').close(); toast('Categoria salvata.'); }
};
$('cdel').onclick = async () => { const id = ck.id; if (await commit(s => { s.cats.find(c => c.id === id).x = true; })) { $('catdlg').close(); toast('Categoria eliminata.', () => commit(s => { delete s.cats.find(c => c.id === id).x; })); } };
$('impbody').onchange = async e => {
  if (e.target.id !== 'bud') return;
  const v = e.target.value.trim(), b = v ? cents(v) : 0;
  if (isNaN(b)) { toast('Importo non valido: il budget non è cambiato.'); e.target.value = inp(S.budget); return; }
  if (b !== S.budget && await commit(s => { s.budget = b; })) toast(b ? `Budget: ${eur(b)} al mese.` : 'Budget tolto.');
};

/* ---------- copie ---------- */
async function give(name, type, text) {
  const file = new File([text], name, { type });
  if (/iPhone|iPad|Android/.test(navigator.userAgent) && navigator.canShare?.({ files: [file] })) {
    try { await navigator.share({ files: [file] }); return true; } catch (e) { if (e.name === 'AbortError') return false; }
  }
  const a = document.createElement('a'); a.href = URL.createObjectURL(file); a.download = name; a.click(); setTimeout(() => URL.revokeObjectURL(a.href), 60000); return true;
}
async function backup() { if (await give(`spese-copia-${today()}.json`, 'application/json', JSON.stringify({ app: 'spese', ...S }))) { if (await commit(s => { s.backup = today(); })) toast('Copia creata.'); } }
function csv() {
  const q = s => `"${String(s).replace(/^[=+\-@\t]/, "'$&").replace(/"/g, '""')}"`;
  const L = [...S.exp].sort((a, b) => a.d.localeCompare(b.d) || a.u - b.u);
  if (!L.length) return toast('Non ci sono spese da esportare.');
  give(`spese-${today()}.csv`, 'text/csv', '\ufeffData;Importo;Categoria;Descrizione;Pagamento\r\n' + L.map(e => [e.d.split('-').reverse().join('/'), inp(e.a), q(cat(e.c).n), q(e.t), q(e.m)].join(';')).join('\r\n'));
}
function check(j) { // accetta solo copie ben formate
  const okA = a => Number.isInteger(a) && a > 0 && a <= 99999999, st = (s, n) => typeof s === 'string' && s.length <= n, arr = Array.isArray;
  if (j?.app !== 'spese' || j.v !== 1 || !arr(j.exp) || !arr(j.rec) || !arr(j.cats) || !j.cats.length) return null;
  const base = e => st(e?.id, 60) && okA(e.a) && st(e.c, 30) && st(e.t, 80) && st(e.m, 20);
  if (!j.exp.every(e => base(e) && isDate(e.d) && Number.isFinite(e.u)) || !j.rec.every(r => base(r) && isDate(r.start) && r.freq && Object.hasOwn(FREQ, r.freq) && (r.last === '' || isDate(r.last)))) return null;
  if (!j.cats.every(c => st(c?.id, 30) && st(c.n, 24) && Object.hasOwn(ICONS, c.i) && Number.isInteger(c.b) && c.b >= 0) || !Number.isInteger(j.budget) || j.budget < 0) return null;
  const kk = k => /^#[0-9a-f]{6}$/i.test(k);
  return fix({ v: 1, budget: j.budget, backup: st(j.backup, 10) && (j.backup === '' || isDate(j.backup)) ? j.backup : '',
    exp: j.exp.map(({ id, d, a, c, t, m, r, u }) => ({ id, d, a, c, t, m, u, ...(typeof r === 'string' && { r }) })),
    rec: j.rec.map(({ id, a, c, t, m, start, freq, last, on }) => ({ id, a, c, t, m, start, freq, last, on: !!on })),
    cats: j.cats.map(({ id, n, i, b, x, k }) => ({ id, n, i, b, ...(kk(k) && { k }), ...(x && { x: true }) })),
    w: arr(j.w) ? [...new Map(j.w.filter(w => typeof w?.k === 'string' && Object.hasOwn(W, w.k)).map(w => [w.k, { k: w.k, on: !!w.on }])).values()] : [] });
}
$('file').onchange = async e => {
  const f = e.target.files[0]; e.target.value = ''; if (!f) return;
  let j = null; try { j = check(JSON.parse(await f.text())); } catch { /* gestito sotto */ }
  if (!j) return toast('Questo file non è una copia di Spese.');
  ask('Ripristinare la copia?', `La copia contiene ${j.exp.length} spese e ${j.rec.length} spese fisse. Sostituisce le ${S.exp.length} spese che hai ora nell'app.`, 'Ripristina', async () => {
    const old = structuredClone(S); if (await commit(s => { Object.assign(s, j); generate(s); })) toast('Copia ripristinata.', () => commit(s => { Object.assign(s, old); }));
  });
};

/* ---------- finestre e tocchi ---------- */
function ask(t, p, y, fn) { $('qtitle').textContent = t; $('qtext').textContent = p; $('qyes').textContent = y; $('qyes').onclick = () => { $('ask').close(); fn(); }; $('qno').onclick = () => $('ask').close(); $('ask').showModal(); }
let tt;
function toast(msg, undo) {
  const el = $('toast'), b = el.lastElementChild; el.firstElementChild.textContent = msg; b.hidden = !undo; b.onclick = () => { el.hidden = true; undo(); };
  el.hidden = false; clearTimeout(tt); tt = setTimeout(() => el.hidden = true, undo ? 7000 : 3200);
}
document.querySelectorAll('[data-close]').forEach(b => b.onclick = () => b.closest('dialog').close());
$('add').onclick = () => openSheet('exp');
$('nav').onclick = e => { const v = e.target.closest('[data-v]')?.dataset.v; if (!v) return; if (v === 'mov') { fm = per === 'y' ? '' : mk; fc = ''; $('q').value = ''; shown = 200; } go(v); };
const step = n => { mk = addM(mk, per === 'y' ? 12 * n : n); if (per === 'y' && mk > newest()) mk = newest(); render(); };
$('prev').onclick = () => step(-1); $('next').onclick = () => step(1);
$('per').onclick = e => { const p = e.target.closest('[data-p]')?.dataset.p; if (p) { per = p; render(); } };
$('q').oninput = () => { shown = 200; if ($('q').value && fm) fm = ''; rMov(); };
$('fm').onchange = e => { fm = e.target.value; shown = 200; rMov(); }; $('fc').onchange = e => { fc = e.target.value; shown = 200; rMov(); };
const DO = {
  add: () => openSheet('exp'), addrec: () => openSheet('rec'), addcat: () => openCat(null), backup, csv, restore: () => $('file').click(),
  charts: () => { rCharts(); $('charts').showModal(); }, all: () => { fm = per === 'y' ? '' : mk; fc = ''; $('q').value = ''; go('mov'); },
  budget: () => { go('imp'); $('bud').focus(); }, more: () => { shown += 200; rMov(); }, clear: () => { fm = fc = $('q').value = ''; rMov(); }
};
$('app').onclick = e => {
  const b = e.target.closest('button'); if (!b) return; const D = b.dataset;
  if (D.do) DO[D.do](); else if (D.e) openSheet('exp', S.exp.find(x => x.id === D.e)); else if (D.r) openSheet('rec', S.rec.find(x => x.id === D.r));
  else if (D.k) openCat(S.cats.find(c => c.id === D.k)); else if (D.c) { fm = per === 'y' ? '' : mk; fc = D.c; $('q').value = ''; shown = 200; go('mov'); }
};
let rw = innerWidth; addEventListener('resize', () => { if (innerWidth !== rw) { rw = innerWidth; if (view === 'mese' && idb) render(); } });

/* ---------- avvio ---------- */
let seen = today();
async function wake() { if (document.hidden || !idb) return; if (seen !== today()) { if (mk === seen.slice(0, 7)) mk = today().slice(0, 7); seen = today(); if (!document.querySelector('dialog[open]')) render(); } await tick(); }
async function start() {
  const sw = 'serviceWorker' in navigator ? navigator.serviceWorker.register('sw.js').then(() => navigator.serviceWorker.ready).then(() => true, () => false) : Promise.resolve(false);
  const ios = /iPhone|iPad|iPod/.test(navigator.userAgent), app = navigator.standalone === true || matchMedia('(display-mode: standalone)').matches;
  if (ios && !app) {
    $('install').hidden = false;
    $('ready').textContent = await sw ? 'Tutto pronto: puoi installarla adesso.' : 'Non riesco a preparare l\'uso senza internet. Apri la pagina in Safari, non in navigazione privata, da un indirizzo https.';
    return;
  }
  try { idb = await openDB(); const s = await load(); if (s) S = fix(s); }
  catch { $('app').hidden = false; $('app').innerHTML = '<div class="empty" style="margin-top:40px"><h2>Non riesco ad aprire i dati</h2><p>Chiudi l\'app del tutto e riaprila. Non togliere l\'icona dalla schermata Home: cancelleresti le spese.</p></div>'; return; }
  navigator.storage?.persist?.().catch(() => {});
  $('app').hidden = $('nav').hidden = false; go('mese'); await tick();
  document.addEventListener('visibilitychange', wake); setInterval(wake, 60000);
  if (S.exp.length > 20 && (!S.backup || S.backup < iso(new Date(Date.now() - 30 * 864e5)))) toast('È ora di salvare una copia: la trovi in Opzioni.');
}
start();
