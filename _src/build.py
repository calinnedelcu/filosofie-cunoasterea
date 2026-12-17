#!/usr/bin/env python3
"""Construiește paginile site-ului din fragmentele din _src/pages.

Fiecare fragment începe cu un bloc <!--meta {...} --> (JSON), apoi conținutul paginii.
Rulează:  python3 _src/build.py   (din rădăcina site-ului)
"""
import json, re, pathlib, html, sys

ROOT = pathlib.Path(__file__).resolve().parent.parent
SRC = ROOT / '_src' / 'pages'
sys.path.insert(0, str(ROOT / '_src'))
from art import ART, LOGO, ICONS  # noqa: E402

CHAPTERS = ['surse', 'platon', 'descartes', 'locke', 'comparatie']
TOOLS = [('exercitii', 'Exerciții'), ('cartonase', 'Cartonașe'), ('test', 'Test'), ('fisa', 'Fișă')]
SITE = 'Cunoașterea'
FAVICON = "data:image/svg+xml," + re.sub(r'\s+', ' ', LOGO.replace('aria-hidden="true"', 'xmlns="http://www.w3.org/2000/svg"')).replace('#', '%23').replace('"', "'")
META = {}
CUR = ' aria-current="page"'


def chap_links(cur):
    out = []
    for i, c in enumerate(CHAPTERS):
        m = META[c]
        cur_attr = ' aria-current="page"' if c == cur else ''
        out.append(f'<a class="nl" href="{c}.html" data-ch="{c}"{cur_attr}><span class="num">{i + 1}</span><span><b>{m["title"]}</b><small>{m["short"]}</small></span><span class="st"></span></a>')
    return ''.join(out)


def header(slug):
    links = ''.join(f'<a href="{s}.html"{CUR if s == slug else ""}>{n}</a>' for s, n in TOOLS)
    tools = ''.join(f'<a href="{s}.html"{CUR if s == slug else ""}>{n}</a>' for s, n in TOOLS)
    dd_cur = ' cur' if slug in CHAPTERS else ''
    return f'''<header class="top">
 <div class="wrap row">
  <a class="brand" href="index.html" aria-label="{SITE}, prima pagină">{LOGO}<span>{SITE}</span></a>
  <nav class="links" aria-label="Navigare">
   <details class="dd{dd_cur}"><summary>Capitole</summary><div class="dd-menu">{chap_links(slug)}</div></details>
   {links}
  </nav>
  <a class="prog" id="prog" href="index.html#progres" aria-label="Progresul tău"></a>
  <button class="menu-btn" data-act="menu" aria-expanded="false" aria-controls="drawer" aria-label="Meniu">{ICONS['menu']}</button>
 </div>
 <div class="drawer" id="drawer" hidden>
  <h4>Capitole</h4>{chap_links(slug)}
  <h4>Exersează</h4><div class="tools">{tools}</div>
 </div>
</header>'''


def page(meta, body):
    slug = meta['slug']
    title = SITE + ': pregătire pentru test' if slug == 'index' else f'{meta["title"]} · {SITE}'
    desc = meta.get('desc', '')
    if meta.get('type') == 'chapter':
        body = chapter(meta, body)
    body = body.replace('<!--chapters-->', chapter_cards())
    for k, v in ART.items():
        body = body.replace(f'<!--art:{k}-->', v)
    for k, v in ICONS.items():
        body = body.replace(f'<!--icon:{k}-->', v)
    return f'''<!DOCTYPE html>
<html lang="ro">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>{html.escape(title)}</title>
<meta name="description" content="{html.escape(desc)}">
<meta property="og:title" content="{html.escape(title)}">
<meta property="og:description" content="{html.escape(desc)}">
<meta name="theme-color" content="#2340d9">
<link rel="icon" href="{FAVICON}">
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Fraunces:opsz,wght@9..144,600;9..144,700&family=Inter:wght@400;500;600;700;800&display=swap" rel="stylesheet">
<link rel="stylesheet" href="assets/style.css">
<script>new MutationObserver(function(){{document.querySelectorAll('.stack td:not([data-l])').forEach(function(c){{var i=0,p=c;while(p=p.previousElementSibling)i+=p.colSpan;var h=c.closest('table').rows[0].cells[i];c.dataset.l=h?h.textContent:''}})}}).observe(document,{{childList:true,subtree:true}})</script>
</head>
<body data-page="{slug}">
<a class="skip" href="#main">Sari la conținut</a>
{header(slug)}
<main id="main">
{body}
</main>
<footer class="foot"><div class="wrap"><span><b>{SITE}</b> · după notițele din caiet: Platon, Descartes, Locke (fără Kant). Ce e marcat „În plus” nu e în notițe.</span><span>Progresul se salvează doar în browserul tău.</span></div></footer>
<div class="ses" id="ses" hidden role="dialog" aria-modal="true" aria-label="Exersare"></div>
<script src="assets/data.js"></script>
<script src="assets/bank.js"></script>
<script src="assets/app.js"></script>
</body>
</html>
'''


def chapter_cards():
    out = []
    for i, c in enumerate(CHAPTERS):
        m = META[c]
        out.append(f'''<a class="chap" href="{c}.html" data-ch="{c}"><span class="art">{ART[c]}</span><span class="row"><span class="num">{i + 1}</span><b>{m["title"]}</b></span><p>{m["short"]}</p><span class="meta"><span>{m["min"]} min · <span data-count="{c}"></span> exerciții</span><span class="s"></span></span></a>''')
    out.append(f'''<a class="chap final" href="test.html"><span class="art">{ART["test"]}</span><span class="row"><span class="num">✓</span><b>La final: simularea de test</b></span><p>Întrebări din toată materia, cu notă, plus eseuri cu răspuns model.</p><span class="meta"><span>10–30 de întrebări</span><span>cu cronometru, dacă vrei</span></span></a>''')
    return ''.join(out)


def chapter(meta, body):
    slug = meta['slug']
    i = CHAPTERS.index(slug)
    steps = ''.join(f'<a href="{c}.html" data-ch="{c}"{CUR if c == slug else ""}><span class="num">{j + 1}</span>{META[c]["nav"]}</a>' for j, c in enumerate(CHAPTERS))
    goals = ''.join(f'<li>{g}</li>' for g in meta['goals'])
    prev_ = ('index.html', 'Prima pagină', 'Înapoi la') if i == 0 else (f'{CHAPTERS[i-1]}.html', META[CHAPTERS[i-1]]['title'], f'Capitolul {i}')
    next_ = ('exercitii.html', 'Exerciții din toată materia', 'Mai departe') if i == len(CHAPTERS) - 1 else (f'{CHAPTERS[i+1]}.html', META[CHAPTERS[i+1]]['title'], f'Capitolul {i+2}')
    return f'''<header class="hero"><div class="wrap hero-in">
 <div>
  <nav class="crumbs" aria-label="Unde ești"><a href="index.html">Acasă</a><span aria-hidden="true">›</span><span>Capitolul {i + 1} din 5</span></nav>
  <h1>{meta['h1']}</h1>
  <p class="lead">{meta['lead']}</p>
  <div class="facts"><span>{meta['src']}</span><span>{meta['min']} minute de citit</span><span><span data-count="{slug}"></span> exerciții</span></div>
  <div class="btns"><a class="btn light" href="#citeste">Începe lectura</a><button class="btn line" data-act="practice" data-topic="{slug}" data-n="10">Exersează direct</button></div>
 </div>
 <div class="hero-art">{ART[slug]}</div>
</div></header>
<div class="steps-wrap"><nav class="wrap steps" aria-label="Capitole">{steps}</nav></div>
<div class="wrap doc">
 <nav class="toc" data-w="toc" aria-label="Cuprins"></nav>
 <article class="prose{' wide' if meta.get('wide') else ''}" id="citeste">
  <div class="goals"><h3>După capitolul ăsta vei ști</h3><ul>{goals}</ul></div>
{body}
  <section class="endcap">
   <div class="cta" data-w="chpractice" data-topic="{slug}"></div>
   <div data-w="done" data-ch="{slug}"></div>
   <nav class="pager" aria-label="Capitole"><a href="{prev_[0]}"><small>← {prev_[2]}</small><b>{prev_[1]}</b></a><a class="next" href="{next_[0]}"><small>{next_[2]} →</small><b>{next_[1]}</b></a></nav>
  </section>
 </article>
</div>'''


def main():
    frags = {}
    for f in sorted(SRC.glob('*.html')):
        txt = f.read_text(encoding='utf-8')
        m = re.match(r'\s*<!--meta\s*(\{.*?\})\s*-->\s*', txt, re.S)
        meta = json.loads(m.group(1))
        frags[meta['slug']] = (meta, txt[m.end():])
        META[meta['slug']] = meta
    for slug, (meta, body) in frags.items():
        (ROOT / f'{slug}.html').write_text(page(meta, body), encoding='utf-8')
        print('scris', f'{slug}.html')


if __name__ == '__main__':
    main()
