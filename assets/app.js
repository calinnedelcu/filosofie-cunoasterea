/* Cunoașterea — logica site-ului. Fiecare element cu data-w="nume" primește un widget. */
(() => {
const D = window.DATA;
const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const esc = s => String(s).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const norm = s => String(s).normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase().replace(/[^a-z0-9 ]/g, ' ').replace(/\s+/g, ' ').trim();
const hash = s => [...s].reduce((h, c) => (Math.imul(h, 31) + c.charCodeAt(0)) >>> 0, 7);
const perm = (n, seed) => { const a = [...Array(n).keys()]; let s = seed || 1; for (let i = n - 1; i > 0; i--) { s = (Math.imul(s, 1103515245) + 12345) >>> 0; const j = s % (i + 1); [a[i], a[j]] = [a[j], a[i]]; } return a; };
const rperm = n => { const a = [...Array(n).keys()]; for (let i = n - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
const topicName = t => (D.TOPICS.find(x => x[0] === t) || [t, t])[1];
const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;

/* ---------- stare (salvată în browser) ---------- */
const KEY = 'cunoasterea-v2';
const S = Object.assign({mcq:{}, sort:{}, line:{}, order:[], cz:{}, czRes:{}, who:{}, fc:{box:{}, last:{}, tick:0}, fcf:'toate', done:{}, essay:{}, theme:'auto', level:'doxa', story:0, rule:0, doubt:[], slate:[], reasoned:false, tab:'grila', filter:'toate', debate:0, swipe:null, test:null, best:null}, (() => { try { return JSON.parse(localStorage.getItem(KEY)) || {}; } catch (e) { return {}; } })());
const save = () => { try { localStorage.setItem(KEY, JSON.stringify(S)); } catch (e) {} };

/* ---------- registru de widgeturi ---------- */
const W = {}, live = [];
const update = (...names) => { for (const w of live) if (!names.length || names.includes(w.name)) w.render(); head(); save(); };

/* ---------- progres ---------- */
function stats() {
 const m = D.MCQ.filter(q => S.mcq[q.id] === q.a).length;
 const so = D.SORT.filter((s, i) => S.sort[i] === s[1]).length;
 const li = D.LINE.filter((s, i) => S.line[i] === s[1]).length;
 const o = S.order.join() === '0,1,2,3' ? 1 : 0;
 const cz = D.CLOZE.filter((c, i) => S.czRes[i] === true).length;
 const w = D.WHO.filter((s, i) => S.who[i] === s[1]).length;
 const ex = m + so + li + o + cz + w;
 const exMax = D.MCQ.length + D.SORT.length + D.LINE.length + 1 + D.CLOZE.length + D.WHO.length;
 const ch = D.CHAPTERS.filter(c => S.done[c.id]).length;
 const fcM = D.CARDS.filter((c, i) => (S.fc.box[i] || 1) === 3).length;
 const pct = Math.round((ch / D.CHAPTERS.length * 0.4 + ex / exMax * 0.45 + fcM / D.CARDS.length * 0.15) * 100);
 return {m, so, li, o, cz, w, ex, exMax, ch, fcM, pct};
}
const ring = (p, size = 26) => { const r = size / 2 - 3, c = 2 * Math.PI * r; return `<svg class="ring" viewBox="0 0 ${size} ${size}" aria-hidden="true"><circle cx="${size/2}" cy="${size/2}" r="${r}" fill="none" stroke="var(--tint)" stroke-width="4"/><circle cx="${size/2}" cy="${size/2}" r="${r}" fill="none" stroke="var(--blue)" stroke-width="4" stroke-linecap="round" stroke-dasharray="${c * p / 100} ${c}" transform="rotate(-90 ${size/2} ${size/2})"/></svg>`; };
function head() {
 const st = stats();
 const p = $('#prog-pill'); if (p) { p.innerHTML = ring(st.pct) + `${st.pct}%`; p.title = `${st.ch}/5 capitole · ${st.ex}/${st.exMax} exerciții corecte`; }
 for (const a of $$('[data-ch]')) a.classList.toggle('done', !!S.done[a.dataset.ch]);
}

/* ---------- temă ---------- */
const THEMES = ['auto', 'light', 'dark'];
const TICON = {auto:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="9"/><path d="M12 3a9 9 0 0 0 0 18z" fill="currentColor"/></svg>', light:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M2 12h2M20 12h2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/></svg>', dark:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M20 14.5A8 8 0 1 1 9.5 4a6.5 6.5 0 0 0 10.5 10.5z"/></svg>'};
const TNAME = {auto:'Temă: automată', light:'Temă: luminoasă', dark:'Temă: întunecată'};
function applyTheme() {
 if (S.theme === 'auto') delete document.documentElement.dataset.theme; else document.documentElement.dataset.theme = S.theme;
 const b = $('#theme-btn'); if (b) { b.innerHTML = TICON[S.theme]; b.title = b.ariaLabel = TNAME[S.theme] + ' (apasă ca să schimbi)'; }
}

/* ---------- întrebare grilă ---------- */
function qHTML(q, chosen, act, showTopic) {
 const p = perm(q.o.length, hash(q.id)), done = chosen != null;
 return `<div class="q">${showTopic ? `<span class="tag">${topicName(q.t)}</span>` : ''}<p class="qt">${q.q}</p><div class="opts">${p.map((i, j) => {
  let c = ''; if (done) { if (i === q.a) c = 'ok'; else if (i === chosen) c = 'bad'; }
  return `<button class="opt ${c}" data-act="${act}" data-k="${q.id}" data-v="${i}" ${done ? 'disabled' : ''}><span class="L">${'abcd'[j]}</span><span>${q.o[i]}</span></button>`;
 }).join('')}</div>${done ? `<div class="ex ${chosen === q.a ? 'good' : 'wrong'}"><b>${chosen === q.a ? 'Corect.' : 'Greșit.'}</b> ${q.e}</div>` : ''}</div>`;
}

/* =========================================================
   WIDGETURI
   ========================================================= */

/* Test de capitol: data-ids="s1,s2,..." */
W.quiz = el => () => {
 const ids = el.dataset.ids.split(','), qs = ids.map(id => D.MCQ.find(q => q.id === id)).filter(Boolean);
 const ans = qs.filter(q => S.mcq[q.id] != null).length, ok = qs.filter(q => S.mcq[q.id] === q.a).length;
 const msg = ans < qs.length ? `Ai răspuns la ${ans} din ${qs.length}.` : ok === qs.length ? 'Perfect! Poți trece mai departe.' : ok >= qs.length * 0.7 ? 'Bine! Recitește explicațiile la ce ai greșit.' : 'Mai citește capitolul o dată, apoi resetează și reîncearcă.';
 el.innerHTML = `<div class="phead"><div><h2 id="test-capitol" style="margin:0">Testează-te pe capitol</h2><p class="mut" style="margin:4px 0 0">${msg}</p></div><span class="score">${ok}/${qs.length}</span></div><div class="qs">${qs.map(q => qHTML(q, S.mcq[q.id], 'mcq')).join('')}</div><div class="btns"><button class="btn ghost" data-act="qreset" data-v="${ids.join(',')}">Resetează testul</button></div>`;
};

/* Buton „am învățat capitolul” */
W.done = el => () => {
 const id = el.dataset.ch, d = !!S.done[id];
 el.className = 'done-box' + (d ? ' is' : '');
 el.innerHTML = d ? `<div><b>Capitol bifat ca învățat.</b><div class="small mut">Revino peste o zi și reia testul: repetarea fixează informația.</div></div><button class="btn ghost" data-act="done" data-v="${id}">Anulează bifa</button>`
  : `<div><b>Ai terminat capitolul?</b><div class="small mut">Bifează-l după ce ai răspuns corect la test. Progresul apare pe prima pagină.</div></div><button class="btn ok" data-act="done" data-v="${id}">Am învățat capitolul</button>`;
};

/* Cuprinsul paginii (bara din stânga) */
W.toc = el => {
 const hs = $$('.prose h2[id]');
 el.innerHTML = '<b>Pe pagina asta</b>' + hs.map(h => `<a href="#${h.id}">${h.textContent}</a>`).join('');
 if ('IntersectionObserver' in window) {
  const tocObs = new IntersectionObserver(es => { for (const e of es) if (e.isIntersecting) $$('a', el).forEach(a => a.classList.toggle('on', a.getAttribute('href') === '#' + e.target.id)); }, {rootMargin:'-20% 0px -70% 0px'});
  hs.forEach(h => tocObs.observe(h));
 }
 return () => {};
};

/* Cronologie */
W.timeline = el => () => {
 const T0 = 1580, T1 = 1780, pct = y => (y - T0) / (T1 - T0) * 100;
 el.innerHTML = D.PEOPLE.map(([n, a, b, k]) => `<div class="row"><span class="name">${n}</span><div class="track"><span class="life ${k}" style="left:${pct(a)}%;width:${pct(b) - pct(a)}%">${a}–${b}</span></div></div>`).join('')
  + `<div class="axis">${[1600, 1650, 1700, 1750].map(y => `<span style="left:${pct(y)}%">${y}</span>`).join('')}</div>`
  + `<div class="legend"><span><i style="background:#1d3fb8"></i>raționaliști</span><span><i style="background:#d4253b"></i>empiriști</span></div>`;
};

/* Platon: linia + peștera + povestea */
W.platon = el => {
 const LV = D.LEVELS, cave = $('#cave'), hero = $('#hero');
 const stepOf = {doxa:0, pistis:1, dianoia:3, noesis:4};
 return () => {
  $('.levels', el).innerHTML = LV.map(l => `<button class="lvbtn" data-act="level" data-v="${l.id}" aria-pressed="${S.level === l.id}"><span class="num">${l.n}</span><span><b>${l.name}</b><small>${l.gr} · ${l.obj}</small></span></button>`).join('');
  const l = LV.find(x => x.id === S.level);
  $('.lvinfo', el).innerHTML = l ? `<div class="tag">Treapta ${l.n} · cunoaștere ${l.zone}</div><h3 style="margin:2px 0 0">${l.name} <span class="hand">(${l.gr})</span></h3><dl><dt>Obiect</dt><dd>${l.obj}</dd><dt>În peșteră</dt><dd>${l.cave}</dd><dt>Cum cunoști</dt><dd>${l.how}</dd><dt>Exemplu</dt><dd>${l.ex}</dd></dl>`
   : `<div class="tag">Între trepte</div><p style="margin:4px 0 0">Prizonierul e pe drumul dintre lumea sensibilă și cea inteligibilă. Alege o treaptă ca să vezi detaliile.</p>`;
  cave.classList.toggle('focus', !!S.level);
  $$('.lv', cave).forEach(g => g.classList.toggle('on', g.dataset.l === S.level));
  const st = D.STORY[S.story] || D.STORY[0];
  hero.setAttribute('transform', `translate(${st.pos[0]} ${st.pos[1]})`);
  hero.style.transform = `translate(${st.pos[0]}px, ${st.pos[1]}px)`;
  $('.story', el).innerHTML = `<div class="st-head"><div class="dots" role="group" aria-label="Pașii poveștii">${D.STORY.map((s, i) => `<button data-act="story" data-v="${i}" aria-pressed="${S.story === i}" aria-label="Pasul ${i + 1}">${i + 1}</button>`).join('')}</div><div class="seg"><button data-act="story" data-v="${Math.max(0, S.story - 1)}" ${S.story === 0 ? 'disabled' : ''}>← Înapoi</button><button data-act="story" data-v="${Math.min(D.STORY.length - 1, S.story + 1)}" ${S.story === D.STORY.length - 1 ? 'disabled' : ''}>Mai departe →</button></div></div><div class="lvl">${st.tag}</div><p>${st.t}</p>`;
 };
};
W.platon.stepOf = {doxa:0, pistis:1, dianoia:3, noesis:4};

/* Descartes: îndoiala */
W.doubt = el => () => {
 $('.doubt', el).innerHTML = D.DOUBT.map((d, i) => { const x = S.doubt.includes(i); return `<li class="${x ? 'x' : ''}"><span class="t">${d.t}</span><button class="btn ${x ? 'ghost' : ''}" data-act="doubt" data-v="${i}" ${x ? 'disabled' : ''}>${x ? 'pus la îndoială' : 'Mă îndoiesc'}</button><span class="w">${d.w}</span></li>`; }).join('');
 const all = S.doubt.length === D.DOUBT.length;
 $('.chain', el).classList.toggle('on', all);
 $('.doubt-msg', el).innerHTML = all ? '<b>Tot ce credeai e tăiat. Dar un lucru a rămas: chiar tu, care te îndoiești.</b>' : `Ai pus la îndoială ${S.doubt.length} din 5. Continuă și vezi ce rezistă.`;
};

/* Descartes: cele 4 reguli pe un exemplu */
W.rules = el => () => {
 $('.seg', el).innerHTML = D.RULES.map((r, i) => `<button data-act="rule" data-v="${i}" aria-pressed="${S.rule === i}">${i + 1}. ${r.n}</button>`).join('');
 $('.stage', el).innerHTML = `<p class="small mut" style="margin-top:0"><b>Definiția din caiet:</b> ${D.RULES[S.rule].d}</p>` + D.STAGES[S.rule] + `<div class="btns"><button class="btn ghost" data-act="rule" data-v="${(S.rule + 1) % 4}">${S.rule < 3 ? 'Pasul următor →' : 'De la capăt'}</button></div>`;
};

/* Locke: tabula rasa */
W.slate = el => () => {
 $('.senses', el).innerHTML = Object.entries(D.SENSES).map(([k, s]) => { const used = S.slate.filter(x => x[0] === k).length; return `<button class="btn ghost" data-act="sense" data-v="${k}" ${used >= s.i.length ? 'disabled' : ''}>${s.n}</button>`; }).join('');
 const imps = S.slate.map(([k, i]) => D.SENSES[k].i[i]);
 $('.slate', el).innerHTML = imps.length ? imps.map(([q, o]) => `<span class="imp">${q} <small>(${o})</small></span>`).join('') : '<div class="empty">tabula rasa<br><span style="font-size:22px">nimic scris încă</span></div>';
 $('[data-act=reason]', el).disabled = imps.length < 3;
 const out = $('.ideas', el);
 if (!S.reasoned || !imps.length) { out.innerHTML = imps.length && imps.length < 3 ? '<p class="small mut">Mai adaugă câteva experiențe, ca rațiunea să aibă cu ce lucra.</p>' : ''; return; }
 const by = {}, obj = {};
 imps.forEach(([q, o]) => { (by[q] = by[q] || new Set).add(o); (obj[o] = obj[o] || new Set).add(q); });
 const abs = Object.entries(by).filter(([, s]) => s.size > 1).map(([q, s]) => `<div class="idea"><b>${q.toUpperCase()}</b>idee abstractă: rațiunea a observat că ${[...s].join(' și ')} au ceva în comun și a păstrat doar însușirea.</div>`);
 const comp = Object.entries(obj).filter(([, s]) => s.size > 2).map(([o, s]) => `<div class="idea"><b>${o.toUpperCase()}</b>idee compusă = ${[...s].join(' + ')}</div>`);
 const all = [...abs, ...comp];
 out.innerHTML = (all.length ? all.join('') : '<p class="small mut">Rațiunea are nevoie de mai multe experiențe asemănătoare ca să abstractizeze. Mai apasă pe simțuri.</p>') + '<div class="note"><b>Asta voia să arate Locke</b>Nicio idee de pe tăbliță nu era acolo la naștere. Simțurile au venit primele (prioritate cronologică), iar ideile rațiunii se sprijină pe ele (prioritate logică).</div>';
};

/* Comparație: dezbatere imaginară */
W.debate = el => () => {
 const d = D.DEBATE[S.debate] || D.DEBATE[0];
 el.innerHTML = `<div class="topics scroll" role="group" aria-label="Teme">${D.DEBATE.map((x, i) => `<button data-act="debate" data-v="${i}" aria-pressed="${S.debate === i}">${x.k}</button>`).join('')}</div>
 <div class="chat" aria-live="polite"><div class="bub D"><span class="av">D</span><div class="tx"><b>Descartes</b>${d.d}</div></div><div class="bub L"><span class="av">L</span><div class="tx"><b>Locke</b>${d.l}</div></div><div class="take">${d.take}</div></div>`;
};

/* Exerciții (pagina mare cu file) */
const TABS = [['grila', 'Grilă'], ['sortare', 'Sortare rapidă'], ['linia', 'Linia lui Platon'], ['reguli', 'Regulile lui Descartes'], ['completeaza', 'Completează'], ['cine', 'Cine a spus?']];
W.exercises = el => {
 el.innerHTML = `<div class="tabs scroll" role="tablist">${TABS.map(([k, n]) => `<button role="tab" id="tab-${k}" data-act="tab" data-v="${k}" aria-controls="p-${k}">${n}</button>`).join('')}</div>` + TABS.map(([k]) => `<div class="panel" id="p-${k}" role="tabpanel" aria-labelledby="tab-${k}"></div>`).join('');
 const P = k => $('#p-' + k);
 const R = {
  grila() {
   const list = D.MCQ.filter(q => S.filter === 'toate' || q.t === S.filter), st = stats();
   P('grila').innerHTML = `<div class="phead"><div class="filters">${D.TOPICS.map(([k, n]) => `<button data-act="filter" data-v="${k}" aria-pressed="${S.filter === k}">${n}</button>`).join('')}</div><span class="score">${st.m}/${D.MCQ.length} corecte</span></div><div class="qs">${list.map(q => qHTML(q, S.mcq[q.id], 'mcq', true)).join('')}</div><div class="btns"><button class="btn ghost" data-act="qreset" data-v="${D.MCQ.map(q => q.id).join(',')}">Resetează toată grila</button></div>`;
  },
  sortare() {
   const sw = S.swipe, st = stats();
   if (!sw) { P('sortare').innerHTML = `<div class="swipe"><p class="big-num" style="margin:0">${D.SORT.length}</p><p>afirmații, una câte una. Spune repede: <b>raționalism</b> sau <b>empirism</b>? Pe calculator poți folosi săgețile <kbd>←</kbd> și <kbd>→</kbd>.</p><p class="mut small">Cel mai bun scor: ${S.best && S.best.sort != null ? S.best.sort + '/' + D.SORT.length : 'încă niciunul'} · corecte acum: ${st.so}/${D.SORT.length}</p><button class="btn" data-act="swStart">Începe</button></div>`; return; }
   if (sw.i >= sw.order.length) {
    const wrong = sw.order.filter(i => sw.ans[i] !== D.SORT[i][1]);
    P('sortare').innerHTML = `<div class="swipe"><p class="result" style="margin:0">${sw.order.length - wrong.length}/${sw.order.length}</p><p>${wrong.length ? 'Uite ce trebuie să mai repeți:' : 'Fără nicio greșeală!'}</p></div><div class="items">${wrong.map(i => `<div class="item bad"><span>${D.SORT[i][0]} <span class="fix">→ ${D.SORT[i][1] === 'R' ? 'raționalism' : 'empirism'}</span></span></div>`).join('')}</div><div class="btns" style="justify-content:center"><button class="btn" data-act="swStart">Încă o tură</button></div>`;
    return;
   }
   const i = sw.order[sw.i], fb = sw.fb;
   P('sortare').innerHTML = `<div class="swipe"><div class="streak"><span><b>${sw.i + 1}/${sw.order.length}</b>afirmația</span><span><b>${sw.streak}</b>la rând corecte</span></div><div class="stmt ${fb ? (fb === 'ok' ? 'ok' : 'bad') : ''}" aria-live="polite">${D.SORT[i][0]}</div>${fb ? `<p><b>${fb === 'ok' ? 'Corect!' : 'Greșit:'}</b> ${fb === 'ok' ? '' : 'e ' + (D.SORT[i][1] === 'R' ? 'raționalism.' : 'empirism.')}</p>` : '<p class="mut small">Alege:</p>'}<div class="two-btn"><button class="btn" data-act="sw" data-v="R" ${fb ? 'disabled' : ''}>← Raționalism</button><button class="btn" style="background:var(--red);border-color:var(--red)" data-act="sw" data-v="E" ${fb ? 'disabled' : ''}>Empirism →</button></div></div>`;
  },
  linia() {
   const st = stats();
   P('linia').innerHTML = `<div class="phead"><p style="margin:0"><b>Pe ce treaptă a liniei lui Platon stă fiecare?</b></p><span class="score">${st.li}/${D.LINE.length}</span></div><div class="items">${D.LINE.map(([t, a], i) => { const v = S.line[i]; return `<div class="item ${v ? (v === a ? 'ok' : 'bad') : ''}"><span>${t}${v && v !== a ? ` <span class="fix">→ ${D.LVSHORT[a]}</span>` : ''}</span><span class="pick">${['doxa', 'pistis', 'dianoia', 'noesis'].map(k => `<button data-act="line" data-k="${i}" data-v="${k}" aria-pressed="${v === k}">${D.LVSHORT[k]}</button>`).join('')}</span></div>`; }).join('')}</div><div class="btns"><button class="btn ghost" data-act="lineReset">Resetează</button></div>`;
  },
  reguli() {
   const full = S.order.length === 4, ok = S.order.join() === '0,1,2,3', SHOWN = [2, 0, 3, 1];
   P('reguli').innerHTML = `<div class="phead"><p style="margin:0"><b>Apasă regulile în ordinea corectă.</b></p><span class="score">${full ? (ok ? 'Corect!' : 'Mai încearcă') : S.order.length + '/4'}</span></div>
   <div class="btns">${SHOWN.map(i => `<button class="btn ${S.order.includes(i) ? 'ghost' : ''}" data-act="ord" data-v="${i}" ${S.order.includes(i) || full ? 'disabled' : ''}>${D.RULES[i].n}</button>`).join('')}</div>
   <div class="slots">${[0, 1, 2, 3].map(p => { const i = S.order[p]; return `<div class="slot ${i == null ? '' : full ? (i === p ? 'ok' : 'bad') : 'f'}">${i == null ? (p + 1) + '.' : (p + 1) + '. ' + D.RULES[i].n}</div>`; }).join('')}</div>
   ${full ? `<div class="ex ${ok ? 'good' : 'wrong'}">${ok ? '<b>Perfect.</b> E-A-S-E: evidența, analiza, sinteza, enumerarea.' : '<b>Ordinea corectă:</b> 1. Evidența, 2. Analiza, 3. Sinteza, 4. Enumerarea. Gândește-te la „ease”.'}</div>` : ''}
   <div class="btns"><button class="btn ghost" data-act="ordReset">Încă o dată</button></div>
   <h3>Potrivește definiția cu regula</h3><div class="qs">${D.RULES.map((r, i) => qHTML({id:'r' + i, t:'descartes', q:r.d, o:D.RULES.map(x => x.n), a:i, e:`Aceasta este ${r.n.toLowerCase()}.`}, S.mcq['r' + i], 'mcq')).join('')}</div>`;
  },
  completeaza() {
   P('completeaza').innerHTML = `<div class="phead"><p style="margin:0"><b>Scrie cuvântul lipsă.</b> Diacriticele și literele mari nu contează. Apasă <kbd>Enter</kbd> sau „Verifică”.</p><span class="score" id="czScore">${stats().cz}/${D.CLOZE.length}</span></div><div class="items">${D.CLOZE.map(([q], i) => `<div class="item" id="czi-${i}"><label for="cz-${i}">${q}</label><span class="pick"><input id="cz-${i}" data-k="${i}" autocomplete="off" autocapitalize="off" spellcheck="false" value="${esc(S.cz[i] || '')}"><button data-act="cz" data-k="${i}">Verifică</button><button data-act="czShow" data-k="${i}">Arată</button></span><div class="fb" id="czf-${i}"></div></div>`).join('')}</div><div class="btns"><button class="btn ghost" data-act="czReset">Resetează</button></div>`;
   D.CLOZE.forEach((_, i) => czFb(i));
  },
  cine() {
   const st = stats();
   P('cine').innerHTML = `<div class="phead"><p style="margin:0"><b>Cine ar spune asta?</b> <span class="small mut">Idei parafrazate, nu citate exacte.</span></p><span class="score">${st.w}/${D.WHO.length}</span></div><div class="items">${D.WHO.map(([t, a], i) => { const v = S.who[i]; return `<div class="item ${v ? (v === a ? 'ok' : 'bad') : ''}"><span>${t}${v && v !== a ? ` <span class="fix">→ ${D.WHON[a]}</span>` : ''}</span><span class="pick">${['P', 'D', 'L'].map(k => `<button data-act="who" data-k="${i}" data-v="${k}" aria-pressed="${v === k}">${D.WHON[k]}</button>`).join('')}</span></div>`; }).join('')}</div><div class="btns"><button class="btn ghost" data-act="whoReset">Resetează</button></div>`;
  }
 };
 W.exercises.R = R;
 return () => {
  if (!TABS.some(t => t[0] === S.tab)) S.tab = 'grila';
  TABS.forEach(([k]) => { const on = S.tab === k; $('#tab-' + k).setAttribute('aria-selected', on); P(k).hidden = !on; });
  R[S.tab]();
 };
};
function czFb(i) {
 const r = S.czRes[i], it = $('#czi-' + i), fb = $('#czf-' + i); if (!it) return;
 it.className = 'item ' + (r === true ? 'ok' : r === false || r === 'shown' ? 'bad' : '');
 fb.innerHTML = r === true ? '<b style="color:var(--ok)">Corect.</b>' : r === false ? 'Nu e corect. Mai încearcă sau apasă „Arată”.' : r === 'shown' ? `Răspuns: <b>${D.CLOZE[i][2]}</b>` : '';
}
function checkCz(i) {
 const v = norm(S.cz[i] || ''); if (!v) return;
 S.czRes[i] = D.CLOZE[i][1].includes(v); czFb(i);
 const sc = $('#czScore'); if (sc) sc.textContent = stats().cz + '/' + D.CLOZE.length;
 head(); save();
}

/* Cartonașe (cutii Leitner) */
W.cards = el => () => {
 const f = S.fcf, ids = D.CARDS.map((c, i) => i).filter(i => f === 'toate' || D.CARDS[i][0] === f);
 const box = i => S.fc.box[i] || 1, last = i => S.fc.last[i] || 0;
 const q = [...ids].sort((a, b) => box(a) - box(b) || last(a) - last(b));
 const cnt = [1, 2, 3].map(b => ids.filter(i => box(i) === b).length);
 const cur = q[0], c = D.CARDS[cur];
 const allM = cnt[2] === ids.length;
 $('.fc-side', el).innerHTML = `<h3 style="margin-top:0">Cutiile tale</h3><div class="boxes">${[['Nu știu încă', 'var(--red)'], ['Aproape', '#e0a100'], ['Stăpânite', 'var(--ok)']].map(([n, col], b) => `<div class="row"><span>${n}</span><span class="bar"><i style="width:${ids.length ? cnt[b] / ids.length * 100 : 0}%;background:${col}"></i></span><b>${cnt[b]}</b></div>`).join('')}</div>
  <p class="small mut">Un cartonaș urcă o cutie când îl știi și coboară în prima când îl greșești. Primele vin mereu cele pe care le știi cel mai puțin.</p>
  <h3>Alege capitolul</h3><div class="filters">${D.TOPICS.map(([k, n]) => `<button data-act="fcf" data-v="${k}" aria-pressed="${f === k}">${n}</button>`).join('')}</div>
  <p class="small mut" style="margin-top:14px">Scurtături: <kbd>Spațiu</kbd> întoarce · <kbd>1</kbd> nu știu · <kbd>2</kbd> știu</p>
  <div class="btns"><button class="btn ghost" data-act="fcReset">Ia totul de la zero</button></div>`;
 $('.fc-main', el).innerHTML = (allM ? `<div class="key"><b>Toate cartonașele din selecție sunt stăpânite!</b>Poți continua să le treci în revistă sau alege alt capitol.</div>` : '')
  + `<button class="fc" id="card" data-act="flip" aria-label="Întoarce cartonașul"><div class="in"><div class="f"><span class="ch">${topicName(c[0])} · cutia ${box(cur)}</span>${c[1]}<span class="hint">apasă ca să vezi răspunsul</span></div><div class="b">${c[2]}</div></div></button>
  <div class="btns" style="justify-content:center"><button class="btn ghost" data-act="fcNo" data-v="${cur}">Nu știu (1)</button><button class="btn ok" data-act="fcYes" data-v="${cur}">Știu (2)</button></div>`;
};

/* Simulare de test */
W.test = el => {
 let timer = null;
 const tick = () => {
  const t = S.test; if (!t || t.done || !t.deadline) return;
  const left = Math.max(0, Math.round((t.deadline - Date.now()) / 1000));
  const tEl = $('.timer', el); if (tEl) tEl.textContent = `${Math.floor(left / 60)}:${String(left % 60).padStart(2, '0')}`;
  if (left <= 0) { t.done = true; t.timeout = true; update('test'); }
 };
 return () => {
  clearInterval(timer);
  const t = S.test;
  if (!t) {
   el.innerHTML = `<p class="result" style="margin:0">Gata de test?</p><p>Întrebări la întâmplare din toată materia. Nu vezi răspunsul pe loc, ca la test. La final primești nota, ce ai greșit și pe ce capitol.</p>
   <h3>Câte întrebări?</h3><div class="seg" role="group" aria-label="Număr de întrebări">${[10, 20].map(n => `<button data-act="tN" data-v="${n}" aria-pressed="${(S.tN || 10) === n}">${n} întrebări</button>`).join('')}</div>
   <h3>Cu cronometru?</h3><div class="seg" role="group" aria-label="Cronometru">${[['0', 'Fără'], ['1', '30 de secunde pe întrebare']].map(([v, n]) => `<button data-act="tT" data-v="${v}" aria-pressed="${(S.tT || '0') === v}">${n}</button>`).join('')}</div>
   <div class="btns" style="margin-top:20px"><button class="btn" data-act="tStart">Începe testul</button></div>${S.best && S.best.test != null ? `<p class="mut small">Cea mai bună notă de până acum: <b>${S.best.test}</b></p>` : ''}`;
   return;
  }
  if (t.done) {
   const qs = t.qs.map(id => D.MCQ.find(q => q.id === id)), ok = qs.filter(q => t.ans[q.id] === q.a).length;
   const nota = Math.max(1, Math.round((1 + ok / qs.length * 9) * 100) / 100);
   S.best = S.best || {}; if (S.best.test == null || nota > S.best.test) S.best.test = nota;
   const by = {}; qs.forEach(q => { const b = by[q.t] = by[q.t] || [0, 0]; b[1]++; if (t.ans[q.id] === q.a) b[0]++; });
   const wrong = qs.filter(q => t.ans[q.id] !== q.a);
   el.innerHTML = `<div class="two"><div><p class="mut" style="margin:0">${t.timeout ? 'Timpul a expirat. ' : ''}Nota ta</p><p class="result" style="margin:0">${nota.toFixed(2).replace('.', ',')}</p><p>${ok} din ${qs.length} corecte. ${ok === qs.length ? 'Impecabil!' : ok / qs.length >= 0.8 ? 'Foarte bine, mai uită-te la greșeli.' : 'Reia capitolele unde ai greșit mai mult, apoi încearcă din nou.'}</p><div class="btns"><button class="btn" data-act="tStart">Încă un test</button><button class="btn ghost" data-act="tNew">Altă configurație</button></div></div>
   <div class="card breakdown"><h3 style="margin-top:0">Pe capitole</h3>${Object.entries(by).map(([k, [a, b]]) => `<div class="row"><span>${topicName(k)}</span><span class="meter"><i style="width:${a / b * 100}%;${a / b < 0.6 ? 'background:var(--red)' : ''}"></i></span><b>${a}/${b}</b></div>`).join('')}</div></div>
   ${wrong.length ? `<h3>Ce ai greșit</h3><div class="qs">${wrong.map(q => `<div class="q"><span class="tag">${topicName(q.t)}</span><p class="qt">${q.q}</p><p style="margin:0">${t.ans[q.id] != null ? `Ai ales: <s>${q.o[t.ans[q.id]]}</s><br>` : 'Fără răspuns.<br>'}Corect: <b>${q.o[q.a]}</b></p><div class="ex">${q.e}</div></div>`).join('')}</div>` : ''}`;
   save();
   return;
  }
  const id = t.qs[t.i], q = D.MCQ.find(x => x.id === id), ch = t.ans[id];
  el.innerHTML = `<div class="phead"><span class="tag" style="font-weight:700;color:var(--mut)">Întrebarea ${t.i + 1} din ${t.qs.length}</span>${t.deadline ? '<span class="timer" aria-live="off"></span>' : `<span class="score">${t.i + 1}/${t.qs.length}</span>`}</div><div class="meter" style="margin-bottom:16px"><i style="width:${t.i / t.qs.length * 100}%"></i></div><p class="qt" style="font:700 22px/1.3 var(--serif)">${q.q}</p><div class="opts">${t.perm[id].map((i, j) => `<button class="opt ${ch === i ? 'sel' : ''}" data-act="tPick" data-v="${i}"><span class="L">${'abcd'[j]}</span><span>${q.o[i]}</span></button>`).join('')}</div><div class="btns" style="margin-top:16px"><button class="btn" data-act="tNext" ${ch == null ? 'disabled' : ''}>${t.i === t.qs.length - 1 ? 'Vezi nota' : 'Următoarea →'}</button><button class="btn ghost" data-act="tQuit">Renunță</button></div>`;
  if (t.deadline) { tick(); timer = setInterval(tick, 500); }
 };
};

/* Subiecte de eseu */
W.essays = el => () => {
 el.innerHTML = D.ESSAYS.map((e, k) => `<details class="essay"${k === 0 ? ' open' : ''}><summary>${e.t}</summary><p class="small mut">Scrie întâi tu, pe o foaie, după planul de mai jos. Abia apoi citește modelul.</p><h4>Plan de răspuns</h4><ol class="plan">${e.plan.map(p => `<li>${p}</li>`).join('')}</ol><details class="check"><summary>Arată răspunsul model</summary><div class="model">${e.m}</div></details><p><b>Bifează ce ai avut și tu în răspuns:</b></p>${e.c.map((c, i) => `<label><input type="checkbox" id="es-${k}-${i}" data-es="${k}-${i}" ${S.essay[k + '-' + i] ? 'checked' : ''}> ${c}</label>`).join('')}</details>`).join('');
};

/* Acasă: capitole + statistici + hartă */
W.chapters = el => () => {
 el.innerHTML = D.CHAPTERS.map(c => `<a class="chap ${S.done[c.id] ? 'done' : ''}" href="${c.href}"><span class="st">${S.done[c.id] ? '✓ învățat' : c.min + ' min'}</span><span class="no">${c.n}</span><b>${c.title}</b><span>${c.desc}</span></a>`).join('');
};
W.stats = el => () => {
 const st = stats();
 el.innerHTML = `<div class="phead" style="margin:0 0 6px"><b>Progresul tău</b><span class="score">${st.pct}%</span></div><div class="meter"><i style="width:${st.pct}%"></i></div>
 <div class="small mut" style="margin-top:8px">${st.ch}/5 capitole învățate · ${st.ex}/${st.exMax} exerciții corecte · ${st.fcM}/${D.CARDS.length} cartonașe stăpânite</div>
 <div class="btns">${(() => { const next = D.CHAPTERS.find(c => !S.done[c.id]); return next ? `<a class="btn" href="${next.href}">${st.ch ? 'Continuă' : 'Începe'}: ${next.title} →</a>` : `<a class="btn" href="test.html">Toate capitolele gata. Dă testul →</a>`; })()}<a class="btn ghost" href="fisa.html">Fișa de 1 minut</a></div>`;
};
W.map = el => () => { for (const a of $$('a[data-chm]', el)) a.classList.toggle('done', !!S.done[a.dataset.chm]); };

/* =========================================================
   EVENIMENTE
   ========================================================= */
function swAnswer(v) {
 const sw = S.swipe; if (!sw || sw.fb || sw.i >= sw.order.length) return;
 const i = sw.order[sw.i], ok = D.SORT[i][1] === v;
 sw.ans[i] = v; S.sort[i] = v; sw.fb = ok ? 'ok' : 'bad'; sw.streak = ok ? sw.streak + 1 : 0;
 update('exercises');
 setTimeout(() => {
  if (S.swipe !== sw) return;
  sw.fb = null; sw.i++;
  if (sw.i >= sw.order.length) { const sc = sw.order.filter(k => sw.ans[k] === D.SORT[k][1]).length; S.best = S.best || {}; if (S.best.sort == null || sc > S.best.sort) S.best.sort = sc; }
  update('exercises');
 }, ok ? 650 : 1500);
}
function fcMove(i, ok) {
 S.fc.tick = (S.fc.tick || 0) + 1;
 S.fc.box[i] = ok ? Math.min(3, (S.fc.box[i] || 1) + 1) : 1;
 S.fc.last[i] = S.fc.tick;
 update('cards');
}

document.addEventListener('click', e => {
 const b = e.target.closest('[data-act]'); if (!b) return;
 const a = b.dataset.act, v = b.dataset.v, k = b.dataset.k;
 switch (a) {
  case 'theme': S.theme = THEMES[(THEMES.indexOf(S.theme) + 1) % 3]; applyTheme(); save(); break;
  case 'mcq': if (S.mcq[k] == null) { S.mcq[k] = +v; update('quiz', 'exercises'); } break;
  case 'qreset': v.split(',').forEach(id => delete S.mcq[id]); update('quiz', 'exercises'); break;
  case 'done': S.done[v] = !S.done[v]; update('done'); break;
  case 'level': S.level = v; if (W.platon.stepOf[v] != null) S.story = W.platon.stepOf[v]; update('platon'); break;
  case 'story': S.story = +v; S.level = D.STORY[+v].lvl; update('platon'); break;
  case 'doubt': if (!S.doubt.includes(+v)) S.doubt.push(+v); update('doubt'); break;
  case 'doubtReset': S.doubt = []; update('doubt'); break;
  case 'rule': S.rule = +v; update('rules'); break;
  case 'sense': { const used = S.slate.filter(x => x[0] === v).length; if (used < D.SENSES[v].i.length) S.slate.push([v, used]); update('slate'); break; }
  case 'reason': S.reasoned = true; update('slate'); break;
  case 'slateReset': S.slate = []; S.reasoned = false; update('slate'); break;
  case 'debate': S.debate = +v; update('debate'); break;
  case 'tab': S.tab = v; update('exercises'); break;
  case 'filter': S.filter = v; update('exercises'); break;
  case 'swStart': S.swipe = {order: rperm(D.SORT.length), i: 0, ans: {}, streak: 0, fb: null}; update('exercises'); break;
  case 'sw': swAnswer(v); break;
  case 'line': S.line[k] = v; update('exercises'); break;
  case 'lineReset': S.line = {}; update('exercises'); break;
  case 'ord': if (!S.order.includes(+v) && S.order.length < 4) S.order.push(+v); update('exercises'); break;
  case 'ordReset': S.order = []; for (let i = 0; i < 4; i++) delete S.mcq['r' + i]; update('exercises'); break;
  case 'cz': S.cz[k] = $('#cz-' + k).value; checkCz(+k); break;
  case 'czShow': S.czRes[k] = 'shown'; czFb(+k); head(); save(); break;
  case 'czReset': S.cz = {}; S.czRes = {}; update('exercises'); break;
  case 'who': S.who[k] = v; update('exercises'); break;
  case 'whoReset': S.who = {}; update('exercises'); break;
  case 'flip': b.classList.toggle('fl'); break;
  case 'fcYes': fcMove(+v, true); break;
  case 'fcNo': fcMove(+v, false); break;
  case 'fcf': S.fcf = v; update('cards'); break;
  case 'fcReset': S.fc = {box:{}, last:{}, tick:0}; update('cards'); break;
  case 'tN': S.tN = +v; update('test'); break;
  case 'tT': S.tT = v; update('test'); break;
  case 'tStart': { const n = S.tN || 10, ids = rperm(D.MCQ.length).slice(0, n).map(i => D.MCQ[i].id), p = {}; ids.forEach(id => p[id] = rperm(D.MCQ.find(q => q.id === id).o.length)); S.test = {qs: ids, perm: p, i: 0, ans: {}, done: false, deadline: S.tT === '1' ? Date.now() + n * 30000 : 0}; update('test'); $('[data-w=test]').scrollIntoView({block: 'start'}); break; }
  case 'tPick': S.test.ans[S.test.qs[S.test.i]] = +v; update('test'); break;
  case 'tNext': if (S.test.i < S.test.qs.length - 1) S.test.i++; else S.test.done = true; update('test'); break;
  case 'tQuit': case 'tNew': S.test = null; update('test'); break;
 }
});
document.addEventListener('input', e => {
 const t = e.target;
 if (t.id && t.id.startsWith('cz-')) { const k = t.dataset.k; S.cz[k] = t.value; if (S.czRes[k] === true || S.czRes[k] === false) { delete S.czRes[k]; czFb(+k); } save(); }
});
document.addEventListener('change', e => { const t = e.target; if (t.dataset && t.dataset.es) { S.essay[t.dataset.es] = t.checked; save(); } });
document.addEventListener('keydown', e => {
 const t = e.target, typing = /INPUT|TEXTAREA|SELECT/.test(t.tagName);
 if (e.key === 'Enter' && t.id && t.id.startsWith('cz-')) { e.preventDefault(); S.cz[t.dataset.k] = t.value; checkCz(+t.dataset.k); return; }
 if (typing || e.metaKey || e.ctrlKey || e.altKey) return;
 const sortPanel = $('#p-sortare');
 if (sortPanel && !sortPanel.hidden && S.swipe && (e.key === 'ArrowLeft' || e.key === 'ArrowRight')) { e.preventDefault(); swAnswer(e.key === 'ArrowLeft' ? 'R' : 'E'); return; }
 const card = $('#card');
 if (card) {
  if (e.key === ' ' && t !== card) { e.preventDefault(); card.classList.toggle('fl'); }
  else if (e.key === '1') $('[data-act=fcNo]')?.click();
  else if (e.key === '2') $('[data-act=fcYes]')?.click();
 }
});

/* ---------- pornire ---------- */
applyTheme();
for (const el of $$('[data-w]')) {
 const make = W[el.dataset.w]; if (!make) continue;
 const render = make(el);
 if (typeof render === 'function') { live.push({name: el.dataset.w, render}); render(); }
}
$$('[data-print]').forEach(b => b.addEventListener('click', () => window.print()));
const nav = $('.nav-row'), cur = nav && $('a[aria-current]', nav);
if (cur && nav.scrollWidth > nav.clientWidth) nav.scrollLeft = cur.offsetLeft - (nav.clientWidth - cur.offsetWidth) / 2;
head();
})();
