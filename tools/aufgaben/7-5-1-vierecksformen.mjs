// Aufgaben zu 7.5.1 „Vierecksformen“ (Lernziele V1 und V2) nach ADR 0015 und ADR 0063.
// Grilling mit Nils (2026-11-30): F wiederholt Klasse 5 am Karogitter. Ab G gibt es Diagonalen und schräge Lagen ohne Gitter,
// ab M Steckbriefe und Wenn-dann-Sätze, auf E Gegenbeispiele und Umkehrungen.
// V1: Vierecke an Seiten und Winkeln erkennen, Eigenschaften angeben. V2: Diagonalen und Symmetrie, Viereck aus Eigenschaften bestimmen.
import { sechs } from '../werkzeug.mjs';
import { zz, wahl, mische, suche, WERT, H, grad, zahl, auswahl, opt, luecken, lk, Z, FIG, R, drehFuer, kind,
  NAMEN, EIN, JEDES, FUER, vBild, form, parallelogramm, rechteck, raute, quadrat, drachenSeiten, ausDiagonalen, MARKEN, VF, benenne, benenneGitter, figurenWahl, steckbrief, steckbriefTyp, mitEigenschaft, aussagen, urteil, anzahlGitter, komma } from './7-5-vierecke.mjs';

const V1 = '7.5.1-V1', V2 = '7.5.1-V2';
const ZEICHEN = ['Gleich viele Striche heißen: gleich lang.', 'Pfeilspitzen heißen: parallel.'];
const andere = (typ, n, aus = NAMEN) => [typ, ...mische(aus.filter((x) => x !== typ)).slice(0, n - 1)];
const WAS = { gegenParallel: 'bei denen gegenüberliegende Seiten immer parallel sind', vierGleich: 'die immer vier gleich lange Seiten haben', vierRechte: 'die immer vier rechte Winkel haben', nachbarGleich: 'die immer zwei Paare gleich langer Nachbarseiten haben',
  gegenGleich: 'bei denen gegenüberliegende Seiten immer gleich lang sind', einParallel: 'die immer mindestens ein Paar paralleler Seiten haben', dGleich: 'deren Diagonalen immer gleich lang sind', dSenk: 'deren Diagonalen immer senkrecht zueinander sind',
  dHalb: 'deren Diagonalen sich immer halbieren', punktsymmetrisch: 'die immer punktsymmetrisch sind', dAchse: 'bei denen mindestens eine Diagonale immer Symmetrieachse ist', achsensymmetrisch: 'die immer achsensymmetrisch sind' };
const hName = (n) => H(n, 'Prüfe: Welche Seiten sind parallel? Welche sind gleich lang? Gibt es rechte Winkel?', 'Vier rechte Winkel und vier gleich lange Seiten: Das ist ein Quadrat.', 'Zähle zuerst die Paare paralleler Seiten.');

function v1() {
  sechs(V1, 'F', [
    () => benenneGitter(Z('Schau auf Seiten und Winkel.', 'Kreuze den Namen des Vierecks an.'), wahl(['rechteck', 'quadrat', 'parallelogramm']), ['Rechteck', 'Quadrat', 'Parallelogramm'], hName('F')),
    () => benenneGitter(Z('Schau auf Seiten und Winkel.', 'Kreuze den Namen des Vierecks an.'), wahl(['raute', 'trapez', 'drachen']), ['Raute', 'Trapez', 'Drachenviereck'], hName('F')),
    () => anzahlGitter(Z('Zähle die rechten Winkel im Viereck.'), wahl(['rechteck', 'trapezRecht', 'parallelogramm', 'quadrat']), 'rechte', (n) => [[n === 4 ? 2 : 4, 'viereck-eigenschaft'], [n === 0 ? 2 : 0, 'viereck-eigenschaft'], [1, 'viereck-eigenschaft']],
      H('F', 'Ein rechter Winkel sieht aus wie die Ecke eines Karokästchens.', 'Ein Rechteck hat vier rechte Winkel.', 'Prüfe jede Ecke einzeln.')),
    () => { const [ziel, keys, was] = wahl([['Parallelogramm', ['parallelogramm', 'trapez', 'drachen'], 'genau Parallelogramm'], ['Trapez', ['trapez', 'drachen', 'allgemein'], 'genau Trapez'], ['Raute', ['raute', 'parallelogramm', 'drachen'], 'genau Raute'], ['Drachenviereck', ['drachen', 'trapez', 'parallelogramm'], 'genau Drachen']]);
      return figurenWahl(Z(`Kreuze ${ziel === 'Raute' ? 'die Raute' : `das ${ziel}`} an.`), keys, was, (x) => x.genau === (ziel === 'Drachenviereck' ? 'Drachen' : ziel), hName('F')); },
    () => anzahlGitter(Z('Parallele Seiten haben überall den gleichen Abstand.', 'Zähle die Paare paralleler Seiten.'), wahl(['trapez', 'parallelogramm', 'drachen', 'raute', 'rechteck']), 'paare', (n) => [[n === 2 ? 4 : 2, 'viereck-eigenschaft'], [n === 1 ? 0 : 1, 'viereck-eigenschaft']],
      H('F', 'Zwei Seiten, die sich gegenüberliegen, bilden ein Paar.', 'Ein Rechteck hat zwei Paare paralleler Seiten.', 'Prüfe zuerst oben und unten, dann links und rechts.')),
    () => figurenWahl(Z('Kreuze alle Vierecke mit vier gleich langen Seiten an.'), wahl([['raute', 'quadrat', 'rechteck'], ['quadratSchraeg', 'parallelogramm', 'raute'], ['raute', 'drachen', 'quadrat']]), 'gleichlang', (x) => x.gleichlang,
      H('F', 'Zähle bei jeder Seite die Kästchen. Schräge Seiten vergleichst du über ihre Schritte nach rechts und nach oben.', 'Im Quadrat sind alle vier Seiten gleich lang.', 'Prüfe jede Figur einzeln.'), { mehrfach: true }),
  ]);
  sechs(V1, 'G', [
    () => benenne('G', Z(...ZEICHEN, 'Kreuze den Namen des Vierecks an.'), wahl(['Parallelogramm', 'Raute', 'Rechteck']), ['Parallelogramm', 'Raute', 'Rechteck'], hName('G')),
    () => benenne('G', Z(...ZEICHEN, 'Kreuze den Namen des Vierecks an.'), wahl(['Trapez', 'Drachenviereck', 'Quadrat']), ['Trapez', 'Drachenviereck', 'Quadrat'], hName('G')),
    () => { const m = wahl([['vierRechte'], ['vierGleich'], ['vierRechte', 'vierGleich'], ['gegenParallel']]), typ = steckbriefTyp(m);
      return steckbrief((s) => Z('Ein Viereck hat diese Eigenschaften.', ...s, 'Kreuze den Namen an.', 'Er muss sicher passen.'), m, andere(typ, 3, ['Quadrat', 'Rechteck', 'Raute', 'Parallelogramm']), H('G', 'Prüfe jeden Namen: Hat dieses Viereck immer genau diese Eigenschaften?', 'Vier rechte Winkel hat jedes Rechteck.', 'Ein Quadrat braucht beides: rechte Winkel und gleich lange Seiten.'), { fv: () => 'sonderfall-uebersehen' }); },
    () => { const a = zz(5, 6), b = zz(3, 4), al = wahl([55, 60, 65, 70, 110, 115, 120]), V = parallelogramm(a, b, al, drehFuer('G'));
      return luecken(Z('Das Viereck ist ein Parallelogramm.', 'Gegenüberliegende Seiten sind gleich lang.', 'Trage die fehlenden Längen ein.', 'c = {{c}} cm', 'd = {{d}} cm'), { c: lk(a, [[b, 'winkel-gegenueber-benachbart']]), d: lk(b, [[a, 'winkel-gegenueber-benachbart']]) },
        H('G', 'c liegt a gegenüber. d liegt b gegenüber.', 'a = 6 cm. Dann ist auch c = 6 cm.', `c ist so lang wie a: ${a} cm.`), { bild: vBild(V, { par: MARKEN.Parallelogramm.par, masse: { a: `a = ${a} cm`, b: `b = ${b} cm` } }), nachweis: [{ art: 'vmass', von: 'C', nach: 'D', wert: a, luecke: 'c' }, { art: 'vmass', von: 'D', nach: 'A', wert: b, luecke: 'd' }, VF('Parallelogramm')] }); },
    () => { const k = kind(), q = wahl([true, false]), V = q ? quadrat(3.5, 45) : rechteck(5.5, 3, wahl([30, 35, 40]));
      return urteil(Z(q ? `${k} sagt: „Das ist kein Quadrat, denn es steht auf der Spitze.“` : `${k} sagt: „Das ist kein Rechteck, denn es liegt schräg.“`, 'Prüfe die Aussage am Bild.', 'Kreuze die richtige Antwort an.'), false, q ? 'Stimmt. Ein Quadrat steht nie auf der Spitze.' : 'Stimmt. Ein Rechteck liegt immer gerade.',
        q ? 'Falsch. Es hat vier rechte Winkel und vier gleich lange Seiten. Die Lage ist egal.' : 'Falsch. Es hat vier rechte Winkel. Die Lage ist egal.', 'lage-prototyp', H('G', 'Der Name hängt nur von Seiten und Winkeln ab.', 'Ein gedrehtes Rechteck bleibt ein Rechteck.', 'Schau auf die Zeichen für rechte Winkel.'), { bild: vBild(V, MARKEN[q ? 'Quadrat' : 'Rechteck']), nachweis: [VF(q ? 'Quadrat' : 'Rechteck')] }); },
    () => { const k = kind(), [x, y, ok, ja, nein] = wahl([['Quadrat', 'Rechteck', true, 'Stimmt. Jedes Quadrat hat vier rechte Winkel.', 'Falsch. Im Quadrat sind alle Seiten gleich lang, im Rechteck nicht.'], ['Quadrat', 'Raute', true, 'Stimmt. Jedes Quadrat hat vier gleich lange Seiten.', 'Falsch. Eine Raute hat keine rechten Winkel.'],
      ['Rechteck', 'Quadrat', false, 'Stimmt. Jedes Rechteck hat vier rechte Winkel.', 'Falsch. Im Rechteck müssen nicht alle Seiten gleich lang sein.'], ['Raute', 'Quadrat', false, 'Stimmt. Jede Raute hat vier gleich lange Seiten.', 'Falsch. Eine Raute muss keine rechten Winkel haben.']]);
      return urteil(Z(`${k} sagt: „${JEDES[x]} ist auch ${EIN[y]}.“`, 'Kreuze die richtige Antwort an.'), ok, ja, nein, ok ? 'sonderfall-uebersehen' : 'wenn-dann-umgekehrt', H('G', `Prüfe: Hat ${FUER[x]} alle Eigenschaften, die ${EIN[y]} braucht?`, 'Ein Quadrat hat vier rechte Winkel. Mehr braucht ein Rechteck nicht.', 'Denke an ein Beispiel.'), { nachweis: [{ art: 'haus', von: x, nach: y, stimmt: ok }] }); },
  ]);
  sechs(V1, 'M', [
    () => benenne('M', 'Kreuze den Namen des Vierecks an.', wahl(['gleichschenkliges Trapez', 'Drachenviereck', 'Raute', 'Parallelogramm']), ['Parallelogramm', 'Raute', 'Drachenviereck', 'gleichschenkliges Trapez'], hName('M')),
    () => { const m = wahl([['nachbarGleich'], ['gegenGleich'], ['einParallel'], ['gegenParallel']]), typ = steckbriefTyp(m);
      return steckbrief((s) => `Steckbrief: ${s.join(' ')} Kreuze den Namen an, der sicher zu diesem Viereck passt.`, m, andere(typ, 4), H('M', 'Ein Name passt sicher, wenn jedes Viereck mit diesen Eigenschaften so heißt.', 'Gegenüberliegende Seiten parallel: Das ist sicher ein Parallelogramm, aber nicht sicher ein Rechteck.'), { fv: () => 'sonderfall-uebersehen' }); },
    () => { const was = wahl(['gegenParallel', 'vierGleich', 'nachbarGleich', 'einParallel', 'gegenGleich']);
      return mitEigenschaft(`Kreuze alle Vierecke an, ${WAS[was]}.`, was, mische(NAMEN).slice(0, 4), H('M', 'Denke bei jedem Namen an ein Beispiel, das möglichst wenig besondere Eigenschaften hat.', 'Ein Quadrat hat alle Eigenschaften der Raute und des Rechtecks.'), { fv: () => 'sonderfall-uebersehen' }); },
    () => { const [a, b] = wahl([[3, 5], [3, 6], [4, 6], [4, 5]]), al = wahl([70, 80, 90, 100]), V = drachenSeiten(a, b, al, drehFuer('M'));
      return luecken(`Im Drachenviereck ABCD ist AC die Symmetrieachse. Es ist a = ${a} cm und b = ${b} cm. Gib c und d an.\nc = {{c}} cm\nd = {{d}} cm`, { c: lk(b, [[a, 'winkel-gegenueber-benachbart']]), d: lk(a, [[b, 'winkel-gegenueber-benachbart']]) },
        H('M', 'Im Drachenviereck sind je zwei benachbarte Seiten gleich lang: a und d an der Ecke A, b und c an der Ecke C.', `d = a = ${a} cm.`), { bild: vBild(V, { diag: ['e'], masse: { a: `a = ${a} cm`, b: `b = ${b} cm` } }), nachweis: [{ art: 'vmass', von: 'C', nach: 'D', wert: b, luecke: 'c' }, { art: 'vmass', von: 'D', nach: 'A', wert: a, luecke: 'd' }, VF('Drachenviereck')] }); },
    () => { const typ = wahl(['Parallelogramm', 'Raute', 'Rechteck', 'Drachenviereck']);
      return aussagen(`Kreuze alle Aussagen an, die für ${FUER[typ]} gelten.`, typ, mische(['gegenParallel', 'vierGleich', 'vierRechte', 'gegenGleich', 'gegenWinkel', 'nachbarGleich']).slice(0, 4), H('M', 'Eine Aussage gilt nur, wenn sie für jedes Viereck dieser Art stimmt.', 'In jeder Raute sind gegenüberliegende Seiten parallel, rechte Winkel hat sie aber nicht immer.')); },
    () => { const k = kind(), [satz, ok, ja, nein, mehr] = wahl([
      ['Mein Viereck hat zwei Paare paralleler Seiten. Also ist es ein Rechteck.', false, 'Stimmt. Jedes Viereck mit zwei Paaren paralleler Seiten hat rechte Winkel.', 'Falsch. Es ist sicher ein Parallelogramm. Rechte Winkel muss es nicht haben.', [['Stimmt. Jedes Rechteck hat zwei Paare paralleler Seiten.', 'wenn-dann-umgekehrt'], ['Falsch. Es ist sicher ein Trapez und nie ein Rechteck.', 'sonderfall-uebersehen']]],
      ['Mein Viereck hat vier gleich lange Seiten. Also ist es ein Quadrat.', false, 'Stimmt. Nur das Quadrat hat vier gleich lange Seiten.', 'Falsch. Es ist sicher eine Raute. Rechte Winkel muss es nicht haben.', [['Stimmt. Jedes Quadrat hat vier gleich lange Seiten.', 'wenn-dann-umgekehrt'], ['Falsch. Es ist sicher ein Drachenviereck und nie ein Quadrat.', 'sonderfall-uebersehen']]],
      ['Mein Viereck hat vier rechte Winkel. Also ist es ein Parallelogramm.', true, 'Stimmt. Es ist ein Rechteck, und jedes Rechteck ist auch ein Parallelogramm.', 'Falsch. Ein Parallelogramm hat keine rechten Winkel.', [['Falsch. Es ist ein Rechteck, und ein Rechteck ist kein Parallelogramm.', 'sonderfall-uebersehen'], ['Stimmt. Jedes Parallelogramm hat vier rechte Winkel.', 'wenn-dann-umgekehrt']]]]);
      return urteil(`${k} sagt: „${satz}“ Beurteile die Aussage. Kreuze die richtige Antwort an.`, ok, ja, nein, ok ? 'sonderfall-uebersehen' : 'viereck-eigenschaft', H('M', 'Überlege, welches Viereck mit dieser Eigenschaft am wenigsten besonders ist.', 'Ein schiefes Parallelogramm hat zwei Paare paralleler Seiten und keinen rechten Winkel.'), { mehr }); },
  ]);
  sechs(V1, 'E', [
    () => benenne('E', 'Kreuze alle Namen an, die auf das Viereck zutreffen.', wahl(['Raute', 'Rechteck', 'Parallelogramm']), ['Rechteck', 'Raute', 'Parallelogramm', 'Drachenviereck', 'Trapez'], H('E', 'Ein besonderes Viereck trägt auch die Namen aller Vierecke, deren Eigenschaften es hat.'), { alle: true, fv: () => 'sonderfall-uebersehen' }),
    () => { const m = wahl([['gegenParallel', 'einRechter'], ['gegenParallel', 'nachbarZwei'], ['vierRechte', 'nachbarZwei'], ['vierGleich', 'einRechter']]), typ = steckbriefTyp(m);
      return steckbrief((s) => `Für ein Viereck gilt: ${s.join(' ')} Bestimme den Namen, der sicher passt, und kreuze ihn an.`, m, andere(typ, 5), H('E', 'Überlege, was aus den beiden Eigenschaften zusammen folgt.'), { fv: () => 'sonderfall-uebersehen' }); },
    () => { const [typ, a, b] = wahl([['Drachenviereck', 4, 6], ['Drachenviereck', 3, 5], ['Parallelogramm', 5, 7], ['Parallelogramm', 6, 3], ['Drachenviereck', 5, 8], ['Parallelogramm', 8, 5]]), u = 2 * a + 2 * b;
      return zahl(`Ein ${typ} hat die Seiten a = ${komma(a)} cm und b = ${b} cm. Bestimme den Umfang.`, u, [[4 * b, 'viereck-eigenschaft'], [2 * a + b, 'viereck-eigenschaft'], [a * 2 + b * 2 - b, 'viereck-eigenschaft']].filter(([x]) => Number.isInteger(x)),
        H('E', 'Überlege, welche Seiten gleich lang sind.'), { einheit: 'cm', nachweis: [`2 · ${komma(a)} + 2 · ${b} = ${u}`] }); },
    () => { const k = kind(), [satz, keys, was, trifft] = wahl([
      ['Ein Viereck mit vier gleich langen Seiten ist immer ein Quadrat.', ['raute', 'quadrat', 'rechteck'], 'gleichlang und nicht Quadrat', (x) => x.gleichlang && !x.namen.includes('Quadrat')],
      ['Ein Viereck mit zwei Paaren paralleler Seiten ist immer ein Rechteck.', ['parallelogramm', 'rechteck', 'trapez'], 'Parallelogramm und nicht Rechteck', (x) => x.namen.includes('Parallelogramm') && !x.namen.includes('Rechteck')],
      ['Ein Viereck mit vier rechten Winkeln ist immer ein Quadrat.', ['rechteck', 'quadrat', 'raute'], 'Rechteck und nicht Quadrat', (x) => x.namen.includes('Rechteck') && !x.namen.includes('Quadrat')]]);
      return figurenWahl(`${k} behauptet: „${satz}“ Widerlege die Behauptung. Kreuze das Gegenbeispiel an.`, keys, was, trifft, H('E', 'Ein Gegenbeispiel erfüllt die Bedingung, aber nicht die Folgerung.'), { fv: () => 'wenn-dann-umgekehrt' }); },
    () => { const typ = wahl(['Drachenviereck', 'gleichschenkliges Trapez', 'Raute']);
      return aussagen(`Kreuze alle Aussagen an, die für ${FUER[typ]} gelten.`, typ, ['achsensymmetrisch', ...mische(['gegenParallel', 'vierGleich', 'gegenGleich', 'gegenWinkel', 'nachbarGleich']).slice(0, 4)], H('E', 'Eine Aussage gilt nur, wenn sie für jedes Viereck dieser Art stimmt.')); },
    () => { const [x, y, richtig, falsch] = wahl([
      ['Raute', 'Parallelogramm', 'In der Raute sind gegenüberliegende Seiten parallel. Mehr verlangt das Parallelogramm nicht.', [['Jedes Parallelogramm hat vier gleich lange Seiten.', 'wenn-dann-umgekehrt'], ['Raute und Parallelogramm haben beide keine rechten Winkel.', 'viereck-eigenschaft'], ['Die Raute sieht aus wie ein schräges Quadrat.', 'lage-prototyp']]],
      ['Rechteck', 'Trapez', 'Im Rechteck sind gegenüberliegende Seiten parallel. Für ein Trapez genügt schon ein Paar paralleler Seiten.', [['Jedes Trapez hat vier rechte Winkel.', 'wenn-dann-umgekehrt'], ['Das Rechteck hat genau ein Paar paralleler Seiten.', 'viereck-eigenschaft'], ['Ein Trapez darf keine rechten Winkel haben, also ist ein Rechteck kein Trapez.', 'sonderfall-uebersehen']]],
      ['Raute', 'Drachenviereck', 'In der Raute sind alle Seiten gleich lang. Also gibt es auch zwei Paare gleich langer Nachbarseiten.', [['Jedes Drachenviereck hat vier gleich lange Seiten.', 'wenn-dann-umgekehrt'], ['Raute und Drachenviereck haben beide parallele Seiten.', 'viereck-eigenschaft'], ['Die Raute steht auf der Spitze wie ein Drachenviereck. Deshalb sehen beide Vierecke gleich aus.', 'lage-prototyp']]]]);
      return auswahl(`Begründe: ${JEDES[x]} ist auch ${EIN[y]}. Kreuze die richtige Begründung an.`, [opt(richtig, true), ...falsch.map(([t, f]) => opt(t, false, f))], H('E', 'Prüfe, ob die Eigenschaften des allgemeineren Vierecks im besonderen Viereck immer erfüllt sind.'), { nachweis: [{ art: 'haus', von: x, nach: y, stimmt: true }] }); },
  ]);
}

// ---------- V2: Diagonalen und Symmetrie ----------
const mitDiag = (typ, n, o = {}) => { const f = form(typ, n); return { f, bild: vBild(f.V, { ...MARKEN[typ], w: {}, diag: ['e', 'f'], M: true, ...o }) }; };
function v2() {
  const hAchse = (n) => H(n, 'An einer Symmetrieachse kannst du die Figur falten. Beide Hälften liegen dann genau aufeinander.', 'Ein Rechteck hat zwei Symmetrieachsen. Sie gehen durch die Mitten der Seiten.', 'Prüfe auch die Diagonalen: Liegen die Hälften beim Falten aufeinander?');
  sechs(V2, 'F', [
    () => anzahlGitter(Z('Zähle die Symmetrieachsen des Vierecks.'), wahl(['rechteck', 'raute', 'quadrat']), 'achsen', (n) => [[n === 4 ? 2 : 4, 'diagonale-als-achse'], [1, 'viereck-eigenschaft'], [0, 'viereck-eigenschaft']], hAchse('F')),
    () => { const key = wahl(['rechteck', 'parallelogramm', 'raute', 'quadrat']), v = benenneDiag(key), ok = v.x.dGleich;
      return auswahl(Z('Die Diagonalen sind eingezeichnet.', 'Vergleiche ihre Längen.', 'Kreuze die richtige Aussage an.'), [opt('Die Diagonalen sind gleich lang.', ok, ok ? undefined : 'viereck-eigenschaft'), opt('Die Diagonalen sind verschieden lang.', !ok, ok ? 'viereck-eigenschaft' : undefined)],
        H('F', 'Eine Diagonale verbindet zwei Ecken, die sich gegenüberliegen.', 'Im Rechteck sind beide Diagonalen gleich lang.', 'Zähle bei jeder Diagonalen die Schritte nach rechts und nach oben.'), { bild: v.bild, nachweis: [{ art: 'viereck', ...v.wer, typ: v.x.genau, diagonalenGleich: ok }] }); },
    () => anzahlGitter(Z('Zähle die Symmetrieachsen des Vierecks.'), wahl(['drachen', 'trapez', 'parallelogramm']), 'achsen', (n) => [[n === 0 ? 2 : 2, 'diagonale-als-achse'], [n === 0 ? 1 : 0, 'viereck-eigenschaft']], hAchse('F')),
    () => figurenWahl(Z('Kreuze das Viereck ohne Symmetrieachse an.'), wahl([['parallelogramm', 'rechteck', 'drachen'], ['parallelogramm', 'raute', 'trapez'], ['trapezRecht', 'quadrat', 'drachen']]), '0 Achsen', (x) => x.achsen === 0, hAchse('F')),
    () => { const key = wahl(['raute', 'rechteck', 'drachen', 'parallelogramm']), v = benenneDiag(key), ok = v.x.dSenkrecht;
      return auswahl(Z('Die Diagonalen sind eingezeichnet.', 'Prüfe den Winkel zwischen ihnen.', 'Kreuze die richtige Aussage an.'), [opt('Die Diagonalen sind senkrecht zueinander.', ok, ok ? undefined : 'viereck-eigenschaft'), opt('Die Diagonalen sind nicht senkrecht zueinander.', !ok, ok ? 'viereck-eigenschaft' : undefined)],
        H('F', 'Senkrecht heißt: Die Linien bilden einen rechten Winkel.', 'In der Raute sind die Diagonalen senkrecht zueinander.', 'Schau auf den Punkt, in dem sich die Diagonalen schneiden.'), { bild: v.bild, nachweis: [{ art: 'viereck', ...v.wer, typ: v.x.genau, diagonalenSenkrecht: ok }] }); },
    () => figurenWahl(Z('Kreuze alle Vierecke mit genau zwei Symmetrieachsen an.'), wahl([['rechteck', 'raute', 'quadrat'], ['rechteck', 'drachen', 'raute'], ['raute', 'parallelogramm', 'trapez']]), '2 Achsen', (x) => x.achsen === 2, hAchse('F'), { mehrfach: true, fv: () => 'diagonale-als-achse' }),
  ]);
  sechs(V2, 'G', [
    () => { const typ = wahl(['Rechteck', 'Raute']), { bild } = mitDiag(typ, 'G');
      return aussagen(Z(`Das Viereck ist ${EIN[typ]}.`, 'Die Diagonalen sind eingezeichnet.', 'Kreuze alle richtigen Aussagen an.'), typ, ['dGleich', 'dSenk', 'dHalb'], H('G', 'Vergleiche die Längen der Diagonalen. Schau auf den Winkel zwischen ihnen.', 'Im Quadrat sind die Diagonalen gleich lang und senkrecht zueinander.', 'Der Punkt M teilt jede Diagonale. Vergleiche die beiden Teile.'), { bild, mehr: [VF(typ)] }); },
    () => { const typ = wahl(['Raute', 'Rechteck', 'Drachenviereck', 'Quadrat']), f = form(typ, 'G'), n = { Quadrat: 4, Rechteck: 2, Raute: 2, Drachenviereck: 1 }[typ];
      return zahl(Z(`Das Viereck ist ${EIN[typ]}.`, 'Gib die Anzahl der Symmetrieachsen an.'), n, [[n === 4 ? 2 : 4, 'diagonale-als-achse'], [n === 1 ? 2 : 1, 'viereck-eigenschaft'], [0, 'viereck-eigenschaft']], hAchse('G'), { bild: vBild(f.V, MARKEN[typ]), nachweis: [{ art: 'viereckhat', was: 'achsen', typ, wert: n }, VF(typ)] }); },
    () => { const [a, b, e] = wahl([[4.8, 3.6, 6], [4, 3, 5], [5.6, 4.2, 7]]), V = rechteck(a, b, drehFuer('G'));
      return zahl(Z('Das Viereck ist ein Rechteck.', `Die Diagonale AC ist ${e} cm lang.`, 'Gib die Länge der Diagonale BD an.'), e, [[2 * e, 'viereck-eigenschaft'], [e - 1, 'seite-diagonale-verwechselt']], H('G', 'Im Rechteck sind beide Diagonalen gleich lang.', 'AC = 8 cm. Dann ist auch BD = 8 cm.', `BD ist so lang wie AC.`),
        { einheit: 'cm', bild: vBild(V, { w: MARKEN.Rechteck.w, diag: ['e', 'f'], masse: { e: `${e} cm` } }), nachweis: [{ art: 'vmass', von: 'B', nach: 'D', wert: e }, VF('Rechteck')] }); },
    () => { const [e, f] = wahl([[6, 4], [8, 5], [6, 5], [8, 4]]), eps = wahl([55, 60, 65, 70]), V = ausDiagonalen(e, f, eps, drehFuer('G'));
      return zahl(Z('Das Viereck ist ein Parallelogramm.', 'Die Diagonalen halbieren sich im Punkt M.', `Die Strecke AM ist ${e / 2} cm lang.`, 'Berechne die Länge der Diagonale AC.'), e, [[e / 2, 'viereck-eigenschaft'], [f, 'seite-diagonale-verwechselt']], H('G', 'M liegt genau in der Mitte der Diagonale AC.', 'AM = 2 cm. Dann ist AC = 2 cm + 2 cm = 4 cm.', `Rechne ${e / 2} cm + ${e / 2} cm.`),
        { einheit: 'cm', bild: vBild(V, { par: MARKEN.Parallelogramm.par, diag: ['e', 'f'], M: true, extra: { masse: [['A', 'M', `${e / 2} cm`]] } }), nachweis: [`${e / 2} + ${e / 2} = ${e}`, { art: 'vmass', von: 'A', nach: 'C', wert: e }, VF('Parallelogramm')] }); },
    () => { const was = wahl(['dGleich', 'dSenk', 'dHalb']);
      return mitEigenschaft(Z('Kreuze alle Vierecke mit dieser Eigenschaft an.', { dGleich: 'Die Diagonalen sind immer gleich lang.', dSenk: 'Die Diagonalen sind immer senkrecht zueinander.', dHalb: 'Die Diagonalen halbieren sich immer.' }[was]), was, mische(['Rechteck', 'Raute', 'Parallelogramm', 'Quadrat', 'Drachenviereck']).slice(0, 3), H('G', 'Stelle dir zu jedem Namen ein Viereck mit seinen Diagonalen vor.', 'Im Rechteck sind die Diagonalen gleich lang. Sie halbieren sich.', 'Zeichne eine kleine Skizze.')); },
    () => { const k = kind(), typ = wahl(['Rechteck', 'Parallelogramm']), f = form(typ, 'F');
      return urteil(Z(`${k} sagt: „${typ === 'Rechteck' ? 'Im Rechteck' : 'Im Parallelogramm'} ist die Diagonale eine Symmetrieachse.“`, 'Prüfe die Aussage am Bild.', 'Kreuze die richtige Antwort an.'), false, 'Stimmt. Die Diagonale teilt das Viereck in zwei gleiche Dreiecke.', 'Falsch. Beim Falten an der Diagonalen liegen die Hälften nicht aufeinander.', 'diagonale-als-achse',
        H('G', 'Stelle dir vor: Du faltest das Viereck an der Diagonalen.', 'Im Quadrat klappt das. Im Rechteck steht eine Ecke über.', 'Zwei gleiche Dreiecke reichen nicht. Sie müssen Spiegelbilder sein.'), { bild: vBild(f.V, { ...MARKEN[typ], w: {}, diag: ['e'] }), nachweis: [VF(typ)] }); },
  ]);
  sechs(V2, 'M', [
    () => { const m = wahl([['dHalb'], ['dHalb', 'dGleich'], ['dHalb', 'dSenk'], ['dHalb', 'dGleich', 'dSenk']]);
      return steckbrief((s) => `Für die Diagonalen e und f eines Vierecks gilt: ${s.join(' ')} Kreuze den Namen an, der sicher passt.`, m, ['Parallelogramm', 'Rechteck', 'Raute', 'Quadrat'], H('M', 'Halbieren sich die Diagonalen, ist es ein Parallelogramm. Jede weitere Eigenschaft macht es besonderer.', 'Halbieren sich die Diagonalen und sind sie gleich lang, ist es ein Rechteck.'), { fv: () => 'sonderfall-uebersehen' }); },
    () => { const typ = wahl(['Drachenviereck', 'Parallelogramm', 'gleichschenkliges Trapez', 'Raute']);
      return aussagen(`Kreuze alle Aussagen an, die für ${FUER[typ]} gelten.`, typ, mische(['dGleich', 'dSenk', 'dHalb', 'achsensymmetrisch', 'punktsymmetrisch', 'dAchse']).slice(0, 4), H('M', 'Skizziere das Viereck mit beiden Diagonalen.', 'Im Drachenviereck halbiert die Symmetrieachse die andere Diagonale.'), { fv: { dAchse: 'diagonale-als-achse', achsensymmetrisch: 'diagonale-als-achse' } }); },
    () => { const e = wahl([6, 8, 10]), t = wahl([28, 32, 35]), k = e === 10 ? 0.6 : 1, V = rechteck(e * k * Math.cos((t * Math.PI) / 180), e * k * Math.sin((t * Math.PI) / 180), drehFuer('M'));
      return zahl(`Im Rechteck ABCD schneiden sich die Diagonalen in M. Es ist e = ${e} cm. Berechne die Länge der Strecke BM.`, e / 2, [[e, 'viereck-eigenschaft'], [2 * e, 'viereck-eigenschaft']], H('M', 'Im Rechteck sind die Diagonalen gleich lang und halbieren sich.', `f = e = ${e} cm, und M halbiert f.`),
        { einheit: 'cm', bild: vBild(V, { w: MARKEN.Rechteck.w, diag: ['e', 'f'], M: true, masse: { e: `e = ${e} cm` } }), nachweis: [`${e} : 2 = ${e / 2}`, VF('Rechteck'), { art: 'vmass', von: 'B', nach: 'M', wert: (e * k) / 2 === e / 2 ? e / 2 : (e * k) / 2 }].slice(0, k === 1 ? 3 : 2) }); },
    () => mitEigenschaft('Kreuze alle punktsymmetrischen Vierecke an.', 'punktsymmetrisch', mische(['Quadrat', 'Rechteck', 'Raute', 'Parallelogramm', 'Drachenviereck', 'gleichschenkliges Trapez']).slice(0, 4), H('M', 'Ein Viereck ist punktsymmetrisch, wenn es nach einer halben Drehung um den Schnittpunkt der Diagonalen gleich aussieht.', 'Jedes Parallelogramm ist punktsymmetrisch.')),
    () => { const typ = wahl(['Raute', 'Drachenviereck', 'Quadrat']), { bild } = mitDiag(typ, 'M', { diag: { e: { n: 'e' }, f: { n: 'f' } } });
      return grad(`Das Viereck ist ${EIN[typ]}. Gib an, unter welchem Winkel sich die Diagonalen e und f schneiden.`, 90, [[45, 'viereck-eigenschaft'], [60, 'viereck-eigenschaft'], [180, 'viereck-eigenschaft']], H('M', `${typ === 'Raute' ? 'In der Raute' : `Im ${typ}`} ist mindestens eine Diagonale Symmetrieachse.`, 'Die Symmetrieachse steht senkrecht auf der anderen Diagonalen.'),
        { bild, nachweis: [{ art: 'vwinkel', s: 'M', a: 'A', b: 'B', wert: 90 }, VF(typ)] }); },
    () => { const k = kind();
      return urteil(`${k} sagt: „Wenn die Diagonalen eines Vierecks senkrecht zueinander sind, dann ist es eine Raute.“ Beurteile die Aussage. Kreuze die richtige Antwort an.`, false, 'Stimmt. Nur in der Raute sind die Diagonalen senkrecht zueinander. In allen anderen Vierecken sind sie schräg.', 'Falsch. Auch im Drachenviereck sind die Diagonalen senkrecht zueinander. Dort halbieren sie sich aber nicht beide.', 'wenn-dann-umgekehrt',
        H('M', 'Suche ein Viereck mit senkrechten Diagonalen, das keine Raute ist.', 'Im Drachenviereck steht die Symmetrieachse senkrecht auf der anderen Diagonalen.'), { mehr: [['Stimmt. In jeder Raute sind die Diagonalen senkrecht zueinander.', 'wenn-dann-umgekehrt'], ['Falsch. In der Raute sind die Diagonalen nicht senkrecht zueinander.', 'seite-diagonale-verwechselt']] }); },
  ]);
  sechs(V2, 'E', [
    () => { const m = wahl([['dAchse'], ['dHalb', 'dSenk'], ['dHalb', 'dGleich']]);
      return steckbrief((s) => `Für ein Viereck gilt: ${s.join(' ')} Bestimme den Namen, der sicher passt, und kreuze ihn an.`, m, ['Parallelogramm', 'Rechteck', 'Raute', 'Quadrat', 'Drachenviereck'], H('E', 'Sicher passt der Name, den jedes Viereck mit diesen Eigenschaften trägt.'), { fv: () => 'sonderfall-uebersehen' }); },
    () => { const t = zz(24, 38), e = 6.4, V = rechteck(e * Math.cos((t * Math.PI) / 180), e * Math.sin((t * Math.PI) / 180), drehFuer('E')), w = 180 - 2 * t;
      return grad(`Im Rechteck ABCD schneiden sich die Diagonalen in M. Die Diagonale e bildet mit der Seite a einen Winkel von ${t}°. Bestimme den Winkel ε zwischen den Diagonalen bei M.`, w, [[2 * t, 'viereck-eigenschaft'], [180 - t, 'winkelsumme'], [90, 'seite-diagonale-verwechselt']],
        H('E', 'Das Dreieck ABM ist gleichschenklig, weil AM und BM gleich lang sind.'), { bild: vBild(V, { diag: { e: { n: 'e' }, f: { n: 'f' } }, M: true, extra: { winkel: [['A', 'B', 'M', { wert: t, farbe: 0 }], ['M', 'A', 'B', { n: 'ε', wert: w, frage: true, farbe: 1 }]] } }), nachweis: [`2 · ${t} = ${2 * t}`, R(`180° − ${2 * t}° = ${w}°`), FIG('ε'), VF('Rechteck')] }); },
    () => { const al = 2 * zz(26, 40), h = al / 2, V = raute(4, al, drehFuer('E'));
      return grad(`In der Raute ABCD ist α = ${al}°. Die Diagonalen schneiden sich in M. Bestimme den Winkel ε zwischen der Seite a und der Diagonalen f bei B.`, 90 - h, [[h, 'viereck-eigenschaft'], [180 - al, 'winkel-gegenueber-benachbart'], [90, 'seite-diagonale-verwechselt']],
        H('E', 'Die Diagonalen der Raute halbieren die Winkel und stehen senkrecht aufeinander. Betrachte das Dreieck ABM.'), { bild: vBild(V, { gleich: MARKEN.Raute.gleich, w: { A: WERT(al) }, diag: { e: { n: 'e' }, f: { n: 'f' } }, M: true, extra: { winkel: [['B', 'M', 'A', { n: 'ε', wert: 90 - h, frage: true, farbe: 1 }]] } }),
          nachweis: [`${al} : 2 = ${h}`, R(`180° − 90° − ${h}° = ${90 - h}°`), FIG('ε'), VF('Raute')] }); },
    () => { const k = kind(), [satz, keys, was, trifft] = wahl([
      ['Ein Viereck mit senkrechten Diagonalen ist immer eine Raute.', ['drachen', 'raute', 'quadrat'], 'diagonalenSenkrecht und nicht Raute', (x) => x.dSenkrecht && !x.namen.includes('Raute')],
      ['Ein Viereck mit gleich langen Diagonalen ist immer ein Rechteck.', ['trapez', 'rechteck', 'quadrat'], 'diagonalenGleich und nicht Rechteck', (x) => x.dGleich && !x.namen.includes('Rechteck')]]);
      return figurenWahl(`${k} behauptet: „${satz}“ Widerlege die Behauptung. Kreuze das Gegenbeispiel an.`, keys, was, trifft, H('E', 'Zeichne in Gedanken die Diagonalen in jede Figur ein.'), { fv: () => 'wenn-dann-umgekehrt' }); },
    () => mitEigenschaft(`Kreuze alle Vierecke an, ${WAS.dAchse}.`, 'dAchse', mische(['Quadrat', 'Raute', 'Drachenviereck', 'Rechteck', 'Parallelogramm']), H('E', 'Prüfe für jede Diagonale, ob die beiden Hälften beim Falten aufeinanderliegen.'), { fv: () => 'diagonale-als-achse' }),
    () => auswahl('In jedem Rechteck sind die Diagonalen gleich lang. Untersuche die Umkehrung: „Wenn die Diagonalen eines Vierecks gleich lang sind, dann ist es ein Rechteck.“ Kreuze die richtige Antwort an.',
      [opt('Die Umkehrung ist falsch. Ein gleichschenkliges Trapez hat gleich lange Diagonalen und ist kein Rechteck.', true), opt('Die Umkehrung ist richtig, denn jeder wahre Satz lässt sich umkehren.', false, 'wenn-dann-umgekehrt'), opt('Die Umkehrung ist richtig, weil nur Rechtecke gleich lange Diagonalen haben.', false, 'wenn-dann-umgekehrt'), opt('Die Umkehrung ist falsch. Im Quadrat sind die Diagonalen gleich lang, und ein Quadrat ist kein Rechteck.', false, 'sonderfall-uebersehen')],
      H('E', 'Suche ein Viereck mit gleich langen Diagonalen, die sich nicht halbieren.'), { nachweis: [{ art: 'urteil', stimmt: false }] }),
  ]);
}
// Viereck am Karogitter mit benannten Ecken und eingezeichneten Diagonalen.
import { gitterViereck, GITTER } from './7-5-vierecke.mjs';
function benenneDiag(key) { const v = gitterViereck(key, { namen: true, diag: true }); return { ...v, bild: GITTER(v.g) }; }

export function vierecksformen() { v1(); v2(); }
