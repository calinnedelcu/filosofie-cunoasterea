/* Cunoașterea: logica site-ului. Elementele cu data-w="nume" primesc un widget; exersarea are loc în fereastra #ses. */
{
const D = window.DATA, B = window.BANK || {};
const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const norm = s => String(s ?? '').normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase().replace(/[^a-z0-9 ]/g, ' ').replace(/\s+/g, ' ').trim();
const shuffle = a => { a = [...a]; for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
const lev = (a, b) => { if (Math.abs(a.length - b.length) > 2) return 9; let p = [...Array(b.length + 1).keys()]; for (let i = 1; i <= a.length; i++) { const c = [i]; for (let j = 1; j <= b.length; j++) c[j] = Math.min(p[j] + 1, c[j - 1] + 1, p[j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1)); p = c; } return p[b.length]; };
const fmt = n => n.toFixed(2).replace('.', ',');
const TOPIC = {surse:'Surse', platon:'Platon', descartes:'Descartes', locke:'Locke', comparatie:'Comparație'};
const TOPICS = Object.keys(TOPIC);
const WHO = {P:'Platon', D:'Descartes', L:'Locke'}, SIDE = {R:'Raționalism', E:'Empirism'};
const PAGE = document.body.dataset.page;

/* ---------- stare salvată în browser ---------- */
const KEY = 'cunoasterea-v3';
const S = Object.assign({done:{}, ex:{}, fc:{box:{}, last:{}, tick:0}, fcf:'toate', essay:{}, etxt:{}, level:'doxa', story:0, rule:0, doubt:[], slate:[], reasoned:false, debate:0, topic:'toate', len:10, tN:20, tT:0, best:{}, last:null}, (() => { try { return JSON.parse(localStorage.getItem(KEY)) || {}; } catch (e) { return {}; } })());
const save = () => { try { localStorage.setItem(KEY, JSON.stringify(S)); } catch (e) {} };

/* ---------- iconițe ---------- */
const ic = p => `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${p}</svg>`;
const IC = {
 mcq: ic('<circle cx="5.5" cy="7" r="1.8"/><circle cx="5.5" cy="12" r="1.8"/><circle cx="5.5" cy="17" r="1.8"/><path d="M10 7h10M10 12h10M10 17h10"/>'),
 tf: ic('<path d="M3 12l3.5 3.5L12 9"/><path d="M15 9l6 6M21 9l-6 6"/>'),
 sort: ic('<path d="M12 3v7M12 10l-7 7M12 10l7 7"/><path d="M3 17v4h4M21 17v4h-4"/>'),
 who: ic('<path d="M4 5h16v11H9l-5 4z"/><path d="M8 9h8M8 12h5"/>'),
 cloze: ic('<path d="M3 8h5M16 8h5M3 14h18M3 19h10"/><path d="M10 9.5h4" stroke-width="3"/>'),
 fix: ic('<circle cx="10.5" cy="10.5" r="6.5"/><path d="M15.5 15.5L21 21M8 8l5 5M13 8l-5 5"/>'),
 match: ic('<circle cx="5" cy="6" r="2.2"/><circle cx="5" cy="18" r="2.2"/><circle cx="19" cy="6" r="2.2"/><circle cx="19" cy="18" r="2.2"/><path d="M7 7l10 10M7 17L17 7"/>'),
 order: ic('<path d="M3 20h5v-5h5v-5h5V5h3"/>'),
 text: ic('<path d="M6 3h9l4 4v14H6z"/><path d="M14 3v5h5M9 12h7M9 16h7"/>'),
 open: ic('<path d="M4 20l4-1L19 8l-3-3L5 16z"/><path d="M14 6l3 3"/>'),
 redo: ic('<path d="M20 11a8 8 0 1 0-2.3 5.7"/><path d="M20 4v7h-7"/>'),
 check: ic('<circle cx="12" cy="12" r="9"/><path d="M8 12l3 3 5-6"/>'),
 close: ic('<path d="M6 6l12 12M18 6L6 18"/>')
};

/* ---------- banca de exerciții ---------- */
const KINDS = [
 ['mcq', 'Grilă', 'O singură variantă e corectă. Explicația apare imediat.'],
 ['tf', 'Adevărat sau fals', 'Decizi repede dacă afirmația e corectă și afli de ce.'],
 ['sort', 'Raționalism sau empirism?', 'Pui fiecare idee în tabăra ei.'],
 ['who', 'Cine ar spune asta?', 'Platon, Descartes sau Locke?'],
 ['cloze', 'Completează', 'Scrii cuvântul care lipsește. Diacriticele nu contează.'],
 ['fix', 'Găsește greșeala', 'Apeși pe partea greșită din propoziție.'],
 ['match', 'Potrivește perechile', 'Legi fiecare termen de explicația lui.'],
 ['order', 'Pune în ordine', 'Treptele, regulile, pașii: în ordinea corectă.'],
 ['text', 'Text la prima vedere', 'Citești un fragment adaptat și răspunzi, ca la test.'],
 ['open', 'Întrebări de profesor', 'Răspunzi cu cuvintele tale, apoi compari cu modelul.']
];
const KNAME = Object.fromEntries(KINDS.map(k => [k[0], k[1]]));
const ITEMS = [], BYID = {};
for (const k of ['mcq', 'tf', 'sort', 'who', 'cloze', 'fix', 'match', 'order', 'open']) for (const x of B[k] || []) ITEMS.push({...x, k});
for (const t of B.texts || []) t.qs.forEach((q, i) => ITEMS.push({...q, id: t.id + '-' + i, t: t.t, k: 'text', ctx: t}));
for (const x of ITEMS) BYID[x.id] = x;
const MIX = ['mcq', 'tf', 'sort', 'who', 'cloze', 'fix', 'match', 'order', 'text'];
const EXAM = ['mcq', 'tf', 'sort', 'who', 'cloze', 'fix', 'text'];
const CARDS = B.cards || [];

const record = (id, ok) => { const r = S.ex[id] || [0, 0, 0]; r[ok ? 0 : 1]++; r[2] = ok ? 1 : 0; S.ex[id] = r; };
const mastered = x => (S.ex[x.id] || [])[2] === 1;
const wrongNow = x => { const r = S.ex[x.id]; return !!r && r[2] === 0; };
const ALL = KINDS.map(k => k[0]);
/* La „cine a spus” și „raționalism/empirism” capitolul ar trăda răspunsul, așa că nu intră în sesiunile pe un capitol. */
const LOOSE = ['who', 'sort'];
function poolFor(kinds, topic, wrong) {
 const t = topic && topic !== 'toate' ? topic : null, solo = kinds.length === 1;
 return ITEMS.filter(x => {
  if (!kinds.includes(x.k) || (wrong && !wrongNow(x))) return false;
  if (!t) return true;
  if (LOOSE.includes(x.k)) return solo || (!!wrong && x.t === t);
  return x.t === t;
 });
}

/* ---------- progres ---------- */
function stats() {
 const m = ITEMS.filter(mastered).length, w = ITEMS.filter(wrongNow).length;
 const ch = TOPICS.filter(t => S.done[t]).length;
 const fcM = CARDS.filter(c => (S.fc.box[c.id] || 1) === 3).length;
 const pct = Math.round((ch / 5 * 0.3 + (ITEMS.length ? m / ITEMS.length : 0) * 0.55 + (CARDS.length ? fcM / CARDS.length : 0) * 0.15) * 100);
 return {m, w, ch, fcM, pct, n: ITEMS.length};
}
const ring = (p, size, sw, col = 'var(--blue)') => { const c = size / 2, r = c - sw / 2 - 1, L = 2 * Math.PI * r; return `<svg viewBox="0 0 ${size} ${size}" aria-hidden="true"><circle cx="${c}" cy="${c}" r="${r}" fill="none" stroke="var(--bg2)" stroke-width="${sw}"/><circle cx="${c}" cy="${c}" r="${r}" fill="none" stroke="${col}" stroke-width="${sw}" stroke-linecap="round" stroke-dasharray="${L * p / 100} ${L}" transform="rotate(-90 ${c} ${c})"/></svg>`; };
function head() {
 const st = stats(), p = $('#prog');
 if (p) { p.innerHTML = ring(st.pct, 32, 4) + `<span>${st.pct}%</span>`; p.title = `Progres: ${st.ch}/5 capitole · ${st.m}/${st.n} exerciții corecte`; }
 for (const a of $$('[data-ch]')) {
  const d = !!S.done[a.dataset.ch]; a.classList.toggle('done', d);
  const s = $('.st', a) || $('.meta .s', a); if (s) s.textContent = d ? '✓ învățat' : '';
 }
 for (const s of $$('[data-count]')) s.textContent = poolFor(MIX, s.dataset.count).length;
}

/* ---------- widgeturi ---------- */
const W = {}, live = [];
const update = (...names) => { for (const w of live) if (!names.length || names.includes(w.name)) w.render(); head(); save(); };

W.toc = el => {
 const hs = $$('.prose > h2[id]');
 el.innerHTML = '<b>Pe pagina asta</b>' + hs.map(h => `<a href="#${h.id}">${esc(h.textContent)}</a>`).join('');
 if ('IntersectionObserver' in window) {
  const tocObs = new IntersectionObserver(es => { for (const e of es) if (e.isIntersecting) $$('a', el).forEach(a => a.classList.toggle('on', a.getAttribute('href') === '#' + e.target.id)); }, {rootMargin: '-15% 0px -75% 0px'});
  hs.forEach(h => tocObs.observe(h));
 }
};

W.done = el => () => {
 const id = el.dataset.ch, d = !!S.done[id];
 el.className = 'done-box' + (d ? ' is' : '');
 el.innerHTML = d ? `<div><b>Capitol bifat ca învățat.</b><div class="small mut">Revino peste o zi și mai fă 10 exerciții: repetarea la distanță fixează.</div></div><button class="btn ghost" data-act="done" data-v="${id}">Anulează bifa</button>`
  : `<div><b>Ai terminat capitolul?</b><div class="small mut">Bifează-l după ce faci exercițiile de mai sus fără greșeli mari.</div></div><button class="btn ok" data-act="done" data-v="${id}">Am învățat capitolul</button>`;
};

W.chpractice = el => () => {
 const t = el.dataset.topic, its = poolFor(MIX, t), m = its.filter(mastered).length, w = poolFor(ALL, t, true).length;
 const kinds = new Set(its.map(x => x.k)).size;
 el.innerHTML = `<div><h2>Exersează capitolul</h2><p>${its.length} exerciții despre ${TOPIC[t]}, de ${kinds} feluri. Ai rezolvat corect ${m}.</p><div class="bar"><i style="width:${its.length ? m / its.length * 100 : 0}%"></i></div></div>
 <div class="btns"><button class="btn sun" data-act="practice" data-topic="${t}" data-n="10">10 exerciții</button><button class="btn line" data-act="practice" data-topic="${t}" data-n="all">Toate (${its.length})</button>${w ? `<button class="btn line" data-act="practice" data-topic="${t}" data-wrong="1">Greșelile (${w})</button>` : ''}</div>`;
};

W.herostats = el => () => {
 el.innerHTML = `<span><b>${ITEMS.length}</b>exerciții</span><span><b>${KINDS.length}</b>tipuri de exerciții</span><span><b>${CARDS.length}</b>cartonașe</span><span><b>${(B.essays || []).length}</b>eseuri cu model</span>`;
};

W.stats = el => () => {
 const st = stats(), next = D.CHAPTERS.find(c => !S.done[c.id]);
 el.innerHTML = `<div class="big">${ring(st.pct, 96, 10)}<b>${st.pct}%</b></div><ul><li><b>${st.ch}/5</b> capitole învățate</li><li><b>${st.m}/${st.n}</b> exerciții rezolvate corect</li><li><b>${st.fcM}/${CARDS.length}</b> cartonașe stăpânite</li></ul>
 <div class="btns">${next ? `<a class="btn" href="${next.href}">${st.ch ? 'Continuă' : 'Începe'}: capitolul ${next.n}</a>` : '<a class="btn" href="test.html">Dă simularea de test</a>'}<button class="btn ghost" data-act="practice" data-n="10">10 exerciții amestecate</button></div>`;
};

W.timeline = el => () => {
 const T0 = 1580, T1 = 1790, pct = y => (y - T0) / (T1 - T0) * 100;
 el.innerHTML = D.PEOPLE.map(([n, a, b, k]) => `<div class="row"><span class="name">${n}</span><div class="track"><span class="life ${k}" style="left:${pct(a)}%;width:${pct(b) - pct(a)}%">${a}–${b}</span></div></div>`).join('')
  + `<div class="axis">${[1600, 1650, 1700, 1750].map(y => `<span style="left:${pct(y)}%">${y}</span>`).join('')}</div>`
  + `<div class="legend"><span><i style="background:var(--blue)"></i>raționaliști</span><span><i style="background:var(--sun)"></i>empiriști</span></div>`;
};

const STEP_OF = {doxa:0, pistis:1, dianoia:3, noesis:4};
W.platon = el => {
 const cave = $('#cave'), hero = $('#hero');
 return () => {
  $('.levels', el).innerHTML = D.LEVELS.map(l => `<button class="lvbtn" data-act="level" data-v="${l.id}" aria-pressed="${S.level === l.id}"><span class="num">${l.n}</span><span><b>${l.name}</b><small>${l.gr} · ${l.obj}</small></span></button>`).join('');
  const l = D.LEVELS.find(x => x.id === S.level);
  $('.lvinfo', el).innerHTML = l ? `<span class="tag">Treapta ${l.n} · cunoaștere ${l.zone}</span><h3>${l.name} <span class="hand">(${l.gr})</span></h3><dl><dt>Obiect</dt><dd>${l.obj}</dd><dt>În peșteră</dt><dd>${l.cave}</dd><dt>Cum cunoști</dt><dd>${l.how}</dd><dt>Exemplu</dt><dd>${l.ex}</dd></dl>`
   : `<span class="tag">Între trepte</span><p style="margin:6px 0 0">Prizonierul e pe drumul dintre lumea sensibilă și cea inteligibilă. Alege o treaptă ca să vezi detaliile.</p>`;
  cave.classList.toggle('focus', !!S.level);
  $$('.lv', cave).forEach(g => g.classList.toggle('on', g.dataset.l === S.level));
  const st = D.STORY[S.story] || D.STORY[0];
  hero.setAttribute('transform', `translate(${st.pos[0]} ${st.pos[1]})`);
  hero.style.transform = `translate(${st.pos[0]}px, ${st.pos[1]}px)`;
  $('.story', el).innerHTML = `<div class="st-head"><div class="dots" role="group" aria-label="Pașii poveștii">${D.STORY.map((s, i) => `<button data-act="story" data-v="${i}" aria-pressed="${S.story === i}" aria-label="Pasul ${i + 1}">${i + 1}</button>`).join('')}</div><div class="seg"><button data-act="story" data-v="${Math.max(0, S.story - 1)}" ${S.story === 0 ? 'disabled' : ''}>← Înapoi</button><button data-act="story" data-v="${Math.min(D.STORY.length - 1, S.story + 1)}" ${S.story === D.STORY.length - 1 ? 'disabled' : ''}>Mai departe →</button></div></div><div class="lvl">${st.tag}</div><p>${st.t}</p>`;
 };
};

W.doubt = el => () => {
 $('.doubt', el).innerHTML = D.DOUBT.map((d, i) => { const x = S.doubt.includes(i); return `<li class="${x ? 'x' : ''}"><span class="t">${d.t}</span><button class="btn ${x ? 'ghost' : ''}" data-act="doubt" data-v="${i}" ${x ? 'disabled' : ''}>${x ? 'tăiat' : 'Mă îndoiesc'}</button><span class="w">${d.w}</span></li>`; }).join('');
 const all = S.doubt.length === D.DOUBT.length;
 $('.chain', el).classList.toggle('on', all);
 $('.doubt-msg', el).innerHTML = all ? '<b>Tot ce credeai e tăiat. Un singur lucru a rămas: chiar tu, care te îndoiești.</b>' : `Ai pus la îndoială ${S.doubt.length} din 5. Continuă și vezi ce rezistă.`;
};

W.rules = el => () => {
 $('.seg', el).innerHTML = D.RULES.map((r, i) => `<button data-act="rule" data-v="${i}" aria-pressed="${S.rule === i}">${i + 1}. ${r.n}</button>`).join('');
 $('.stage', el).innerHTML = `<p class="small mut" style="margin-top:0"><b>Definiția din caiet:</b> ${D.RULES[S.rule].d}</p>` + D.STAGES[S.rule] + `<div class="btns"><button class="btn ghost sm" data-act="rule" data-v="${(S.rule + 1) % 4}">${S.rule < 3 ? 'Pasul următor →' : 'De la capăt'}</button></div>`;
};

W.slate = el => () => {
 $('.senses', el).innerHTML = Object.entries(D.SENSES).map(([k, s]) => { const used = S.slate.filter(x => x[0] === k).length; return `<button class="btn ghost sm" data-act="sense" data-v="${k}" ${used >= s.i.length ? 'disabled' : ''}>${s.n}</button>`; }).join('');
 const imps = S.slate.map(([k, i]) => D.SENSES[k].i[i]);
 $('.slate', el).innerHTML = imps.length ? imps.map(([q, o]) => `<span class="imp">${q} <small>(${o})</small></span>`).join('') : '<div class="empty">tabula rasa<br><span>nimic scris încă</span></div>';
 $('[data-act=reason]', el).disabled = imps.length < 3;
 const out = $('.ideas', el);
 if (!S.reasoned || !imps.length) { out.innerHTML = imps.length && imps.length < 3 ? '<p class="small mut">Mai adaugă câteva experiențe, ca rațiunea să aibă cu ce lucra.</p>' : '<p class="small mut">Apasă pe simțuri, apoi pe „Rațiunea organizează”.</p>'; return; }
 const by = {}, obj = {};
 imps.forEach(([q, o]) => { (by[q] = by[q] || new Set).add(o); (obj[o] = obj[o] || new Set).add(q); });
 const abs = Object.entries(by).filter(([, s]) => s.size > 1).map(([q, s]) => `<div class="idea"><b>${q}</b>idee abstractă: rațiunea a observat că ${[...s].join(' și ')} au ceva în comun și a păstrat doar însușirea.</div>`);
 const comp = Object.entries(obj).filter(([, s]) => s.size > 2).map(([o, s]) => `<div class="idea"><b>${o}</b>idee compusă = ${[...s].join(' + ')}</div>`);
 const all = [...abs, ...comp];
 out.innerHTML = (all.length ? all.join('') : '<p class="small mut">Rațiunea are nevoie de mai multe experiențe asemănătoare ca să abstractizeze. Mai apasă pe simțuri.</p>') + '<div class="note"><b>Asta voia să arate Locke</b>Nicio idee de pe tăbliță nu era acolo la naștere. Simțurile au venit primele (prioritate cronologică), iar ideile rațiunii se sprijină pe ele (prioritate logică).</div>';
};

W.debate = el => () => {
 const d = D.DEBATE[S.debate] || D.DEBATE[0];
 el.innerHTML = `<div class="topics" role="group" aria-label="Teme">${D.DEBATE.map((x, i) => `<button data-act="debate" data-v="${i}" aria-pressed="${S.debate === i}">${x.k}</button>`).join('')}</div>
 <div class="chat" aria-live="polite"><div class="bub D"><span class="av">D</span><div class="tx"><b>Descartes</b>${d.d}</div></div><div class="bub L"><span class="av">L</span><div class="tx"><b>Locke</b>${d.l}</div></div><div class="take">${d.take}</div></div>`;
};

/* Pagina de exerciții */
W.hub = el => () => {
 const st = stats(), T = S.topic, pool = k => poolFor([k], T);
 const wr = poolFor(ALL, T, true).length, all = poolFor(ALL, T), am = all.filter(mastered).length;
 el.innerHTML = `<div class="filters"><div role="group" aria-label="Capitol"><label>Capitol</label>${['toate', ...TOPICS].map(t => `<button class="chip" data-act="topic" data-v="${t}" aria-pressed="${T === t}">${t === 'toate' ? 'Toate' : TOPIC[t]}</button>`).join('')}</div>
 <div role="group" aria-label="Câte exerciții pe sesiune"><label>Pe sesiune</label><div class="seg">${['10', '20', 'all'].map(n => `<button data-act="len" data-v="${n}" aria-pressed="${String(S.len) === n}">${n === 'all' ? 'Toate' : n}</button>`).join('')}</div></div></div>
 <div class="hub-top">
  <div class="mix"><div><h2>Mod amestecat</h2><p>Câte puțin din toate tipurile${T === 'toate' ? '' : ', doar din ' + TOPIC[T]}. Întâi vin cele greșite și cele noi.</p></div><div class="btns"><button class="btn sun" data-act="practice">Începe ${S.len === 'all' ? '' : S.len + ' exerciții'}</button></div></div>
  <div class="side-cards">
   <div class="mini"><span class="ic">${IC.redo}</span><div><b>Greșelile tale</b><span>${wr ? `${wr} de reluat` : 'Nimic de reluat încă'}</span></div><button class="btn sm${wr ? '' : ' ghost'}" data-act="practice" data-wrong="1" ${wr ? '' : 'disabled'}>Reia</button></div>
   <div class="mini"><span class="ic g">${IC.check}</span><div><b>${am} din ${all.length} corecte</b><span>${T === 'toate' ? 'din toată materia' : TOPIC[T]}</span><div class="bar" style="margin-top:8px"><i style="width:${all.length ? am / all.length * 100 : 0}%"></i></div></div></div>
  </div>
 </div>
 <div class="hub">${KINDS.map(([k, n, d]) => { const p = pool(k), m = p.filter(mastered).length; return `<button class="xt" data-act="practice" data-kinds="${k}" ${p.length ? '' : 'disabled'}><span class="ic">${IC[k]}</span><b>${n}</b><p>${d}</p><span class="meta"><span>${p.length} exerciții</span><span>${m} corecte</span></span><span class="bar"><i style="width:${p.length ? m / p.length * 100 : 0}%"></i></span></button>`; }).join('')}</div>`;
 if (!st.n) el.insertAdjacentHTML('afterbegin', '<div class="trap"><b>Exercițiile nu s-au încărcat</b>Reîncarcă pagina.</div>');
};

/* Cartonașe (cutii Leitner) */
W.cards = el => () => {
 const f = S.fcf, list = CARDS.filter(c => f === 'toate' || c.t === f);
 if (!list.length) { $('.fc-main', el).innerHTML = '<p>Nu există cartonașe aici.</p>'; return; }
 const box = c => S.fc.box[c.id] || 1, last = c => S.fc.last[c.id] || 0;
 const c = [...list].sort((a, b) => box(a) - box(b) || last(a) - last(b))[0];
 const cnt = [1, 2, 3].map(b => list.filter(x => box(x) === b).length);
 $('.fc-side', el).innerHTML = `<h3>Cutiile tale</h3><div class="boxes">${[['Nu știu încă', 'var(--bad)'], ['Aproape', 'var(--sun)'], ['Stăpânite', 'var(--ok)']].map(([n, col], b) => `<div class="r"><span>${n}</span><span class="bar"><i style="width:${cnt[b] / list.length * 100}%;background:${col}"></i></span><b>${cnt[b]}</b></div>`).join('')}</div>
  <p class="small mut">Un cartonaș urcă o cutie când îl știi și coboară în prima când îl greșești. Primele vin cele pe care le știi cel mai puțin.</p>
  <h3>Capitol</h3><div class="chips">${['toate', ...TOPICS].map(t => `<button class="chip" data-act="fcf" data-v="${t}" aria-pressed="${f === t}">${t === 'toate' ? 'Toate' : TOPIC[t]}</button>`).join('')}</div>
  <p class="small mut" style="margin-top:16px">Pe calculator: <kbd>Spațiu</kbd> întoarce · <kbd>1</kbd> nu știu · <kbd>2</kbd> știu</p>
  <button class="btn ghost sm" data-act="fcReset">Ia totul de la zero</button>`;
 $('.fc-main', el).innerHTML = (cnt[2] === list.length ? '<div class="key"><b>Toate cartonașele de aici sunt stăpânite!</b>Poți continua să le treci în revistă sau alege alt capitol.</div>' : '')
  + `<button class="fc" id="card" data-act="flip" aria-label="Întoarce cartonașul"><span class="in"><span class="f"><span class="ch">${TOPIC[c.t]} · cutia ${box(c)}</span>${esc(c.f)}<span class="hint">apasă ca să vezi răspunsul</span></span><span class="b"><span class="q">${esc(c.f)}</span>${esc(c.b)}</span></span></button>
  <div class="fc-btns"><button class="btn bad" data-act="fcNo" data-v="${c.id}">Nu știu</button><button class="btn ok" data-act="fcYes" data-v="${c.id}">Știu</button></div>`;
};

/* Simulare de test */
W.test = el => () => {
 el.innerHTML = `<div class="test-cfg"><div><h2>Gata de test?</h2><p class="mut">Întrebări la întâmplare din toată materia, de 7 feluri: grilă, adevărat/fals, raționalism sau empirism, „cine a spus”, completare, găsește greșeala și text la prima vedere. Nu vezi răspunsurile pe loc, ca la test. La final primești nota (cu 1 punct din oficiu) și vezi tot ce ai greșit.</p>
 <h3>Câte întrebări?</h3><div class="seg" role="group" aria-label="Câte întrebări">${[10, 20, 30].map(n => `<button data-act="tN" data-v="${n}" aria-pressed="${S.tN === n}">${n}</button>`).join('')}</div>
 <h3>Cronometru</h3><div class="seg" role="group" aria-label="Cronometru">${[[0, 'Fără'], [45, '45 s / întrebare'], [30, '30 s / întrebare']].map(([v, n]) => `<button data-act="tT" data-v="${v}" aria-pressed="${S.tT === v}">${n}</button>`).join('')}</div>
 <div class="btns"><button class="btn" data-act="exam">Începe testul</button></div></div>
 <div class="last">${S.last ? `<div class="small mut">Ultima notă</div><div class="n">${fmt(S.last.nota)}</div><p>${S.last.ok} din ${S.last.n} corecte.</p>` : '<b>Încă n-ai dat niciun test.</b><p class="mut">Dă unul chiar dacă nu te simți gata: greșelile îți arată exact ce să repeți.</p>'}${S.best.test ? `<p class="small">Cea mai bună notă: <b>${fmt(S.best.test)}</b></p>` : ''}</div></div>`;
};

W.essays = el => () => {
 el.innerHTML = (B.essays || []).map((e, k) => `<details class="essay"${k === 0 ? ' open' : ''}><summary><span class="num">${k + 1}</span><span>${esc(e.title)}</span></summary><div class="in"><div class="req">${esc(e.req)}</div><h4>Plan de răspuns</h4><ol>${e.plan.map(p => `<li>${esc(p)}</li>`).join('')}</ol><h4>Scrie-ți răspunsul</h4><textarea class="ta" id="et-${e.id}" data-etxt="${e.id}" placeholder="Scrie aici. Se salvează automat în browser.">${esc(S.etxt[e.id] || '')}</textarea><details class="check" style="margin-top:14px"><summary>Arată răspunsul model</summary><div class="model" style="margin:0 16px 16px">${e.model}</div></details><h4>Bifează ce ai avut și tu</h4><div class="keys">${e.check.map((c, i) => `<label><input type="checkbox" id="es-${e.id}-${i}" data-es="${e.id}-${i}" ${S.essay[e.id + '-' + i] ? 'checked' : ''}> ${esc(c)}</label>`).join('')}</div></div></details>`).join('');
};

/* =========================================================
   SESIUNEA DE EXERSAT
   ========================================================= */
const sesEl = $('#ses');
let SES = null, timerId = null, lastFocus = null;
const cur = () => SES && SES.items[SES.i];
const PRAISE = ['Corect!', 'Exact!', 'Bravo!', 'Perfect!', 'Așa e!'];

function tokens(s) {
 const raw = [];
 s.split(/(\[\[.*?\]\])/).forEach(part => {
  if (!part) return;
  const m = part.match(/^\[\[(.*)\]\]$/);
  if (m) raw.push({w: m[1], t: 1}); else part.split(/\s+/).filter(Boolean).forEach(w => raw.push({w, t: 0}));
 });
 const out = [];
 let pre = '';
 for (const r of raw) {
  if (!r.t && !/[\p{L}\p{N}]/u.test(r.w)) { if (/^[„“«(]+$/.test(r.w)) pre += r.w; else if (out.length) out[out.length - 1].label += r.w; else pre += r.w; continue; }
  out.push({...r, label: pre + r.w}); pre = '';
 }
 return out;
}

function startSession(opt) {
 let pool;
 if (opt.ids) pool = opt.ids.map(id => BYID[id]).filter(Boolean);
 else {
  const kinds = opt.kinds || (opt.exam ? EXAM : opt.wrong ? ALL : MIX);
  pool = poolFor(kinds, opt.topic, opt.wrong);
  pool = shuffle(pool);
  if (!opt.exam) { const pri = x => { const r = S.ex[x.id]; return !r ? 1 : r[2] === 0 ? 0 : 2; }; pool.sort((a, b) => pri(a) - pri(b)); }
  pool = pool.slice(0, opt.n === 'all' ? pool.length : +opt.n || 10);
 }
 if (!pool.length) return;
 SES = {opt, items: pool, i: 0, res: {}, ans: {}, st: {}, fb: null, t0: Date.now()};
 if (opt.exam && opt.timer) SES.deadline = Date.now() + pool.length * opt.timer * 1000;
 lastFocus = document.activeElement;
 sesEl.hidden = false; document.body.classList.add('ses-on');
 clearInterval(timerId); if (SES.deadline) timerId = setInterval(tick, 500);
 prep(); render();
}
function closeSession() {
 if (SES && SES.opt.exam && SES.i < SES.items.length && !confirm('Ieși din test? Nu primești notă pentru el.')) return;
 clearInterval(timerId); SES = null;
 sesEl.hidden = true; sesEl.innerHTML = ''; document.body.classList.remove('ses-on');
 update(); if (lastFocus && lastFocus.focus) lastFocus.focus();
}
function prep() {
 const it = cur(), st = SES.st = {}; if (!it) return;
 if (it.k === 'match') Object.assign(st, {L: shuffle([...it.pairs.keys()]), R: shuffle([...it.pairs.keys()]), done: [], err: 0, sl: null, sr: null});
 if (it.k === 'order') { st.bank = shuffle([...it.items.keys()]); if (st.bank.every((v, i) => v === i)) st.bank.reverse(); st.seq = []; }
 if (it.k === 'fix') st.tok = tokens(it.s);
 if (it.k === 'mcq' || it.k === 'text') st.list = shuffle([...it.o.keys()]).map(i => ({v: i, t: it.o[i]}));
 if (it.k === 'tf') st.list = [{v: true, t: 'Adevărat'}, {v: false, t: 'Fals'}];
 if (it.k === 'sort') st.list = [{v: 'R', t: 'Raționalism'}, {v: 'E', t: 'Empirism'}];
 if (it.k === 'who') st.list = Object.entries(WHO).map(([v, t]) => ({v, t}));
 st.val = ''; st.txt = ''; st.show = false;
}
function tick() {
 if (!SES || !SES.deadline) return;
 const left = Math.max(0, Math.round((SES.deadline - Date.now()) / 1000)), n = $('#ses-n');
 if (n) n.textContent = `${Math.floor(left / 60)}:${String(left % 60).padStart(2, '0')}`;
 if (left <= 0 && SES.i < SES.items.length) finishExam(true);
}

function rightAnswer(x) {
 if (x.k === 'mcq' || x.k === 'text') return x.o[x.a];
 if (x.k === 'tf') return x.a ? 'Adevărat' : 'Fals';
 if (x.k === 'sort') return SIDE[x.a];
 if (x.k === 'who') return WHO[x.a];
 if (x.k === 'cloze') return x.show;
 if (x.k === 'fix') return `„${tokens(x.s).find(t => t.t).w}” → „${x.right}”`;
 if (x.k === 'order') return x.items.join(' → ');
 if (x.k === 'match') return x.pairs.map(p => `${p[0]} = ${p[1]}`).join('; ');
 if (x.k === 'open') return x.model;
 return '';
}
function yourAnswer(x, a) {
 if (a == null || a === '') return '';
 if (x.k === 'mcq' || x.k === 'text') return x.o[a];
 if (x.k === 'tf') return a ? 'Adevărat' : 'Fals';
 if (x.k === 'sort') return SIDE[a];
 if (x.k === 'who') return WHO[a];
 if (x.k === 'cloze') return a;
 if (x.k === 'fix') return (tokens(x.s)[a] || {}).w || '';
 return '';
}
const qText = x => x.k === 'fix' ? x.s.replace(/\[\[(.*?)\]\]/, '$1') : (x.q || x.s || x.title || '');
function clozeOk(x, v) {
 const n = norm(v); if (!n) return null;
 const acc = [...(x.acc || []), x.show].map(norm);
 if (acc.includes(n)) return 'ok';
 if (acc.some(a => a.length >= 5 && lev(a, n) <= (a.length >= 9 ? 2 : 1))) return 'near';
 return 'no';
}
function examOk(x, a) {
 if (a == null || a === '') return false;
 if (x.k === 'cloze') return ['ok', 'near'].includes(clozeOk(x, a));
 if (x.k === 'fix') return (tokens(x.s)[a] || {}).t === 1;
 return a === x.a;
}

/* desenarea fiecărui tip */
function choices(cls) {
 const it = cur(), fb = SES.fb, chosen = SES.ans[it.id];
 return `<div class="choices ${cls || ''}">${SES.st.list.map((o, j) => {
  let c = '';
  if (fb) c = o.v === it.a ? 'ok' : o.v === chosen ? 'bad' : 'dim';
  else if (o.v === chosen) c = 'sel';
  return `<button class="choice ${c}" data-act="pick" data-v="${j}" ${fb ? 'disabled' : ''}><span class="k">${j + 1}</span><span>${esc(o.t)}</span></button>`;
 }).join('')}</div>`;
}
const R = {
 mcq: it => `<p class="ses-q">${esc(it.q)}</p>` + choices(),
 text: it => `<div class="ctx"><b>${esc(it.ctx.title)}</b>${esc(it.ctx.text)}</div><p class="ses-q">${esc(it.q)}</p>` + choices(),
 tf: it => `<p class="ses-q stmt">${esc(it.s)}</p>` + choices('c2'),
 sort: it => `<p class="ses-q stmt">${esc(it.s)}</p>` + choices('c2'),
 who: it => `<p class="ses-q stmt">${esc(it.s)}</p>` + choices('c3'),
 cloze(it, st) {
  const [a, b] = it.q.split('___'), fb = SES.fb;
  return `<p class="cz">${esc(a)}<input id="cz" aria-label="Cuvântul lipsă" autocomplete="off" autocapitalize="off" spellcheck="false" enterkeyhint="done" value="${esc(st.val)}" ${fb ? 'disabled' : ''} class="${fb ? (fb.ok ? 'ok' : 'bad') : ''}">${esc(b || '')}</p>`;
 },
 fix(it, st) {
  const fb = SES.fb, ch = SES.ans[it.id];
  return `<p class="ses-q">Care parte din propoziție e greșită?</p><div class="words">${st.tok.map((t, i) => { let c = ''; if (fb) c = t.t ? 'ok' : i === ch ? 'bad' : ''; else if (i === ch) c = 'sel'; return `<button class="wd ${c}" data-act="fix" data-v="${i}" ${fb ? 'disabled' : ''}>${esc(t.label)}</button>`; }).join('')}</div>`
   + (fb ? `<div class="model"><b>Corect</b>${esc(it.s.split(/\[\[.*?\]\]/)[0])}<b style="display:inline;color:var(--ok)">${esc(it.right)}</b>${esc(it.s.split(/\[\[.*?\]\]/)[1] || '')}</div>` : '');
 },
 match(it, st) {
  const fb = SES.fb;
  const btn = (side, i) => { const done = st.done.includes(i), sel = side === 'l' ? st.sl === i : st.sr === i, err = st.flash && st.flash[side] === i; return `<button class="mt ${side} ${done ? 'done' : sel ? 'sel' : ''} ${err ? 'err' : ''}" data-act="mt" data-s="${side}" data-v="${i}" ${done || fb ? 'disabled' : ''}>${esc(it.pairs[i][side === 'l' ? 0 : 1])}</button>`; };
  return `<p class="ses-q">${esc(it.title)}</p><div class="match"><div class="col">${st.L.map(i => btn('l', i)).join('')}</div><div class="col">${st.R.map(i => btn('r', i)).join('')}</div></div>`
   + (fb && !fb.ok ? `<div class="model"><b>Perechile corecte</b><ul>${it.pairs.map(p => `<li><b style="display:inline;color:inherit">${esc(p[0])}</b>: ${esc(p[1])}</li>`).join('')}</ul></div>` : '');
 },
 order(it, st) {
  const fb = SES.fb;
  const ans = st.seq.map((i, p) => `<button class="oi ${fb ? (i === p ? 'ok' : 'bad') : ''}" data-act="ordOut" data-v="${p}" ${fb ? 'disabled' : ''}>${esc(it.items[i])}</button>`).join('');
  const bank = st.bank.filter(i => !st.seq.includes(i)).map(i => `<button class="oi" data-act="ordIn" data-v="${i}" ${fb ? 'disabled' : ''}>${esc(it.items[i])}</button>`).join('');
  return `<p class="ses-q">${esc(it.title)}</p><div class="ord-ans">${ans}</div><div class="ord-bank">${bank}</div>`
   + (fb && !fb.ok ? `<div class="model"><b>Ordinea corectă</b><ol>${it.items.map(x => `<li>${esc(x)}</li>`).join('')}</ol></div>` : '');
 },
 open(it, st) {
  return `<p class="ses-q">${esc(it.q)}</p><textarea class="ta" id="ta" placeholder="Scrie răspunsul tău aici sau spune-l cu voce tare, apoi apasă butonul de jos.">${esc(st.txt)}</textarea>`
   + (st.show ? `<div class="model"><b>Răspuns model</b><p>${esc(it.model)}</p><b>Ideile-cheie: bifează ce ai avut și tu</b><div class="keys">${it.keys.map((k, i) => `<label><input type="checkbox" id="key-${i}"> ${esc(k)}</label>`).join('')}</div></div>` : '');
 }
};
const HINT = {mcq:'Tastele 1–4 aleg varianta.', text:'Tastele 1–4 aleg varianta.', tf:'Tasta 1 = Adevărat, 2 = Fals.', sort:'Tasta 1 = Raționalism, 2 = Empirism.', who:'Tastele 1–3: Platon, Descartes, Locke.', cloze:'Enter verifică. Diacriticele nu contează.', fix:'Apasă pe cuvântul sau grupul greșit.', match:'Apasă un termen, apoi explicația lui.', order:'Apasă în ordine; apasă din nou ca să scoți.', open:'Gândește-te întâi singur, apoi vezi modelul.'};

function foot(it) {
 const fb = SES.fb, exam = SES.opt.exam;
 if (fb) {
  const right = fb.ok || ['match', 'order', 'open', 'fix'].includes(it.k) ? '' : rightAnswer(it);
  const title = it.k === 'open' ? (fb.ok ? 'Foarte bine' : 'Reține modelul') : fb.ok ? PRAISE[Math.floor(Math.random() * PRAISE.length)] : 'Nu chiar';
  return `<div class="ses-foot ${fb.ok ? 'ok' : 'bad'}"><div class="fb"><div><h3><i>${fb.ok ? '✓' : '✕'}</i>${title}</h3>${right ? `<p>Corect: <b>${esc(right)}</b></p>` : ''}${fb.note ? `<p>${fb.note}</p>` : ''}${it.e ? `<p>${esc(it.e)}</p>` : ''}</div><div class="btns"><button class="btn ${fb.ok ? 'ok' : 'bad'}" data-act="next" id="ses-next">Continuă</button></div></div></div>`;
 }
 let btn = '';
 if (exam) { const a = SES.ans[it.id]; btn = `<button class="btn" data-act="enext" id="enext" ${a == null || a === '' ? 'disabled' : ''}>${SES.i === SES.items.length - 1 ? 'Termină testul' : 'Următoarea'}</button>`; }
 else if (it.k === 'cloze') btn = '<button class="btn" data-act="check">Verifică</button>';
 else if (it.k === 'order') btn = `<button class="btn" data-act="check" ${SES.st.seq.length < it.items.length ? 'disabled' : ''}>Verifică</button>`;
 else if (it.k === 'open') btn = SES.st.show ? '<button class="btn bad" data-act="self" data-v="0">N-am știut</button><button class="btn ok" data-act="self" data-v="1">Am știut</button>' : '<button class="btn" data-act="reveal">Arată modelul</button>';
 const skip = exam ? (SES.ans[it.id] == null ? `<button class="btn ghost" data-act="eskip">Sari peste</button>` : '') : (it.k === 'open' && SES.st.show ? '' : '<button class="btn ghost" data-act="skip">Nu știu</button>');
 return `<div class="ses-foot"><div class="fb"><div class="small mut">${exam ? (it.k === 'cloze' ? 'Scrie răspunsul. Enter trece mai departe.' : it.k === 'fix' ? HINT.fix : HINT[it.k] + ' Răspunsurile le vezi la final.') : HINT[it.k]}</div><div class="btns">${skip}${btn}</div></div></div>`;
}

function render() {
 const it = cur();
 if (!it) return renderEnd();
 const n = SES.items.length, done = SES.i + (SES.fb ? 1 : 0);
 sesEl.innerHTML = `<div class="ses-top"><button class="ses-x" data-act="sesClose" aria-label="Închide">${IC.close}</button><div class="ses-bar" role="progressbar" aria-valuemin="0" aria-valuemax="${n}" aria-valuenow="${done}"><i style="width:${done / n * 100}%"></i></div><span class="ses-n${SES.deadline ? ' timer' : ''}" id="ses-n">${SES.i + 1}/${n}</span></div>
 <div class="ses-body"><div class="ses-in"><div class="ses-kind">${SES.opt.exam ? `Întrebarea ${SES.i + 1}` : KNAME[it.k]}${LOOSE.includes(it.k) ? '' : `<span>${TOPIC[it.t]}</span>`}</div>${R[it.k](it, SES.st)}</div></div>` + foot(it);
 tick();
 if (SES.fb) $('#ses-next')?.focus({preventScroll: true});
 else if (it.k === 'cloze') $('#cz')?.focus({preventScroll: true});
 else $('.ses-x')?.focus({preventScroll: true});
}

function renderEnd() {
 clearInterval(timerId);
 const items = SES.items, n = items.length, ok = items.filter(x => SES.res[x.id]).length, exam = SES.opt.exam;
 const secs = Math.round((Date.now() - SES.t0) / 1000), wrong = items.filter(x => !SES.res[x.id]);
 const pct = Math.round(ok / n * 100);
 let top;
 if (exam) {
  const nota = Math.round((1 + 9 * ok / n) * 100) / 100;
  S.last = {nota, ok, n}; if (!S.best.test || nota > S.best.test) S.best.test = nota; save();
  const by = {}; items.forEach(x => { const b = by[x.t] = by[x.t] || [0, 0]; b[1]++; if (SES.res[x.id]) b[0]++; });
  top = `<div class="score">${ring(pct, 150, 14, nota >= 5 ? 'var(--ok)' : 'var(--bad)')}<b>${fmt(nota)}</b></div><h2>${SES.timeout ? 'Timpul a expirat. ' : ''}${nota >= 9 ? 'Excelent!' : nota >= 7 ? 'Bine!' : nota >= 5 ? 'Ai trecut, dar mai e de lucru.' : 'Mai repetă și reîncearcă.'}</h2><p class="mut">${ok} din ${n} corecte · nota include 1 punct din oficiu</p>
   <div class="brk">${Object.entries(by).map(([t, [a, b]]) => `<div class="r"><span>${TOPIC[t]}</span><span class="bar"><i style="width:${a / b * 100}%;${a / b < 0.6 ? 'background:var(--bad)' : ''}"></i></span><b>${a}/${b}</b></div>`).join('')}</div>`;
 } else {
  top = `<div class="score">${ring(pct, 150, 14, pct >= 70 ? 'var(--ok)' : 'var(--sun)')}<b>${pct}%</b></div><h2>${pct === 100 ? 'Fără nicio greșeală!' : pct >= 80 ? 'Foarte bine!' : pct >= 50 ? 'Bun început.' : 'Nu-i nimic, de-asta exersezi.'}</h2>
   <div class="row3"><div><b>${ok}/${n}</b><span>corecte</span></div><div><b>${Math.floor(secs / 60)}:${String(secs % 60).padStart(2, '0')}</b><span>timp</span></div><div><b>${stats().m}</b><span>corecte în total</span></div></div>`;
 }
 const btns = `<div class="btns">${wrong.length ? `<button class="btn" data-act="again" data-v="wrong">Reia greșelile (${wrong.length})</button>` : ''}<button class="btn ${wrong.length ? 'ghost' : ''}" data-act="again">${exam ? 'Încă un test' : 'Încă o sesiune'}</button><button class="btn ghost" data-act="sesClose">Închide</button></div>`;
 const rev = wrong.length ? `<div class="rev"><h3>De reținut</h3>${wrong.map(x => { const y = yourAnswer(x, SES.ans[x.id]); return `<div class="rv"><div class="q">${esc(qText(x))}</div><div class="a">${y ? `Ai răspuns: <s>${esc(y)}</s><br>` : ''}Corect: <b>${esc(rightAnswer(x))}</b></div>${x.e ? `<div class="e">${esc(x.e)}</div>` : ''}</div>`; }).join('')}</div>` : '';
 sesEl.innerHTML = `<div class="ses-top"><button class="ses-x" data-act="sesClose" aria-label="Închide">${IC.close}</button><div class="ses-bar"><i style="width:100%"></i></div><span class="ses-n">gata</span></div><div class="ses-body"><div class="ses-in end">${top}${btns}${rev}</div></div><div></div>`;
 $('.end .btn')?.focus({preventScroll: true});
}

function grade(ok, note) {
 const it = cur(); if (!it || SES.fb) return;
 SES.res[it.id] = ok; record(it.id, ok); SES.fb = {ok, note}; save(); render();
}
function pick(j) {
 const it = cur(); if (!it || SES.fb || !SES.st.list) return;
 const o = SES.st.list[j]; if (!o) return;
 SES.ans[it.id] = o.v;
 if (SES.opt.exam) render(); else grade(o.v === it.a);
}
function check() {
 const it = cur(); if (!it || SES.fb || SES.opt.exam) return;
 if (it.k === 'cloze') {
  const v = $('#cz').value; SES.st.val = v; SES.ans[it.id] = v;
  const r = clozeOk(it, v); if (!r) { $('#cz').focus(); return; }
  grade(r !== 'no', r === 'near' ? `Aproape. Se scrie: <b>${esc(it.show)}</b>.` : null);
 } else if (it.k === 'order' && SES.st.seq.length === it.items.length) grade(SES.st.seq.every((v, i) => v === i));
}
function next() { SES.i++; SES.fb = null; prep(); render(); const b = $('.ses-body'); if (b) b.scrollTop = 0; }
function enext() {
 const it = cur(); if (it && it.k === 'cloze') SES.ans[it.id] = $('#cz')?.value || SES.ans[it.id];
 if (SES.i >= SES.items.length - 1) return finishExam(false);
 SES.i++; prep(); render(); const b = $('.ses-body'); if (b) b.scrollTop = 0;
}
function finishExam(timeout) {
 for (const x of SES.items) { const ok = examOk(x, SES.ans[x.id]); SES.res[x.id] = ok; record(x.id, ok); }
 SES.timeout = timeout; SES.i = SES.items.length; save(); renderEnd();
}
function matchTap(side, i) {
 const it = cur(), st = SES.st; if (SES.fb || st.done.includes(i)) return;
 if (side === 'l') st.sl = st.sl === i ? null : i; else st.sr = st.sr === i ? null : i;
 if (st.sl != null && st.sr != null) {
  if (st.sl === st.sr) { st.done.push(st.sl); st.sl = st.sr = null; }
  else { st.err++; st.flash = {l: st.sl, r: st.sr}; st.sl = st.sr = null; const me = it; setTimeout(() => { if (cur() === me && SES.st === st) { st.flash = null; render(); } }, 450); }
 }
 if (st.done.length === it.pairs.length) return grade(st.err <= 1, st.err === 1 ? 'O singură greșeală pe drum, se acceptă.' : null);
 if (st.err > 0 && !st.flash) {}
 render();
 if (st.err > 2 && st.done.length < it.pairs.length) { /* lasă-l să termine; la final se notează greșit */ }
}

/* =========================================================
   EVENIMENTE
   ========================================================= */
function fcMove(id, ok) { S.fc.tick = (S.fc.tick || 0) + 1; S.fc.box[id] = ok ? Math.min(3, (S.fc.box[id] || 1) + 1) : 1; S.fc.last[id] = S.fc.tick; update('cards'); }

document.addEventListener('click', e => {
 for (const d of $$('details.dd[open]')) if (!d.contains(e.target)) d.open = false;
 const b = e.target.closest('[data-act]'); if (!b || b.disabled) return;
 const a = b.dataset.act, v = b.dataset.v;
 switch (a) {
  case 'menu': { const dr = $('#drawer'), open = dr.hidden; dr.hidden = !open; b.setAttribute('aria-expanded', open); break; }
  case 'practice': { const d = b.dataset, onHub = PAGE === 'exercitii'; startSession({kinds: d.kinds ? d.kinds.split(',') : null, topic: d.topic || (onHub ? S.topic : 'toate'), n: d.n || (onHub ? S.len : 10), wrong: !!d.wrong}); break; }
  case 'exam': startSession({exam: true, n: S.tN, timer: S.tT, topic: 'toate'}); break;
  case 'again': { const o = SES.opt, ids = v === 'wrong' ? SES.items.filter(x => !SES.res[x.id]).map(x => x.id) : null; startSession(ids ? {...o, ids: shuffle(ids), exam: false} : {...o, ids: null}); break; }
  case 'sesClose': closeSession(); break;
  case 'pick': pick(+v); break;
  case 'check': check(); break;
  case 'skip': { const it = cur(); if (it.k === 'cloze') SES.ans[it.id] = $('#cz')?.value || ''; grade(false); break; }
  case 'next': next(); break;
  case 'enext': case 'eskip': enext(); break;
  case 'fix': { const it = cur(); if (SES.fb) break; SES.ans[it.id] = +v; if (SES.opt.exam) render(); else grade(SES.st.tok[+v].t === 1); break; }
  case 'mt': matchTap(b.dataset.s, +v); break;
  case 'ordIn': if (!SES.st.seq.includes(+v)) SES.st.seq.push(+v); render(); break;
  case 'ordOut': SES.st.seq.splice(+v, 1); render(); break;
  case 'reveal': SES.st.txt = $('#ta')?.value || ''; SES.st.show = true; render(); break;
  case 'self': grade(v === '1'); break;
  case 'topic': S.topic = v; update('hub'); break;
  case 'len': S.len = v === 'all' ? 'all' : +v; update('hub'); break;
  case 'tN': S.tN = +v; update('test'); break;
  case 'tT': S.tT = +v; update('test'); break;
  case 'flip': b.classList.toggle('fl'); break;
  case 'fcYes': fcMove(v, true); break;
  case 'fcNo': fcMove(v, false); break;
  case 'fcf': S.fcf = v; update('cards'); break;
  case 'fcReset': if (confirm('Toate cartonașele revin în prima cutie. Continui?')) { S.fc = {box: {}, last: {}, tick: 0}; update('cards'); } break;
  case 'done': S.done[v] = !S.done[v]; update('done', 'stats'); break;
  case 'level': S.level = v; if (STEP_OF[v] != null) S.story = STEP_OF[v]; update('platon'); break;
  case 'story': S.story = +v; S.level = D.STORY[+v].lvl; update('platon'); break;
  case 'doubt': if (!S.doubt.includes(+v)) S.doubt.push(+v); update('doubt'); break;
  case 'doubtReset': S.doubt = []; update('doubt'); break;
  case 'rule': S.rule = +v; update('rules'); break;
  case 'sense': { const used = S.slate.filter(x => x[0] === v).length; if (used < D.SENSES[v].i.length) S.slate.push([v, used]); update('slate'); break; }
  case 'reason': S.reasoned = true; update('slate'); break;
  case 'slateReset': S.slate = []; S.reasoned = false; update('slate'); break;
  case 'debate': S.debate = +v; update('debate'); break;
 }
});
document.addEventListener('input', e => {
 const t = e.target;
 if (t.id === 'cz' && SES) { SES.st.val = t.value; if (SES.opt.exam) { SES.ans[cur().id] = t.value; const n = $('#enext'); if (n) n.disabled = !t.value.trim(); } }
 if (t.id === 'ta' && SES) SES.st.txt = t.value;
 if (t.dataset.etxt) { S.etxt[t.dataset.etxt] = t.value; save(); }
});
document.addEventListener('change', e => { const t = e.target; if (t.dataset.es) { S.essay[t.dataset.es] = t.checked; save(); } });
document.addEventListener('keydown', e => {
 const t = e.target, typing = /INPUT|TEXTAREA|SELECT/.test(t.tagName);
 if (e.key === 'Escape') { $$('details.dd[open]').forEach(d => d.open = false); const dr = $('#drawer'); if (dr && !dr.hidden) { dr.hidden = true; $('.menu-btn')?.setAttribute('aria-expanded', 'false'); } if (SES) closeSession(); return; }
 if (SES) {
  const it = cur();
  if (e.key === 'Enter' && !e.shiftKey) {
   if (t.tagName === 'TEXTAREA' || (t.tagName === 'BUTTON' && t.id !== 'ses-next' && !t.closest('.ses-foot'))) return;
   if (SES.fb) { e.preventDefault(); next(); return; }
   if (it && SES.opt.exam && SES.ans[it.id] != null && SES.ans[it.id] !== '') { e.preventDefault(); enext(); return; }
   if (it && (it.k === 'cloze' || it.k === 'order')) { e.preventDefault(); check(); }
   return;
  }
  if (!typing && it && !SES.fb && SES.st.list && /^[1-9]$/.test(e.key)) { e.preventDefault(); pick(+e.key - 1); }
  return;
 }
 if (typing || e.metaKey || e.ctrlKey || e.altKey) return;
 const card = $('#card');
 if (card) {
  if (e.key === ' ' && t !== card) { e.preventDefault(); card.classList.toggle('fl'); }
  else if (e.key === '1') $('[data-act=fcNo]')?.click();
  else if (e.key === '2') $('[data-act=fcYes]')?.click();
 }
});

/* ---------- pornire ---------- */
for (const el of $$('[data-w]')) {
 const make = W[el.dataset.w]; if (!make) continue;
 const render = make(el);
 if (typeof render === 'function') { live.push({name: el.dataset.w, render}); render(); }
}
$$('[data-print]').forEach(b => b.addEventListener('click', () => window.print()));
head();
}
