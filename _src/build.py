#!/usr/bin/env python3
"""Construiește paginile site-ului din fragmentele din _src/pages.

Fiecare fragment începe cu un bloc <!--meta {...} --> (JSON), apoi conținutul paginii.
Rulează:  python3 _src/build.py   (din rădăcina site-ului)
"""
import json, re, pathlib, html

ROOT = pathlib.Path(__file__).resolve().parent.parent
SRC = ROOT / '_src' / 'pages'

CHAPTERS = ['surse', 'platon', 'descartes', 'locke', 'comparatie']
NAV = [
    ('index', 'Acasă', None),
    ('surse', 'Surse', 1), ('platon', 'Platon', 2), ('descartes', 'Descartes', 3), ('locke', 'Locke', 4), ('comparatie', 'Comparație', 5),
    ('|', '', None),
    ('exercitii', 'Exerciții', None), ('cartonase', 'Cartonașe', None), ('test', 'Test', None), ('fisa', 'Fișa de 1 minut', None),
]
SITE = 'Cunoașterea'

LOGO = '''<svg viewBox="0 0 40 40" aria-hidden="true"><rect x="7" y="4" width="27" height="32" rx="4" fill="#fff" stroke="#1d3fb8" stroke-width="2.5"/><path d="M13 4v32" stroke="#d4253b" stroke-width="2"/><path d="M17 13h12M17 19h12M17 25h8" stroke="#1d3fb8" stroke-width="2.2" stroke-linecap="round"/><g fill="#1d3fb8"><circle cx="7" cy="10" r="2.2"/><circle cx="7" cy="18" r="2.2"/><circle cx="7" cy="26" r="2.2"/><circle cx="7" cy="34" r="2.2"/></g></svg>'''

FAVICON = "data:image/svg+xml," + re.sub(r'\s+', ' ', LOGO.replace('aria-hidden="true"', 'xmlns="http://www.w3.org/2000/svg"')).replace('#', '%23').replace('"', "'")


def nav_html(cur):
    out = []
    for slug, name, n in NAV:
        if slug == '|':
            out.append('<span class="sep" aria-hidden="true"></span>')
            continue
        href = 'index.html' if slug == 'index' else f'{slug}.html'
        cur_attr = ' aria-current="page"' if slug == cur else ''
        ch = f' data-ch="{slug}"' if n else ''
        num = f'<span class="n">{n}</span>' if n else ''
        out.append(f'<a href="{href}"{cur_attr}{ch}>{num}{name}</a>')
    return ''.join(out)


def page(meta, body):
    slug = meta['slug']
    title = meta['title'] + (f' · {SITE}' if slug != 'index' else ' · pregătire pentru test la filosofie')
    desc = meta.get('desc', '')
    head = f'''<!DOCTYPE html>
<html lang="ro">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>{html.escape(title)}</title>
<meta name="description" content="{html.escape(desc)}">
<meta property="og:title" content="{html.escape(title)}">
<meta property="og:description" content="{html.escape(desc)}">
<meta name="theme-color" content="#1d3fb8">
<link rel="icon" href="{FAVICON}">
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Caveat:wght@600;700&family=Source+Sans+3:ital,wght@0,400;0,600;0,700;1,400&family=Source+Serif+4:opsz,wght@8..60,700&display=swap" rel="stylesheet">
<link rel="stylesheet" href="assets/style.css">
<script>try{{var t=(JSON.parse(localStorage.getItem('cunoasterea-v2')||'{{}}')||{{}}).theme;if(t&&t!=='auto')document.documentElement.dataset.theme=t}}catch(e){{}}</script>
<script>new MutationObserver(function(){{document.querySelectorAll('.stack td:not([data-l])').forEach(function(c){{var i=0,p=c;while(p=p.previousElementSibling)i+=p.colSpan;var h=c.closest('table').rows[0].cells[i];c.dataset.l=h?h.textContent:''}})}}).observe(document,{{childList:true,subtree:true}})</script>
</head>
<body>
<a class="skip" href="#main">Sari la conținut</a>
<header class="site-head">
 <div class="wrap">
  <div class="head-row">
   <a class="brand" href="index.html">{LOGO}<span><b>{SITE}</b><small>filosofie · pregătire pentru test</small></span></a>
   <a class="pill" id="prog-pill" href="index.html#progres" aria-label="Progresul tău"></a>
   <button class="icon-btn" id="theme-btn" data-act="theme" aria-label="Schimbă tema"></button>
  </div>
  <nav class="nav-row scroll" aria-label="Navigare">{nav_html(slug)}</nav>
 </div>
</header>
<main id="main">
'''
    foot = f'''</main>
<footer class="site-foot"><div class="wrap"><span>Făcut după notițele din caiet: Platon, Descartes, Locke (fără Kant). Ce e marcat „În plus” nu e în notițe.</span><span>Progresul se salvează doar în browserul tău.</span></div></footer>
<script src="assets/data.js"></script>
<script src="assets/app.js"></script>
</body>
</html>
'''
    if meta.get('type') == 'chapter':
        body = chapter(meta, body)
    return head + body + foot


def chapter(meta, body):
    slug = meta['slug']
    i = CHAPTERS.index(slug)
    dots = []
    for j, c in enumerate(CHAPTERS):
        cls = 'cur' if j == i else ''
        if j:
            dots.append('<i></i>')
        dots.append(f'<a class="{cls}" href="{c}.html" data-ch="{c}" aria-label="Capitolul {j+1}">{j+1}</a>')
    goals = ''.join(f'<li>{g}</li>' for g in meta['goals'])
    prev_ = ('index.html', 'Acasă', 'Înapoi la') if i == 0 else (f'{CHAPTERS[i-1]}.html', TITLES[CHAPTERS[i-1]], f'Capitolul {i}')
    next_ = ('exercitii.html', 'Exerciții din toată materia', 'Mai departe') if i == len(CHAPTERS) - 1 else (f'{CHAPTERS[i+1]}.html', TITLES[CHAPTERS[i+1]], f'Capitolul {i+2}')
    return f'''<header class="hero paper"><div class="wrap hero-grid">
 <div>
  <div class="steps-dots" aria-label="Capitole">{''.join(dots)}</div>
  <div class="kicker">{meta['kicker']}</div>
  <h1>{meta['h1']}</h1>
  <p class="lead">{meta['lead']}</p>
  <div class="meta"><span>⏱ cam {meta['min']} minute</span><span>{meta['meta2']}</span></div>
 </div>
 <div class="goals"><h3>După capitolul ăsta vei ști</h3><ul>{goals}</ul></div>
</div></header>
<div class="wrap doc">
 <nav class="toc" data-w="toc" aria-label="Cuprins"></nav>
 <article class="prose{' wide' if meta.get('wide') else ''}">
{body}
  <section class="endcap">
   <div data-w="quiz" data-ids="{meta['quiz']}"></div>
   <div data-w="done" data-ch="{slug}"></div>
   <nav class="pager" aria-label="Capitole"><a href="{prev_[0]}"><small>← {prev_[2]}</small><b>{prev_[1]}</b></a><a class="next" href="{next_[0]}"><small>{next_[2]} →</small><b>{next_[1]}</b></a></nav>
  </section>
 </article>
</div>
'''


TITLES = {}


def main():
    frags = {}
    for f in sorted(SRC.glob('*.html')):
        txt = f.read_text(encoding='utf-8')
        m = re.match(r'\s*<!--meta\s*(\{.*?\})\s*-->\s*', txt, re.S)
        meta = json.loads(m.group(1))
        frags[meta['slug']] = (meta, txt[m.end():])
        if meta.get('type') == 'chapter':
            TITLES[meta['slug']] = meta['title']
    for slug, (meta, body) in frags.items():
        (ROOT / f'{slug}.html').write_text(page(meta, body), encoding='utf-8')
        print('scris', f'{slug}.html')


if __name__ == '__main__':
    main()
