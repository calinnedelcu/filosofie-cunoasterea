"""Ilustrațiile site-ului (SVG inline). Fiecare are id-uri proprii, ca să poată sta mai multe pe aceeași pagină."""

LOGO = '''<svg viewBox="0 0 40 40" aria-hidden="true"><rect width="40" height="40" rx="11" fill="#2340d9"/><circle cx="28" cy="12.5" r="5.5" fill="#ffc83d"/><path d="M8 32h7v-6h7v-6h7v-6" fill="none" stroke="#fff" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round"/></svg>'''


def steps(x0, w, tops, fronts, caps, labels, nums_color='#2340d9'):
    out = []
    for i, top in enumerate(tops):
        x = x0 + i * w
        out.append(f'<rect x="{x}" y="{top}" width="{w}" height="{460 - top}" fill="{fronts[i]}"/>')
        out.append(f'<rect x="{x + w - 7}" y="{top}" width="7" height="{460 - top}" fill="#ffffff" opacity=".08"/>')
        out.append(f'<rect x="{x}" y="{top - 9}" width="{w}" height="11" rx="2" fill="{caps[i]}"/>')
        cx = x + w / 2
        out.append(f'<circle cx="{cx}" cy="{top + 32}" r="15" fill="#fff"/><text x="{cx}" y="{top + 38}" text-anchor="middle" font-size="16" font-weight="700" fill="{nums_color}" font-family="Inter,sans-serif">{i + 1}</text>')
        out.append(f'<text x="{cx}" y="{top + 72}" text-anchor="middle" font-size="14" font-weight="600" fill="#fff" font-family="Inter,sans-serif">{labels[i]}</text>')
    return ''.join(out)


HOME = f'''<svg viewBox="0 0 560 440" role="img" aria-label="Peștera lui Platon: pe peretele din stânga se văd umbre, lângă ele arde un foc; patru trepte urcă spre ieșirea luminată de soare: părere, credință, știință, filozofie. Un om urcă treptele.">
<defs>
<clipPath id="hm-c"><rect width="560" height="440" rx="28"/></clipPath>
<linearGradient id="hm-sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff3c4"/><stop offset="1" stop-color="#ffc83d"/></linearGradient>
<linearGradient id="hm-wall" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#1b2a92"/><stop offset="1" stop-color="#0c1552"/></linearGradient>
<linearGradient id="hm-beam" x1="1" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ffe58f" stop-opacity=".5"/><stop offset="1" stop-color="#ffe58f" stop-opacity="0"/></linearGradient>
<radialGradient id="hm-fire"><stop offset="0" stop-color="#ffb347" stop-opacity=".75"/><stop offset="1" stop-color="#ffb347" stop-opacity="0"/></radialGradient>
</defs>
<g clip-path="url(#hm-c)">
<rect width="560" height="440" fill="url(#hm-wall)"/>
<path d="M560 0V252C520 250 470 238 440 214C404 188 390 140 402 96C414 52 452 18 500 0Z" fill="url(#hm-sky)"/>
<circle cx="502" cy="80" r="60" fill="#fff6d6" opacity=".55"/><circle cx="502" cy="80" r="33" fill="#fffbea"/>
<path d="M412 202C452 184 502 182 560 172V252C520 250 470 238 440 214C428 206 420 205 412 202Z" fill="#efab1c"/>
<path d="M420 206C460 196 500 198 560 192V252C520 250 470 238 440 214Z" fill="#e39a0e"/>
<path d="M408 116L442 214L270 440L60 440Z" fill="url(#hm-beam)"/>
<path d="M0 0H500C470 14 440 40 420 70C380 50 330 66 290 52C240 34 190 60 140 46C90 32 40 52 0 44Z" fill="#26369f"/>
<path d="M26 98C80 84 150 88 192 100L198 272C140 284 80 282 28 274Z" fill="#2a3bab"/>
<g fill="#0c1452"><path d="M68 150h40c-2 12-10 16-10 24 16 8 20 30 12 44H66c-8-14-4-36 12-44 0-8-8-12-10-24z"/><ellipse cx="150" cy="214" rx="26" ry="13"/><circle cx="174" cy="200" r="9"/></g>
<path d="M132 222v22M144 224v22M158 224v22M166 222v22" stroke="#0c1452" stroke-width="5"/>
<path d="M0 362C140 346 300 352 560 332V440H0Z" fill="#0a124a"/>
<circle cx="96" cy="350" r="74" fill="url(#hm-fire)"/>
<path d="M96 316C80 338 78 356 96 368 114 356 112 338 96 316Z" fill="#ff7a1a"/>
<path d="M96 335C88 347 89 358 96 365 103 358 104 347 96 335Z" fill="#ffd23f"/>
<path d="M76 374L116 364M76 364L116 374" stroke="#6b4423" stroke-width="6" stroke-linecap="round"/>
{steps(168, 72, [318, 274, 230, 186], ['#1d30b0', '#2541cc', '#3252e4', '#4766f2'], ['#5b74f4', '#7e93ff', '#aebcff', '#ffe08a'], ['părere', 'credință', 'știință', 'filozofie'])}
<ellipse cx="330" cy="231" rx="24" ry="4" fill="#0a124a" opacity=".55"/>
<g transform="translate(350 230)"><path d="M-6 0L-3-14M6 0L3-14" stroke="#fff4dd" stroke-width="5" stroke-linecap="round"/><ellipse cx="0" cy="-26" rx="10.5" ry="16" fill="#fff4dd"/><path d="M4-34L18-50" stroke="#fff4dd" stroke-width="5" stroke-linecap="round"/><circle cx="0" cy="-50" r="9.5" fill="#fff4dd"/><path d="M6-38a10 16 0 0 1 4 12" stroke="#ffc83d" stroke-width="3" fill="none"/></g>
</g></svg>'''


SURSE = '''<svg viewBox="0 0 480 360" role="img" aria-label="Două surse ale cunoașterii: în stânga un cap cu figuri geometrice în minte (rațiunea), în dreapta un ochi și unde de sunet (simțurile).">
<defs><clipPath id="s-c"><rect width="480" height="360" rx="28"/></clipPath></defs>
<g clip-path="url(#s-c)">
<rect width="240" height="360" fill="#13207a"/><rect x="240" width="240" height="360" fill="#ffd257"/>
<circle cx="140" cy="168" r="96" fill="#1a2b98"/>
<path d="M96 360C88 300 70 250 72 200 74 140 112 104 160 104 202 104 226 136 224 176L240 206 222 214C222 236 216 252 196 254L180 256 178 300 182 360Z" fill="#3150ea"/>
<path d="M160 104C202 104 226 136 224 176L240 206 222 214" fill="none" stroke="#8ea2ff" stroke-width="5" stroke-linejoin="round"/>
<circle cx="146" cy="170" r="34" fill="none" stroke="#ffc83d" stroke-width="5"/>
<path d="M146 136L176 188H116Z" fill="none" stroke="#fff" stroke-width="4" stroke-linejoin="round"/>
<circle cx="146" cy="170" r="5" fill="#fff"/>
<text x="26" y="56" font-family="Fraunces,Georgia,serif" font-size="30" font-weight="700" fill="#fff">rațiunea</text>
<text x="264" y="56" font-family="Fraunces,Georgia,serif" font-size="30" font-weight="700" fill="#13207a">simțurile</text>
<path d="M282 186C312 136 418 136 448 186 418 236 312 236 282 186Z" fill="#fff"/>
<path d="M282 186C312 136 418 136 448 186" fill="none" stroke="#13207a" stroke-width="6" stroke-linecap="round"/>
<path d="M318 152l-8-14M365 140v-16M412 152l8-14" stroke="#13207a" stroke-width="5" stroke-linecap="round"/>
<circle cx="365" cy="190" r="35" fill="#2340d9"/><circle cx="365" cy="190" r="16" fill="#0c1333"/><circle cx="375" cy="178" r="7" fill="#fff"/>
<path d="M300 268a18 18 0 0 1 0 30M312 258a32 32 0 0 1 0 50M324 248a46 46 0 0 1 0 70" fill="none" stroke="#13207a" stroke-width="5" stroke-linecap="round"/>
<path d="M404 262c-26-8-40 14-34 38 6 22 24 30 34 24 10 6 28-2 34-24 6-24-8-46-34-38z" fill="#ff6b5e"/>
<path d="M404 262c0-10 4-16 10-20" stroke="#6b4423" stroke-width="4" stroke-linecap="round" fill="none"/>
<path d="M412 250c10-8 22-6 26 0-8 6-18 6-26 0z" fill="#2f9e5b"/>
<circle cx="240" cy="186" r="28" fill="#fff" stroke="#13207a" stroke-width="4"/>
<text x="240" y="192" text-anchor="middle" font-family="Inter,sans-serif" font-size="16" font-weight="700" fill="#13207a">sau</text>
</g></svg>'''


PLATON = '''<svg viewBox="0 0 480 360" role="img" aria-label="Linia adevărului: o bară verticală împărțită în patru trepte, de jos în sus: doxa (părerea), pistis (credința), dianoia (științifică), noesis (filozofică). Sus strălucește soarele, jos e intrarea în peșteră.">
<defs><clipPath id="p-c"><rect width="480" height="360" rx="28"/></clipPath><clipPath id="p-bar"><rect x="56" y="54" width="50" height="268" rx="25"/></clipPath>
<radialGradient id="p-glow" cx=".85" cy=".15" r=".7"><stop offset="0" stop-color="#ffd257" stop-opacity=".5"/><stop offset="1" stop-color="#ffd257" stop-opacity="0"/></radialGradient></defs>
<g clip-path="url(#p-c)">
<rect width="480" height="360" fill="#13207a"/><rect width="480" height="360" fill="url(#p-glow)"/>
<g stroke="#ffe58f" stroke-width="4" stroke-linecap="round" opacity=".8"><path d="M404 22v-14M404 138v14M342 80h-14M466 80h14M360 36l-10-10M448 124l10 10M448 36l10-10M360 124l-10 10"/></g>
<circle cx="404" cy="80" r="42" fill="#ffe58f" opacity=".35"/><circle cx="404" cy="80" r="30" fill="#ffd257"/>
<path d="M290 360C290 304 330 268 386 268 442 268 480 296 480 306V360Z" fill="#0a124a"/>
<path d="M386 322C378 334 377 343 386 350 395 343 394 334 386 322Z" fill="#ff7a1a"/>
<g clip-path="url(#p-bar)"><rect x="56" y="54" width="50" height="67" fill="#ffc83d"/><rect x="56" y="121" width="50" height="67" fill="#a3b4ff"/><rect x="56" y="188" width="50" height="67" fill="#3d5cf0"/><rect x="56" y="255" width="50" height="67" fill="#0a124a"/></g>
<rect x="56" y="54" width="50" height="268" rx="25" fill="none" stroke="#fff" stroke-width="3" opacity=".6"/>
<path d="M30 188H330" stroke="#fff" stroke-width="2" stroke-dasharray="6 6" opacity=".55"/>
<text x="330" y="180" text-anchor="end" font-family="Inter,sans-serif" font-size="12.5" font-weight="700" fill="#ffd257">↑ inteligibil</text>
<text x="330" y="204" text-anchor="end" font-family="Inter,sans-serif" font-size="12.5" font-weight="700" fill="#a3b4ff">↓ sensibil</text>
<g font-family="Inter,sans-serif"><g font-family="Fraunces,Georgia,serif" font-size="23" font-weight="700" fill="#fff"><text x="124" y="88">noesis</text><text x="124" y="155">dianoia</text><text x="124" y="222">pistis</text><text x="124" y="289">doxa</text></g>
<g font-size="13" fill="#c9d3ff"><text x="124" y="108">4 · cunoașterea filozofică</text><text x="124" y="175">3 · cunoașterea științifică</text><text x="124" y="242">2 · credința</text><text x="124" y="309">1 · părerea</text></g></g>
</g></svg>'''


def card(i, label):
    a = -24 + 12 * i
    lines = label.split('|')
    ty = 118 if len(lines) == 1 else 108
    t = ''.join(f'<tspan x="240" dy="{0 if j == 0 else 18}">{l}</tspan>' for j, l in enumerate(lines))
    return (f'<g transform="rotate({a} 240 560)"><rect x="193" y="52" width="94" height="128" rx="14" fill="#fff"/>'
            f'<text x="240" y="{ty}" text-anchor="middle" font-family="Inter,sans-serif" font-size="14" font-weight="700" fill="#13207a">{t}</text>'
            f'<path d="M205 166L275 66" stroke="#ff6b5e" stroke-width="6" stroke-linecap="round"/></g>')


DESCARTES = f'''<svg viewBox="0 0 480 360" role="img" aria-label="Îndoiala lui Descartes: cinci cartonașe tăiate cu roșu (știința, simțurile, simțul comun, sentimentele, imaginația); în fața lor rămâne strălucind un singur lucru sigur: cuget, deci exist.">
<defs><clipPath id="d-c"><rect width="480" height="360" rx="28"/></clipPath>
<radialGradient id="d-glow"><stop offset="0" stop-color="#ffd257" stop-opacity=".6"/><stop offset="1" stop-color="#ffd257" stop-opacity="0"/></radialGradient></defs>
<g clip-path="url(#d-c)">
<rect width="480" height="360" fill="#13207a"/>
<g opacity=".92">{card(0, 'știința')}{card(1, 'simțurile')}{card(2, 'simțul|comun')}{card(3, 'sentimen-|tele')}{card(4, 'imagi-|nația')}</g>
<ellipse cx="240" cy="276" rx="190" ry="70" fill="url(#d-glow)"/>
<rect x="104" y="236" width="272" height="78" rx="20" fill="#ffc83d"/>
<rect x="104" y="300" width="272" height="14" rx="7" fill="#e3a514"/>
<text x="240" y="284" text-anchor="middle" font-family="Fraunces,Georgia,serif" font-size="27" font-weight="700" fill="#2e2100">cuget, deci exist</text>
<g fill="#ffe58f"><path d="M70 250l4 10 10 4-10 4-4 10-4-10-10-4 10-4z"/><path d="M412 226l3 8 8 3-8 3-3 8-3-8-8-3 8-3z"/><path d="M420 304l3 7 7 3-7 3-3 7-3-7-7-3 7-3z"/></g>
</g></svg>'''


LOCKE = '''<svg viewBox="0 0 480 360" role="img" aria-label="Tabula rasa: simțurile (văzul, auzul, pipăitul) trimit săgeți spre o tablă pe care apar scrise cu creta experiențele: roșu, rotund, dulce, și desenul unui măr.">
<defs><clipPath id="l-c"><rect width="480" height="360" rx="28"/></clipPath></defs>
<g clip-path="url(#l-c)">
<rect width="480" height="360" fill="#dfe6ff"/>
<rect y="300" width="480" height="60" fill="#c5d0fb"/>
<rect x="150" y="56" width="300" height="226" rx="14" fill="#8c5f37"/>
<rect x="162" y="68" width="276" height="202" rx="6" fill="#1f2a30"/>
<rect x="150" y="276" width="300" height="12" rx="4" fill="#734c2b"/>
<rect x="380" y="268" width="28" height="9" rx="3" fill="#f3f1e6"/>
<g font-family="Fraunces,Georgia,serif" font-style="italic" font-weight="600" fill="#f3f1e6"><text x="190" y="124" font-size="26">roșu</text><text x="262" y="178" font-size="26">rotund</text><text x="196" y="236" font-size="26">dulce</text></g>
<g fill="none" stroke="#f3f1e6" stroke-width="3" stroke-linecap="round"><path d="M384 112c-20-6-32 10-28 28 4 18 18 24 28 18 10 6 24 0 28-18 4-18-8-34-28-28z"/><path d="M384 112c0-8 3-13 8-16"/><path d="M332 220l40-4M318 236l58-6" opacity=".35"/></g>
<g stroke="#2340d9" stroke-width="3" stroke-dasharray="6 6" fill="none" stroke-linecap="round"><path d="M104 100H146"/><path d="M104 180H146"/><path d="M104 260H146"/></g>
<g fill="#2340d9"><path d="M140 92l10 8-10 8zM140 172l10 8-10 8zM140 252l10 8-10 8z"/></g>
<circle cx="66" cy="100" r="36" fill="#fff"/><circle cx="66" cy="180" r="36" fill="#fff"/><circle cx="66" cy="260" r="36" fill="#fff"/>
<path d="M44 100c10-16 34-16 44 0-10 16-34 16-44 0z" fill="#ebefff" stroke="#2340d9" stroke-width="3.5"/><circle cx="66" cy="100" r="8" fill="#2340d9"/>
<path d="M58 166c4-10 24-10 24 8 0 12-12 12-12 22 0 6-8 8-10 2" fill="none" stroke="#2340d9" stroke-width="4" stroke-linecap="round"/><path d="M66 176c2-5 8-4 8 1" fill="none" stroke="#2340d9" stroke-width="3.5" stroke-linecap="round"/>
<g fill="#2340d9"><rect x="53" y="256" width="26" height="22" rx="9"/><rect x="53" y="240" width="5.5" height="22" rx="2.75"/><rect x="60" y="236" width="5.5" height="24" rx="2.75"/><rect x="67" y="238" width="5.5" height="22" rx="2.75"/><rect x="74" y="243" width="5" height="18" rx="2.5"/><rect x="44" y="256" width="5.5" height="16" rx="2.75" transform="rotate(-35 47 264)"/></g>
</g></svg>'''


COMP = '''<svg viewBox="0 0 480 360" role="img" aria-label="O balanță în echilibru: în talerul din stânga, Descartes, cu figuri geometrice (rațiunea); în talerul din dreapta, Locke, cu un ochi (simțurile).">
<defs><clipPath id="c-c"><rect width="480" height="360" rx="28"/></clipPath></defs>
<g clip-path="url(#c-c)">
<rect width="480" height="360" fill="#ffd257"/>
<circle cx="240" cy="150" r="150" fill="#ffe08a"/>
<rect x="160" y="306" width="160" height="22" rx="11" fill="#13207a"/>
<path d="M228 306L234 104H246L252 306Z" fill="#13207a"/>
<rect x="84" y="96" width="312" height="12" rx="6" fill="#13207a"/>
<circle cx="240" cy="100" r="15" fill="#2340d9" stroke="#13207a" stroke-width="5"/>
<path d="M96 108L60 208M96 108L132 208M384 108L348 208M384 108L420 208" stroke="#13207a" stroke-width="3"/>
<path d="M44 208H148C148 236 124 252 96 252 68 252 44 236 44 208Z" fill="#2340d9"/>
<path d="M332 208H436C436 236 412 252 384 252 356 252 332 236 332 208Z" fill="#2340d9"/>
<path d="M96 158L120 200H72Z" fill="#fff"/><circle cx="114" cy="186" r="13" fill="none" stroke="#fff" stroke-width="4"/>
<path d="M356 186c14-22 42-22 56 0-14 22-42 22-56 0z" fill="#fff"/><circle cx="384" cy="186" r="10" fill="#2340d9"/>
<g font-family="Fraunces,Georgia,serif" font-size="22" font-weight="700" fill="#13207a" text-anchor="middle"><text x="96" y="284">Descartes</text><text x="384" y="284">Locke</text></g>
<g font-family="Inter,sans-serif" font-size="13" font-weight="600" fill="#3d4670" text-anchor="middle"><text x="96" y="304">rațiunea</text><text x="384" y="304">simțurile</text></g>
</g></svg>'''

TEST = '''<svg viewBox="0 0 480 360" role="img" aria-label="O lucrare de test corectată, cu nota 10 încercuită.">
<defs><clipPath id="t-c"><rect width="480" height="360" rx="28"/></clipPath></defs>
<g clip-path="url(#t-c)">
<rect width="480" height="360" fill="#13207a"/>
<rect x="116" y="58" width="236" height="300" rx="14" fill="#c9d3ff" transform="rotate(-6 234 208)"/>
<rect x="128" y="46" width="236" height="300" rx="14" fill="#fff"/>
<g stroke="#cbd2ec" stroke-width="4" stroke-linecap="round"><path d="M156 110h150M156 140h180M156 170h120M156 200h170M156 230h140M156 260h176"/></g>
<g stroke="#0e9a62" stroke-width="5" stroke-linecap="round" stroke-linejoin="round" fill="none"><path d="M322 132l8 8 14-16M322 192l8 8 14-16M322 252l8 8 14-16"/></g>
<text x="156" y="88" font-family="Fraunces,Georgia,serif" font-size="22" font-weight="700" fill="#13207a">Test: Cunoașterea</text>
<circle cx="352" cy="300" r="52" fill="#ffc83d"/><circle cx="352" cy="300" r="52" fill="none" stroke="#e3a514" stroke-width="5"/>
<text x="352" y="318" text-anchor="middle" font-family="Fraunces,Georgia,serif" font-size="48" font-weight="700" fill="#2e2100">10</text>
</g></svg>'''

ART = {'test': TEST, 'index': HOME, 'surse': SURSE, 'platon': PLATON, 'descartes': DESCARTES, 'locke': LOCKE, 'comparatie': COMP}


def icon(paths):
    return f'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">{paths}</svg>'


ICONS = {
    'ex': icon('<path d="M9 11l3 3 8-8"/><path d="M20 12v6a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h9"/>'),
    'cards': icon('<rect x="3" y="7" width="14" height="13" rx="2"/><path d="M7 4h12a2 2 0 0 1 2 2v11"/>'),
    'test': icon('<circle cx="12" cy="13" r="8"/><path d="M12 9v4l2.5 2.5M9 2h6"/>'),
    'sheet': icon('<path d="M6 3h9l4 4v14H6z"/><path d="M14 3v5h5M9 13h7M9 17h5"/>'),
    'menu': icon('<path d="M4 7h16M4 12h16M4 17h16"/>'),
    'close': icon('<path d="M6 6l12 12M18 6L6 18"/>'),
}
