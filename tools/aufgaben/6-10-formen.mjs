// Aufgaben zu 6.10.1 bis 6.10.3: Dreieck, Parallelogramm und Trapez (ADR 0060).
// Die drei Unterkapitel sind gleich gebaut: Lernziel 1 berechnet den Flächeninhalt, Lernziel 2 sucht fehlende Größen und löst Sachaufgaben.
// Je Lernziel 24 Aufgaben auf E in vier Blöcken: Raster, Formel mit ganzen Zahlen, Dezimalzahlen und Einheiten, Begründen und Sachaufgaben.

import { sechs } from '../werkzeug.mjs';
import { zz, wahl, mische, Z, opt, auswahl, luecken, zuordnen, ordnen, kind, LF, Q, T, mz, mm, ganz, hE, flaeche, laenge, zahl, lk,
  NB, NF, NG, UM, FREI, URTEIL, FIGUREN, PAARE, FAKTOR, NAME, ECKEN, inhalt, ziehe, figur, ausdruck, rechnung, masseVon, inhaltFehler, stueck, spiegle, rasterBild, skizze, mass } from './6-10-flaechen.mjs';

const FORMEL = { dreieck: 'A = g · h : 2', parallelogramm: 'A = g · h', trapez: 'A = (a + c) · h : 2', rechteck: 'A = a · b' };
const lang = (x, f) => T(mm(x, f.e), f.e);
const AT = (f) => T(f.A, Q(f.e));
// Die Maße im Satz: „die Grundseite g = 8 cm und die Höhe h = 5 cm“. ohne: dieses Maß fehlt.
export function gegeben(f, ohne = null, mitA = false) {
  const t = { g: `die Grundseite g = ${lang(f.p.g, f)}`, h: `die Höhe h = ${lang(f.p.h, f)}`, a: `die Seite a = ${lang(f.p.a, f)}`, c: `die Seite c = ${lang(f.p.c, f)}` };
  const l = [...(mitA ? [`den Flächeninhalt A = ${T(f.A, Q(f.e))}`] : []), ...(f.form === 'trapez' ? ['a', 'c', 'h'] : ['g', 'h']).filter((n) => n !== ohne).map((n) => t[n])];
  return l.length > 1 ? `${l.slice(0, -1).join(', ')} und ${l.at(-1)}` : l[0];
}
export const MASSE = (form) => (form === 'trapez' ? ['a', 'c', 'h'] : ['g', 'h']);
export const ALLE = (form) => [...MASSE(form), 's'];
const tippFormel = (form) => hE({ dreieck: 'Im Dreieck gilt A = g · h : 2. Die Höhe steht senkrecht auf der Grundseite.', parallelogramm: 'Im Parallelogramm gilt A = g · h. Die Höhe steht senkrecht auf der Grundseite. Die schräge Seite brauchst du nicht.', trapez: 'Im Trapez gilt A = (a + c) · h : 2. Addiere zuerst die beiden parallelen Seiten.' }[form]);
const tippRaster = (form) => hE({ dreieck: 'Zähle die Grundseite und die Höhe an den Kästchen ab. Rechne dann A = g · h : 2.', parallelogramm: 'Zähle die Grundseite und die Höhe an den Kästchen ab. Die Höhe geht senkrecht nach oben. Rechne A = g · h.', trapez: 'Zähle die beiden parallelen Seiten und die Höhe an den Kästchen ab. Rechne A = (a + c) · h : 2.' }[form]);
const tippRueck = (form) => hE({ dreieck: 'Rechne rückwärts: Verdopple zuerst den Flächeninhalt. Teile dann durch die bekannte Länge.', parallelogramm: 'Rechne rückwärts: Teile den Flächeninhalt durch die bekannte Länge.', trapez: 'Rechne rückwärts: Verdopple zuerst den Flächeninhalt. Teile dann durch die Höhe oder durch a + c.' }[form]);
// Rückwärts rechnen: Gleichungen zum gesuchten Maß.
export function rueck(f, n) {
  const { form, p, e } = f, A2 = T(2 * f.A, Q(e));
  if (form === 'parallelogramm') return [`${AT(f)} : ${lang(n === 'h' ? p.g : p.h, f)} = ${lang(p[n], f)}`];
  if (form === 'dreieck') return [`2 · ${AT(f)} = ${A2}`, `${A2} : ${lang(n === 'h' ? p.g : p.h, f)} = ${lang(p[n], f)}`];
  const S = lang(p.a + p.c, f);
  if (n === 'h') return [`2 · ${AT(f)} = ${A2}`, `${lang(p.a, f)} + ${lang(p.c, f)} = ${S}`, `${A2} : ${S} = ${lang(p.h, f)}`];
  return [`2 · ${AT(f)} = ${A2}`, `${A2} : ${lang(p.h, f)} = ${S}`, `${S} − ${lang(n === 'c' ? p.a : p.c, f)} = ${lang(p[n], f)}`];
}
// Typische Fehler beim Rückwärtsrechnen (in mm).
export function rueckFehler(f, n) {
  const { form, p } = f, l = LF[f.e], andere = n === 'h' ? (form === 'trapez' ? p.a + p.c : p.g) : p.h;
  if (form === 'parallelogramm') return [[(2 * p[n]) * l, 'formel-verwechselt'], [f.A / 100, 'umfang-flaeche-verwechselt']];
  if (form === 'dreieck') return [[(p[n] / 2) * l, 'halbieren-vergessen'], [(f.A / (l * l) / 2 / andere) * l, 'halbieren-vergessen']];
  return n === 'h' ? [[(p.h / 2) * l, 'halbieren-vergessen'], [((2 * f.A) / (l * l) / p.a) * l, 'trapez-nur-eine-seite']] : [[(p.a + p.c) * l, 'sach-schritt-vergessen'], [((p.a + p.c) / 2 - (n === 'c' ? p.a : p.c)) * l, 'halbieren-vergessen']];
}
const suchMass = (form) => (form === 'trapez' ? 'c' : 'g');
// Alle Seiten beschriften (für den Umfang). null, wenn eine Seite kein genaues Maß hat.
export function seitenMasse(f, nurSchraeg = false) {
  const E = f.ecken, l = [];
  for (let i = 0; i < E.length; i++) { const p = E[i], q = E[(i + 1) % E.length], d = Math.hypot(q[0] - p[0], q[1] - p[1]);
    if (Math.abs(d * 10 - Math.round(d * 10)) > 1e-9) return null;
    if (!nurSchraeg || (p[0] !== q[0] && p[1] !== q[1])) l.push({ p, q, text: lang(Math.round(d * 10) / 10, f) }); }
  const summe = E.reduce((s, p, i) => s + Math.hypot(E[(i + 1) % E.length][0] - p[0], E[(i + 1) % E.length][1] - p[1]), 0);
  const teile = E.map((p, i) => lang(Math.round(Math.hypot(E[(i + 1) % E.length][0] - p[0], E[(i + 1) % E.length][1] - p[1]) * 10) / 10, f));
  return { masse: l, u: Math.round(summe * LF[f.e]), gleichung: `${teile.join(' + ')} = ${T(Math.round(summe * LF[f.e]), f.e)}` };
}
// Kleine Figur für Bilder mit mehreren Figuren am Raster.
export function klein(form) {
  if (form === 'dreieck') { const g = zz(2, 5); return figur(form, { g, h: zz(2, 4), s: zz(0, g) }); }
  if (form === 'parallelogramm') return figur(form, { g: zz(2, 4), h: zz(2, 4), s: zz(1, 2) });
  const c = zz(1, 3), s = zz(0, 1); return figur(form, { a: s + c + zz(s ? 0 : 1, 2), c, h: zz(2, 4), s });
}
const gleichePaare = (f, g) => JSON.stringify(f.p) === JSON.stringify(g.p);
export function dreiKleine(form, gleich) {
  for (let i = 0; i < 200; i++) {
    const a = klein(form), b = klein(form), c = klein(form);
    if (gleichePaare(a, b) || gleichePaare(a, c) || gleichePaare(b, c)) continue;
    if (gleich ? a.A !== b.A || c.A === a.A : new Set([a.A, b.A, c.A]).size < 3) continue;
    const fs = mische([a, b, c]), bild = rasterBild(fs.map((f, k) => stueck(f, { hoehe: false, n: 'ABC'[k] })));
    if (bild) return { fs, bild };
  }
  return null;
}
// Antworten als Rechnung: [text, fehlvorstellung]
export function rechnungen(f) {
  const t = (x) => lang(x, f), { p } = f;
  if (f.form === 'dreieck') return [[`${t(p.g)} · ${t(p.h)}`, 'halbieren-vergessen'], [`(${t(p.g)} + ${t(p.h)}) · 2`, 'umfang-flaeche-verwechselt'], [`${t(p.g)} · ${t(p.h)} · 2`, 'halbieren-vergessen']];
  if (f.form === 'parallelogramm') return [[`${t(p.g)} · ${t(p.h)} : 2`, 'formel-verwechselt'], [`2 · (${t(p.g)} + ${t(p.h)})`, 'umfang-flaeche-verwechselt'], [`${t(p.g)} + ${t(p.h)}`, 'umfang-flaeche-verwechselt']];
  return [[`(${t(p.a)} + ${t(p.c)}) · ${t(p.h)}`, 'halbieren-vergessen'], [`${t(p.a)} · ${t(p.h)} : 2`, 'trapez-nur-eine-seite'], [`${t(p.a)} + ${t(p.c)} + ${t(p.h)}`, 'umfang-flaeche-verwechselt']];
}
// Maße als Antwort: „g = 6 cm, h = 8 cm“
export const paarText = (form, p, e) => MASSE(form).map((n) => `${n} = ${T(mm(p[n], e), e)}`).join(', ');
export function paare(form, e) {
  const P = wahl([24, 36, 48, 60, 72]), teiler = (n) => [2, 3, 4, 5, 6, 8, 9, 10, 12].filter((d) => n % d === 0 && n / d >= 2 && n / d <= 24);
  const zerlege = (prod) => { const h = wahl(teiler(prod)), x = prod / h; if (form !== 'trapez') return { g: x, h }; if (x < 3) return null; const c = zz(1, Math.floor((x - 1) / 2)); return { a: x - c, c, h }; };
  const zwei = form === 'parallelogramm' ? P : P / 2;
  // Richtig ist, wessen Produkt g · h (im Trapez (a + c) · h) gleich P ist; A ist P : 2, im Parallelogramm P.
  const A = inhalt(form, zerlege(P) ?? { g: 1, h: P, a: 1, c: 1 }, e), liste = [], sehen = new Set();
  const dazu = (p, richtig, fv) => { if (!p) return; const t = paarText(form, p, e); if (sehen.has(t) || (inhalt(form, p, e) === inhalt(form, { g: P, h: 1, a: P / 2, c: P / 2 }, e)) !== richtig) return; sehen.add(t); liste.push(opt(t, richtig, fv)); };
  for (let i = 0; i < 20 && liste.length < 2; i++) dazu(zerlege(P), true);
  for (let i = 0; i < 20 && liste.length < 3; i++) dazu(zerlege(form === 'parallelogramm' ? 2 * P : P / 2), false, form === 'parallelogramm' ? 'formel-verwechselt' : 'halbieren-vergessen');
  for (let i = 0; i < 20 && liste.length < 4; i++) dazu(zerlege(P + wahl([6, 12, -6])), false);
  if (form === 'trapez') for (let i = 0; i < 20 && liste.length < 5; i++) { const h = wahl(teiler(P)), a = P / h; if (a > 2) dazu({ a, c: zz(1, a - 1), h }, false, 'trapez-nur-eine-seite'); }
  if (liste.length < 4 || liste.filter((o) => o.richtig).length < 2) return null;
  return { A: inhalt(form, { g: P, h: 1, a: P / 2, c: P / 2 }, e), liste, zwei, A0: A };
}
export const FAKTOREN = {
  dreieck: [['Die Grundseite wird verdoppelt. Die Höhe bleibt gleich.', 2], ['Die Grundseite und die Höhe werden beide verdoppelt.', 4], ['Die Grundseite wird verdoppelt. Die Höhe wird halbiert.', 1], ['Die Höhe wird halbiert. Die Grundseite bleibt gleich.', 0.5], ['Die Höhe wird verdreifacht. Die Grundseite bleibt gleich.', 3]],
  trapez: [['Die Höhe wird verdoppelt. Die Seiten a und c bleiben gleich.', 2], ['Die Seiten a und c werden beide verdoppelt. Die Höhe bleibt gleich.', 2], ['Die Seiten a und c und die Höhe werden verdoppelt.', 4], ['Die Höhe wird halbiert. Die Seiten a und c bleiben gleich.', 0.5], ['Die Seiten a und c werden beide verdoppelt. Die Höhe wird halbiert.', 1]],
};
FAKTOREN.parallelogramm = FAKTOREN.dreieck;
export const FAKTOREN_RUECK = {
  dreieck: [['Der Flächeninhalt soll gleich bleiben. Die Grundseite wird verdoppelt.', 0.5], ['Der Flächeninhalt soll gleich bleiben. Die Grundseite wird halbiert.', 2], ['Der Flächeninhalt soll sich verdoppeln. Die Grundseite bleibt gleich.', 2], ['Der Flächeninhalt soll sich vervierfachen. Die Grundseite wird verdoppelt.', 2], ['Der Flächeninhalt soll sich verdoppeln. Die Grundseite wird auch verdoppelt.', 1]],
  trapez: [['Der Flächeninhalt soll gleich bleiben. Die Seiten a und c werden beide verdoppelt.', 0.5], ['Der Flächeninhalt soll gleich bleiben. Die Seiten a und c werden beide halbiert.', 2], ['Der Flächeninhalt soll sich verdoppeln. Die Seiten a und c bleiben gleich.', 2], ['Der Flächeninhalt soll sich vervierfachen. Die Seiten a und c werden beide verdoppelt.', 2], ['Der Flächeninhalt soll sich verdoppeln. Die Seiten a und c werden auch verdoppelt.', 1]],
};
FAKTOREN_RUECK.parallelogramm = FAKTOREN_RUECK.dreieck;
const WORTE = (subjekt) => [[2, `${subjekt} verdoppelt sich.`], [4, `${subjekt} vervierfacht sich.`], [0.5, `${subjekt} halbiert sich.`], [1, `${subjekt} bleibt gleich.`], [3, `${subjekt} verdreifacht sich.`]];
export function faktorAufgabe(text, k, subjekt, tipp) {
  const o = WORTE(subjekt).filter(([x]) => x !== 3 || k === 3).map(([x, t]) => opt(t, x === k));
  return auswahl(text, o, hE(tipp), { nachweis: [FAKTOR(k)] });
}
// Sachzusammenhänge: Alltag und Burg (Grilling Q14).
export const SACH = {
  dreieck: { alltag: [['Ein Wimpel hat die Form von einem Dreieck.', 'cm', 'Wimpel'], ['Ein Segel hat die Form von einem Dreieck.', 'm', 'Segel'], ['Der Giebel von einem Haus hat die Form von einem Dreieck.', 'm', 'Giebel'], ['Ein Beet in der Gartenecke hat die Form von einem Dreieck.', 'm', 'Beet'], ['Ein Verkehrsschild hat die Form von einem Dreieck.', 'cm', 'Schild']],
    burg: [['Über dem Burgtor hängt eine Fahne. Sie hat die Form von einem Dreieck.', 'm', 'Fahne'], ['Das Dach vom Burgturm hat vier gleiche Seitenflächen. Jede ist ein Dreieck.', 'm', 'Seitenfläche']], viele: ['Wimpel', 'cm', 'Für die Wimpelkette am Burgtor näht {k} {n} gleiche Wimpel. Jeder Wimpel ist ein Dreieck.'], feld: 'Ein Feld vor der Burg hat die Form von einem Dreieck.' },
  parallelogramm: { alltag: [['Ein Parkplatz hat die Form von einem Parallelogramm.', 'm', 'Parkplatz'], ['Ein Beet hat die Form von einem Parallelogramm.', 'm', 'Beet'], ['Eine Fliese hat die Form von einem Parallelogramm.', 'cm', 'Fliese'], ['Ein Stück Stoff hat die Form von einem Parallelogramm.', 'cm', 'Stoff'], ['Eine Fensterscheibe im Treppenhaus hat die Form von einem Parallelogramm.', 'dm', 'Scheibe']],
    burg: [['Im Wappen der Burg liegt ein schräger Balken. Er hat die Form von einem Parallelogramm.', 'cm', 'Balken'], ['Die Rampe zum Burgtor hat eine Seitenwand. Sie hat die Form von einem Parallelogramm.', 'm', 'Seitenwand']], viele: ['Fliesen', 'cm', 'Im Rittersaal liegen {n} gleiche Fliesen in einer Reihe. Jede Fliese ist ein Parallelogramm.'], feld: 'Eine Wiese unter der Burg hat die Form von einem Parallelogramm.' },
  trapez: { alltag: [['Eine Dachfläche hat die Form von einem Trapez.', 'm', 'Dachfläche'], ['Ein Grundstück hat die Form von einem Trapez.', 'm', 'Grundstück'], ['Eine Tischplatte hat die Form von einem Trapez.', 'cm', 'Tischplatte'], ['Die Seitenwand von einem Hochbeet hat die Form von einem Trapez.', 'cm', 'Seitenwand'], ['Ein Beet hat die Form von einem Trapez.', 'm', 'Beet']],
    burg: [['Der Burggraben hat im Querschnitt die Form von einem Trapez.', 'm', 'Querschnitt'], ['Die Zugbrücke der Burg hat die Form von einem Trapez.', 'm', 'Zugbrücke']], viele: ['Bretter', 'cm', 'Für das Burgmodell sägt {k} {n} gleiche Bretter. Jedes Brett ist ein Trapez.'], feld: 'Ein Acker neben der Burg hat die Form von einem Trapez.' },
};
// Nicht zu große Zahlen für Sachaufgaben in Metern oder Zentimetern.
export const sachFigur = (form, e, o = {}) => ziehe(form, { e, max: 8, ...(e === 'cm' ? { mal: wahl([2, 5]) } : {}), ...o });

// ================= Lernziel 1: Flächeninhalt berechnen =================
export function berechnen(LZ, form) {
  const F = NAME[form], recht = form === 'parallelogramm' ? 'stumpf' : 'recht';
  const einBild = (f, o) => skizze([stueck(f, { zeige: ALLE(form), ...o })], f.e);
  sechs(LZ, 'E', [
    // ----- Block 1: maßstäblich auf dem Raster -----
    () => { const f = ziehe(form, { raster: true }); if (!f) return null; const bild = rasterBild([stueck(f, { hoehe: false })]); if (!bild) return null;
      return flaeche(Z(`Das Bild zeigt ${F.ein} auf dem Raster.`, 'Bestimme den Flächeninhalt.'), f.A, 'cm', inhaltFehler(f), tippRaster(form), { bild, nachweis: [rechnung(f), NB('inhalt', AT(f))] }); },
    () => { const f = ziehe(form, { raster: true }); if (!f) return null; const bild = rasterBild([stueck(f)]); if (!bild) return null; const p = f.p;
      const zeilen = form === 'trapez' ? ['Seite unten: a = {{a}} cm', 'Seite oben: c = {{c}} cm', 'Höhe: h = {{h}} cm'] : ['Grundseite: g = {{g}} cm', 'Höhe: h = {{h}} cm'];
      const werte = Object.fromEntries(MASSE(form).map((n) => [n, lk(p[n])]));
      return luecken(Z(`Das Bild zeigt ${F.ein} auf dem Raster.`, 'Lies die Maße ab und berechne den Flächeninhalt.', ...zeilen, 'Flächeninhalt: A = {{A}} cm²'), { ...werte, A: lk(mz(f.A, 'cm²'), inhaltFehler(f).map(([w, fv]) => [mz(w, 'cm²'), fv])) }, tippRaster(form), { bild, nachweis: [rechnung(f), NB('inhalt', AT(f))] }); },
    () => { const f = ziehe(form, { raster: true, art: recht }); if (!f) return null; const bild = rasterBild([spiegle(stueck(f, { hoehe: false }))]); if (!bild) return null;
      return flaeche(Z(`Das Bild zeigt ${F.ein} auf dem Raster.`, 'Bestimme den Flächeninhalt.'), f.A, 'cm', inhaltFehler(f), tippRaster(form), { bild, nachweis: [rechnung(f), NB('inhalt', AT(f))] }); },
    () => { const d = dreiKleine(form, true); if (!d) return null; const A = d.fs.find((f, i) => d.fs.some((g, k) => k !== i && g.A === f.A)).A;
      return auswahl(Z(`Das Bild zeigt drei ${F.pl} auf dem Raster.`, `Kreuze alle Figuren an, die den Flächeninhalt ${T(A, 'cm²')} haben.`), d.fs.map((f, k) => opt('ABC'[k], f.A === A)), tippRaster(form), { mehrfach: true, bild: d.bild, nachweis: [...d.fs.map((f, k) => NB('inhalt', AT(f), 'ABC'[k])), FIGUREN(T(A, 'cm²'))] }); },
    () => { const f = ziehe(form, { raster: true }); if (!f) return null; const bild = rasterBild([stueck(f)]); if (!bild) return null;
      return auswahl(Z(`Das Bild zeigt ${F.ein} auf dem Raster.`, 'Kreuze die Rechnung für den Flächeninhalt an.'), [opt(`A = ${ausdruck(f)}`, true), ...rechnungen(f).map(([t, fv]) => opt(`A = ${t}`, false, fv))], tippFormel(form), { bild, nachweis: [rechnung(f), NB('inhalt', AT(f))] }); },
    () => { const d = dreiKleine(form, false); if (!d) return null; const folge = d.fs.map((f, k) => ['ABC'[k], f.A]).sort((x, y) => x[1] - y[1]).map((x) => x[0]);
      return ordnen(Z(`Das Bild zeigt drei ${F.pl} auf dem Raster.`, 'Ordne die Figuren nach dem Flächeninhalt.', 'Beginne mit dem kleinsten Flächeninhalt.'), folge, tippRaster(form), { bild: d.bild, nachweis: d.fs.map((f, k) => NB('inhalt', AT(f), 'ABC'[k])) }); },
    // ----- Block 2: Formel mit ganzen Zahlen an der Skizze -----
    () => { const f = ziehe(form); if (!f) return null;
      return flaeche(Z(`Das Bild zeigt ${F.ein}.`, 'Berechne den Flächeninhalt.'), f.A, 'cm', inhaltFehler(f), tippFormel(form), { bild: einBild(f), nachweis: [rechnung(f), NB('inhalt', AT(f))] }); },
    () => { const f = ziehe(form); if (!f) return null; const p = f.p, sl = f.sl ? [[f.sl, 'hoehe-schraege-seite']] : [];
      const zeile = form === 'dreieck' ? 'A = {{g}} cm · {{h}} cm : 2 = {{A}} cm²' : form === 'parallelogramm' ? 'A = {{g}} cm · {{h}} cm = {{A}} cm²' : 'A = ({{a}} cm + {{c}} cm) · {{h}} cm : 2 = {{A}} cm²';
      const werte = form === 'trapez' ? { a: lk(p.a, sl), c: lk(p.c, sl), h: lk(p.h, sl) } : { g: lk(p.g, sl), h: lk(p.h, sl) };
      return luecken(Z(`Berechne den Flächeninhalt ${F.des}.`, 'Setze die Maße in die Formel ein.', zeile), { ...werte, A: lk(mz(f.A, 'cm²'), inhaltFehler(f).map(([w, fv]) => [mz(w, 'cm²'), fv])) }, tippFormel(form),
        { bild: einBild(f), reihenfolgeEgal: form === 'trapez' ? ['a', 'c'] : ['g', 'h'], nachweis: [rechnung(f), NB('inhalt', AT(f))] }); },
    () => { const f = ziehe(form, { e: wahl(['dm', 'm']) }); if (!f) return null;
      return flaeche(Z(`${F.ein[0].toUpperCase()}${F.ein.slice(1)} hat ${gegeben(f)}.`, 'Berechne den Flächeninhalt.'), f.A, f.e, inhaltFehler(f), tippFormel(form), { nachweis: [rechnung(f), NF(form, masseVon(f), 'inhalt', AT(f))] }); },
    () => { const f = ziehe(form); if (!f || !f.sl) return null; const kn = kind(), t = (x) => lang(x, f), p = f.p, stimmt = zz(1, 3) === 1;
      const [falsch, wert, fv] = form === 'dreieck' ? [`${t(p.g)} · ${t(p.h)}`, 2 * f.A, 'halbieren-vergessen'] : form === 'parallelogramm' ? [`${t(p.g)} · ${t(f.sl)}`, p.g * f.sl * 100, 'hoehe-schraege-seite'] : [`(${t(p.a)} + ${t(p.c)}) · ${t(p.h)}`, 2 * f.A, 'halbieren-vergessen'];
      const andere = inhaltFehler(f).map(([w]) => w).filter((w) => w !== wert && ganz(w));
      if (!andere.length || !ganz(wert)) return null;
      return auswahl(Z(`${kn} berechnet den Flächeninhalt ${F.des}:`, `A = ${stimmt ? ausdruck(f) : falsch} = ${T(stimmt ? f.A : wert, 'cm²')}`, 'Prüfe die Rechnung.'),
        stimmt ? [opt('Die Rechnung stimmt.', true), opt(`Die Rechnung stimmt nicht. Richtig sind ${T(wert, 'cm²')}.`, false, fv), opt(`Die Rechnung stimmt nicht. Richtig sind ${T(andere[0], 'cm²')}.`)]
          : [opt('Die Rechnung stimmt.', false, fv), opt(`Die Rechnung stimmt nicht. Richtig sind ${AT(f)}.`, true), opt(`Die Rechnung stimmt nicht. Richtig sind ${T(andere[0], 'cm²')}.`)],
        tippFormel(form), { bild: einBild(f), nachweis: [rechnung(f), NB('inhalt', AT(f)), URTEIL(stimmt, stimmt ? null : AT(f))] }); },
    () => { const [satz] = wahl(SACH[form].alltag.filter((x) => x[1] === 'm')), f = ziehe(form, { e: 'm' }); if (!f) return null;
      return flaeche(Z(satz, 'Das Bild zeigt die Maße.', 'Berechne den Flächeninhalt.'), f.A, 'm', inhaltFehler(f), tippFormel(form), { bild: skizze([spiegle(stueck(f, { zeige: ALLE(form) }))], 'm'), nachweis: [rechnung(f), NB('inhalt', AT(f))] }); },
    () => { const d = paare(form, 'cm'); if (!d) return null;
      return auswahl(Z(`Gesucht sind ${F.pl} mit dem Flächeninhalt ${T(d.A, 'cm²')}.`, `Kreuze alle ${F.pl} an, die passen.`), d.liste, tippFormel(form), { mehrfach: true, nachweis: [PAARE(form, T(d.A, 'cm²'))] }); },
    // ----- Block 3: Dezimalzahlen und gemischte Einheiten -----
    () => { const f = ziehe(form, { mal: wahl([0.5, 1.5]) }); if (!f) return null;
      return flaeche(Z(`Das Bild zeigt ${F.ein}.`, 'Berechne den Flächeninhalt.'), f.A, 'cm', inhaltFehler(f), tippFormel(form), { bild: einBild(f), nachweis: [rechnung(f), NB('inhalt', AT(f))] }); },
    () => { const f = form === 'dreieck' ? ziehe(form, { art: 'stumpf', mal: wahl([1, 0.5]) }) : ziehe(form, { art: form === 'trapez' ? 'recht' : 'spitz', mal: 1.5, e: 'dm' }); if (!f) return null;
      const st = stueck(f, { zeige: ALLE(form) });
      return flaeche(Z(form === 'dreieck' ? 'Das Dreieck hat einen stumpfen Winkel. Die Höhe liegt außerhalb.' : `Das Bild zeigt ${F.ein}.`, 'Berechne den Flächeninhalt.'), f.A, f.e, inhaltFehler(f),
        hE(form === 'dreieck' ? 'Auch wenn die Höhe außerhalb liegt, gilt A = g · h : 2. Die Grundseite ist nur die Seite vom Dreieck, nicht die Verlängerung.' : tippFormel(form).tipp), { bild: skizze([form === 'dreieck' ? st : spiegle(st)], f.e), nachweis: [rechnung(f), NB('inhalt', AT(f))] }); },
    () => { const f = ziehe(form, { mal: wahl([5, 10]), max: 8 }); if (!f) return null; const u = form === 'trapez' ? 'a' : 'g', dm = T(mm(f.p[u], 'cm'), 'dm');
      const text = gegeben(f).replace(`${u} = ${lang(f.p[u], f)}`, `${u} = ${dm}`), mischFehler = [[Math.round(f.A / 10), 'einheiten-gemischt-multipliziert']];
      return flaeche(Z(`${F.ein[0].toUpperCase()}${F.ein.slice(1)} hat ${text}.`, 'Berechne den Flächeninhalt in cm².'), f.A, 'cm', [...mischFehler, ...inhaltFehler(f)], hE('Die Längen haben verschiedene Einheiten. Wandle zuerst alles in cm um: 1 dm = 10 cm.'),
        { verlangt: true, nachweis: [`${dm} = ${lang(f.p[u], f)}`, rechnung(f), NF(form, masseVon(f), 'inhalt', AT(f))] }); },
    () => { const [text, k] = wahl(FAKTOREN[form]);
      return faktorAufgabe(Z(`${F.ein[0].toUpperCase()}${F.ein.slice(1)} wird verändert:`, text, 'Gib an, wie sich der Flächeninhalt ändert.'), k, 'Er', 'Setze einfache Zahlen ein und vergleiche: zum Beispiel erst g = 4 cm und h = 2 cm, dann die veränderten Maße.'); },
    () => { const fs = []; for (let i = 0; i < 60 && fs.length < 3; i++) { const f = ziehe(form, { mal: wahl([0.5, 1.5]) }); if (f && !fs.some((g) => g.A === f.A || ausdruck(g) === ausdruck(f))) fs.push(f); } if (fs.length < 3) return null;
      return zuordnen(Z(`Die Rechnungen gehören zu drei ${F.pln}.`, 'Ordne jeder Rechnung den Flächeninhalt zu.'), fs.map((f) => [ausdruck(f), AT(f)]), tippFormel(form), { nachweis: fs.map(rechnung) }); },
    () => { const f = ziehe(form, { mal: 10, max: 8 }); if (!f) return null; const dm = T(f.A, 'dm²'); if (/,\d{3}/.test(dm)) return null;
      return flaeche(Z(`${F.ein[0].toUpperCase()}${F.ein.slice(1)} hat ${gegeben(f)}.`, 'Berechne den Flächeninhalt in dm².'), f.A, 'dm', [[f.A * 10, 'umrechnungszahl-flaeche'], [f.A / 10, 'umrechnungszahl-flaeche'], ...inhaltFehler(f)], hE('Rechne zuerst in cm². Wandle dann um: 100 cm² = 1 dm².'),
        { verlangt: true, nachweis: [rechnung(f), NF(form, masseVon(f), 'inhalt', AT(f)), `${AT(f)} = ${dm}`] }); },
    // ----- Block 4: Begründen, Fehlersuche, Sachaufgaben -----
    () => { const f = ziehe(form, { art: 'spitz' }); if (!f || !f.sl) return null; const namen = mische(form === 'trapez' ? ['w', 'x', 'y', 'z'] : ['x', 'y', 'z']);
      const N = Object.fromEntries(ALLE(form).map((n, i) => [n, namen[i]])); N.b = N.s;
      const und = (l) => (l.length > 2 ? `${l.slice(0, -1).join(', ')} und ${l.at(-1)}` : l.join(' und ')), sortiert = (l) => und([...l].sort());
      const richtig = MASSE(form).map((n) => N[n]), mitSchraeg = MASSE(form).map((n) => (n === 'h' ? N.s : N[n])), ohneGrund = [N.h, N.s, ...(form === 'trapez' ? [N.c] : [])];
      return auswahl(Z(`Im Bild sind Strecken ${F.des} mit Buchstaben benannt.`, 'Kreuze an, welche Strecken du für den Flächeninhalt brauchst.'), [opt(sortiert(richtig), true), opt(sortiert(mitSchraeg), false, 'hoehe-schraege-seite'), opt(sortiert(ohneGrund))], tippFormel(form),
        { bild: skizze([stueck(f, { zeige: ALLE(form), buchstaben: true, namen: N })]), nachweis: [NB('inhalt', AT(f)), FREI('Für den Flächeninhalt zählen die Grundseite (im Trapez beide parallelen Seiten) und die Höhe, nicht die schräge Seite.')] }); },
    () => { const f = ziehe(form); if (!f || !f.sl) return null; const kn = kind(), t = (x) => lang(x, f), p = f.p;
      const [falsch, wert, fv, grund] = form === 'dreieck' ? [`${t(p.g)} · ${t(f.sl)} : 2`, (p.g * f.sl * 100) / 2, 'hoehe-schraege-seite', `${kn} hat die schräge Seite statt der Höhe genommen.`]
        : form === 'parallelogramm' ? [`${t(p.g)} · ${t(p.h)} : 2`, f.A / 2, 'formel-verwechselt', `${kn} hat durch 2 geteilt. Das gilt nur im Dreieck.`] : [`(${t(p.a)} + ${t(p.c)}) · ${t(f.sl)} : 2`, ((p.a + p.c) * f.sl * 100) / 2, 'hoehe-schraege-seite', `${kn} hat die schräge Seite statt der Höhe genommen.`];
      if (!ganz(wert) || wert === f.A) return null; const anders = inhaltFehler(f).map(([w]) => w).find((w) => w !== wert); if (!anders) return null;
      return auswahl(Z(`${kn} berechnet den Flächeninhalt ${F.des}:`, `A = ${falsch} = ${T(wert, 'cm²')}`, 'Prüfe die Rechnung.'),
        [opt('Die Rechnung stimmt.', false, fv), opt(`Die Rechnung stimmt nicht. ${grund} Richtig sind ${AT(f)}.`, true), opt(`Die Rechnung stimmt nicht. ${kn} hat sich verrechnet. Richtig sind ${T(anders, 'cm²')}.`)], tippFormel(form),
        { bild: einBild(f), nachweis: [rechnung(f), NB('inhalt', AT(f)), URTEIL(false, AT(f))] }); },
    () => { const [satz, e] = wahl(SACH[form].alltag), f = sachFigur(form, e, e === 'cm' ? {} : { mal: wahl([1, 0.5]) }); if (!f) return null;
      return flaeche(Z(satz, `Gegeben sind ${gegeben(f)}.`, 'Berechne den Flächeninhalt.'), f.A, e, inhaltFehler(f), tippFormel(form), { nachweis: [rechnung(f), NF(form, masseVon(f), 'inhalt', AT(f))] }); },
    () => { const [satz] = wahl(SACH[form].alltag.filter((x) => x[1] === 'm')), f = ziehe(form, { e: 'm', max: 8 }); if (!f) return null; const A = f.A / 1e6, k = wahl([2, 3, 4, 5, 6].filter((d) => A % d === 0 && A / d > 1)); if (!k) return null;
      const was = ['Eine Rolle Folie', 'Rollen'];
      return zahl(Z(satz, `Gegeben sind ${gegeben(f)}.`, 'Die Fläche wird ganz mit Folie abgedeckt.', `${was[0]} reicht für ${k} m².`, `Berechne, wie viele ${was[1]} man braucht.`), A / k, [[(2 * A) / k, 'halbieren-vergessen'], [A, 'sach-schritt-vergessen'], [A / k / 2, 'formel-verwechselt']],
        hE('Berechne zuerst den Flächeninhalt. Teile ihn dann durch die Fläche, für die ein Stück reicht.'), { nachweis: [rechnung(f), NF(form, masseVon(f), 'inhalt', AT(f)), `${AT(f)} : ${k} m² = ${A / k}`] }); },
    () => { const [satz, e] = wahl(SACH[form].burg), f = ziehe(form, { e, max: 8 }); if (!f) return null;
      return flaeche(Z(satz, 'Berechne den Flächeninhalt.'), f.A, e, inhaltFehler(f), tippFormel(form), { bild: skizze([stueck(f, { zeige: ALLE(form) })], e), nachweis: [rechnung(f), NB('inhalt', AT(f))] }); },
    () => { const f = ziehe(form, { raster: true }); if (!f) return null; const { g, h, s, a, c } = f.p;
      const [geist, extra, text, antworten] = form === 'dreieck' ? [[[g, 0], [g + s, h], [s, h]], {}, 'Das Dreieck wurde mit einem zweiten gleichen Dreieck zu einem Parallelogramm ergänzt (gestrichelt).',
        [opt('Das Dreieck ist halb so groß wie das Parallelogramm. Deshalb gilt A = g · h : 2.', true), opt('Das Dreieck ist so groß wie das Parallelogramm. Deshalb gilt A = g · h.', false, 'halbieren-vergessen'), opt('Das Dreieck ist doppelt so groß wie das Parallelogramm. Deshalb gilt A = 2 · g · h.', false, 'halbieren-vergessen')]]
        : form === 'parallelogramm' ? [[[g, 0], [g + s, 0], [g + s, h]], { trenn: [[[s, 0], [s, h]]], pfeile: [[[s / 2, h / 4], [g + s / 2 + 0.2, h / 4]]] }, 'Vom Parallelogramm wird links ein Dreieck abgeschnitten und rechts wieder angesetzt (gestrichelt).',
          [opt('Es entsteht ein Rechteck mit den Seiten g und h. Deshalb gilt A = g · h.', true), opt('Es entsteht ein Rechteck mit den Seiten g und b. Deshalb gilt A = g · b.', false, 'hoehe-schraege-seite'), opt('Die Fläche wird halb so groß. Deshalb gilt A = g · h : 2.', false, 'formel-verwechselt')]]
          : [[[a, 0], [a + c, 0], [a + s + c, h], [s + c, h]], {}, 'Das Trapez wurde mit einem zweiten gleichen Trapez zu einem Parallelogramm ergänzt (gestrichelt).',
            [opt('Das Parallelogramm hat die Grundseite a + c. Das Trapez ist halb so groß. Deshalb gilt A = (a + c) · h : 2.', true), opt('Das Parallelogramm hat die Grundseite a + c. Das Trapez ist genauso groß. Deshalb gilt A = (a + c) · h.', false, 'halbieren-vergessen'), opt('Das Parallelogramm hat die Grundseite a. Das Trapez ist halb so groß. Deshalb gilt A = a · h : 2.', false, 'trapez-nur-eine-seite')]];
      if (form !== 'trapez' && s === 0) return null; if (form === 'parallelogramm' && s >= g) return null;
      const st = stueck(f, { hoehe: form !== 'parallelogramm' }); st.teile.push({ ecken: geist, stil: 'geist' }); Object.assign(st, extra);
      const bild = rasterBild([st]); if (!bild) return null; if (extra.trenn) bild.figuren[0].trenn = bild.figuren[0].trenn ?? [];
      return auswahl(Z(text, 'Kreuze an, was das Bild zeigt.'), antworten, hE('Vergleiche die gefärbte Figur mit der ganzen Figur aus gefärbtem und gestricheltem Teil.'), { bild, nachweis: [NB('inhalt', AT(f)), FREI('Die Formel folgt aus dem Ergänzen oder Umlegen zu einer bekannten Figur.')] }); },
  ], 24);
}

// ================= Lernziel 2: fehlende Größen und Sachaufgaben =================
export function fehlend(LZ, form) {
  const F = NAME[form], Ein = `${F.ein[0].toUpperCase()}${F.ein.slice(1)}`, sm = suchMass(form), smName = form === 'trapez' ? 'die Seite c' : 'die Grundseite';
  const frageBild = (f, n, o = {}) => skizze([stueck(f, { zeige: MASSE(form), frage: n, ...o })], f.e);
  const wort = { g: 'die Grundseite g', h: 'die Höhe h', c: 'die Seite c', a: 'die Seite a' };
  sechs(LZ, 'E', [
    // ----- Block 1: Raster -----
    () => { const f = ziehe(form, { raster: true, art: form === 'trapez' ? 'spitz' : 'stumpf' }); if (!f) return null; const bild = rasterBild([stueck(f, { hoehe: false })]); if (!bild) return null; const p = f.p;
      const zeilen = form === 'trapez' ? ['Seite unten: a = {{a}} cm', 'Seite oben: c = {{c}} cm', 'Höhe: h = {{h}} cm'] : ['Grundseite: g = {{g}} cm', 'Höhe: h = {{h}} cm'];
      return luecken(Z(`Das Bild zeigt ${F.ein} auf dem Raster.`, 'Lies die Maße für die Formel ab.', ...zeilen), Object.fromEntries(MASSE(form).map((n) => [n, lk(p[n], n === 'g' ? [[p.s, 'hoehe-falsche-seite']] : [])])),
        hE('Die Höhe steht senkrecht auf der Grundseite. Sie kann auch außerhalb der Figur liegen.'), { bild, nachweis: [NB('inhalt', AT(f)), FREI('Die Maße sind am Raster abgezählt.')] }); },
    () => { const f = ziehe(form, { raster: true }); if (!f) return null; const A = f.A / 100, k = wahl([2, 3, 4, 5, 6].filter((d) => (A * 2) % d === 0 && A / d >= 1)); if (!k) return null; const bild = rasterBild([stueck(f, { hoehe: false })]); if (!bild) return null;
      return laenge(Z(`Das Bild zeigt ${F.ein} auf dem Raster.`, `Ein Rechteck hat denselben Flächeninhalt. Es ist ${k} cm breit.`, 'Berechne die Länge von dem Rechteck.'), (f.A / k) / 10, 'cm', [[(2 * f.A) / k / 10, 'halbieren-vergessen'], [f.A / 100 * 10, 'sach-schritt-vergessen']], hE('Bestimme zuerst den Flächeninhalt der Figur. Im Rechteck gilt A = a · b. Teile also durch die Breite.'),
        { bild, nachweis: [rechnung(f), NB('inhalt', AT(f)), `${AT(f)} : ${k} cm = ${T(f.A / k / 10, 'cm')}`] }); },
    () => { const f = ziehe(form, { max: 4, art: form === 'trapez' ? wahl(['recht', 'spitz']) : form === 'dreieck' ? 'recht' : 'spitz' }); if (!f) return null; const sm2 = seitenMasse(f, true); if (!sm2) return null;
      const st = stueck(f, { hoehe: false }); st.masse = sm2.masse; const bild = rasterBild([st]); if (!bild) return null;
      return luecken(Z(`Das Bild zeigt ${F.ein} auf dem Raster. Schräge Seiten sind beschriftet.`, 'Bestimme den Umfang und den Flächeninhalt.', 'Umfang: u = {{u}} cm', 'Flächeninhalt: A = {{A}} cm²'), { u: lk(mz(sm2.u, 'cm'), [[mz(f.A, 'cm²'), 'umfang-flaeche-verwechselt']]), A: lk(mz(f.A, 'cm²'), [[mz(sm2.u, 'cm'), 'umfang-flaeche-verwechselt'], ...inhaltFehler(f).map(([w, fv]) => [mz(w, 'cm²'), fv])]) },
        hE('Der Umfang ist die Summe aller Seiten. Für den Flächeninhalt brauchst du die Höhe, nicht die schräge Seite.'), { bild, nachweis: [sm2.gleichung, NB('umfang', T(sm2.u, 'cm')), rechnung(f), NB('inhalt', AT(f))] }); },
    () => { const f = ziehe(form, { raster: true }); if (!f) return null; const A = f.A / 100, D = form === 'dreieck' ? 2 * A : A, alt = form === 'trapez' ? -1 : f.p.g, k = wahl([2, 3, 4, 5, 6, 8, 10, 12].filter((d) => d !== alt && (D * 2) % d === 0 && D / d >= 1)); if (!k) return null;
      const bild = rasterBild([stueck(f, { hoehe: false })]); if (!bild) return null; const ziel = form === 'dreieck' ? 'Ein zweites Dreieck' : 'Ein Parallelogramm', h = (D / k) * 10;
      return laenge(Z(`Das Bild zeigt ${F.ein} auf dem Raster.`, `${ziel} hat denselben Flächeninhalt und die Grundseite g = ${k} cm.`, `Berechne die Höhe.`), h, 'cm', form === 'dreieck' ? [[h / 2, 'halbieren-vergessen']] : [[2 * h, 'formel-verwechselt']], tippRueck(form === 'dreieck' ? 'dreieck' : 'parallelogramm'),
        { bild, nachweis: [rechnung(f), NB('inhalt', AT(f)), ...(form === 'dreieck' ? [`2 · ${AT(f)} = ${T(2 * f.A, 'cm²')}`, `${T(2 * f.A, 'cm²')} : ${k} cm = ${T(h, 'cm')}`] : [`${AT(f)} : ${k} cm = ${T(h, 'cm')}`])] }); },
    () => { let a, b; for (let i = 0; i < 100; i++) { a = klein(form); b = klein(form); if (a.A > b.A) break; } if (!(a.A > b.A)) return null; const tausch = zz(0, 1), fs = tausch ? [b, a] : [a, b], bild = rasterBild(fs.map((f, k) => stueck(f, { hoehe: false, n: 'AB'[k] }))); if (!bild) return null;
      return flaeche(Z(`Das Bild zeigt zwei ${F.pl} auf dem Raster.`, `Berechne, um wie viel der Flächeninhalt von Figur ${tausch ? 'B' : 'A'} größer ist als der von Figur ${tausch ? 'A' : 'B'}.`), a.A - b.A, 'cm', [[a.A + b.A, 'sach-schritt-vergessen'], [a.A, 'sach-schritt-vergessen'], [2 * (a.A - b.A), 'halbieren-vergessen']], tippRaster(form),
        { bild, nachweis: [NB('inhalt', AT(fs[0]), 'A'), NB('inhalt', AT(fs[1]), 'B'), `${AT(a)} − ${AT(b)} = ${T(a.A - b.A, 'cm²')}`] }); },
    () => { const f = ziehe(form, { raster: true }); if (!f) return null; const k = wahl([2, 3]), bild = rasterBild([stueck(f, { hoehe: false })]); if (!bild) return null;
      return flaeche(Z(`Das Bild zeigt ${F.ein} auf dem Raster.`, `Die Höhe wird ${k === 2 ? 'verdoppelt' : 'verdreifacht'}. ${form === 'trapez' ? 'Die Seiten a und c bleiben' : 'Die Grundseite bleibt'} gleich.`, 'Berechne den neuen Flächeninhalt.'), k * f.A, 'cm', [[f.A, 'sach-schritt-vergessen'], [k * k * f.A, 'sach-schritt-vergessen']], hE('Bestimme zuerst den Flächeninhalt im Bild. Wird nur die Höhe verdoppelt, verdoppelt sich auch der Flächeninhalt.'),
        { bild, nachweis: [rechnung(f), NB('inhalt', AT(f)), `${k} · ${AT(f)} = ${T(k * f.A, 'cm²')}`] }); },
    // ----- Block 2: rückwärts mit ganzen Zahlen -----
    () => { const f = ziehe(form); if (!f) return null;
      return laenge(Z(`${Ein} hat den Flächeninhalt A = ${AT(f)}.`, 'Das Bild zeigt die anderen Maße.', 'Berechne die Höhe.'), mm(f.p.h, 'cm'), 'cm', rueckFehler(f, 'h'), tippRueck(form), { bild: frageBild(f, 'h'), nachweis: [NB('inhalt', AT(f)), ...rueck(f, 'h')] }); },
    () => { const f = ziehe(form, { e: wahl(['dm', 'm']) }); if (!f) return null;
      return laenge(Z(`${Ein} hat ${gegeben(f, sm, true)}.`, `Berechne ${wort[sm]}.`), mm(f.p[sm], f.e), f.e, rueckFehler(f, sm), tippRueck(form), { nachweis: [...rueck(f, sm), NG(form, masseVon(f), sm, AT(f))] }); },
    () => { const f = ziehe(form); if (!f) return null; const p = f.p, t = (x) => lang(x, f), A2 = mz(2 * f.A, 'cm²');
      const [zeilen, werte] = form === 'dreieck' ? [[`Doppelter Flächeninhalt: 2 · ${AT(f)} = {{d}} cm²`, 'Höhe: h = {{h}} cm'], { d: lk(A2), h: lk(p.h, [[p.h / 2, 'halbieren-vergessen']]) }]
        : form === 'parallelogramm' ? [[`Höhe: ${AT(f)} : ${t(p.g)} = {{h}} cm`, `Probe: ${t(p.g)} · {{p}} cm = {{A}} cm²`], { h: lk(p.h, [[2 * p.h, 'formel-verwechselt']]), p: lk(p.h), A: lk(mz(f.A, 'cm²')) }]
          : [[`Doppelter Flächeninhalt: 2 · ${AT(f)} = {{d}} cm²`, `Summe der parallelen Seiten: ${t(p.a)} + ${t(p.c)} = {{s}} cm`, 'Höhe: h = {{h}} cm'], { d: lk(A2), s: lk(p.a + p.c), h: lk(p.h, [[p.h / 2, 'halbieren-vergessen']]) }];
      return luecken(Z(`${Ein} hat den Flächeninhalt A = ${AT(f)}.`, 'Die Höhe fehlt. Rechne rückwärts.', ...zeilen), werte, tippRueck(form), { bild: frageBild(f, 'h'), nachweis: [NB('inhalt', AT(f)), ...rueck(f, 'h'), ...(form === 'parallelogramm' ? [rechnung(f)] : [])] }); },
    () => { const f = ziehe(form); if (!f) return null; const kn = kind(), p = f.p, t = (x) => lang(x, f), stimmt = zz(1, 3) === 1, hmm = mm(p.h, 'cm');
      const [richtig, falsch, wert, fv] = form === 'dreieck' ? [`2 · ${AT(f)} : ${t(p.g)}`, `${AT(f)} : ${t(p.g)}`, hmm / 2, 'halbieren-vergessen'] : form === 'parallelogramm' ? [`${AT(f)} : ${t(p.g)}`, `2 · ${AT(f)} : ${t(p.g)}`, 2 * hmm, 'formel-verwechselt'] : [`2 · ${AT(f)} : ${t(p.a + p.c)}`, `${AT(f)} : ${t(p.a + p.c)}`, hmm / 2, 'halbieren-vergessen'];
      if (!ganz(wert)) return null; const anders = form === 'parallelogramm' ? hmm / 2 : 2 * hmm; if (!ganz(anders)) return null;
      return auswahl(Z(`${Ein} hat ${gegeben(f, 'h', true)}.`, `${kn} berechnet die Höhe:`, `h = ${stimmt ? richtig : falsch} = ${T(stimmt ? hmm : wert, 'cm')}`, 'Prüfe die Rechnung.'),
        stimmt ? [opt('Die Rechnung stimmt.', true), opt(`Die Rechnung stimmt nicht. Richtig sind ${T(wert, 'cm')}.`, false, fv), opt(`Die Rechnung stimmt nicht. Richtig sind ${T(anders, 'cm')}.`)]
          : [opt('Die Rechnung stimmt.', false, fv), opt(`Die Rechnung stimmt nicht. Richtig sind ${T(hmm, 'cm')}.`, true), opt(`Die Rechnung stimmt nicht. Richtig sind ${T(anders, 'cm')}.`)],
        tippRueck(form), { nachweis: [...rueck(f, 'h'), NG(form, masseVon(f), 'h', AT(f)), URTEIL(stimmt, stimmt ? null : T(hmm, 'cm'))] }); },
    () => { const [satz, e] = wahl(SACH[form].alltag.filter((x) => x[1] === 'm')), f = ziehe(form, { e, max: 8 }); if (!f) return null;
      return laenge(Z(satz, `Der Flächeninhalt ist A = ${AT(f)}. Bekannt ist ${gegeben(f, 'h')}.`, 'Berechne die Höhe.'), mm(f.p.h, e), e, rueckFehler(f, 'h'), tippRueck(form), { nachweis: [...rueck(f, 'h'), NG(form, masseVon(f), 'h', AT(f))] }); },
    () => { const f = ziehe(form); if (!f) return null;
      return laenge(Z(`${Ein} hat den Flächeninhalt A = ${AT(f)}.`, `Berechne ${wort[sm]}.`), mm(f.p[sm], 'cm'), 'cm', rueckFehler(f, sm), tippRueck(form), { bild: frageBild(f, sm), nachweis: [NB('inhalt', AT(f)), ...rueck(f, sm)] }); },
    // ----- Block 3: Dezimalzahlen und gemischte Einheiten -----
    () => { const f = ziehe(form, { mal: wahl([0.5, 1.5]) }); if (!f) return null;
      return laenge(Z(`${Ein} hat den Flächeninhalt A = ${AT(f)}.`, 'Berechne die Höhe.'), mm(f.p.h, 'cm'), 'cm', rueckFehler(f, 'h'), tippRueck(form), { bild: frageBild(f, 'h'), nachweis: [NB('inhalt', AT(f)), ...rueck(f, 'h')] }); },
    () => { const f = ziehe(form, { e: 'dm', mal: wahl([0.5, 1.5]) }); if (!f) return null;
      return laenge(Z(`${Ein} hat ${gegeben(f, sm, true)}.`, `Berechne ${wort[sm]}.`), mm(f.p[sm], 'dm'), 'dm', rueckFehler(f, sm), tippRueck(form), { nachweis: [...rueck(f, sm), NG(form, masseVon(f), sm, AT(f))] }); },
    () => { const f = ziehe(form, { mal: 10, max: 8 }); if (!f) return null; const dm = T(f.A, 'dm²'); if (/,\d{3}/.test(dm)) return null;
      return laenge(Z(`${Ein} hat den Flächeninhalt A = ${dm}, ${gegeben(f, 'h').replace(' und ', ' und ')}.`.replace(/, (die [^,]*)\.$/, ' und $1.'), 'Berechne die Höhe in cm.'), mm(f.p.h, 'cm'), 'cm', [[mm(f.p.h, 'cm') / 10, 'umrechnungszahl-flaeche'], [mm(f.p.h, 'cm') / 100, 'einheiten-gemischt-multipliziert'], ...rueckFehler(f, 'h')], hE('Wandle zuerst den Flächeninhalt in cm² um: 1 dm² = 100 cm². Rechne dann rückwärts.'),
        { verlangt: true, nachweis: [`${dm} = ${AT(f)}`, ...rueck(f, 'h'), NG(form, masseVon(f), 'h', AT(f))] }); },
    () => { const [text, k] = wahl(FAKTOREN_RUECK[form]);
      return faktorAufgabe(Z(`${Ein} wird verändert:`, text, 'Gib an, wie sich die Höhe ändern muss.'), k, 'Sie', 'Setze einfache Zahlen ein: zum Beispiel g = 4 cm und h = 6 cm. Suche dann die neue Höhe.'); },
    () => { const f = ziehe(form, { art: form === 'parallelogramm' ? 'spitz' : 'recht' }); if (!f) return null; const s2 = seitenMasse(f); if (!s2) return null;
      const st = stueck(f, { zeige: f.p.s === 0 ? [] : ['h'] }); st.masse = [...s2.masse, ...st.masse.filter(() => false)];
      const falsch = form === 'parallelogramm' ? [[2 * (f.p.g + f.p.h) * 10, 'hoehe-schraege-seite']] : [];
      return laenge(Z(`Das Bild zeigt ${F.ein}.`, 'Berechne den Umfang.'), s2.u, 'cm', falsch, hE('Der Umfang ist die Summe aller Seiten. Die Höhe gehört nur dazu, wenn sie selbst eine Seite ist.'), { einheiten: ['cm', 'cm²', 'cm³'], bild: skizze([st]), nachweis: [s2.gleichung, NB('umfang', T(s2.u, 'cm'))] }); },
    () => { const f = ziehe(form, { e: 'm', mal: 10, max: 8 }); if (!f) return null; const ar = T(f.A, 'a'); if (/,\d{3}/.test(ar)) return null;
      return laenge(Z(SACH[form].feld, `Der Flächeninhalt ist ${ar}. Bekannt ist ${gegeben(f, 'h')}.`, 'Berechne die Höhe in m.'), mm(f.p.h, 'm'), 'm', rueckFehler(f, 'h'), hE('Wandle zuerst um: 1 a = 100 m². Rechne dann rückwärts.'), { verlangt: true, nachweis: [UM(ar, AT(f)), ...rueck(f, 'h'), NG(form, masseVon(f), 'h', AT(f))] }); },
    // ----- Block 4: Begründen, Fehlersuche, Sachaufgaben -----
    () => { if (form === 'dreieck') return zuordnen(Z('Zu jeder Figur gehört eine Formel für den Flächeninhalt.', 'Ordne zu.'), mische([['Rechteck', FORMEL.rechteck], ['Dreieck', FORMEL.dreieck], ['Parallelogramm', FORMEL.parallelogramm], ['Trapez', FORMEL.trapez]]), hE('Im Dreieck und im Trapez wird am Ende durch 2 geteilt.'), { nachweis: [FREI('Formeln aus dem Merkzettel.')] });
      if (form === 'parallelogramm') { const g = zz(2, 3), h = zz(2, 4), fs = [0, 1, 3].map((s) => figur(form, { g, h, s })), bild = rasterBild(fs.map((f, k) => stueck(f, { hoehe: false, n: 'ABC'[k] }))); if (!bild) return null;
        return auswahl(Z('Das Bild zeigt drei Parallelogramme auf dem Raster.', 'Kreuze die richtige Aussage an.'), [opt('Alle drei haben denselben Flächeninhalt, denn Grundseite und Höhe sind gleich.', true), opt('Figur C hat den größten Flächeninhalt, denn sie hat die längsten schrägen Seiten.', false, 'hoehe-schraege-seite'), opt('Figur A hat den größten Flächeninhalt, denn sie ist ein Rechteck.', false, 'formel-verwechselt')],
          hE('Zähle bei jeder Figur die Grundseite und die Höhe ab.'), { bild, nachweis: [...fs.map((f, k) => NB('inhalt', AT(f), 'ABC'[k])), FREI('Gleiche Grundseite und gleiche Höhe ergeben denselben Flächeninhalt.')] }); }
      const gr = mische([['12 cm²', true], ['3,5 m²', true], ['4 a', true], ['12 cm', false], ['7 dm³', false], ['25 mm²', true], ['2,4 m', false]]).slice(0, 5); if (gr.every((x) => x[1]) || gr.filter((x) => x[1]).length < 2) return null;
      return auswahl(Z('Ein Trapez wurde ausgemessen und berechnet.', 'Kreuze alle Angaben an, die ein Flächeninhalt sein können.'), gr.map(([t, r]) => opt(t, r, r ? undefined : 'flaecheneinheit-laenge')), hE('Ein Flächeninhalt hat eine Flächeneinheit wie mm², cm², m², a oder ha.'), { mehrfach: true, nachweis: [FREI('Flächeneinheiten sind mm², cm², dm², m², a und ha.')] }); },
    () => { const ding = wahl(SACH[form].alltag.filter((x) => ['Beet', 'Grundstück', 'Parkplatz', 'Wimpel', 'Stoff', 'Tischplatte'].includes(x[2]))), umfang = zz(0, 1) === 1;
      const wozu = { Beet: ['Um das Beet soll ein Zaun.', 'Auf dem Beet sollen überall Blumen wachsen.'], Grundstück: ['Um das Grundstück soll eine Hecke.', 'Auf dem ganzen Grundstück wird Rasen gesät.'], Parkplatz: ['Um den Parkplatz wird eine weiße Linie gemalt.', 'Der ganze Parkplatz wird gepflastert.'], Wimpel: ['Um den Wimpel wird ein Band genäht.', 'Der ganze Wimpel wird bemalt.'], Stoff: ['Um den Stoff wird eine Borte genäht.', 'Der ganze Stoff wird gefärbt.'], Tischplatte: ['Um die Tischplatte kommt eine Leiste.', 'Die ganze Tischplatte wird lackiert.'] }[ding[2]];
      return auswahl(Z(ding[0], wozu[umfang ? 0 : 1], 'Kreuze an, was dafür berechnet werden muss.'), [opt('der Umfang', umfang, umfang ? undefined : 'umfang-flaeche-verwechselt'), opt('der Flächeninhalt', !umfang, umfang ? 'umfang-flaeche-verwechselt' : undefined), opt('nur die Höhe')], hE('Der Umfang ist die Länge vom Rand. Der Flächeninhalt sagt, wie viel Platz die Fläche hat.'), { nachweis: [FREI('Rand: Umfang. Ganze Fläche: Flächeninhalt.')] }); },
    () => { const [ding, e, satz] = SACH[form].viele, f = sachFigur(form, e), n = zz(4, 12); if (!f) return null; const einheit = wahl(['cm', 'dm']), ges = T(n * f.A, Q(einheit)); if (/,\d{3}/.test(ges)) return null;
      return flaeche(Z(satz.replace('{k}', kind()).replace('{n}', n), `Gegeben sind ${gegeben(f)}.`, `Berechne den Flächeninhalt von allen ${n} ${ding === 'Wimpel' ? 'Wimpeln' : ding === 'Bretter' ? 'Brettern' : ding} zusammen in ${Q(einheit)}.`), n * f.A, einheit, [[f.A, 'sach-schritt-vergessen'], ...(einheit === 'dm' ? [[n * f.A * 10, 'umrechnungszahl-flaeche']] : []), ...inhaltFehler(f).map(([w, fv]) => [n * w, fv])],
        hE('Berechne zuerst den Flächeninhalt von einem Stück. Nimm ihn dann mal die Anzahl.'), { verlangt: true, nachweis: [rechnung(f), NF(form, masseVon(f), 'inhalt', AT(f)), `${n} · ${AT(f)} = ${T(n * f.A, 'cm²')}`, ...(einheit === 'dm' ? [`${T(n * f.A, 'cm²')} = ${ges}`] : [])] }); },
    () => { const [satz, e] = wahl(SACH[form].alltag.filter((x) => x[1] === 'm')), f = ziehe(form, { e, mal: wahl([0.5, 1.5]), max: 8 }); if (!f) return null;
      return laenge(Z(satz, `Der Flächeninhalt ist ${AT(f)}. Bekannt ist ${gegeben(f, sm)}.`, `Berechne ${wort[sm]}.`), mm(f.p[sm], e), e, rueckFehler(f, sm), tippRueck(form), { nachweis: [...rueck(f, sm), NG(form, masseVon(f), sm, AT(f))] }); },
    () => { const [satz, e] = wahl(SACH[form].burg), f = ziehe(form, { e, max: 8 }); if (!f) return null;
      return laenge(Z(satz, `Der Flächeninhalt ist ${AT(f)}.`, 'Berechne die fehlende Länge.'), mm(f.p[sm], e), e, rueckFehler(f, sm), tippRueck(form), { bild: frageBild(f, sm), nachweis: [NB('inhalt', AT(f)), ...rueck(f, sm)] }); },
    () => { const [satz] = wahl(SACH[form].alltag.filter((x) => x[1] === 'm')), f = ziehe(form, { e: 'm', max: 8 }); if (!f) return null; const A = f.A / 1e6; if (!ganz(A)) return null; const reicht = zz(0, 1) === 1, R = reicht ? A + zz(0, 4) : A - zz(1, Math.min(5, A - 1)); if (R < 2) return null;
      const falschA = form === 'parallelogramm' ? A / 2 : 2 * A, fvF = form === 'parallelogramm' ? 'formel-verwechselt' : 'halbieren-vergessen';
      const andere = [...new Set([Math.abs(falschA - R), A, R, A + 1])].filter((x) => ganz(x) && x > 0 && x !== A - R);
      return auswahl(Z(satz, `Gegeben sind ${gegeben(f)}.`, `Die Fläche wird ganz mit einer Plane abgedeckt. Die Plane ist ${R} m² groß.`, 'Prüfe, ob die Plane reicht.'),
        reicht ? [opt('Ja, die Plane reicht.', true), opt(`Nein, es fehlen ${andere[0]} m².`, false, fvF), opt(`Nein, es fehlen ${andere[1]} m².`)]
          : [opt('Ja, die Plane reicht.', false, 'sach-schritt-vergessen'), opt(`Nein, es fehlen ${A - R} m².`, true), opt(`Nein, es fehlen ${andere[0]} m².`, false, fvF)],
        hE('Berechne den Flächeninhalt und vergleiche ihn mit der Größe der Plane.'), { nachweis: [rechnung(f), NF(form, masseVon(f), 'inhalt', AT(f)), URTEIL(reicht)] }); },
  ], 24);
}
