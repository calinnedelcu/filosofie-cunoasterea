# Cunoașterea: pregătire pentru test

Site de învățat pentru testul de filosofie despre cunoaștere: sursele cunoașterii, Platon (linia adevărului), Descartes (metoda îndoielii), Locke (tabula rasa), asemănări și deosebiri între raționalism și empirism.

Are explicații, scheme interactive, 420 de exerciții de 10 tipuri (cu verificare pe loc, unul câte unul), 85 de cartonașe cu repetare, simulare de test cu notă, 11 eseuri cu model și o fișă de recapitulare. Progresul se salvează în browser.

## Structură

- `*.html`: paginile generate (asta servește GitHub Pages)
- `assets/`: stiluri, date pentru scheme (`data.js`), banca de exerciții (`bank.js`) și scriptul interactiv (`app.js`)
- `_src/art.py`: ilustrațiile SVG
- `_src/pages/`: conținutul fiecărei pagini
- `_src/build.py`: generează paginile cu antet și meniu comun

După ce modifici ceva în `_src/pages/`, rulează:

```bash
python3 _src/build.py
```
