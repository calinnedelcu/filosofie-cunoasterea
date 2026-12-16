/* Conținutul site-ului: întrebări, cartonașe, exerciții. Totul după notițele din caiet (fără Kant). */
window.DATA = {

CHAPTERS: [
 {id:'surse', n:1, title:'Sursele cunoașterii', href:'surse.html', desc:'Rațiune vs simțuri: raționalism și empirism', min:8},
 {id:'platon', n:2, title:'Platon: linia adevărului', href:'platon.html', desc:'Cele 4 trepte ale cunoașterii și mitul peșterii', min:12},
 {id:'descartes', n:3, title:'Descartes: metoda îndoielii', href:'descartes.html', desc:'Cogito, ideile înnăscute, cele 4 reguli', min:15},
 {id:'locke', n:4, title:'Locke: tabula rasa', href:'locke.html', desc:'Empirismul și respingerea ideilor înnăscute', min:10},
 {id:'comparatie', n:5, title:'Asemănări și deosebiri', href:'comparatie.html', desc:'Raționalism vs empirism, gata de eseu', min:10}
],

TOPICS: [['toate','Toate'],['surse','Surse'],['platon','Platon'],['descartes','Descartes'],['locke','Locke'],['comparatie','Comparație']],

PEOPLE: [['Hobbes',1588,1679,'E'],['Descartes',1596,1650,'R'],['Spinoza',1632,1677,'R'],['Locke',1632,1704,'E'],['Leibniz',1646,1716,'R'],['Hume',1711,1776,'E']],

LEVELS: [
 {id:'noesis', n:4, name:'Cunoașterea filozofică', gr:'noesis', zone:'inteligibilă', obj:'Ideile în sine: Binele, Frumosul, Dreptatea', cave:'Soarele. Prizonierul poate privi în sfârșit soarele, adică Ideea Binelui, care face totul vizibil.', how:'Doar prin rațiune (dialectică), fără imagini, urcând până la principiul suprem: Binele.', ex:'Înțelegi ce este dreptatea în sine, nu doar exemple de fapte drepte.'},
 {id:'dianoia', n:3, name:'Cunoașterea științifică', gr:'dianoia', zone:'inteligibilă', obj:'Obiectele matematice: numere, figuri', cave:'Ieșit din peșteră, prizonierul privește întâi reflexiile din apă, pentru că lumina îl orbește. Trecerea se face treptat, cu prudență.', how:'Prin raționament, dar pornind de la ipoteze și folosind imagini (figura desenată pe tablă).', ex:'Demonstrezi o teoremă despre triunghi desenând un triunghi pe tablă.'},
 {id:'pistis', n:2, name:'Credința', gr:'pistis', zone:'sensibilă', obj:'Lucrurile sensibile: obiecte, plante, animale', cave:'Prizonierul eliberat se întoarce și vede focul și obiectele purtate prin fața lui.', how:'Prin simțuri, direct. E mai sigură decât umbrele, dar tot nu e știință: lucrurile se schimbă.', ex:'Crezi că masa e reală pentru că o vezi și o atingi.'},
 {id:'doxa', n:1, name:'Părerea', gr:'doxa', zone:'sensibilă', obj:'Umbrele și imaginile lucrurilor', cave:'Prizonierii legați văd doar umbrele de pe perete și le cred realitatea.', how:'Prin simțuri, dar nici măcar lucrurile nu le vezi, ci doar copii ale lor. Cea mai nesigură cunoaștere.', ex:'Crezi un zvon sau o poză editată fără să verifici.'}
],

STORY: [
 {pos:[240,300], lvl:'doxa', tag:'Părerea (doxa)', t:'Prizonierii stau legați de mici cu fața spre perete. Văd doar umbrele obiectelor și cred că umbrele sunt realitatea.'},
 {pos:[300,300], lvl:'pistis', tag:'Credința (pistis)', t:'Unul e eliberat și se întoarce. Lumina focului îl doare la ochi, dar vede obiectele adevărate care făceau umbrele.'},
 {pos:[520,292], lvl:null, tag:'Granița: sensibil → inteligibil', t:'E tras pe drumul abrupt spre ieșire. Aici se trece din lumea sensibilă (peștera) în lumea inteligibilă (afară).'},
 {pos:[640,300], lvl:'dianoia', tag:'Cunoașterea științifică', t:'Afară, lumina îl orbește. Nu poate privi lucrurile direct, așa că se uită întâi la reflexiile lor în apă: trecere treptată, cu prudență.'},
 {pos:[764,292], lvl:'noesis', tag:'Cunoașterea filozofică', t:'În final poate privi soarele, care face totul vizibil: Ideea Binelui. A ajuns la cea mai înaltă cunoaștere.'},
 {pos:[240,300], lvl:null, tag:'În plus (nu e în notițe)', t:'Se întoarce în peșteră ca să-i elibereze pe ceilalți, dar ei nu-l cred și râd de el. Așa se simte filosoful printre oameni.'}
],

DOUBT: [
 {t:'Adevărurile științifice', w:'Și oamenii de știință au greșit: ce azi pare sigur, mâine poate fi infirmat.'},
 {t:'Datele simțurilor și experiența personală', w:'Simțurile ne mai înșală: un băț pare rupt în apă, iluziile optice ne păcălesc.'},
 {t:'Adevărurile simțului comun', w:'„Toată lumea știe că…” nu e o dovadă: mulți oameni pot greși la fel.'},
 {t:'Sentimentele', w:'Ce simt nu garantează că e adevărat: emoțiile se schimbă și deformează judecata.'},
 {t:'Produsele imaginației', w:'Imaginația combină liber imagini; în vis totul pare real, dar nu e.'}
],

RULES: [
 {n:'Evidența', d:'Înțelegerea datelor problemei și înlăturarea a tot ce este dubitabil în enunț.'},
 {n:'Analiza', d:'Descompunerea problemei în părți mai simple.'},
 {n:'Sinteza', d:'Recompunerea problemei din părțile analizate, înțelegând relațiile dintre ele, și găsirea unei soluții.'},
 {n:'Enumerarea', d:'Reactualizarea mentală a întregului raționament, cu toate componentele lui, ca să ne asigurăm că n-am uitat niciun element.'}
],

STAGES: [
 `<p><b>Pasul 1 · Evidența</b>: înțeleg datele și scot tot ce e îndoielnic.</p><p>Problema: <i>Cât plătește fiecare elev pentru excursia clasei (25 de elevi, 2 nopți)?</i></p>
  <div class="blocks"><span class="blk">25 de elevi</span><span class="blk">2 nopți la cabană</span><span class="blk">autocar: 1200 lei</span><span class="blk">cazare: 100 lei/noapte/elev</span><span class="blk">masă: 60 lei/elev</span><span class="blk cut">„Cineva a zis că autocarul e gratis”</span></div>
  <p class="small mut">Zvonul e tăiat: nu e sigur, deci nu intră în calcul. Așa lucrează evidența.</p>`,
 `<p><b>Pasul 2 · Analiza</b>: împart problema mare în bucăți simple, pe care le rezolv separat.</p>
  <div class="blocks"><span class="blk">Transport = 1200 lei</span><span class="blk">Cazare = 25 × 2 × 100 = 5000 lei</span><span class="blk">Masă = 25 × 60 = 1500 lei</span></div>`,
 `<p><b>Pasul 3 · Sinteza</b>: pun bucățile la loc, văd cum se leagă și găsesc soluția.</p>
  <div class="blocks"><span class="blk big">1200 + 5000 + 1500 = 7700 lei</span><span class="blk big">7700 : 25 = <b>308 lei</b> de elev</span></div>`,
 `<p><b>Pasul 4 · Enumerarea</b>: reiau tot raționamentul, ca să văd dacă am uitat ceva.</p>
  <div class="blocks"><span class="blk">transport ✓</span><span class="blk">cazare ✓</span><span class="blk">masă ✓</span><span class="blk add">bilete la muzeu: 25 × 20 = 500 lei, uitate!</span></div>
  <p class="sum">8200 : 25 = 328 lei de elev</p><p class="small mut">Fără enumerare, răspunsul ar fi fost greșit. De asta e ultima regulă.</p>`
],

SENSES: {
 vaz:{n:'Văz', i:[['roșu','măr'],['roșu','cireașă'],['rotund','măr'],['rotund','cireașă']]},
 gust:{n:'Gust', i:[['dulce','măr'],['dulce','cireașă']]},
 pipait:{n:'Pipăit', i:[['neted','măr'],['neted','cireașă']]},
 miros:{n:'Miros', i:[['parfumat','măr']]},
 auz:{n:'Auz', i:[['crocant','măr']]}
},

DEBATE: [
 {k:'Sursa cunoașterii', d:'Singura sursă sigură a cunoașterii e rațiunea. Doar ce înțeleg limpede cu mintea e sigur.', l:'Toate ideile noastre vin din experiență. Întâi simțim, abia apoi gândim.', take:'<b>Deosebire:</b> rațiunea vs simțurile (experiența).'},
 {k:'Simțurile', d:'Simțurile mă mai înșală, deci nu mă pot baza pe ele. Le pun la îndoială.', l:'Fără simțuri, mintea ar rămâne goală. Ele sunt punctul de plecare al oricărei cunoașteri.', take:'<b>Deosebire:</b> Descartes se îndoiește de simțuri, Locke pornește de la ele.'},
 {k:'Ideile înnăscute', d:'Am în minte idei pe care nu le-am luat din experiență: identitatea, substanța, divinitatea. Sunt înnăscute.', l:'Nu există idei înnăscute. La naștere mintea e tabula rasa: nimic nu e în intelect fără să fi fost mai întâi în simțuri.', take:'<b>Punctul central de contradicție</b> dintre raționalism și empirism.'},
 {k:'Copiii (în plus)', d:'Ideea de identitate e în mintea oricui, de la naștere.', l:'Atunci de ce un copil mic nu știe că „ce este, este”? Dacă ar fi înnăscută, ar ști-o oricine.', take:'<b>În plus față de notițe:</b> argumentul lui Locke împotriva ideilor înnăscute. Bun de pus la eseu.'},
 {k:'Rolul rațiunii', d:'Rațiunea produce cunoașterea, după 4 reguli: evidența, analiza, sinteza, enumerarea.', l:'Rațiunea contează, dar lucrează cu ce aduc simțurile: organizează și abstractizează datele.', take:'<b>Asemănare:</b> amândoi dau un rol rațiunii. <b>Deosebire:</b> la Descartes e sursa, la Locke doar prelucrează.'},
 {k:'Ce ne unește', d:'Vreau o cunoaștere sigură, întemeiată, nu prejudecăți.', l:'Și eu. Vreau să aflu de unde vin ideile noastre și cât de departe poate merge intelectul.', take:'<b>Asemănări:</b> aceeași întrebare (sursa cunoașterii), aceeași căutare a unei cunoașteri sigure, ambii filosofi moderni (sec. XVII).'}
],

MCQ: [
 {id:'s1',t:'surse',q:'Care sunt cele două surse ale cunoașterii din lecție?',o:['Rațiunea și simțurile','Credința și părerea','Îndoiala și certitudinea','Imaginația și sentimentele'],a:0,e:'Rațiunea duce la raționalism, simțurile la empirism.'},
 {id:'s2',t:'surse',q:'Pentru raționalism, sursa principală a cunoașterii este:',o:['simțurile','rațiunea','experiența','tradiția'],a:1,e:'Raționalism vine de la „rațiune”.'},
 {id:'s3',t:'surse',q:'Care dintre aceștia NU este raționalist?',o:['Descartes','Spinoza','Locke','Leibniz'],a:2,e:'Locke e empirist. Raționaliștii sunt DSL: Descartes, Spinoza, Leibniz.'},
 {id:'s4',t:'surse',q:'Empirismul s-a dezvoltat în:',o:['secolul IV î.Hr.','secolele XVII–XVIII','secolul XIX','secolul XX'],a:1,e:'Raționalism: sec. XVII. Empirism: sec. XVII–XVIII.'},
 {id:'s5',t:'surse',q:'Cuvântul „empiria”, de la care vine „empirism”, înseamnă:',o:['rațiune','idee','experiență','îndoială'],a:2,e:'Empiria = experiență. Empiriștii pun experiența (simțurile) pe primul loc.'},
 {id:'s6',t:'surse',q:'Care dintre aceștia NU este empirist?',o:['Hume','Hobbes','Locke','Spinoza'],a:3,e:'Spinoza e raționalist. Empiriștii sunt LHH: Locke, Hume, Hobbes.'},
 {id:'s7',t:'surse',q:'Raționalismul s-a dezvoltat în:',o:['secolul XVII','secolul XIX','secolul IV î.Hr.','secolul XX'],a:0,e:'Raționalismul e un curent al secolului XVII (Descartes, Spinoza, Leibniz).'},
 {id:'p1',t:'platon',q:'În „Republica”, cartea a VI-a, Platon prezintă cunoașterea ca:',o:['un cerc','o linie (dreapta adevărului) împărțită în segmente','o piramidă','un arbore'],a:1,e:'Dreapta adevărului are 4 segmente, de la părere la cunoașterea filozofică.'},
 {id:'p2',t:'platon',q:'Treapta cea mai de jos a liniei este:',o:['credința (pistis)','cunoașterea științifică','părerea (doxa)','cunoașterea filozofică'],a:2,e:'Părerea (doxa) corespunde umbrelor din peșteră.'},
 {id:'p3',t:'platon',q:'Credința (pistis) corespunde momentului în care prizonierul:',o:['vede umbrele','vede focul și obiectele purtate prin fața lui','privește reflexiile din apă','privește soarele'],a:1,e:'Pistis = lucrurile sensibile, văzute direct: focul și obiectele.'},
 {id:'p4',t:'platon',q:'Cunoașterea inteligibilă cuprinde:',o:['părerea și credința','credința și cunoașterea științifică','cunoașterea științifică și cea filozofică','doar părerea'],a:2,e:'Sus pe linie: științifică + filozofică. Jos (sensibilă): părere + credință.'},
 {id:'p5',t:'platon',q:'Treapta cea mai înaltă a liniei lui Platon este:',o:['cunoașterea filozofică','cunoașterea științifică','credința','părerea'],a:0,e:'Cunoașterea filozofică privește Ideile, până la Ideea Binelui (soarele).'},
 {id:'p6',t:'platon',q:'„Privirea în apă” din schema din caiet reprezintă:',o:['întoarcerea în peșteră','trecerea treptată, cu prudență, de la sensibil la inteligibil','cunoașterea prin umbre','momentul în care privește soarele'],a:1,e:'Ieșit afară, prizonierul e orbit de lumină și se uită întâi la reflexii: trecere treptată.'},
 {id:'p7',t:'platon',q:'Cu ce idee e de acord Platon?',o:['Simțurile dau cea mai sigură cunoaștere','Cunoașterea sensibilă e inferioară celei inteligibile','Mintea e tabula rasa','Nu există adevăr'],a:1,e:'Peștera (sensibilul) e cunoașterea inferioară; afară (inteligibilul) e cea adevărată.'},
 {id:'p8',t:'platon',q:'Ce ilustrează mitul peșterii?',o:['Trecerea de la cunoașterea sensibilă la cea inteligibilă','Metoda îndoielii','Faptul că ideile vin din simțuri','Cele 4 reguli ale metodei'],a:0,e:'Peștera = lumea sensibilă, afară = lumea inteligibilă; drumul prizonierului = urcarea pe linia cunoașterii.'},
 {id:'d1',t:'descartes',q:'Descartes vrea o metodă de cunoaștere:',o:['universală, rațională și radicală','empirică și experimentală','bazată pe tradiție','bazată pe sentimente'],a:0,e:'Universală (orice domeniu), rațională (prin rațiune), radicală (până la rădăcină).'},
 {id:'d2',t:'descartes',q:'Metoda lui Descartes se numește:',o:['tabula rasa','dialectica','îndoiala','inducția'],a:2,e:'Îndoiala metodică: o devalidare intenționată a tot ce credea adevărat.'},
 {id:'d3',t:'descartes',q:'De ce NU se poate îndoi Descartes?',o:['De datele simțurilor','De adevărurile științifice','De faptul că gândește','De sentimente'],a:2,e:'Când mă îndoiesc, gândesc. Îndoiala se oprește în fața evidenței existenței gândirii.'},
 {id:'d4',t:'descartes',q:'Care e ordinea corectă a raționamentului lui Descartes?',o:['Exist → cuget → mă îndoiesc → Dumnezeu există','Mă îndoiesc → cuget → exist → Dumnezeu există','Dumnezeu există → exist → cuget → mă îndoiesc','Cuget → mă îndoiesc → exist → Dumnezeu există'],a:1,e:'„Mă îndoiesc, deci cuget; cuget, deci exist; exist, deci Dumnezeu există.”'},
 {id:'d5',t:'descartes',q:'Gândirea primordială, care rămâne după îndoială, este:',o:['senzorială și practică','autoreflexivă și întemeietoare','imaginativă și liberă','nesigură și schimbătoare'],a:1,e:'Autoreflexivă (se gândește pe sine) și întemeietoare (pe ea se construiește restul).'},
 {id:'d6',t:'descartes',q:'Exemple de idei înnăscute la Descartes:',o:['culoarea, gustul, mirosul','identitatea, substanța, divinitatea','umbrele și reflexiile','roșu, dulce, neted'],a:1,e:'I-S-D: „Ideile Sunt Date”. Culorile și gusturile vin din simțuri, nu sunt înnăscute.'},
 {id:'d7',t:'descartes',q:'Prima regulă a metodei este:',o:['Analiza','Sinteza','Enumerarea','Evidența'],a:3,e:'E-A-S-E: Evidența, Analiza, Sinteza, Enumerarea.'},
 {id:'d8',t:'descartes',q:'„Descompunerea problemei în părți mai simple” este:',o:['evidența','analiza','sinteza','enumerarea'],a:1,e:'Analiza = descompunere. Sinteza = recompunere.'},
 {id:'d9',t:'descartes',q:'„Recompunerea problemei din părțile analizate și găsirea soluției” este:',o:['sinteza','analiza','evidența','îndoiala'],a:0,e:'Sinteza vine după analiză: pune bucățile la loc și găsește soluția.'},
 {id:'d10',t:'descartes',q:'Enumerarea înseamnă:',o:['numărarea elevilor','reactualizarea mentală a întregului raționament, ca să nu uităm niciun element','descompunerea problemei','eliminarea a ce e îndoielnic'],a:1,e:'Ultima regulă: verifici tot raționamentul ca să nu fi uitat nimic.'},
 {id:'d11',t:'descartes',q:'Ce înseamnă că metoda lui Descartes e „radicală”?',o:['Merge până la rădăcină și nu lasă nimic neverificat','Se aplică doar în matematică','Se bazează pe simțuri','Acceptă tradiția fără discuție'],a:0,e:'Radical vine de la „radix” = rădăcină: îndoiala merge până la temelia cunoașterii.'},
 {id:'d12',t:'descartes',q:'Gândirea primordială e „întemeietoare” pentru că:',o:['pe ea se construiește restul cunoașterii','vine din simțuri','e o simplă părere','poate fi pusă la îndoială'],a:0,e:'Cogito e temelia (fundamentul) pe care Descartes reconstruiește cunoașterea.'},
 {id:'l1',t:'locke',q:'Lucrarea lui Locke este:',o:['„Discurs asupra metodei”','„Republica”','„Eseu asupra intelectului omenesc”','„Critica rațiunii pure”'],a:2,e:'„Discurs asupra metodei” e a lui Descartes, „Republica” a lui Platon.'},
 {id:'l2',t:'locke',q:'Pentru Locke, la naștere mintea este:',o:['plină de idei înnăscute','tabula rasa','o peșteră','perfectă'],a:1,e:'Tabula rasa = tăbliță ștearsă: nicio idee de la naștere.'},
 {id:'l3',t:'locke',q:'„Nimic nu este în intelect fără să fi fost mai întâi…”',o:['…în rațiune','…în simțuri','…în Dumnezeu','…în îndoială'],a:1,e:'Formula clasică a empirismului: totul trece întâi prin simțuri.'},
 {id:'l4',t:'locke',q:'Ce înseamnă prioritatea cronologică și logică a adevărului senzorial?',o:['Rațiunea vine prima în timp','Simțurile vin primele în timp și sunt temelia cunoașterii raționale','Simțurile și rațiunea apar deodată','Simțurile ne înșală mereu'],a:1,e:'Cronologic = primele în timp; logic = rațiunea se sprijină pe ele.'},
 {id:'l5',t:'locke',q:'Ce rol are rațiunea la empiriști?',o:['Produce idei înnăscute','Organizează și abstractizează datele simțurilor','Nu are niciun rol','Pune totul la îndoială'],a:1,e:'Rațiunea lucrează cu materialul adus de simțuri.'},
 {id:'l6',t:'locke',q:'Rațiunea organizează datele simțurilor „în vederea…”',o:['…unor experiențe viitoare','…ideilor înnăscute','…îndoielii metodice','…umbrelor din peșteră'],a:0,e:'Ce am învățat din experiență ne folosește la experiențele următoare.'},
 {id:'c1',t:'comparatie',q:'Principalul punct de contradicție dintre raționalism și empirism este:',o:['existența lui Dumnezeu','existența ideilor înnăscute','existența peșterii','numărul regulilor metodei'],a:1,e:'Raționaliștii: există idei înnăscute. Empiriștii: nu există, mintea e tabula rasa.'},
 {id:'c2',t:'comparatie',q:'Ce au în comun raționalismul și empirismul?',o:['Amândouă acceptă ideile înnăscute','Amândouă încearcă să explice care este sursa cunoașterii','Amândouă resping rațiunea','Amândouă spun că simțurile sunt sursa principală'],a:1,e:'Răspund aceleiași întrebări, dar dau răspunsuri diferite.'},
 {id:'c3',t:'comparatie',q:'Platon se apropie mai mult de:',o:['raționaliști, pentru că pune rațiunea mai presus de simțuri','empiriști, pentru că pune simțurile pe primul loc','Locke, pentru că mintea e tabula rasa','niciun curent'],a:0,e:'Pentru Platon, cunoașterea sensibilă e inferioară celei inteligibile, ca la raționaliști.'},
 {id:'c4',t:'comparatie',q:'Care deosebire este corectă?',o:['Descartes acceptă ideile înnăscute, Locke le respinge','Amândoi acceptă ideile înnăscute','Locke pune totul la îndoială, Descartes nu','Descartes spune că mintea e tabula rasa'],a:0,e:'Asta e deosebirea-cheie: idei înnăscute (Descartes) vs tabula rasa (Locke).'}
],

SORT: [
 ['Există idei înnăscute.','R'],['La naștere, mintea este o tăbliță ștearsă (tabula rasa).','E'],['Nimic nu este în intelect fără să fi fost mai întâi în simțuri.','E'],['Mă îndoiesc, deci cuget; cuget, deci exist.','R'],
 ['Simțurile ne pot înșela, deci trebuie puse la îndoială.','R'],['Cunoașterea începe pe cale senzorială.','E'],['Rațiunea organizează și abstractizează datele simțurilor.','E'],['Sursa principală a cunoașterii este rațiunea.','R'],
 ['Ideea de substanță și ideea de divinitate sunt înnăscute.','R'],['Adevărul senzorial are prioritate cronologică și logică.','E'],['Reprezentanți: Spinoza și Leibniz.','R'],['Reprezentanți: Hume și Hobbes.','E'],
 ['Metoda are 4 reguli: evidență, analiză, sinteză, enumerare.','R'],['Numele curentului vine de la „empiria” = experiență.','E']
],

LINE: [
 ['Umbrele de pe peretele peșterii','doxa'],['Un zvon pe care îl crezi fără să-l verifici','doxa'],['Obiectele purtate prin fața focului','pistis'],['Masa pe care o vezi și o atingi','pistis'],
 ['Triunghiul desenat pe tablă într-o demonstrație','dianoia'],['Raționamente care pornesc de la ipoteze, ca în matematică','dianoia'],['Binele în sine, luminat de „soare”','noesis'],['Înțelegerea a ceea ce este dreptatea în sine','noesis']
],
LVSHORT: {doxa:'Părere', pistis:'Credință', dianoia:'Științifică', noesis:'Filozofică'},

CLOZE: [
 ['Pentru raționaliști, sursa cunoașterii este ___.',['ratiunea','ratiune'],'rațiunea'],
 ['„Empiria” înseamnă ___.',['experienta','experienta senzoriala'],'experiență'],
 ['Descartes a scris „___ asupra metodei”.',['discurs','discursul'],'Discurs'],
 ['„Mă îndoiesc, deci ___; ___, deci exist.”',['cuget'],'cuget'],
 ['Pentru Locke, la naștere mintea este „tabula ___”.',['rasa'],'rasa'],
 ['Linia adevărului apare în „Republica”, cartea a ___-a.',['vi','6','sasea'],'VI'],
 ['Treapta umbrelor este părerea, în greacă ___.',['doxa'],'doxa'],
 ['Treapta credinței se numește în greacă ___.',['pistis'],'pistis'],
 ['Gândirea primordială este autoreflexivă și ___.',['intemeietoare'],'întemeietoare'],
 ['Locke a scris „Eseu asupra ___ omenesc”.',['intelectului'],'intelectului'],
 ['Prima regulă a metodei lui Descartes este ___.',['evidenta'],'evidența'],
 ['Raționaliștii și empiriștii se contrazic în privința ideilor ___.',['innascute'],'înnăscute']
],

WHO: [
 ['„Mă îndoiesc, deci cuget; cuget, deci exist.”','D'],['„La naștere, mintea este tabula rasa.”','L'],['„Oamenii obișnuiți sunt ca prizonierii care văd doar umbre pe peretele peșterii.”','P'],['„Nimic nu este în intelect fără să fi fost mai întâi în simțuri.”','L'],
 ['„Identitatea, substanța și divinitatea sunt idei înnăscute.”','D'],['„Cea mai înaltă cunoaștere este cea a Ideilor, la care ajungi doar prin rațiune.”','P'],['„Nu există idei înnăscute.”','L'],['„Să nu accept nimic drept adevărat până nu îl cunosc cu evidență.”','D']
],
WHON: {P:'Platon', D:'Descartes', L:'Locke'},

CARDS: [
 ['surse','Care sunt cele două surse ale cunoașterii?','Rațiunea (raționalism) și simțurile (empirism).'],
 ['surse','Raționaliștii (3) și secolul','Descartes, Spinoza, Leibniz: sec. XVII. „DSL”'],
 ['surse','Empiriștii (3) și secolele','Locke, Hume, Hobbes: sec. XVII–XVIII. „LHH”'],
 ['surse','Ce înseamnă „empiria”?','Experiență.'],
 ['platon','Unde vorbește Platon despre linia adevărului?','„Republica”, cartea a VI-a.'],
 ['platon','Cele 4 trepte ale liniei, de jos în sus','Părerea (doxa), credința (pistis), cunoașterea științifică, cunoașterea filozofică. „Pe Cărarea Spre Filozofie”'],
 ['platon','Ce corespunde umbrelor din peșteră?','Părerea (doxa).'],
 ['platon','Ce corespunde focului și obiectelor?','Credința (pistis).'],
 ['platon','Ce cuprinde cunoașterea sensibilă?','Părerea + credința: lumea din peșteră.'],
 ['platon','Ce cuprinde cunoașterea inteligibilă?','Cunoașterea științifică + cea filozofică: lumea de afară.'],
 ['platon','Ce reprezintă „privirea în apă”?','Trecerea treptată, cu prudență, de la sensibil la inteligibil.'],
 ['platon','Ce reprezintă soarele în mitul peșterii?','Ideea Binelui: treapta cunoașterii filozofice.'],
 ['descartes','Opera lui Descartes','„Discurs asupra metodei”.'],
 ['descartes','Ce fel de metodă vrea Descartes?','Universală, rațională și radicală, ca omul să ajungă la certitudine.'],
 ['descartes','Cum se numește metoda lui Descartes și ce presupune?','Îndoiala: devalidarea intenționată a tot ce omul considera adevărat.'],
 ['descartes','Ce pune Descartes la îndoială (5)?','Adevărurile științifice, datele simțurilor și experiența personală, simțul comun, sentimentele, produsele imaginației.'],
 ['descartes','Lanțul lui Descartes','Mă îndoiesc, deci cuget; cuget, deci exist; exist, deci Dumnezeu există.'],
 ['descartes','Cum este gândirea primordială?','Autoreflexivă și întemeietoare; caracterizată de ideile înnăscute.'],
 ['descartes','Exemple de idei înnăscute','Identitatea, substanța, divinitatea. „I-S-D”'],
 ['descartes','Cele 4 reguli ale metodei, în ordine','Evidența, analiza, sinteza, enumerarea. „E-A-S-E”'],
 ['descartes','Evidența','Înțelegerea datelor problemei și înlăturarea a tot ce e dubitabil.'],
 ['descartes','Analiza','Descompunerea problemei în părți mai simple.'],
 ['descartes','Sinteza','Recompunerea problemei din părțile analizate și găsirea soluției.'],
 ['descartes','Enumerarea','Reactualizarea mentală a întregului raționament, ca să nu uităm niciun element.'],
 ['locke','Opera lui Locke','„Eseu asupra intelectului omenesc”.'],
 ['locke','Teza lui Locke','Nu există idei înnăscute; la naștere mintea este tabula rasa.'],
 ['locke','„Nimic nu este în intelect…”','„…fără să fi fost mai întâi în simțuri.”'],
 ['locke','Ce susține empirismul despre adevărul senzorial?','Antecedența (prioritatea) lui cronologică și logică față de adevărul rațional.'],
 ['locke','Rolul rațiunii la empiriști','Organizează și abstractizează datele simțurilor, în vederea unor experiențe viitoare.'],
 ['comparatie','Punctul de contradicție raționalism–empirism','Existența ideilor înnăscute.'],
 ['comparatie','Două asemănări raționalism–empirism','Răspund aceleiași întrebări (sursa cunoașterii); caută o cunoaștere sigură și dau un rol rațiunii.']
],

ESSAYS: [
 {t:'Prezentați două asemănări și două deosebiri între raționalism și empirism.',
  plan:['Introducere: ce sunt cele două curente și ce întrebare au în comun','Asemănarea 1 + asemănarea 2','Deosebirea 1: sursa cunoașterii','Deosebirea 2: ideile înnăscute (punctul central)','O frază de concluzie'],
  m:'<p>Raționalismul și empirismul sunt două curente ale filosofiei moderne (sec. XVII–XVIII) care răspund <b>aceleiași întrebări</b>: care este sursa cunoașterii? Ambele urmăresc o <b>cunoaștere sigură</b> și acordă un <b>rol rațiunii</b>: la Descartes rațiunea este chiar sursa cunoașterii, iar la Locke ea organizează și abstractizează datele simțurilor.</p><p>Deosebirile sunt însă esențiale. În primul rând, <b>în timp ce</b> raționaliștii (Descartes) consideră că sursa principală a cunoașterii este <b>rațiunea</b>, empiriștii (Locke) susțin că este <b>experiența senzorială</b>, care are prioritate cronologică și logică. În al doilea rând, Descartes admite existența <b>ideilor înnăscute</b> (identitatea, substanța, divinitatea), <b>pe când</b> Locke le respinge: la naștere mintea este „tabula rasa”, iar „nimic nu este în intelect fără să fi fost mai întâi în simțuri”. Acesta este punctul central de contradicție dintre cele două curente.</p>',
  c:['Am spus că răspund aceleiași întrebări (sursa cunoașterii)','Am dat a doua asemănare (cunoaștere sigură / rolul rațiunii)','Deosebirea 1: rațiune vs simțuri','Deosebirea 2: idei înnăscute vs tabula rasa','Am numit filosofii și operele','Am folosit conectori: „în timp ce”, „pe când”, „în primul rând”']},
 {t:'Explicați linia adevărului (dreapta cunoașterii) la Platon.',
  plan:['Opera și cartea: „Republica”, cartea a VI-a','Cele 4 trepte, de jos în sus, cu obiectul fiecăreia','Gruparea: sensibilă / inteligibilă','Legătura cu mitul peșterii','Concluzia: rațiunea e mai presus de simțuri'],
  m:'<p>În „Republica”, cartea a VI-a, Platon reprezintă cunoașterea printr-o <b>linie împărțită în patru segmente</b>, ordonate după gradul de adevăr. Partea de jos este <b>cunoașterea sensibilă</b>: <b>părerea (doxa)</b>, care are ca obiect umbrele și imaginile lucrurilor, și <b>credința (pistis)</b>, care are ca obiect lucrurile sensibile. Partea de sus este <b>cunoașterea inteligibilă</b>: <b>cunoașterea științifică</b>, care raționează pornind de la ipoteze și folosește imagini, ca în matematică, și <b>cunoașterea filozofică</b>, care ajunge prin rațiune la Ideile în sine și la Ideea Binelui.</p><p>Linia se leagă de <b>mitul peșterii</b>: prizonierii care văd umbre sunt la nivelul părerii; cel eliberat, care vede focul și obiectele, ajunge la credință; ieșit afară, privește întâi reflexiile în apă, o trecere treptată, prudentă, spre inteligibil, iar în final soarele, adică Binele. Platon arată astfel că <b>cunoașterea prin rațiune e superioară celei prin simțuri</b>.</p>',
  c:['Am precizat opera și cartea („Republica”, VI)','Am numit cele 4 trepte în ordine','Am împărțit în sensibilă și inteligibilă','Am legat treptele de peșteră (umbre, foc, apă, soare)','Am tras concluzia: rațiunea > simțurile']},
 {t:'Prezentați metoda lui Descartes din „Discurs asupra metodei”.',
  plan:['Ce fel de metodă caută: universală, rațională, radicală','Îndoiala și ce pune la îndoială','Cogito: lanțul „mă îndoiesc, deci cuget…”','Gândirea primordială + ideile înnăscute','Cele 4 reguli, în ordine, explicate'],
  m:'<p>Descartes pune în discuție necesitatea unei <b>metode universale, raționale și radicale</b> de cunoaștere, prin care omul să ajungă la certitudine. Această metodă este <b>îndoiala</b> și presupune o devalidare intenționată a tot ce omul considera adevărat: adevărurile științifice, datele simțurilor și experiența personală, adevărurile simțului comun, sentimentele și produsele imaginației.</p><p>Îndoiala se oprește în fața <b>evidenței existenței gândirii</b>: „Mă îndoiesc, deci cuget; cuget, deci exist; exist, deci Dumnezeu există.” Această gândire primordială este <b>autoreflexivă și întemeietoare</b> și este caracterizată de <b>ideile înnăscute</b> (identitatea, substanța, divinitatea). Pornind de la ea, cunoașterea logică, discursivă urmează <b>patru reguli</b>: <b>evidența</b> (înlăturarea a tot ce e dubitabil), <b>analiza</b> (descompunerea problemei în părți simple), <b>sinteza</b> (recompunerea și găsirea soluției) și <b>enumerarea</b> (verificarea întregului raționament, ca să nu fi omis nimic).</p>',
  c:['Metoda: universală, rațională, radicală','Îndoiala și ce pune la îndoială','Lanțul „mă îndoiesc, deci cuget…”','Gândire autoreflexivă și întemeietoare + idei înnăscute','Cele 4 reguli în ordinea corectă, explicate']},
 {t:'Prezentați concepția lui Locke despre cunoaștere.',
  plan:['Curentul și secolul: empirism, sec. XVII–XVIII','Opera și teza: nu există idei înnăscute','Tabula rasa + „nimic nu este în intelect…”','Prioritatea cronologică și logică a simțurilor; rolul rațiunii','Contradicția cu raționalismul'],
  m:'<p>John Locke este reprezentant al <b>empirismului</b> (sec. XVII–XVIII). În „<b>Eseu asupra intelectului omenesc</b>” el susține că <b>nu există idei înnăscute</b>: la naștere mintea este „<b>tabula rasa</b>”, iar „nimic nu este în intelect fără să fi fost mai întâi în simțuri”.</p><p>Empirismul afirmă <b>antecedența, adică prioritatea cronologică și logică</b>, a adevărului obținut pe cale senzorială față de adevărul rațional: cunoașterea începe prin simțuri, iar <b>rațiunea organizează și abstractizează</b> aceste date în vederea unor experiențe viitoare. Prin respingerea ideilor înnăscute, Locke intră în <b>contradicție directă cu raționalismul</b> lui Descartes.</p>',
  c:['Empirism, sec. XVII–XVIII','Opera: „Eseu asupra intelectului omenesc”','Tabula rasa + citatul despre simțuri','Prioritate cronologică și logică, explicată','Rolul rațiunii: organizează și abstractizează','Contradicția cu raționalismul (ideile înnăscute)']}
]
};
