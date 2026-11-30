// Aufgaben zu 7.4.4 „Gleichungen aufstellen“ (Lernziele S1, S2) nach ADR 0062.
// S1: zu Zahlenrätseln und Figuren Gleichungen aufstellen und lösen. S2: Sachsituationen mit Gleichungen lösen und die Lösung deuten.
// Grilling mit Nils (2026-11-30): F und G bekommen die Gleichung oder wählen sie aus, mit Waage, Figur oder Tabelle. Ab M legt das Kind
// fest, wofür x steht (Auswahl), schreibt die Seite der Gleichung als Term, löst und wählt den Antwortsatz. Alltagskontexte, Burg vereinzelt.
// Auf M und E ist je eine von sechs Aufgaben eine Heftaufgabe. Typische Fehler: x falsch festgelegt, Klammer vergessen
// („das Doppelte der Summe“), als Antwort den Wert einer Seite statt der gesuchten Größe nennen.

import { Er } from '../werkzeug.mjs';
import { RECHTECK, DREIECK, DREISEIT } from './7-3-terme.mjs';
import { S, H, Z, zz, wahl, kind, zweiKinder, opt, auswahl, luecken, zuordnen, lk, lin, GL, qt, dz, waage, gl, probier, wahlteil } from './7-4-gleichungen.mjs';

const S1 = '7.4.4-S1', S2 = '7.4.4-S2';
const FREI = (grund) => ({ art: 'frei', grund });
const WG = (g) => ({ art: 'waage', gleichung: g });
const LOES = (g, luecke = 'a') => ({ art: 'loesung', gleichung: g, luecke });
const ANTWORT = (term = 'x') => ({ art: 'antwort', term });
const zt2 = (n) => (n < 0 ? `−${-n}` : String(n));
const liste = (...ops) => [...new Set(ops)];
const KETTE_G = 'Wähle hinter jeder Zeile die Umformung. Schreibe darunter die neue Zeile. Am Ende steht x = …';
const ganz = (w) => Number.isInteger(w);
const FUER = 'Lege fest: x steht für …';
const fuer = (richtig, falsche) => ({ text: FUER, ...wahlteil(null, richtig, falsche.map((f) => [f, 'gl-x-falsch-festgelegt'])) });
const antwort = (richtig, falsche) => wahlteil('Wähle den passenden Antwortsatz.', richtig, falsche);
const auf = (loesung, nach, fehler = [], vor = '') => ({ text: 'Stelle die Gleichung auf.', ...(vor ? { vor } : {}), loesung, nach, typischeFehler: fehler.map(([wert, fehlvorstellung]) => ({ wert, fehlvorstellung })) });

export function sachaufgaben() {
  // ================= S1: Zahlenrätsel und Figuren =================
  const hF = H('F', 'Schreibe das Rätsel Schritt für Schritt als Rechnung mit x. „Mal 3“ heißt 3 · x, „addiere 4“ heißt + 4.', ['Ich nehme eine Zahl mal 2 und addiere 1. Ich erhalte 9: 2 · x + 1 = 9.', 'Ich nehme eine Zahl mal 4 und addiere 3. Ich erhalte 11: 4 · x + 3 = 11.'], 'Die Zahl, die du erhältst, steht rechts vom Gleichheitszeichen.');
  S(S1, 'F', [
    () => { const a = zz(2, 3), s = zz(2, 5), b = zz(1, 5), d = a * s + b, g = GL(`${a} · x + ${b}`, d);
      if (d > 20 || s * (a - 1) === a) return null;
      return auswahl(Z('Ich denke mir eine Zahl x.', `Ich nehme sie mal ${a} und addiere ${b}.`, `Ich erhalte ${d}.`, 'Wähle die passende Gleichung.'), [opt(g, true), opt(GL(`${a} · (x + ${b})`, d), false, 'klammer-falsch-gesetzt'), opt(GL(`x + ${a} + ${b}`, d), false, 'term-ungleichartig')], hF, { bild: waage(a, b, 0, d), nachweis: [{ art: 'passend', x: String(s) }, WG(g)] }); },
    () => { const b = zz(2, 9), s = zz(2, 10), d = s + b, g = GL(`x + ${b}`, d);
      if (d > 20) return null;
      return luecken(Z('Ich denke mir eine Zahl x.', `Ich addiere ${b} und erhalte ${d}.`, `Die Gleichung ist ${g}.`, 'Gib die Zahl an: x = {{a}}'), { a: lk(s, [[d + b, 'gl-gegenoperation'], [d, 'gl-seitenwert-statt-x']]) }, hF, { bild: waage(1, b, 0, d), nachweis: [LOES(g)] }); },
    () => { const a = zz(2, 5), s = zz(2, 4), d = a * s, g = GL(`${a} · x`, d);
      return gl(Z('Ich denke mir eine Zahl x.', `Ich nehme sie mal ${a} und erhalte ${d}.`, 'Gib die Zahl an.'), g, s, 'ergebnis', [[d - a, 'gl-teilen-statt'], [d, 'gl-seitenwert-statt-x']], hF, { bild: waage(a, 0, 0, d) }); },
    () => { const b = zz(2, 4), s = zz(2, 6), u = 2 * s + 2 * b, g = GL(`2 · x + ${2 * b}`, u);
      if (u > 20) return null;
      return luecken(Z(`Das Rechteck hat den Umfang ${u} cm.`, `Die Gleichung ist ${g}.`, 'Gib die Länge x an: x = {{a}} cm'), { a: lk(s, [[u - 2 * b, 'sach-schritt-vergessen'], [u / 2 - b - b, 'umfang-halb']].filter(([w]) => w > 0 && w !== s)) }, H('F', 'Der Umfang ist die Länge aller vier Seiten zusammen.', ['Seiten x, 3, x, 3 und Umfang 14: 2 · x + 6 = 14, also x = 4.', 'Seiten x, 2, x, 2 und Umfang 12: 2 · x + 4 = 12, also x = 4.'], `Nimm von ${u} zuerst ${2 * b} weg. Teile dann durch 2.`), { bild: RECHTECK('x', b), nachweis: [LOES(g)] }); },
    () => { const b = zz(2, 6), s = zz(3, 7), u = 2 * s + b;
      if (u > 20 || u - b === s) return null;
      return auswahl(Z(`Das Dreieck hat den Umfang ${u} cm.`, 'Zwei Seiten sind gleich lang.', 'Wähle die passende Gleichung.'), [opt(GL(`2 · x + ${b}`, u), true), opt(GL(`x + ${b}`, u), false, 'sach-schritt-vergessen'), opt(GL('2 · x', u), false, 'sach-schritt-vergessen')], H('F', 'Der Umfang ist die Länge aller Seiten zusammen.', ['Seiten x, x und 3 mit Umfang 13: 2 · x + 3 = 13.', 'Seiten x, x und 5 mit Umfang 15: 2 · x + 5 = 15.'], 'Zähle, wie oft x vorkommt. Addiere die andere Seite.'), { bild: DREIECK('x', b), nachweis: [{ art: 'passend', x: String(s) }] }); },
    () => { const a = 2, s = zz(2, 7), b = zz(1, 6), d = a * s + b, g = GL(`2 · x + ${b}`, d);
      if (d > 20) return null;
      return luecken(Z('Ich denke mir eine Zahl x.', `Ich verdopple sie und addiere ${b}.`, `Ich erhalte ${d}.`, `Nimm auf beiden Seiten ${b} weg: 2 · x = {{a}}`, 'x = {{b}}'), { a: lk(d - b, [[d + b, 'gl-gegenoperation']]), b: lk(s, [[d - b - 2, 'gl-teilen-statt']]) }, hF, { bild: waage(a, b, 0, d), nachweis: [LOES(g, 'b'), WG(g)] }); },
  ]);
  const hG = H('G', 'Übersetze das Rätsel Wort für Wort: „das Dreifache“ heißt 3x, „vermindert um 4“ heißt − 4, „ergibt“ heißt =.', ['Das Doppelte einer Zahl plus 5 ergibt 17: 2x + 5 = 17.', 'Das Vierfache einer Zahl minus 3 ergibt 25: 4x − 3 = 25.'], 'Steht „Summe“ oder „Ergebnis“ vor dem Malnehmen, brauchst du eine Klammer.');
  S(S1, 'G', [
    () => { const a = zz(2, 5), s = zz(2, 9), b = zz(1, 9), d = a * s - b, g = GL(`${a}x − ${b}`, d);
      if (d < 1) return null;
      const w = ['', '', 'Das Doppelte', 'Das Dreifache', 'Das Vierfache', 'Das Fünffache'][a];
      return auswahl(Z(`${w} einer Zahl vermindert um ${b} ergibt ${d}.`, 'Wähle die passende Gleichung.'), [opt(g, true), opt(GL(`${a} · (x − ${b})`, d), false, 'klammer-falsch-gesetzt'), opt(GL(`${b} − ${a}x`, d), false, 'sub-addiert')], hG, { nachweis: [{ art: 'passend', x: String(s) }] }); },
    () => { const a = zz(2, 4), s = zz(2, 9), b = zz(2, 9), d = a * s + b, g = GL(lin(a, b), d);
      return gl(Z('Ich denke mir eine Zahl x.', `Ich nehme sie mal ${a} und addiere ${b}.`, `Ich erhalte ${d}.`, `Die Gleichung ist ${g}.`, 'Löse sie durch Umformen.'), g, s, 'kette', [[d - b, 'sach-schritt-vergessen'], [d - b - a, 'gl-teilen-statt']], hG, { bild: waage(a, b, 0, d), schritte: liste(`− ${b}`, `+ ${b}`, `: ${a}`, `· ${a}`), zeilen: 2, kettentext: KETTE_G }); },
    () => { const s = zz(2, 9), u = 6 * s, g = GL('x + 2x + x + 2x', u);
      return luecken(Z('Das Rechteck ist doppelt so lang wie breit.', `Der Umfang ist ${u} cm.`, `Die Gleichung ist ${g}.`, `Fasse zusammen: {{a}}x = ${u}`, 'x = {{b}}'), { a: lk(6, [[3, 'umfang-halb'], [4, 'variable-als-gegenstand']]), b: lk(s, [[u / 3, 'umfang-halb']]) }, hG, { bild: RECHTECK('x', '2x'), nachweis: [LOES(g, 'b')] }); },
    () => { const s = zz(3, 12), u = 3 * s + 6, g = GL('x + (x + 2) + (x + 4)', u);
      return gl(Z('Die Seiten des Dreiecks sind x, x + 2 und x + 4 lang.', `Der Umfang ist ${u} cm.`, `Die Gleichung ist ${g}.`, 'Löse sie durch Umformen.'), g, s, 'kette', [[(u - 2) / 3, 'sach-schritt-vergessen'], [u - 6, 'sach-schritt-vergessen'], [u / 3, 'term-ungleichartig']].filter(([w]) => ganz(w) && w !== s), hG, { bild: DREISEIT('x', 'x + 2', 'x + 4'), schritte: liste('− 6', '+ 6', ': 3', '· 3', '− 2'), zeilen: 3, kettentext: KETTE_G }); },
    () => { const b = zz(2, 6), c = zz(2, 6), e = zz(2, 9), s = zz(2, 9);
      if (b === e || c === b) return null;
      return zuordnen(Z('Ordne jedem Rätsel die passende Gleichung zu.'), [[`Das Doppelte einer Zahl plus ${b} ergibt ${2 * s + b}.`, GL(`2x + ${b}`, 2 * s + b)], [`Das Doppelte der Summe aus einer Zahl und ${c} ergibt ${2 * (s + c)}.`, GL(`2 · (x + ${c})`, 2 * (s + c))], [`Eine Zahl plus ${e} ergibt ${s + e}.`, GL(`x + ${e}`, s + e)]], hG, { nachweis: [FREI('Rätsel und Gleichung')] }); },
    () => { const b = zz(2, 9), a = zz(2, 4), s = zz(2, 9), d = a * (s + b), k = kind();
      return auswahl(Z('Ich denke mir eine Zahl.', `Ich addiere ${b}.`, `Das Ergebnis nehme ich mal ${a} und erhalte ${d}.`, `${k} schreibt: ${GL(`${a}x + ${b}`, d)}`, 'Beurteile die Gleichung.'), [opt(`Stimmt nicht. Richtig ist ${GL(`${a} · (x + ${b})`, d)}.`, true), opt('Stimmt.', false, 'klammer-falsch-gesetzt'), opt(`Stimmt nicht. Richtig ist ${GL(`x + ${b} · ${a}`, d)}.`, false, 'punkt-vor-strich')], hG, { nachweis: [FREI('Zuerst wird addiert, dann das Ergebnis malgenommen: Klammer')] }); },
  ]);
  const hM = H('M', 'Lege zuerst fest, wofür x steht. Übersetze dann den Text Stück für Stück in einen Term. Prüfe am Ende, ob deine Zahl zum Text passt.', null, 'Für die gesuchte Größe nimmst du x. Was im Text „mehr als“ oder „das Doppelte“ ist, schreibst du mit x.');
  S(S1, 'M', [
    () => { const a = zz(3, 6), b = zz(2, 9), s = zz(2, 9), d = (a - 1) * s - b, g = GL(`${a}x − ${b}`, `x + ${d}`);
      if (d < 1) return null;
      const w = ['', '', 'Das Doppelte', 'Das Dreifache', 'Das Vierfache', 'Das Fünffache', 'Das Sechsfache'][a];
      return gl(Z(`${w} einer Zahl, vermindert um ${b}, ist so groß wie die Zahl plus ${d}.`, 'Stelle eine Gleichung auf und löse sie.'), g, s, 'ergebnis', [[qt(d - b, a - 1), 'sub-addiert'], [qt(d + b, a + 1), 'gl-gegenoperation']], hM, { aufstellen: auf(`${a}x − ${b}`, ` = x + ${d}`, [[`${a} · (x − ${b})`, 'klammer-falsch-gesetzt'], [`${b} − ${a}x`, 'sub-addiert']]), antwort: antwort(`Die gesuchte Zahl ist ${s}.`, [[`Die gesuchte Zahl ist ${a * s - b}.`, 'gl-seitenwert-statt-x'], [`Die gesuchte Zahl ist ${s + 1}.`]]), nachweis: [ANTWORT()] }); },
    () => { const m = zz(2, 6), s = zz(3, 12), u = 4 * s + 2 * m, g = GL(`2x + 2 · (x + ${m})`, u);
      return gl(Z(`Ein Rechteck ist ${m} cm länger als breit.`, `Sein Umfang ist ${u} cm.`, 'Berechne die Länge.'), g, s, 'ergebnis', [[(u - m) / 4, 'verteilung-halb'], [u / 2 - m, 'umfang-halb']].filter(([w]) => ganz(w) && w !== s), hM, { bild: RECHTECK('x', `x + ${m}`), fuer: fuer('die Breite in cm', ['die Länge in cm', 'den Umfang in cm']), aufstellen: auf(`2x + 2 · (x + ${m})`, ` = ${u}`, [[`x + x + ${m}`, 'umfang-halb'], [`2x + 2x + ${m}`, 'verteilung-halb']]), antwort: antwort(`Das Rechteck ist ${s + m} cm lang.`, [[`Das Rechteck ist ${s} cm lang.`, 'gl-x-falsch-festgelegt'], [`Das Rechteck ist ${u / 2} cm lang.`, 'umfang-halb']]), nachweis: [ANTWORT(`x + ${m}`)] }); },
    () => { const a = zz(2, 5), b = zz(5, 30), s = -zz(1, 9), d = a * s + b, g = GL(`${a}x + ${b}`, zt2(d));
      if (d === 0) return null;
      return gl(Z('Ich denke mir eine Zahl.', `Ich multipliziere sie mit ${a} und addiere ${b}.`, `Ich erhalte ${zt2(d)}.`, 'Stelle eine Gleichung auf und löse sie.'), g, zt2(s), 'ergebnis', [[zt2(-s), 'vorzeichen-vergessen'], [qt(d + b, a), 'gl-gegenoperation']], hM, { aufstellen: auf(`${a}x + ${b}`, ` = ${zt2(d)}`, [[`${a} · (x + ${b})`, 'klammer-falsch-gesetzt']]), antwort: antwort(`Die Zahl ist ${zt2(s)}.`, [[`Die Zahl ist ${zt2(-s)}.`, 'vorzeichen-vergessen'], [`Die Zahl ist ${zt2(d)}.`, 'gl-seitenwert-statt-x']]), nachweis: [ANTWORT()] }); },
    () => { const a = zz(3, 6), b = zz(2, 9), s = zz(-6, 9), d = a * (s - b), g = GL(`${a} · (x − ${b})`, zt2(d));
      if (s === 0 || s === b) return null;
      return gl(Z('Ich denke mir eine Zahl.', `Ich subtrahiere ${b} und nehme das Ergebnis mal ${a}.`, `Ich erhalte ${zt2(d)}.`, `Dazu gehört die Gleichung ${g}.`, 'Löse sie und mache die Probe.'), g, zt2(s), 'kette', [[qt(d + b, a), 'verteilung-halb'], [zt2(d / a - b), 'gl-gegenoperation']], hM, { probe: true }); },
    () => { const s = zz(35, 43), z = 180 - 4 * s, g = GL(`x + 2x + x + ${z}`, 180);
      return gl(Z('Im Dreieck ist β doppelt so groß wie α.', `γ ist ${z}° größer als α.`, 'Berechne β.'), g, s, 'ergebnis', [[(180 - z) / 3, 'sach-schritt-vergessen']].filter(([w]) => ganz(w)), hM, { fuer: fuer('die Größe von α in Grad', ['die Größe von β in Grad', 'die Winkelsumme in Grad']), aufstellen: auf(`x + 2x + x + ${z}`, ' = 180', [[`x + 2x + ${z}`, 'sach-schritt-vergessen']]), antwort: antwort(`β ist ${2 * s}° groß.`, [[`β ist ${s}° groß.`, 'gl-x-falsch-festgelegt'], [`β ist ${s + z}° groß.`]]), nachweis: [ANTWORT('2x')] }); },
    () => { const a = zz(3, 7), b = zz(2, 12), s = zz(2, 15), d = (a - 1) * s + b, g = GL(`${a}x`, `x + ${d - b}`);
      const w = ['', '', '', 'Das Dreifache', 'Das Vierfache', 'Das Fünffache', 'Das Sechsfache', 'Das Siebenfache'][a];
      return gl(Z(`Im Heft: ${w} einer Zahl ist um ${d - b} größer als die Zahl.`, 'Stelle eine Gleichung auf und löse sie.', 'Gib hier nur die Zahl x ein.'), g, s, 'ergebnis', [[qt(d - b, a), 'sach-schritt-vergessen'], [qt(d - b, a + 1), 'gl-gegenoperation']], hM); },
  ]);
  const hE = H('E', 'Lege fest, wofür x steht, und drücke alle anderen Größen mit x aus. Prüfe die Lösung am Text, nicht nur an der Gleichung.');
  S(S1, 'E', [
    () => { const a = zz(3, 5), b = zz(2, 9), c = zz(1, 9), z = b + c, m = a - 1, g = GL(`${a}x − ${b}`, `x + ${c}`);
      if (z % m === 0) return null;
      const w = ['', '', '', 'Das Dreifache', 'Das Vierfache', 'Das Fünffache'][a];
      return gl(Z(`${w} einer Zahl, vermindert um ${b}, ist so groß wie die Zahl plus ${c}.`, 'Stelle eine Gleichung auf und löse sie.'), g, qt(z, m), 'ergebnis', [[qt(c - b, m), 'sub-addiert'], [qt(z, a + 1), 'gl-gegenoperation']], hE, { aufstellen: auf(`${a}x − ${b}`, ` = x + ${c}`, [[`${a} · (x − ${b})`, 'klammer-falsch-gesetzt']]), antwort: antwort(`Die Zahl ist ${qt(z, m)}.`, [[`Die Zahl ist ${qt(c - b, m)}.`, 'sub-addiert'], [`Die Zahl ist ${z}.`, 'sach-schritt-vergessen'], ['Es gibt keine solche Zahl.', 'gl-keine-loesung-null']]), nachweis: [ANTWORT()] }); },
    () => { const b = zz(3, 6), m = zz(1, 5), z = zz(2, 15) * 2 + 1, F = (z + 2 * m) * b / 2, g = GL(`${b} · (x + ${m})`, dz(F));
      if (!ganz(F * 2) || (F * 10) % 1 !== 0) return null;
      const s = z / 2;
      return gl(Z(`Ein Rechteck ist ${b} cm breit.`, `Seine Länge ist ${m} cm größer als x.`, `Der Flächeninhalt ist ${dz(F)} cm².`, 'Stelle eine Gleichung auf und berechne die Länge.'), g, dz(s), 'ergebnis', [[dz(F / b), 'gl-seitenwert-statt-x'], [dz((F - m) / b), 'verteilung-halb']], hE, { bild: RECHTECK(`x + ${m}`, b), aufstellen: auf(`${b} · (x + ${m})`, ` = ${dz(F)}`, [[`${b}x + ${m}`, 'verteilung-halb'], [`2 · ${b} + 2 · (x + ${m})`, 'umfang-flaeche-verwechselt']]), antwort: antwort(`Das Rechteck ist ${dz(s + m)} cm lang.`, [[`Das Rechteck ist ${dz(s)} cm lang.`, 'gl-x-falsch-festgelegt'], [`Das Rechteck ist ${dz(F / b + m)} cm lang.`]]), nachweis: [ANTWORT(`x + ${m}`)] }); },
    () => { const a = zz(2, 4), b = zz(2, 9), s = zz(2, 9), d = a * (s + b), k = kind(), w = ['', '', 'Das Doppelte', 'Das Dreifache', 'Das Vierfache'][a];
      return auswahl(Z(`„${w} der Summe aus einer Zahl und ${b} ist ${d}.“`, `${k} stellt dazu die Gleichung ${GL(`${a}x + ${b}`, d)} auf.`, 'Beurteile die Gleichung.'), [opt(`Falsch. Die Summe muss in Klammern: ${GL(`${a} · (x + ${b})`, d)}.`, true), opt('Richtig. Punkt vor Strich ist beachtet.', false, 'klammer-falsch-gesetzt'), opt(`Falsch. Richtig ist ${GL(`${a} + x + ${b}`, d)}.`, false, 'term-ungleichartig'), opt(`Falsch. Richtig ist ${GL(`${a}x`, d + b)}.`, false, 'gl-gegenoperation'), opt(`Richtig. ${s} ist die Lösung.`, false, 'gl-seitenwert-statt-x')], hE, { nachweis: [FREI('Die Summe wird als Ganzes vervielfacht')] }); },
    () => { const b = zz(2, 9), k = kind(), g = GL(`2x + ${2 * b}`, `2 · (x + ${b})`);
      return auswahl(Z(`${k} sagt: „Ich denke mir eine Zahl. Das Doppelte der Zahl plus ${2 * b} ist so groß wie das Doppelte der Summe aus der Zahl und ${b}.“`, 'Wähle die passende Aussage.'), [opt('Jede Zahl löst die Gleichung.', true), opt('x = 0', false, 'gl-keine-loesung-null'), opt('Keine Zahl löst die Gleichung.', false), opt(`x = ${b}`, false, 'verteilung-halb')], hE, { nachweis: [{ art: 'loesung', gleichung: g, verdeckt: true }] }); },
    () => { const a = zz(3, 6), b = zz(2, 9), c = zz(2, 9), z = c + a * b, m = a - 1, g = GL(`${a} · (x − ${b})`, `x + ${c}`);
      if (z % m === 0) return null;
      return gl(Z(`Im Heft: Ich subtrahiere von einer Zahl ${b} und nehme das Ergebnis mal ${a}.`, `So erhalte ich die Zahl plus ${c}.`, 'Stelle eine Gleichung auf und löse sie.', 'Gib hier nur die Zahl x ein.'), g, qt(z, m), 'ergebnis', [[qt(c + b, m), 'verteilung-halb'], [qt(c - a * b, m), 'minus-mal-minus']], hE); },
    () => { const m = zz(10, 40), sum = 3 * m + 3, g = GL('x + (x + 1) + (x + 2)', sum);
      return gl(Z(`Die Summe von drei aufeinanderfolgenden Zahlen ist ${sum}.`, 'x steht für die kleinste Zahl.', 'Stelle eine Gleichung auf und gib alle drei Zahlen an.'), g, m, 'ergebnis', [[m + 1, 'gl-x-falsch-festgelegt'], [sum / 3, 'gl-x-falsch-festgelegt'], [(sum - 1) / 3, 'sach-schritt-vergessen']].filter(([w]) => ganz(w) && w !== m), hE, { aufstellen: auf('x + (x + 1) + (x + 2)', ` = ${sum}`, [['3x', 'sach-schritt-vergessen'], ['x + x + 1 + 2', 'variable-als-gegenstand']]), antwort: antwort(`Die Zahlen sind ${m}, ${m + 1} und ${m + 2}.`, [[`Die Zahlen sind ${m + 1}, ${m + 2} und ${m + 3}.`, 'gl-x-falsch-festgelegt'], [`Die Zahlen sind ${m + 2}, ${m + 3} und ${m + 4}.`, 'sach-schritt-vergessen']]), nachweis: [ANTWORT()] }); },
  ]);

  // ================= S2: Sachsituationen mit Antwortsatz =================
  const hF2 = H('F', 'Die Gleichung steht schon da. Finde x und setze die Zahl in den Antwortsatz ein.', ['Ein Paket wiegt x kg. 2 · x + 3 = 11. Dann ist x = 4: Ein Paket wiegt 4 kg.', 'Ein Heft kostet x Euro. 3 · x = 12. Dann ist x = 4: Ein Heft kostet 4 Euro.'], 'Nimm zuerst das Gewicht weg. Teile dann durch die Zahl vor x.');
  S(S2, 'F', [
    () => { const a = zz(2, 3), s = zz(2, 5), b = zz(1, 5), d = a * s + b, g = GL(`${a} · x + ${b}`, d);
      if (d > 20) return null;
      return luecken(Z('Ein Paket wiegt x kg.', `${a} Pakete und ein Gewicht von ${b} kg wiegen ${d} kg.`, `Die Gleichung ist ${g}.`, 'Ergänze: Ein Paket wiegt {{a}} kg.'), { a: lk(s, [[d - b, 'sach-schritt-vergessen'], [d, 'gl-seitenwert-statt-x']]) }, hF2, { bild: waage(a, b, 0, d), nachweis: [LOES(g)] }); },
    () => { const a = zz(2, 5), s = zz(2, 4), d = a * s, g = GL(`${a} · x`, d);
      return auswahl(Z('Ein Heft kostet x Euro.', `${a} Hefte kosten ${d} Euro.`, `Die Gleichung ist ${g}.`, 'Wähle den passenden Antwortsatz.'), [opt(`Ein Heft kostet ${s} Euro.`, true), opt(`Ein Heft kostet ${d} Euro.`, false, 'gl-seitenwert-statt-x'), opt(`Ein Heft kostet ${d - a} Euro.`, false, 'gl-teilen-statt')], hF2, { bild: waage(a, 0, 0, d), nachweis: [WG(g), FREI(`x = ${s}`)] }); },
    () => { const a = zz(2, 3), s = zz(2, 5), b = zz(1, 4), d = a * s + b, g = GL(`${a} · x + ${b}`, d);
      if (d > 20) return null;
      return gl(Z('Ein Kürbis wiegt x kg.', `${a} Kürbisse und ${b} kg Äpfel wiegen ${d} kg.`, 'Die Waage zeigt das.', 'Gib das Gewicht eines Kürbisses an.'), g, s, 'ergebnis', [[d - b, 'sach-schritt-vergessen'], [d, 'gl-seitenwert-statt-x']], hF2, { bild: waage(a, b, 0, d), ergebnistext: 'Ein Kürbis wiegt x kg. Gib x an.' }); },
    () => { const s = zz(3, 5), b = zz(2, 4), d = 2 * s + b, k = kind();
      if (d > 20) return null;
      return probier(Z('Ein Kinoticket kostet x Euro.', `${k} zahlt für 2 Tickets und Popcorn für ${b} Euro zusammen ${d} Euro.`, 'Ergänze die Tabelle durch Probieren.'), `2 · x + ${b}`, String(d), [2, 3, 4, 5, 6], (x) => 2 * x + b, () => d, [[1, 2, 3], []], hF2, {}, (x) => [[2 + x + b, '1x1-addiert']]); },
    () => { const a = zz(2, 3), s = zz(2, 5), b = zz(1, 5), d = a * s + b, g = GL(`${a} · x + ${b}`, d), k = kind();
      if (d > 20 || s * (a - 1) === a || b === a) return null;
      return auswahl(Z('Eine Packung Saft kostet x Euro.', `${k} kauft ${a} Packungen und eine Tüte für ${b} Euro.`, `${Er(k)} zahlt ${d} Euro.`, 'Wähle die passende Gleichung.'), [opt(g, true), opt(GL(`x + ${a} + ${b}`, d), false, 'term-ungleichartig'), opt(GL(`${b} · x + ${a}`, d), false, 'begriffe-verwechselt')], hF2, { bild: waage(a, b, 0, d), nachweis: [{ art: 'passend', x: String(s) }, WG(g)] }); },
    () => { const a = 2, s = zz(2, 6), b = zz(1, 6), d = a * s + b, g = GL(`2 · x + ${b}`, d);
      if (d > 20) return null;
      return luecken(Z('Ein Buch wiegt x kg.', `2 Bücher und ein Gewicht von ${b} kg wiegen ${d} kg.`, `Nimm auf beiden Seiten ${b} kg weg: 2 · x = {{a}}`, 'Ein Buch wiegt {{b}} kg.'), { a: lk(d - b, [[d + b, 'gl-gegenoperation']]), b: lk(s, [[d - b - 2, 'gl-teilen-statt'], [d - b, 'sach-schritt-vergessen']]) }, hF2, { bild: waage(a, b, 0, d), nachweis: [LOES(g, 'b'), WG(g)] }); },
  ]);
  const hG2 = H('G', 'Die Gleichung gehört zum Text. Löse sie und prüfe dann: Wofür steht x? Danach schreibst du den Antwortsatz.', ['Ein Eis kostet x Euro. 4x + 3 = 15: x = 3. Ein Eis kostet 3 Euro.', 'Ein Buch kostet x Euro. 2x + 5 = 25: x = 10. Ein Buch kostet 10 Euro.'], 'Lies die Frage noch einmal. Antworte genau auf die Frage.');
  S(S2, 'G', [
    () => { const a = zz(2, 4), s = zz(2, 9), b = zz(2, 9), d = a * s + b, g = GL(lin(a, b), d), k = kind();
      return gl(Z('Ein Apfel wiegt x Gramm.', `${k} legt ${a} Äpfel und ein Gewicht von ${b} Gramm auf die Waage.`, `Die Waage zeigt ${d} Gramm. Die Gleichung ist ${g}.`.split('. ').join('.\n'), 'Löse sie durch Umformen.'), g, s, 'kette', [[d - b, 'sach-schritt-vergessen'], [d - b - a, 'gl-teilen-statt']], hG2, { bild: waage(a, b, 0, d), schritte: liste(`− ${b}`, `+ ${b}`, `: ${a}`, `· ${a}`), zeilen: 2, kettentext: KETTE_G, antwort: antwort(`Ein Apfel wiegt ${s} Gramm.`, [[`Ein Apfel wiegt ${d - b} Gramm.`, 'sach-schritt-vergessen'], [`Ein Apfel wiegt ${d} Gramm.`, 'gl-seitenwert-statt-x']]), nachweis: [ANTWORT()] }); },
    () => { const a = zz(3, 6), s = zz(2, 9), b = zz(2, 9), d = a * s + b, g = GL(lin(a, b), d);
      return luecken(Z('Ein Comic kostet x Euro.', `${a} Comics und ein Poster für ${b} Euro kosten ${d} Euro.`, `Die Gleichung ist ${g}.`, 'Ergänze: Ein Comic kostet {{a}} Euro.'), { a: lk(s, [[d - b, 'sach-schritt-vergessen'], [d - b - a, 'gl-teilen-statt']]) }, hG2, { bild: waage(a, b, 0, d), nachweis: [LOES(g)] }); },
    () => { const a = zz(3, 9), s = zz(2, 9), b = zz(2, 20), d = a * s + b;
      return auswahl(Z(`Ein Taxi kostet ${b} Euro Grundpreis und ${a} Euro pro Kilometer.`, `Eine Fahrt kostet ${d} Euro.`, 'x steht für die gefahrenen Kilometer.', 'Wähle die passende Gleichung.'), [opt(GL(lin(a, b), d), true), opt(GL(lin(b, a), d), false, 'begriffe-verwechselt'), opt(GL(`${a}x`, d), false, 'grundgebuehr-uebersehen')], hG2, { nachweis: [{ art: 'passend', x: String(s) }] }); },
    () => { const a = zz(2, 4), s = zz(2, 9), b = zz(2, 9), d = a * s + b, g = GL(lin(a, b), d);
      return gl(Z('Eine Melone wiegt x kg.', `${a} Melonen und ${b} kg Kartoffeln wiegen zusammen ${d} kg.`, `Die Gleichung ist ${g}.`, 'Löse sie durch Umformen.'), g, s, 'kette', [[d - b, 'sach-schritt-vergessen'], [d - b - a, 'gl-teilen-statt']], hG2, { bild: waage(a, b, 0, d), schritte: liste(`− ${b}`, `+ ${b}`, `: ${a}`, `· ${a}`), zeilen: 2, probe: true, kettentext: KETTE_G, antwort: antwort(`Eine Melone wiegt ${s} kg.`, [[`Eine Melone wiegt ${d - b} kg.`, 'sach-schritt-vergessen'], [`Eine Melone wiegt ${d} kg.`, 'gl-seitenwert-statt-x']]), nachweis: [ANTWORT()] }); },
    () => { const s = zz(8, 14), a = 3, g = GL('x + 3x', 4 * s), k = kind();
      return luecken(Z(`${k} ist x Jahre alt.`, `${k}s Mutter ist dreimal so alt.`, `Zusammen sind sie ${4 * s} Jahre alt.`, `Die Gleichung ist ${g}.`, `Ergänze: ${k} ist {{a}} Jahre alt.`, 'Die Mutter ist {{b}} Jahre alt.'), { a: lk(s, [[4 * s / 3, 'sach-schritt-vergessen']].filter(([w]) => ganz(w))), b: lk(a * s, [[4 * s - a, 'sach-schritt-vergessen'], [s, 'gl-x-falsch-festgelegt']]) }, hG2, { nachweis: [LOES(g), { art: 'ergebnis', gleichung: g, term: '3x', luecke: 'b' }] }); },
    () => { const p = zz(2, 6), n = zz(3, 8), b = zz(2, 9), d = n * p + b, k = kind(), m = zz(2, 5) * 2;
      if (m === n) return null;
      return auswahl(Z(`Ein Stift kostet x Euro. ${n} Stifte und ein Block für ${b} Euro kosten ${d} Euro.`.replace('. ', '.\n'), `Gefragt ist: Was kosten ${m} Stifte.`, `${k} löst die Gleichung und erhält x = ${p}.`, `${Er(k)} antwortet: ${m} Stifte kosten ${p} Euro.`, 'Beurteile die Antwort.'), [opt(`Falsch. ${p} Euro kostet ein Stift. ${m} Stifte kosten ${m * p} Euro.`, true), opt(`Richtig. Die Lösung ist x = ${p}.`, false, 'gl-x-falsch-festgelegt'), opt(`Falsch. ${m} Stifte kosten ${d} Euro.`, false, 'gl-seitenwert-statt-x')], hG2, { nachweis: [FREI('x ist der Preis eines Stifts; gefragt ist ein Vielfaches'), `${m} · ${p} = ${m * p}`] }); },
  ]);
  const hM2 = H('M', 'Gehe in vier Schritten vor: Lege fest, wofür x steht. Stelle die Gleichung auf. Löse sie. Antworte mit einem Satz, der zur Frage passt.', null, 'Beim Antwortsatz prüfst du: Ist x schon die gesuchte Größe, oder musst du noch etwas ausrechnen?');
  S(S2, 'M', [
    () => { const p = zz(2, 4), b = zz(3, 8), s = zz(4, 20), d = p * s + b;
      return gl(Z(`Ein Taxi kostet ${b} € Grundpreis und ${p} € pro Kilometer.`, `Eine Fahrt kostet ${d} €.`, 'Berechne, wie lang die Fahrt war.'), GL(`${p}x + ${b}`, d), s, 'ergebnis', [[qt(d, p), 'grundgebuehr-uebersehen'], [qt(d - b, b), 'begriffe-verwechselt']], hM2, { fuer: fuer('die gefahrenen Kilometer', ['den Preis der Fahrt in Euro', 'den Preis pro Kilometer']), aufstellen: auf(`${p}x + ${b}`, ` = ${d}`, [[`${b}x + ${p}`, 'begriffe-verwechselt'], [`${p}x`, 'grundgebuehr-uebersehen']]), antwort: antwort(`Die Fahrt war ${s} km lang.`, [[`Die Fahrt war ${d} km lang.`, 'gl-seitenwert-statt-x'], [`Die Fahrt war ${s + b} km lang.`, 'grundgebuehr-uebersehen']]), nachweis: [ANTWORT()] }); },
    () => { const s = zz(9, 14), m = zz(24, 32), sum = 2 * s + m, k = kind();
      return gl(Z(`${k} ist x Jahre alt.`, `Die Mutter ist ${m} Jahre älter.`, `Zusammen sind sie ${sum} Jahre alt.`, 'Berechne das Alter der Mutter.'), GL(`x + x + ${m}`, sum), s, 'ergebnis', [[sum - m, 'sach-schritt-vergessen'], [qt(sum, 2), 'sach-schritt-vergessen']].filter(([w]) => String(w) !== String(s)), hM2, { fuer: fuer(`das Alter von ${k} in Jahren`, ['das Alter der Mutter in Jahren', 'das Alter von beiden zusammen']), aufstellen: auf(`x + x + ${m}`, ` = ${sum}`, [[`x + ${m}`, 'sach-schritt-vergessen']]), antwort: antwort(`Die Mutter ist ${s + m} Jahre alt.`, [[`Die Mutter ist ${s} Jahre alt.`, 'gl-x-falsch-festgelegt'], [`Die Mutter ist ${sum} Jahre alt.`, 'gl-seitenwert-statt-x']]), nachweis: [ANTWORT(`x + ${m}`)] }); },
    () => { const n = zz(20, 28), bus = zz(3, 9) * 100, s = zz(4, 12) * 10, d = n * s + bus;
      return gl(Z(`Eine Klassenfahrt für ${n} Kinder kostet ${d} €.`, `Darin sind ${bus} € für den Bus.`, 'Der Rest wird gleich auf alle Kinder verteilt.', 'Berechne den Betrag pro Kind.'), GL(`${n}x + ${bus}`, d), s, 'ergebnis', [[qt(d, n), 'sach-schritt-vergessen'], [d - bus, 'sach-schritt-vergessen']], hM2, { fuer: fuer('den Betrag pro Kind in Euro', ['die Zahl der Kinder', 'die Kosten für den Bus']), aufstellen: auf(`${n}x + ${bus}`, ` = ${d}`, [[`${n}x`, 'sach-schritt-vergessen'], [`${n} · (x + ${bus})`, 'klammer-falsch-gesetzt']]), antwort: antwort(`Jedes Kind zahlt ${s} € für die Fahrt.`, [[`Jedes Kind zahlt ${dz(d / n)} € für die Fahrt.`, 'sach-schritt-vergessen'], [`Jedes Kind zahlt ${d - bus} € für die Fahrt.`, 'gl-seitenwert-statt-x']]), nachweis: [ANTWORT()] }); },
    () => { const start = zz(2, 8) * 10, s = zz(2, 6) * 5, w = zz(4, 8), end = -start + w * s, k = kind(), g = GL(`−${start} + ${w}x`, end);
      if (end <= 0) return null;
      return gl(Z(`${k}s Konto steht bei −${start} €.`, `${Er(k)} zahlt jede Woche denselben Betrag ein.`, `Nach ${w} Wochen hat ${Er(k).toLowerCase()} ${end} €.`, `Dazu gehört die Gleichung ${g}.`, 'Löse sie und mache die Probe.'), g, s, 'kette', [[qt(end - start, w), 'vorzeichen-vergessen'], [qt(end, w), 'sach-schritt-vergessen']], hM2, { probe: true, antwort: antwort(`${k} zahlt jede Woche ${s} € ein.`, [[`${k} zahlt jede Woche ${end} € ein.`, 'gl-seitenwert-statt-x'], [`${k} zahlt jede Woche ${qt(end - start, w)} € ein.`, 'vorzeichen-vergessen']]), nachweis: [ANTWORT()] }); },
    () => { const p = zz(2, 4), q = p + zz(1, 3), g0 = zz(2, 6), s = zz(3, 10), grund = (q - p) * s;
      if (grund < 4 || grund > 40) return null;
      return gl(Z(`Tarif A kostet ${grund} € im Monat und ${p} € pro Stunde.`, `Tarif B kostet nur ${q} € pro Stunde.`, 'Berechne, bei wie vielen Stunden beide gleich viel kosten.'), GL(`${grund} + ${p}x`, `${q}x`), s, 'ergebnis', [[qt(grund, q + p), 'gl-gegenoperation'], [grund, 'gl-seitenwert-statt-x']].filter(([w]) => String(w) !== String(s)), hM2, { fuer: fuer('die Zahl der Stunden', ['die Kosten von Tarif A', 'die Kosten von Tarif B']), aufstellen: auf(`${grund} + ${p}x`, ` = ${q}x`, [[`${grund}x + ${p}`, 'begriffe-verwechselt']]), antwort: antwort(`Bei ${s} Stunden kosten beide Tarife gleich viel.`, [[`Bei ${q * s} Stunden kosten beide Tarife gleich viel.`, 'gl-seitenwert-statt-x'], [`Bei ${s + g0} Stunden kosten beide Tarife gleich viel.`]]), nachweis: [ANTWORT()] }); },
    () => { const p = zz(3, 9), b = zz(10, 30), s = zz(5, 20), d = p * s + b;
      return gl(Z(`Im Heft: Ein Fitnessstudio kostet ${b} € Anmeldung und ${p} € pro Besuch.`, `Lena hat ${d} € bezahlt.`, 'Stelle eine Gleichung auf und berechne die Zahl der Besuche.', 'Gib hier nur x ein.'), GL(`${p}x + ${b}`, d), s, 'ergebnis', [[qt(d, p), 'grundgebuehr-uebersehen'], [d - b, 'sach-schritt-vergessen']], hM2); },
  ]);
  const hE2 = H('E', 'Lege x so fest, dass sich alle anderen Größen leicht mit x schreiben lassen. Prüfe am Ende, ob deine Antwort zur Frage passt und ob sie im Sachzusammenhang sinnvoll ist.');
  S(S2, 'E', [
    () => { const p = wahl([0.09, 0.12, 0.15]), g0 = wahl([4.95, 2.99, 5.99]), s = zz(5, 20) * 10, d = Math.round((p * s + g0) * 100) / 100;
      return gl(Z(`Ein Handytarif kostet ${dz(g0)} € im Monat und ${dz(p)} € pro Minute.`, `Im März zahlt Emre ${dz(d)} €.`, 'Berechne, wie viele Minuten Emre telefoniert hat.'), GL(`${dz(p)}x + ${dz(g0)}`, dz(d)), s, 'ergebnis', [[dz(d / p), 'grundgebuehr-uebersehen']], hE2, { fuer: fuer('die Zahl der Minuten', ['den Preis im März in Euro', 'den Grundpreis in Euro']), aufstellen: auf(`${dz(p)}x + ${dz(g0)}`, ` = ${dz(d)}`, [[`${dz(g0)}x + ${dz(p)}`, 'begriffe-verwechselt'], [`${dz(p)}x`, 'grundgebuehr-uebersehen']]), antwort: antwort(`Emre hat ${s} Minuten telefoniert.`, [[`Emre hat ${dz(d)} Minuten telefoniert.`, 'gl-seitenwert-statt-x'], [`Emre hat ${Math.round(d / p)} Minuten telefoniert.`, 'grundgebuehr-uebersehen']]), nachweis: [ANTWORT()] }); },
    () => { const s = zz(4, 12), m = zz(2, 6), u = 2 * s + 2 * (2 * s + m);
      return gl(Z(`Ein Garten ist ${m} m länger als doppelt so breit.`, `Für den Zaun rundherum braucht man ${u} m.`, 'Berechne Breite und Länge.'), GL(`2x + 2 · (2x + ${m})`, u), s, 'ergebnis', [[qt(u - m, 6), 'verteilung-halb'], [qt(u - 2 * m, 4), 'sach-schritt-vergessen']].filter(([w]) => w !== String(s)), hE2, { fuer: fuer('die Breite in m', ['die Länge in m', 'die Länge des Zauns in m']), aufstellen: auf(`2x + 2 · (2x + ${m})`, ` = ${u}`, [[`x + 2x + ${m}`, 'umfang-halb'], [`2x + 4x + ${m}`, 'verteilung-halb']]), antwort: antwort(`Der Garten ist ${s} m breit und ${2 * s + m} m lang.`, [[`Der Garten ist ${s} m breit und ${s + m} m lang.`, 'gl-x-falsch-festgelegt'], [`Der Garten ist ${s} m breit und ${2 * s} m lang.`, 'sach-schritt-vergessen']]), nachweis: [ANTWORT('2x + ' + m)] }); },
    () => { const n = zz(3, 6), p = zz(2, 5), b = zz(2, 9), d = n * p + b, k = kind();
      return auswahl(Z(`${n} Muffins und eine Kerze für ${b} € kosten ${d} €.`, `${k} schreibt: x steht für den Preis von allem.`, `${Er(k)} stellt auf: ${n}x + ${b} = x.`, 'Beurteile den Ansatz.'), [opt('Falsch. x muss für den Preis eines Muffins stehen. Der Gesamtpreis ist bekannt.', true), opt('Richtig. x darf für jede Größe stehen.', false, 'gl-x-falsch-festgelegt'), opt(`Falsch. Richtig ist ${n}x = ${d}.`, false, 'sach-schritt-vergessen'), opt(`Falsch. Richtig ist ${b}x + ${n} = ${d}.`, false, 'begriffe-verwechselt'), opt('Richtig. Die Gleichung hat eine Lösung.', false, 'gl-x-falsch-festgelegt')], hE2, { nachweis: [FREI('x steht für die gesuchte Größe, nicht für eine bekannte')] }); },
    () => { const p = zz(2, 5), a = zz(3, 9), b = a - zz(1, 2), g = GL(`${a} + ${p}x`, `${b} + ${p}x`);
      return auswahl(Z(`Tarif A kostet ${a} € Grundpreis und ${p} € pro Stunde.`, `Tarif B kostet ${b} € Grundpreis und ebenfalls ${p} € pro Stunde.`, 'Untersuche, wann beide gleich viel kosten.', 'Wähle die passende Aussage.'), [opt(`Keine Zahl löst die Gleichung: Tarif B ist immer ${a - b} € billiger.`, true), opt('x = 0', false, 'gl-keine-loesung-null'), opt('Jede Zahl löst die Gleichung.', false), opt(`x = ${a - b}`, false, 'gl-seitenwert-statt-x')], hE2, { nachweis: [{ art: 'loesung', gleichung: g, verdeckt: true }] }); },
    () => { const v1 = zz(3, 6), v2 = v1 + zz(2, 4), d = zz(2, 6) * (v2 - v1), s = d / (v2 - v1), [k, k2] = zweiKinder();
      return gl(Z(`Im Heft: ${k} hat ${d + v1 * 2} € und spart jede Woche ${v1} €.`, `${k2} hat ${v1 * 2} € und spart jede Woche ${v2} €.`, 'Stelle eine Gleichung auf.', 'Berechne die Wochen bis zum Gleichstand.', 'Gib hier nur x ein.'), GL(`${d + v1 * 2} + ${v1}x`, `${v1 * 2} + ${v2}x`), s, 'ergebnis', [[qt(d, v1 + v2), 'gl-gegenoperation']], hE2); },
    () => { const v1 = zz(3, 6), v2 = v1 + zz(2, 4), s = zz(4, 12), a0 = zz(10, 30) + (v2 - v1) * s, b0 = a0 - (v2 - v1) * s, [k, k2] = zweiKinder(), w = a0 + v1 * s;
      if (b0 < 0) return null;
      return gl(Z(`${k} hat ${a0} € und spart jede Woche ${v1} €.`, `${k2} hat ${b0} € und spart jede Woche ${v2} €.`, 'Berechne, wann beide gleich viel haben und wie viel das ist.'), GL(`${a0} + ${v1}x`, `${b0} + ${v2}x`), s, 'ergebnis', [[qt(a0 - b0, v1 + v2), 'gl-gegenoperation']], hE2, { fuer: fuer('die Zahl der Wochen', ['das Geld in Euro', 'den Unterschied in Euro']), aufstellen: auf(`${a0} + ${v1}x`, ` = ${b0} + ${v2}x`, [[`${a0}x + ${v1}`, 'begriffe-verwechselt']]), antwort: antwort(`Nach ${s} Wochen haben beide ${w} €.`, [[`Nach ${w} Wochen haben beide gleich viel.`, 'gl-seitenwert-statt-x'], [`Nach ${s + 1} Wochen haben beide ${w + v1} €.`]]), nachweis: [ANTWORT(), { art: 'frei', grund: `Wert ${w}` }] }); },
  ]);
}
