# Cunoașterea: pregătire pentru test

Site de învățat pentru testul de filosofie despre cunoaștere: sursele cunoașterii, Platon (linia adevărului), Descartes (metoda îndoielii), Locke (tabula rasa), asemănări și deosebiri între raționalism și empirism.

Are explicații, scheme interactive, exerciții cu verificare, cartonașe de memorare, simulare de test și o fișă de recapitulare. Progresul se salvează în browser.

## Structură

- `*.html`: paginile generate (asta servește GitHub Pages)
- `assets/`: stiluri, date (întrebări, cartonașe) și scriptul interactiv
- `_src/pages/`: conținutul fiecărei pagini
- `_src/build.py`: generează paginile cu antet și meniu comun

După ce modifici ceva în `_src/pages/`, rulează:

```bash
python3 _src/build.py
```
