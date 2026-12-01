// Aufgaben zu 8.2.2 „Dreieck“, 8.2.3 „Parallelogramm“ und 8.2.4 „Trapez“ (ADR 0069).
// Die drei Meilensteine sind gleich gebaut: Lernziel 1 berechnet Umfang und Flächeninhalt, Lernziel 2 sucht fehlende Größen und löst Sachaufgaben.
// Je Lernziel sechs Aufgaben auf F, G, M und E. F: am Raster und mit kleinen ganzen Zahlen, immer mit Bild. G: Skizze mit ganzen Zahlen.
// M: Dezimalzahlen, gemischte Einheiten, Höhe außerhalb, rückwärts. E: Terme, Formeln umstellen, Begründen, mehrere Schritte.

import { S, H, zz, wahl, mische, Z, opt, auswahl, luecken, kind, LF, Q, T, mz, mm, ganz, zahl, lk, fl, lg, term, gl,
  NB, NF, NG, UM, FREI, URTEIL, FIGUREN, PAARE, MASS, NAME, inhalt, ziehe, figur, ausdruck, rechnung, masseVon, inhaltFehler, stueck, spiegle, rasterBild, skizze,
  gegeben, rueck, rueckFehler, klein, rechnungen, paare, FAKTOREN, FAKTOREN_RUECK, faktorAufgabe, MASSE, ALLE,
  FORMEL, UF, HV, HS, FV, SV, US, HU, FG, EN, UZ, TS, lang, AT, gross, glatt, dz, r1, ziehU, umfangRechnung, umfangAusdruck, seitenBild, umfangFehler } from './8-2-flaechen.mjs';

// ---------- Hilfen ----------
const BSP_A = {
  dreieck: ['g = 4 cm und h = 3 cm: 4 cm · 3 cm = 12 cm². Die Hälfte ist 6 cm².', 'g = 6 cm und h = 5 cm: 6 cm · 5 cm = 30 cm². Die Hälfte ist 15 cm².', 'g = 10 cm und h = 7 cm: 10 cm · 7 cm = 70 cm². Die Hälfte ist 35 cm².'],
  parallelogramm: ['g = 4 cm und h = 3 cm: 4 cm · 3 cm = 12 cm².', 'g = 7 cm und h = 5 cm: 7 cm · 5 cm = 35 cm².', 'g = 9 cm und h = 2 cm: 9 cm · 2 cm = 18 cm².'],
  trapez: ['a = 5 cm, c = 3 cm, h = 2 cm: 5 cm + 3 cm = 8 cm. Dann 8 cm · 2 cm : 2 = 8 cm².', 'a = 7 cm, c = 3 cm, h = 4 cm: 7 cm + 3 cm = 10 cm. Dann 10 cm · 4 cm : 2 = 20 cm².', 'a = 9 cm, c = 1 cm, h = 6 cm: 9 cm + 1 cm = 10 cm. Dann 10 cm · 6 cm : 2 = 30 cm².'],
};
const BSP_U = {
  dreieck: ['Seiten 3 cm, 4 cm und 5 cm: 3 cm + 4 cm + 5 cm = 12 cm.', 'Seiten 7 cm, 6 cm und 9 cm: 7 cm + 6 cm + 9 cm = 22 cm.', 'Seiten 11 cm, 4 cm und 9 cm: 11 cm + 4 cm + 9 cm = 24 cm.'],
  parallelogramm: ['Seiten 6 cm und 4 cm: 6 cm + 4 cm + 6 cm + 4 cm = 20 cm.', 'Seiten 9 cm und 2 cm: 9 cm + 2 cm + 9 cm + 2 cm = 22 cm.', 'Seiten 7 cm und 6 cm: 7 cm + 6 cm + 7 cm + 6 cm = 26 cm.'],
  trapez: ['Seiten 7 cm, 4 cm, 3 cm und 4 cm: 7 cm + 4 cm + 3 cm + 4 cm = 18 cm.', 'Seiten 9 cm, 6 cm, 2 cm und 7 cm: 9 cm + 6 cm + 2 cm + 7 cm = 24 cm.', 'Seiten 11 cm, 3 cm, 6 cm und 2 cm: 11 cm + 3 cm + 6 cm + 2 cm = 22 cm.'],
};
const BSP_R = {
  dreieck: ['A = 12 cm² und g = 6 cm: 2 · 12 cm² = 24 cm². Dann 24 cm² : 6 cm = 4 cm.', 'A = 35 cm² und g = 10 cm: 2 · 35 cm² = 70 cm². Dann 70 cm² : 10 cm = 7 cm.', 'A = 27 cm² und g = 9 cm: 2 · 27 cm² = 54 cm². Dann 54 cm² : 9 cm = 6 cm.'],
  parallelogramm: ['A = 24 cm² und g = 6 cm: 24 cm² : 6 cm = 4 cm.', 'A = 35 cm² und g = 7 cm: 35 cm² : 7 cm = 5 cm.', 'A = 54 cm² und g = 9 cm: 54 cm² : 9 cm = 6 cm.'],
  trapez: ['A = 16 cm², a = 5 cm, c = 3 cm: 2 · 16 cm² = 32 cm². Dann 32 cm² : 8 cm = 4 cm.', 'A = 35 cm², a = 9 cm, c = 5 cm: 2 · 35 cm² = 70 cm². Dann 70 cm² : 14 cm = 5 cm.', 'A = 27 cm², a = 7 cm, c = 2 cm: 2 · 27 cm² = 54 cm². Dann 54 cm² : 9 cm = 6 cm.'],
};
const TIPP_A = {
  dreieck: ['Rechne Grundseite mal Höhe. Teile das Ergebnis durch 2.', 'Die Höhe ist gestrichelt. Sie steht senkrecht auf der Grundseite.'],
  parallelogramm: ['Rechne Grundseite mal Höhe.', 'Die Höhe ist gestrichelt. Die schräge Seite brauchst du für den Flächeninhalt nicht.'],
  trapez: ['Addiere die beiden parallelen Seiten. Nimm die Summe mal die Höhe und teile durch 2.', 'Die parallelen Seiten liegen unten und oben. Die Höhe ist gestrichelt.'],
};
const TIPP_RASTER = {
  dreieck: 'Zähle die Kästchen an der Grundseite. Zähle dann die Kästchen von der Grundseite senkrecht bis zur Spitze.',
  parallelogramm: 'Zähle die Kästchen an der Grundseite. Zähle dann die Kästchen senkrecht von unten nach oben.',
  trapez: 'Zähle die Kästchen an der Seite unten und an der Seite oben. Zähle dann die Kästchen senkrecht von unten nach oben.',
};
const TIPP_R = {
  dreieck: ['Rechne rückwärts: Verdopple zuerst den Flächeninhalt. Teile dann durch die bekannte Länge.', 'Schreibe zuerst das Doppelte vom Flächeninhalt auf.'],
  parallelogramm: ['Rechne rückwärts: Teile den Flächeninhalt durch die bekannte Länge.', 'Suche im Bild die Länge, die du kennst. Teile den Flächeninhalt durch sie.'],
  trapez: ['Rechne rückwärts: Verdopple zuerst den Flächeninhalt. Teile dann durch die Höhe oder durch die Summe der parallelen Seiten.', 'Schreibe zuerst das Doppelte vom Flächeninhalt auf.'],
};
const hA = (n, form, raster = false) => H(n, n === 'E' ? `Schreibe die Formel ${FORMEL[form]} auf und setze ein. Achte am Ende auf die Einheit.` : n === 'M' ? `Es gilt ${FORMEL[form]}. Alle Längen brauchen dieselbe Einheit.` : TIPP_A[form][0], BSP_A[form], raster ? TIPP_RASTER[form] : n === 'M' ? 'Die Höhe steht senkrecht auf der Grundseite, auch wenn sie außerhalb der Figur liegt. Die schräge Seite gehört nicht in die Formel.' : TIPP_A[form][1]);
const hU = (n, form) => H(n, n === 'E' || n === 'M' ? 'Der Umfang ist die Summe aller Seiten. Die Höhe gehört nicht zum Rand.' : 'Der Umfang ist der Weg einmal außen um die Figur. Addiere alle Seiten.', BSP_U[form], n === 'M' ? 'Fahre den Rand in Gedanken ab und notiere jede Seite genau einmal.' : 'Fahre den Rand mit dem Finger ab. Die gestrichelte Linie liegt innen und zählt nicht mit.');
const hR = (n, form) => H(n, n === 'E' ? `Stelle ${FORMEL[form]} nach der gesuchten Größe um oder setze zuerst ein und löse die Gleichung.` : TIPP_R[form][0], BSP_R[form], n === 'M' ? 'Mach die Probe: Setze dein Ergebnis in die Formel ein. Es muss der gegebene Flächeninhalt herauskommen.' : TIPP_R[form][1]);
const hS = (n, form) => H(n, n === 'E' ? 'Überlege zuerst, ob der Rand oder die Fläche gefragt ist. Rechne dann Schritt für Schritt und prüfe die Einheit.' : n === 'M' ? 'Zaun, Rand und Leiste gehören zum Umfang. Farbe, Stoff und Rasen gehören zum Flächeninhalt.' : 'Ein Zaun läuft außen herum: Das ist der Umfang. Farbe bedeckt die Fläche: Das ist der Flächeninhalt.', [...BSP_U[form].slice(0, 1), ...BSP_A[form].slice(1)], n === 'M' ? 'Notiere, was gegeben und was gesucht ist. Rechne erst die Figur aus und dann weiter.' : 'Lies den Text noch einmal: Geht es um den Rand oder um die Fläche?');

// ---------- Bausteine ----------
const F_OK = (f) => f && glatt(AT(f));
const zieheGanz = (form, o) => { const f = ziehe(form, o); return F_OK(f) ? f : null; };
const einBild = (f, o) => skizze([stueck(f, { zeige: ALLE(f.form), ...o })], f.e);
const massBild = (f, o) => skizze([stueck(f, { zeige: MASSE(f.form), ...o })], f.e);
const frageBild = (f, n) => skizze([stueck(f, { zeige: MASSE(f.form), frage: n })], f.e);
const rasterMit = (f, hoehe = true) => rasterBild([stueck(f, { hoehe })]);
// Der Umfang als Flächeninhalt eingetippt: dieselbe Maßzahl, also der Umfang in mm mal dem Längenfaktor.
const fehlerA = (f) => inhaltFehler(f).map(([w, fv]) => [fv === UF ? w * LF[f.e] : w, fv]).filter(([w]) => w !== f.A);
const lkA = (f) => lk(mz(f.A, Q(f.e)), fehlerA(f).map(([w, fv]) => [mz(w, Q(f.e)), fv]));
const wort = { g: 'die Grundseite g', h: 'die Höhe h', c: 'die Seite c', a: 'die Seite a' };
const such = (form) => (form === 'trapez' ? 'c' : 'g');
function dreiKleine(form) {
  for (let i = 0; i < 300; i++) {
    const fs = mische([klein(form), klein(form), klein(form)]);
    if (new Set(fs.map((f) => f.A)).size < 3 || fs.some((f) => !glatt(AT(f)))) continue;
    const bild = rasterBild(fs.map((f, k) => stueck(f, { hoehe: false, n: 'ABC'[k] })));
    if (bild) return { fs, bild };
  }
  return null;
}
// Sachzusammenhänge: [Satz, Einheit, Rand (Umfang), Fläche]
const SACH = {
  dreieck: [['Ein Beet hat die Form von einem Dreieck.', 'm', 'Um das Beet kommt ein Zaun.', 'Auf das Beet kommt Rindenmulch.'], ['Ein Wimpel hat die Form von einem Dreieck.', 'cm', 'Um den Wimpel wird ein Band genäht.', 'Der Wimpel wird aus Stoff geschnitten.'],
    ['Die Fahne über dem Burgtor hat die Form von einem Dreieck.', 'm', 'Der Rand der Fahne bekommt eine goldene Borte.', 'Die Fahne wird aus Stoff genäht.'], ['Ein Verkehrsschild hat die Form von einem Dreieck.', 'cm', 'Der Rand vom Schild wird rot beklebt.', 'Das Schild wird weiß lackiert.']],
  parallelogramm: [['Ein Parkplatz hat die Form von einem Parallelogramm.', 'm', 'Der Rand vom Parkplatz wird weiß markiert.', 'Der Parkplatz wird gepflastert.'], ['Ein Beet hat die Form von einem Parallelogramm.', 'm', 'Um das Beet kommt eine Kante aus Holz.', 'Auf dem Beet wird Rasen gesät.'],
    ['Im Wappen der Burg liegt ein Balken. Er hat die Form von einem Parallelogramm.', 'cm', 'Der Rand vom Balken wird schwarz nachgezogen.', 'Der Balken wird rot ausgemalt.'], ['Eine Fliese hat die Form von einem Parallelogramm.', 'cm', 'Um die Fliese kommt eine Fuge.', 'Die Fliese wird glasiert.']],
  trapez: [['Ein Grundstück hat die Form von einem Trapez.', 'm', 'Um das Grundstück kommt ein Zaun.', 'Auf dem Grundstück wird Rasen gesät.'], ['Eine Tischplatte hat die Form von einem Trapez.', 'cm', 'Um die Tischplatte kommt eine Leiste.', 'Die Tischplatte wird lackiert.'],
    ['Die Zugbrücke der Burg hat die Form von einem Trapez.', 'm', 'Um die Zugbrücke kommt ein Band aus Eisen.', 'Die Zugbrücke wird mit Öl gestrichen.'], ['Ein Beet im Burghof hat die Form von einem Trapez.', 'm', 'Um das Beet kommt eine Hecke.', 'Auf das Beet kommt Erde.']],
};
const zs = (text) => String(text).split(/(?<=\.) /);
// Auf G stehen die drei Maße vom Trapez in einer eigenen Zeile ohne Wörter.
const gegebenG = (f, ohne = null, mitA = false) => (f.form === 'trapez' ? [...(mitA ? [`A = ${AT(f)}`] : []), ...MASSE(f.form).filter((n) => n !== ohne).map((n) => `${n} = ${lang(f.p[n], f)}`)].join(', ') : null);
const hatG = (f, ohne, mitA) => (f.form === 'trapez' ? [`${gross(NAME[f.form].ein)} hat diese Maße:`, gegebenG(f, ohne, mitA)] : [`${gross(NAME[f.form].ein)} hat ${gegeben(f, ohne, mitA)}.`]);
const sachU = (form, e, o) => { for (let i = 0; i < 40; i++) { const f = ziehU(form, { e, ...o }); if (f) return f; } return null; };
const ARTEN = { dreieck: ['recht', 'gleich', 'spitz'], parallelogramm: ['x'], trapez: ['recht', 'gleich', 'zwei'] };
const VIELE = { dreieck: ['Wimpel', 'Für die Wimpelkette am Burgtor werden {n} gleiche Wimpel genäht. Jeder Wimpel ist ein Dreieck.', 'Stoff'], parallelogramm: ['Fliesen', 'Im Rittersaal liegen {n} gleiche Fliesen. Jede Fliese ist ein Parallelogramm.', 'Boden'], trapez: ['Bretter', 'Für das Burgmodell werden {n} gleiche Bretter gesägt. Jedes Brett ist ein Trapez.', 'Holz'] };
const BEGRUENDUNG = {
  dreieck: ['Zwei gleiche Dreiecke lassen sich zu einem Parallelogramm mit derselben Grundseite und derselben Höhe zusammensetzen. Das Dreieck ist die Hälfte davon.', 'Ein Dreieck hat drei Seiten und ein Rechteck vier, deshalb wird durch 2 geteilt.', 'Die Höhe teilt jedes Dreieck in zwei gleich große Teile, deshalb wird durch 2 geteilt.', 'Die Grundseite ist immer doppelt so lang wie die Höhe, deshalb wird durch 2 geteilt.'],
  parallelogramm: ['Schneidet man an einer Seite ein Dreieck ab und setzt es an der anderen Seite an, entsteht ein Rechteck mit den Seiten g und h.', 'Ein Parallelogramm ist ein schiefes Rechteck, deshalb rechnet man Seite mal Seite.', 'Das Parallelogramm besteht aus zwei Dreiecken, deshalb rechnet man g · h und teilt nicht durch 2, weil sich die Hälften aufheben.', 'Die Höhe ist immer so lang wie die schräge Seite, deshalb darf man beide nehmen.'],
  trapez: ['Zwei gleiche Trapeze lassen sich zu einem Parallelogramm mit der Grundseite a + c und derselben Höhe zusammensetzen. Das Trapez ist die Hälfte davon.', 'Ein Trapez hat zwei parallele Seiten, deshalb wird durch 2 geteilt.', 'Die Seiten a und c sind zusammen immer doppelt so lang wie die Höhe, deshalb wird durch 2 geteilt.', 'Ein Trapez ist ein halbes Rechteck mit den Seiten a und c.'],
};

// ================= Lernziel 1: Umfang und Flächeninhalt berechnen =================
export function berechnen8(LZ, form) {
  const N = NAME[form], Ein = gross(N.ein), recht = form === 'parallelogramm' ? 'stumpf' : 'recht';
  const umfangZeile = form === 'parallelogramm' ? ['u = 2 · ({{a}} cm + {{b}} cm)', 'u = {{u}} cm'] : form === 'dreieck' ? ['u = {{a}} cm + {{b}} cm + {{c}} cm', 'u = {{u}} cm'] : ['u = {{a}} cm + {{b}} cm + {{c}} cm + {{d}} cm', 'u = {{u}} cm'];
  const umfangLuecken = (f) => (form === 'parallelogramm' ? { a: lk(f.seiten[0], [[f.p.h, HU]]), b: lk(f.seiten[1], [[f.p.h, HU]]), u: lk(mz(f.u, f.e), [[mz(f.u / 2, f.e), 'umfang-halb']]) }
    : { ...Object.fromEntries(f.seiten.map((x, i) => ['abcd'[i], lk(x)])), u: lk(mz(f.u, f.e), umfangFehler(f).map(([w, fv]) => [mz(w, f.e), fv])) });
  const formelZeile = form === 'dreieck' ? ['A = {{g}} cm · {{h}} cm : 2', 'A = {{A}} cm²'] : form === 'parallelogramm' ? ['A = {{g}} cm · {{h}} cm', 'A = {{A}} cm²'] : ['A = ({{a}} cm + {{c}} cm) · {{h}} cm : 2', 'A = {{A}} cm²'];
  const formelLuecken = (f) => { const sl = f.sl ? [[f.sl, HS]] : []; return { ...Object.fromEntries(MASSE(form).map((n) => [n, lk(f.p[n], n === 'h' ? sl : [])])), A: lkA(f) }; };

  S(LZ, 'F', [
    () => { const f = zieheGanz(form, { raster: true }); if (!f) return null; const bild = rasterMit(f); if (!bild) return null;
      return fl('F', Z(`Das Bild zeigt ${N.ein} auf dem Raster.`, 'Bestimme den Flächeninhalt.'), f.A, 'cm', fehlerA(f), hA('F', form, true), { bild, nachweis: [rechnung(f), NB('inhalt', AT(f))] }); },
    () => { const f = zieheGanz(form, { raster: true }); if (!f) return null; const bild = rasterMit(f); if (!bild) return null;
      const zeilen = form === 'trapez' ? ['Seite unten: a = {{a}} cm', 'Seite oben: c = {{c}} cm', 'Höhe: h = {{h}} cm'] : ['Grundseite: g = {{g}} cm', 'Höhe: h = {{h}} cm'];
      return luecken(Z(`Das Bild zeigt ${N.ein} auf dem Raster.`, 'Lies die Maße ab.', 'Berechne dann den Flächeninhalt.', ...zeilen, 'Flächeninhalt: A = {{A}} cm²'), { ...Object.fromEntries(MASSE(form).map((n) => [n, lk(f.p[n])])), A: lkA(f) }, hA('F', form, true), { bild, nachweis: [rechnung(f), NB('inhalt', AT(f))] }); },
    () => { const f = ziehU(form, { art: wahl(ARTEN[form]), maxH: 8 }); if (!f) return null;
      return luecken(Z(`Das Bild zeigt ${N.ein}.`, 'Berechne den Umfang.', ...umfangZeile), umfangLuecken(f), hU('F', form), { bild: seitenBild(f), reihenfolgeEgal: form === 'parallelogramm' ? ['a', 'b'] : 'abcd'.slice(0, f.seiten.length).split(''), nachweis: [umfangRechnung(f), NB('umfang', T(f.u, f.e))] }); },
    () => { const f = zieheGanz(form, { raster: true }); if (!f) return null; const bild = rasterMit(f); if (!bild) return null;
      return auswahl(Z(`Das Bild zeigt ${N.ein} auf dem Raster.`, 'Kreuze die Rechnung für den Flächeninhalt an.'), [opt(`A = ${ausdruck(f)}`, true), ...rechnungen(f).slice(0, 2).map(([t, fv]) => opt(`A = ${t}`, false, fv))], hA('F', form, true), { bild, nachweis: [rechnung(f), NB('inhalt', AT(f))] }); },
    () => { const d = dreiKleine(form); if (!d) return null; const ziel = wahl(d.fs).A;
      return auswahl(Z(`Das Bild zeigt drei ${N.pl} auf dem Raster.`, `Kreuze die Figur mit dem Flächeninhalt ${T(ziel, 'cm²')} an.`), d.fs.map((f, k) => opt('ABC'[k], f.A === ziel)), hA('F', form, true), { bild: d.bild, nachweis: [...d.fs.map((f, k) => NB('inhalt', AT(f), 'ABC'[k])), FIGUREN(T(ziel, 'cm²'))] }); },
    () => { const f = zieheGanz(form, { max: 6 }); if (!f) return null;
      return luecken(Z(`Berechne den Flächeninhalt ${N.des}.`, 'Setze die Maße aus dem Bild ein.', ...formelZeile), formelLuecken(f), hA('F', form), { bild: massBild(f), ...(form === 'trapez' ? { reihenfolgeEgal: ['a', 'c'] } : { reihenfolgeEgal: ['g', 'h'] }), nachweis: [rechnung(f), NB('inhalt', AT(f))] }); },
  ]);

  S(LZ, 'G', [
    () => { const f = ziehe(form); if (!f) return null;
      return fl('G', Z(`Das Bild zeigt ${N.ein}.`, 'Berechne den Flächeninhalt.'), f.A, 'cm', fehlerA(f), hA('G', form), { bild: einBild(f), nachweis: [rechnung(f), NB('inhalt', AT(f))] }); },
    () => { const f = ziehU(form, { art: wahl(ARTEN[form]) }); if (!f) return null;
      return lg('G', Z(`Das Bild zeigt ${N.ein}.`, 'Berechne den Umfang.'), f.u, 'cm', [...umfangFehler(f), [f.A / 10, UF]], hU('G', form), { bild: seitenBild(f, { hoehe: true }), nachweis: [umfangRechnung(f), NB('umfang', T(f.u, f.e))] }); },
    () => { const f = ziehe(form); if (!f || !f.sl) return null;
      return luecken(Z(`Berechne den Flächeninhalt ${N.des}.`, 'Setze die passenden Maße ein.', ...formelZeile), formelLuecken(f), hA('G', form), { bild: einBild(f), ...(form === 'trapez' ? { reihenfolgeEgal: ['a', 'c'] } : { reihenfolgeEgal: ['g', 'h'] }), nachweis: [rechnung(f), NB('inhalt', AT(f))] }); },
    () => { const f = ziehe(form, { e: wahl(['dm', 'm']) }); if (!f) return null;
      return fl('G', Z(...hatG(f), 'Berechne den Flächeninhalt.'), f.A, f.e, fehlerA(f), hA('G', form), { nachweis: [rechnung(f), NF(form, masseVon(f), 'inhalt', AT(f))] }); },
    () => { const f = ziehe(form); if (!f || !f.sl) return null; const kn = kind(), t = (x) => lang(x, f), p = f.p, stimmt = zz(1, 3) === 1;
      const [falsch, wert, fv] = form === 'dreieck' ? [`${t(p.g)} · ${t(p.h)}`, 2 * f.A, HV] : form === 'parallelogramm' ? [`${t(p.g)} · ${t(f.sl)}`, p.g * f.sl * 100, HS] : [`(${t(p.a)} + ${t(p.c)}) · ${t(p.h)}`, 2 * f.A, HV];
      const andere = fehlerA(f).map(([w]) => w).filter((w) => w !== wert && ganz(w));
      if (!andere.length || !ganz(wert)) return null;
      return auswahl(Z(`${kn} berechnet den Flächeninhalt ${N.des}:`, `A = ${stimmt ? ausdruck(f) : falsch} = ${T(stimmt ? f.A : wert, 'cm²')}`, 'Prüfe die Rechnung.'),
        stimmt ? [opt('Die Rechnung stimmt.', true), opt(`Die Rechnung stimmt nicht. Richtig sind ${T(wert, 'cm²')}.`, false, fv), opt(`Die Rechnung stimmt nicht. Richtig sind ${T(andere[0], 'cm²')}.`)]
          : [opt('Die Rechnung stimmt.', false, fv), opt(`Die Rechnung stimmt nicht. Richtig sind ${AT(f)}.`, true), opt(`Die Rechnung stimmt nicht. Richtig sind ${T(andere[0], 'cm²')}.`)],
        hA('G', form), { bild: einBild(f), nachweis: [rechnung(f), NB('inhalt', AT(f)), URTEIL(stimmt, stimmt ? null : AT(f))] }); },
    () => { const [satz, e, rand, flaeche] = wahl(SACH[form]), f = sachU(form, e, { art: wahl(ARTEN[form]), maxH: 8 }); if (!f) return null; const umfang = zz(0, 1) === 1;
      const optionen = umfang ? [opt(umfangAusdruck(f), true), opt(ausdruck(f), false, UF), ...(f.p.s !== 0 ? [opt(`${umfangAusdruck(f)} + ${lang(f.p.h, f)}`, false, HU)] : [opt(f.seiten.slice(0, -1).map((x) => lang(x, f)).join(' + '), false, US)])]
        : [opt(ausdruck(f), true), opt(umfangAusdruck(f), false, UF), opt(rechnungen(f)[0][0], false, rechnungen(f)[0][1])];
      return auswahl(Z(...zs(satz), umfang ? rand : flaeche, 'Kreuze die passende Rechnung an.'), optionen, hS('G', form), { bild: seitenBild(f, { hoehe: true }), nachweis: umfang ? [umfangRechnung(f), NB('umfang', T(f.u, f.e))] : [rechnung(f), NB('inhalt', AT(f))] }); },
  ]);

  S(LZ, 'M', [
    () => { const f = ziehe(form, { mal: wahl([0.5, 1.5]) }); if (!f) return null;
      return fl('M', `Berechne den Flächeninhalt ${N.des}.`, f.A, 'cm', fehlerA(f), hA('M', form), { bild: einBild(f), nachweis: [rechnung(f), NB('inhalt', AT(f))] }); },
    () => { // Besondere Lage: Die Höhe liegt außerhalb (Dreieck, Parallelogramm) oder das Trapez steht gespiegelt mit rechtem Winkel.
      const f = form === 'dreieck' ? ziehe(form, { art: 'stumpf', mal: wahl([1, 0.5]) }) : form === 'parallelogramm' ? (() => { const [dx, h, s] = wahl([[8, 6, 10], [12, 5, 13], [12, 9, 15], [6, 8, 10]]), g = zz(3, dx - 2); return { ...figur(form, { g, h, s: dx }, 'cm', 'stumpf', s) }; })() : ziehe(form, { art: 'recht', mal: 1.5, e: 'dm' });
      if (!f || !ganz(f.A)) return null; const st = stueck(f, { zeige: ALLE(form) });
      return fl('M', form === 'trapez' ? `Berechne den Flächeninhalt ${N.des}.` : `Die Höhe liegt außerhalb ${N.des}. Berechne den Flächeninhalt.`, f.A, f.e, fehlerA(f), H('M', `Auch wenn die Höhe außerhalb liegt, gilt ${FORMEL[form]}.`, null, 'Die Grundseite ist nur die Seite der Figur. Die gestrichelte Verlängerung zählt nicht dazu.'), { bild: skizze([form === 'trapez' ? spiegle(st) : st], f.e), nachweis: [rechnung(f), NB('inhalt', AT(f))] }); },
    () => { const f = ziehe(form, { mal: wahl([5, 10]), max: 8 }); if (!f) return null; const u = form === 'trapez' ? 'a' : 'g', dm = T(mm(f.p[u], 'cm'), 'dm');
      const text = gegeben(f).replace(`${u} = ${lang(f.p[u], f)}`, `${u} = ${dm}`);
      return fl('M', `${Ein} hat ${text}. Berechne den Flächeninhalt in cm².`, f.A, 'cm', [[Math.round(f.A / 10), EN], ...fehlerA(f)], H('M', 'Die Längen haben verschiedene Einheiten. Wandle zuerst alles in cm um.', null, 'Es gilt 1 dm = 10 cm. Schreibe die umgewandelte Länge auf, bevor du in die Formel einsetzt.'),
        { verlangt: true, nachweis: [`${dm} = ${lang(f.p[u], f)}`, rechnung(f), NF(form, masseVon(f), 'inhalt', AT(f))] }); },
    () => { const f = ziehU(form, { art: wahl(ARTEN[form]), k: wahl([0.5, 1.5]) }); if (!f) return null;
      return lg('M', `Berechne den Umfang ${N.des}.`, f.u, 'cm', [...umfangFehler(f), [f.A / 10, UF]], hU('M', form), { bild: seitenBild(f, { hoehe: true }), nachweis: [umfangRechnung(f), NB('umfang', T(f.u, f.e))] }); },
    () => { const f = ziehe(form); if (!f || !f.sl) return null; const kn = kind(), t = (x) => lang(x, f), p = f.p;
      const [falsch, wert, fv, grund] = form === 'dreieck' ? [`${t(p.g)} · ${t(f.sl)} : 2`, (p.g * f.sl * 100) / 2, HS, `${kn} hat die schräge Seite statt der Höhe genommen.`]
        : form === 'parallelogramm' ? [`${t(p.g)} · ${t(p.h)} : 2`, f.A / 2, FV, `${kn} hat durch 2 geteilt. Das gilt nur im Dreieck.`] : [`(${t(p.a)} + ${t(p.c)}) · ${t(f.sl)} : 2`, ((p.a + p.c) * f.sl * 100) / 2, HS, `${kn} hat die schräge Seite statt der Höhe genommen.`];
      if (!ganz(wert) || wert === f.A) return null; const anders = [...new Set([...fehlerA(f).map(([w]) => w), 2 * f.A, f.A / 2, f.A + 1000])].filter((w) => w !== wert && w !== f.A && ganz(w)); if (anders.length < 2) return null;
      return auswahl(`${kn} berechnet den Flächeninhalt ${N.des}: A = ${falsch} = ${T(wert, 'cm²')}. Prüfe die Rechnung.`,
        [opt('Die Rechnung stimmt.', false, fv), opt(`Die Rechnung stimmt nicht. ${grund} Richtig sind ${AT(f)}.`, true), opt(`Die Rechnung stimmt nicht. ${kn} hat sich verrechnet. Richtig sind ${T(anders[0], 'cm²')}.`), opt(`Die Rechnung stimmt nicht. ${kn} hat die falsche Formel genommen. Richtig sind ${T(anders[1], 'cm²')}.`)], hA('M', form),
        { bild: einBild(f), nachweis: [rechnung(f), NB('inhalt', AT(f)), URTEIL(false, AT(f))] }); },
    () => { // Dreieck und Parallelogramm: zwei Seiten mit ihren Höhen. Trapez: Umfang und Flächeninhalt im Heft.
      if (form === 'trapez') { const f = ziehU(form, { art: wahl(['gleich', 'zwei']), k: wahl([0.5, 1.5]) }); if (!f) return null;
        return luecken(`Rechne im Heft: Bestimme den Umfang und den Flächeninhalt ${N.des}.\nUmfang: u = {{u}} cm\nFlächeninhalt: A = {{A}} cm²`, { u: lk(mz(f.u, 'cm'), umfangFehler(f).map(([w, fv]) => [mz(w, 'cm'), fv])), A: lkA(f) }, hS('M', form), { bild: seitenBild(f, { hoehe: true }), nachweis: [umfangRechnung(f), NB('umfang', T(f.u, 'cm')), rechnung(f), NB('inhalt', AT(f))] }); }
      const a = wahl([6, 8, 9, 10, 12]), ha = wahl([4, 6, 8, 9, 12]), P = a * ha, b = wahl([3, 4, 5, 6, 8, 9, 10, 12, 15, 16, 18].filter((x) => x !== a && P % x === 0 && P / x !== ha && P / x >= 2)); if (!b) return null;
      const D = form === 'dreieck', A = (D ? P / 2 : P) * 100, hb = P / b; if (!ganz(A)) return null;
      const zeilen = D ? [`${a} cm · ${ha} cm : 2 = ${T(A, 'cm²')}`, `2 · ${T(A, 'cm²')} = ${T(2 * A, 'cm²')}`, `${T(2 * A, 'cm²')} : ${b} cm = ${hb} cm`] : [`${a} cm · ${ha} cm = ${T(A, 'cm²')}`, `${T(A, 'cm²')} : ${b} cm = ${hb} cm`];
      return lg('M', `Rechne im Heft: ${Ein} hat die Seite a = ${a} cm mit der Höhe h_a = ${ha} cm. Die Seite b ist ${b} cm lang. Berechne die Höhe h_b.`, hb * 10, 'cm', [[D ? (hb / 2) * 10 : hb * 20, D ? HV : FV], [ha * 10, 'hoehe-falsche-seite'], [A / 100 * 10, SV]].filter(([w]) => ganz(w)),
        H('M', 'Jede Seite hat ihre eigene Höhe. Der Flächeninhalt ist mit beiden Paaren derselbe.', null, 'Berechne zuerst den Flächeninhalt mit a und h_a. Rechne dann rückwärts mit b.'), { nachweis: [...zeilen, NG(form, { g: `${b} cm`, h: `${hb} cm` }, 'h', T(A, 'cm²'))] }); },
  ]);

  S(LZ, 'E', [
    () => { const f = ziehe(form, { mal: wahl([0.5, 1.5]) }); if (!f) return null; const nach = wahl(['mm²', 'dm²']), ziel = T(f.A, nach); if (/,\d{4}/.test(ziel)) return null; const e = nach.slice(0, -1);
      return fl('E', `Berechne den Flächeninhalt ${N.des} und gib ihn in ${nach} an.`, f.A, e, [[f.A * 10, UZ], [Math.round(f.A / 10), UZ], ...fehlerA(f)], hA('E', form), { bild: einBild(f), verlangt: true, nachweis: [rechnung(f), NB('inhalt', AT(f)), UM(AT(f), ziel)] }); },
    () => { // Seiten als Terme
      const p = zz(2, 6), q = wahl([2, 3, 4, 5]);
      const [text, loesung, fehler, extra] = form === 'dreieck' ? [`Ein Dreieck hat die Grundseite g = ${2 * q}x und die Höhe h = x + ${p} (in cm). Gib einen Term für den Flächeninhalt an und vereinfache ihn.`, `${q}x² + ${q * p}x`, [[`${2 * q}x² + ${2 * q * p}x`, HV], [`${q}x² + ${p}`, 'verteilung-halb'], [`${2 * q + 1}x + ${p}`, UF]], { hoch: 2 }]
        : form === 'parallelogramm' ? [`Ein Parallelogramm hat die Grundseite g = x + ${p} und die Höhe h = ${q} (in cm). Gib einen Term für den Flächeninhalt an und vereinfache ihn.`, `${q}x + ${q * p}`, [[`${q}x + ${p}`, 'verteilung-halb'], [`x + ${p + q}`, UF], [`2x + ${2 * p + 2 * q}`, UF]], {}]
          : [`Ein Trapez hat die parallelen Seiten a = x + ${p} und c = x und die Höhe h = ${2 * q} (in cm). Gib einen Term für den Flächeninhalt an und vereinfache ihn.`, `${2 * q}x + ${q * p}`, [[`${4 * q}x + ${2 * q * p}`, HV], [`${q}x + ${q * p}`, TS], [`${2 * q}x + ${p}`, 'verteilung-halb']], {}];
      return term(text, loesung, ['x'], fehler, H('E', `Setze die Terme in ${FORMEL[form]} ein. Löse dann die Klammer auf und fasse zusammen.`), { ...extra, nachweis: [FREI(`${FORMEL[form]} mit den Termen eingesetzt`)] }); },
    () => { const [text, k] = wahl(FAKTOREN[form]);
      return faktorAufgabe(`${Ein} wird verändert: ${text} Gib an, wie sich der Flächeninhalt ändert.`, k, 'Er', `Setze die veränderten Maße in ${FORMEL[form]} ein und vergleiche mit der Formel vorher.`); },
    () => { const [richtig, ...falsch] = BEGRUENDUNG[form];
      return auswahl(`Begründe die Formel ${FORMEL[form]} für den Flächeninhalt ${N.des}. Kreuze die richtige Begründung an.`, [opt(richtig, true), ...falsch.map((t) => opt(t))], H('E', 'Eine Begründung führt die Figur auf eine Figur zurück, deren Formel du schon kennst.'), { nachweis: [FREI('Die Formel folgt aus dem Ergänzen oder Umlegen zu einer bekannten Figur.')] }); },
    () => { const d = paare(form, 'cm'); if (!d) return null;
      return auswahl(`Gesucht sind ${N.pl} mit dem Flächeninhalt ${T(d.A, 'cm²')}. Kreuze alle ${N.pl} an, die passen.`, d.liste, hA('E', form), { mehrfach: true, nachweis: [PAARE(form, T(d.A, 'cm²'))] }); },
    () => { const [satz, , , flaeche] = wahl(SACH[form].filter((x) => x[1] === 'm')), f = ziehe(form, { e: 'm', max: 8, mal: wahl([1, 0.5]) }); if (!f) return null; const A = f.A / 1e6, preis = wahl([4, 6, 8, 12, 15]), kosten = A * preis; if (!ganz(kosten * 100)) return null;
      return zahl(`Rechne im Heft: ${satz} Gegeben sind ${gegeben(f)}. ${flaeche} Ein Quadratmeter kostet ${preis} €. Berechne die Kosten.`, ganz(kosten) ? kosten : dz(kosten), [[2 * kosten, HV], [A, SV], [kosten / 2, FV]].filter(([w]) => ganz(w * 100)).map(([w, fv]) => [ganz(w) ? w : dz(w), fv]),
        hS('E', form), { einheit: '€', nachweis: [rechnung(f), NF(form, masseVon(f), 'inhalt', AT(f)), MASS(AT(f), dz(A)), `${dz(A)} · ${preis} = ${dz(kosten)}`] }); },
  ]);
}

// ================= Lernziel 2: fehlende Größen und Sachaufgaben =================
export function fehlend8(LZ, form) {
  const N = NAME[form], Ein = gross(N.ein), sm = such(form), D = form === 'dreieck', P = form === 'parallelogramm';
  const rueckZeilen = (f, n) => (P ? [[`${wort[n][0].toUpperCase()}${wort[n].slice(1, -2)}: ${n} = {{x}} ${f.e}`], { x: lk(f.p[n], [[r1(2 * f.p[n]), FV]]) }]
    : n === 'h' && !D ? [[`Doppelter Flächeninhalt: {{d}} ${Q(f.e)}`, `Summe a + c: {{s}} ${f.e}`, `Höhe: h = {{x}} ${f.e}`], { d: lk(mz(2 * f.A, Q(f.e))), s: lk(r1(f.p.a + f.p.c)), x: lk(f.p.h, [[r1(f.p.h / 2), HV]]) }]
      : D ? [[`Doppelter Flächeninhalt: {{d}} ${Q(f.e)}`, `${n === 'h' ? 'Höhe' : 'Grundseite'}: ${n} = {{x}} ${f.e}`], { d: lk(mz(2 * f.A, Q(f.e))), x: lk(f.p[n], [[r1(f.p[n] / 2), HV]]) }]
        : [[`Doppelter Flächeninhalt: {{d}} ${Q(f.e)}`, `Summe a + c: {{s}} ${f.e}`, `Seite c: c = {{x}} ${f.e}`], { d: lk(mz(2 * f.A, Q(f.e))), s: lk(r1(f.p.a + f.p.c), [[r1((f.p.a + f.p.c) / 2), HV]]), x: lk(f.p.c, [[r1(f.p.a + f.p.c), SV]]) }]);
  const rueckRechnung = (f) => (D ? [`h = 2 · ${AT(f)} : ${lang(f.p.g, f)}`, [[`h = ${AT(f)} : ${lang(f.p.g, f)}`, HV], [`h = ${AT(f)} : ${lang(f.p.g, f)} : 2`, FG]]] : P ? [`h = ${AT(f)} : ${lang(f.p.g, f)}`, [[`h = 2 · ${AT(f)} : ${lang(f.p.g, f)}`, FV], [`h = ${AT(f)} : ${lang(f.p.g, f)} : 2`, FV]]]
    : [`h = 2 · ${AT(f)} : ${lang(r1(f.p.a + f.p.c), f)}`, [[`h = ${AT(f)} : ${lang(r1(f.p.a + f.p.c), f)}`, HV], [`h = 2 · ${AT(f)} : ${lang(f.p.a, f)}`, TS]]]);

  S(LZ, 'F', [
    () => { const f = zieheGanz(form, { max: 6 }); if (!f) return null; const [zeilen, werte] = rueckZeilen(f, 'h');
      return luecken(Z(`${gross(N.das)} hat den Flächeninhalt ${AT(f)}.`, 'Berechne die Höhe.', ...zeilen), werte, hR('F', form), { bild: frageBild(f, 'h'), nachweis: [NB('inhalt', AT(f)), ...rueck(f, 'h')] }); },
    () => { const f = zieheGanz(form, { max: 6 }); if (!f) return null; const [richtig, falsch] = rueckRechnung(f);
      return auswahl(Z(`${gross(N.das)} hat den Flächeninhalt ${AT(f)}.`, 'Kreuze die Rechnung für die Höhe an.'), [opt(richtig, true), ...falsch.map(([t, fv]) => opt(t, false, fv))], hR('F', form), { bild: frageBild(f, 'h'), nachweis: [NB('inhalt', AT(f)), ...rueck(f, 'h')] }); },
    () => { const [satz, e, , flaeche] = wahl(SACH[form]), f = zieheGanz(form, { e, max: 6 }); if (!f) return null;
      return fl('F', Z(...zs(satz), flaeche, 'Berechne den Flächeninhalt.'), f.A, e, fehlerA(f), hA('F', form), { bild: massBild(f), nachweis: [rechnung(f), NB('inhalt', AT(f))] }); },
    () => { const f = ziehU(form, { art: wahl(ARTEN[form]), maxH: 8 }); if (!f) return null; const i = P ? 1 : zz(1, f.seiten.length - 1), x = f.seiten[i], u = f.u / 10, rest = P ? u / 2 : u - x;
      const zeilen = P ? ['Halber Umfang: {{s}} cm', 'Fehlende Seite: {{x}} cm'] : ['Bekannte Seiten zusammen: {{s}} cm', 'Fehlende Seite: {{x}} cm'];
      const nachweis = P ? [`${T(f.u, 'cm')} : 2 = ${rest} cm`, `${rest} cm − ${f.seiten[0]} cm = ${x} cm`] : [`${f.seiten.filter((_, k) => k !== i).map((y) => `${y} cm`).join(' + ')} = ${rest} cm`, `${T(f.u, 'cm')} − ${rest} cm = ${x} cm`];
      return luecken(Z(`${gross(N.das)} hat den Umfang ${T(f.u, 'cm')}.`, 'Berechne die fehlende Seite.', ...zeilen), { s: lk(rest, [[u, SV]]), x: lk(x, [[rest, SV]]) }, H('F', P ? 'Im Parallelogramm sind gegenüberliegende Seiten gleich lang. Der halbe Umfang ist eine Seite plus die andere Seite.' : 'Addiere zuerst die Seiten mit Maß. Ziehe die Summe vom Umfang ab.', P ? ['Umfang 20 cm, eine Seite 6 cm: 20 cm : 2 = 10 cm. Dann 10 cm − 6 cm = 4 cm.', 'Umfang 26 cm, eine Seite 9 cm: 26 cm : 2 = 13 cm. Dann 13 cm − 9 cm = 4 cm.'] : ['Umfang 20 cm, bekannte Seiten 7 cm und 8 cm: 7 cm + 8 cm = 15 cm. Dann 20 cm − 15 cm = 5 cm.', 'Umfang 30 cm, bekannte Seiten 12 cm und 9 cm: 12 cm + 9 cm = 21 cm. Dann 30 cm − 21 cm = 9 cm.'], 'Das Fragezeichen steht an der Seite ohne Maß.'),
        { bild: seitenBild(f, { frage: i }), nachweis: [NB('umfang', T(f.u, 'cm')), ...nachweis] }); },
    () => { const [satz, e, rand, flaeche] = wahl(SACH[form]), f = sachU(form, e, { art: wahl(ARTEN[form]), maxH: 8 }); if (!f) return null; const umfang = zz(0, 1) === 1;
      return auswahl(Z(...zs(satz), umfang ? rand : flaeche, 'Kreuze an, was du berechnen musst.'), [opt('den Umfang', umfang, umfang ? undefined : UF), opt('den Flächeninhalt', !umfang, umfang ? UF : undefined), opt('die Höhe')], hS('F', form), { bild: seitenBild(f, { hoehe: true }), nachweis: [FREI(umfang ? 'Der Rand ist der Umfang.' : 'Die bedeckte Fläche ist der Flächeninhalt.')] }); },
    () => { const [satz, e, rand] = wahl(SACH[form]), f = sachU(form, e, { art: wahl(ARTEN[form]), maxH: 8 }); if (!f) return null;
      return lg('F', Z(...zs(satz), rand, 'Berechne den Umfang.'), f.u, e, umfangFehler(f), hU('F', form), { bild: seitenBild(f), nachweis: [umfangRechnung(f), NB('umfang', T(f.u, e))] }); },
  ]);

  S(LZ, 'G', [
    () => { const f = ziehe(form); if (!F_OK(f)) return null;
      return lg('G', Z(`${gross(N.das)} hat den Flächeninhalt A = ${AT(f)}.`, 'Berechne die Höhe.'), mm(f.p.h, 'cm'), 'cm', rueckFehler(f, 'h'), hR('G', form), { bild: frageBild(f, 'h'), nachweis: [NB('inhalt', AT(f)), ...rueck(f, 'h')] }); },
    () => { const f = ziehe(form); if (!F_OK(f)) return null; const [zeilen, werte] = rueckZeilen(f, sm);
      return luecken(Z(`${gross(N.das)} hat den Flächeninhalt A = ${AT(f)}.`, `Berechne ${wort[sm]}.`, ...zeilen), werte, hR('G', form), { bild: frageBild(f, sm), nachweis: [NB('inhalt', AT(f)), ...rueck(f, sm)] }); },
    () => { const [satz, e, , flaeche] = wahl(SACH[form]), f = ziehe(form, { e, max: 8 }); if (!F_OK(f)) return null;
      return fl('G', Z(...zs(satz), ...(form === 'trapez' ? ['Die Maße sind:', gegebenG(f)] : [`Gegeben sind ${gegeben(f)}.`]), flaeche, 'Berechne den Flächeninhalt.'), f.A, e, fehlerA(f), hA('G', form), { nachweis: [rechnung(f), NF(form, masseVon(f), 'inhalt', AT(f))] }); },
    () => { const f = ziehU(form, { art: wahl(ARTEN[form]) }); if (!f) return null; const i = P ? 1 : zz(1, f.seiten.length - 1), x = f.seiten[i], rest = r1(f.u / 10 - x);
      const nachweis = P ? [`${T(f.u, 'cm')} : 2 = ${f.u / 20} cm`, `${f.u / 20} cm − ${f.seiten[0]} cm = ${x} cm`] : [`${f.seiten.filter((_, k) => k !== i).map((y) => `${y} cm`).join(' + ')} = ${rest} cm`, `${T(f.u, 'cm')} − ${rest} cm = ${x} cm`];
      return lg('G', Z(`${gross(N.das)} hat den Umfang u = ${T(f.u, 'cm')}.`, 'Berechne die fehlende Seite.'), x * 10, 'cm', [[P ? (f.u / 20) * 10 : rest * 10, SV], [P ? f.u - f.seiten[0] * 10 : f.u, P ? 'umfang-halb' : SV], [f.p.h * 10, HU]].filter(([w]) => w !== x * 10), H('G', 'Ziehe vom Umfang alle Seiten ab, die du kennst.', P ? ['Umfang 20 cm, eine Seite 6 cm: 20 cm : 2 = 10 cm. Dann 10 cm − 6 cm = 4 cm.', 'Umfang 26 cm, eine Seite 9 cm: 26 cm : 2 = 13 cm. Dann 13 cm − 9 cm = 4 cm.'] : ['Umfang 20 cm, bekannte Seiten 7 cm und 8 cm: 20 cm − 7 cm − 8 cm = 5 cm.', 'Umfang 30 cm, bekannte Seiten 12 cm und 9 cm: 30 cm − 12 cm − 9 cm = 9 cm.'], P ? 'Im Parallelogramm kommt jede Seite zweimal vor. Halbiere zuerst den Umfang.' : 'Die gestrichelte Höhe gehört nicht zum Umfang.'),
        { bild: seitenBild(f, { frage: i, hoehe: true }), nachweis: [NB('umfang', T(f.u, 'cm')), ...nachweis] }); },
    () => { const [name, satz] = VIELE[form], f = ziehe(form, { max: 6 }); if (!f) return null; const n = wahl([4, 5, 6, 8, 10, 12]);
      return fl('G', Z(...zs(satz.replace('{n}', n)), `${name === 'Wimpel' ? 'Ein Wimpel' : name === 'Fliesen' ? 'Eine Fliese' : 'Ein Brett'} hat diese Maße:`, form === 'trapez' ? gegebenG(f) : `${gegeben(f)}.`, `Berechne den Flächeninhalt für alle ${name} zusammen.`), n * f.A, 'cm', [[f.A, SV], [n * 2 * f.A, D || form === 'trapez' ? HV : FV], ...fehlerA(f).map(([w, fv]) => [n * w, fv])], hS('G', form), { nachweis: [rechnung(f), NF(form, masseVon(f), 'inhalt', AT(f)), `${n} · ${AT(f)} = ${T(n * f.A, 'cm²')}`] }); },
    () => { const f = ziehe(form); if (!f) return null; const kn = kind(), p = f.p, t = (x) => lang(x, f), stimmt = zz(1, 3) === 1, hmm = mm(p.h, 'cm');
      const [richtig, falsch, wert, fv] = D ? [`2 · ${AT(f)} : ${t(p.g)}`, `${AT(f)} : ${t(p.g)}`, hmm / 2, HV] : P ? [`${AT(f)} : ${t(p.g)}`, `2 · ${AT(f)} : ${t(p.g)}`, 2 * hmm, FV] : [`2 · ${AT(f)} : ${t(p.a + p.c)}`, `${AT(f)} : ${t(p.a + p.c)}`, hmm / 2, HV];
      if (!ganz(wert)) return null; const anders = P ? hmm / 2 : 2 * hmm; if (!ganz(anders)) return null;
      return auswahl(Z(...hatG(f, 'h', true), `${kn} berechnet die Höhe:`, `h = ${stimmt ? richtig : falsch} = ${T(stimmt ? hmm : wert, 'cm')}`, 'Prüfe die Rechnung.'),
        stimmt ? [opt('Die Rechnung stimmt.', true), opt(`Die Rechnung stimmt nicht. Richtig sind ${T(wert, 'cm')}.`, false, fv), opt(`Die Rechnung stimmt nicht. Richtig sind ${T(anders, 'cm')}.`)]
          : [opt('Die Rechnung stimmt.', false, fv), opt(`Die Rechnung stimmt nicht. Richtig sind ${T(hmm, 'cm')}.`, true), opt(`Die Rechnung stimmt nicht. Richtig sind ${T(anders, 'cm')}.`)],
        hR('G', form), { nachweis: [...rueck(f, 'h'), NG(form, masseVon(f), 'h', AT(f)), URTEIL(stimmt, stimmt ? null : T(hmm, 'cm'))] }); },
  ]);

  S(LZ, 'M', [
    () => { const f = ziehe(form, { mal: wahl([0.5, 1.5]) }); if (!f) return null; const n = wahl(['h', sm]);
      return lg('M', `${Ein} hat ${gegeben(f, n, true)}. Berechne ${wort[n]}.`, mm(f.p[n], 'cm'), 'cm', rueckFehler(f, n), hR('M', form), { nachweis: [...rueck(f, n), NG(form, masseVon(f), n, AT(f))] }); },
    () => { const f = ziehe(form, { mal: wahl([5, 10]), max: 8 }); if (!f) return null; const dm2 = T(f.A, 'dm²'); if (/,\d{3}/.test(dm2)) return null;
      return lg('M', `${Ein} hat den Flächeninhalt A = ${dm2}. Bekannt ist ${gegeben(f, 'h')}. Berechne die Höhe in cm.`, mm(f.p.h, 'cm'), 'cm', [...rueckFehler(f, 'h'), [mm(f.p.h, 'cm') / 10, UZ], [mm(f.p.h, 'cm') / 100, EN]], H('M', 'Der Flächeninhalt steht in dm², die Längen in cm. Wandle zuerst den Flächeninhalt in cm² um.', null, 'Es gilt 1 dm² = 100 cm². Rechne danach rückwärts wie gewohnt.'),
        { verlangt: true, nachweis: [UM(dm2, AT(f)), ...rueck(f, 'h'), NG(form, masseVon(f), 'h', AT(f))] }); },
    () => { const [satz, , , flaeche] = wahl(SACH[form].filter((x) => x[1] === 'm')), f = ziehe(form, { e: 'm', max: 8 }); if (!f) return null; const A = f.A / 1e6, preis = wahl([3, 5, 7, 9, 12]);
      return zahl(`${satz} Gegeben sind ${gegeben(f)}. ${flaeche} Ein Quadratmeter kostet ${preis} €. Berechne die Kosten.`, A * preis, [[2 * A * preis, D || form === 'trapez' ? HV : FV], [A, SV]].filter(([w]) => ganz(w)), hS('M', form), { einheit: '€', nachweis: [rechnung(f), NF(form, masseVon(f), 'inhalt', AT(f)), MASS(AT(f), dz(A)), `${dz(A)} · ${preis} = ${dz(A * preis)}`] }); },
    () => { const [nach, richtig, falsch] = D ? ['h', '{2·A⁄g}', [['{A⁄g}', HV], ['{A·g⁄2}', FG], ['{A⁄2·g}', FG]]] : P ? ['h', '{A⁄g}', [['A · g', FG], ['{g⁄A}', FG], ['{2·A⁄g}', FV]]] : ['h', '{2·A⁄a+c}', [['{A⁄a+c}', HV], ['{2·A⁄a}', TS], ['{A·(a+c)⁄2}', FG]]];
      return auswahl(`Die Formel ${FORMEL[form]} wird nach ${nach} umgestellt. Kreuze die richtige Formel an.`, [opt(`${nach} = ${richtig}`, true), ...falsch.map(([t, fv]) => opt(`${nach} = ${t}`, false, fv))], H('M', 'Prüfe jede Formel mit einfachen Zahlen: Setze die Maße einer Figur ein, deren Flächeninhalt du kennst.', null, D ? 'Für g = 6, h = 4 ist A = 12. Die richtige Formel muss aus A = 12 und g = 6 wieder h = 4 machen.' : P ? 'Für g = 6, h = 4 ist A = 24. Die richtige Formel muss aus A = 24 und g = 6 wieder h = 4 machen.' : 'Für a = 5, c = 3, h = 4 ist A = 16. Die richtige Formel muss daraus wieder h = 4 machen.'),
        { nachweis: [FREI(`${FORMEL[form]} nach ${nach}: ${richtig}`)] }); },
    () => { const f = ziehe(form, { e: 'm', mal: 10 }); if (!f) return null; const ar = f.A / 1e8; if (!ganz(ar * 10)) return null; const feld = D ? 'Ein Feld vor der Burg hat die Form von einem Dreieck.' : P ? 'Eine Wiese unter der Burg hat die Form von einem Parallelogramm.' : 'Ein Acker neben der Burg hat die Form von einem Trapez.';
      return { ...fl('M', `${feld} Gegeben sind ${gegeben(f)}. Berechne den Flächeninhalt in a.`, f.A, 'm', [[f.A * 10, UZ], [f.A / 10, UZ], ...fehlerA(f)], H('M', 'Rechne zuerst in m². Wandle dann um.', null, 'Es gilt 1 a = 100 m². Teile die Maßzahl in m² durch 100.'), { verlangt: true, nachweis: [rechnung(f), NF(form, masseVon(f), 'inhalt', AT(f)), UM(AT(f), T(f.A, 'a'))] }), einheit: 'a', einheiten: ['a', 'm²', 'm'] }; },
    () => { const [name, satz, stoff] = VIELE[form], f = ziehe(form, { mal: wahl([0.5, 1.5]), max: 8 }); if (!f) return null; const n = wahl([6, 8, 12, 15, 20]), dm2 = T(n * f.A, 'dm²'); if (/,\d{3}/.test(dm2)) return null;
      return fl('M', `Rechne im Heft: ${satz.replace('{n}', n)} Gegeben sind ${gegeben(f)}. Berechne, wie viel ${stoff} für alle ${name} zusammen nötig ist. Gib das Ergebnis in dm² an.`, n * f.A, 'dm', [[f.A, SV], [n * f.A * 10, UZ], [n * 2 * f.A, D || form === 'trapez' ? HV : FV]], hS('M', form),
        { verlangt: true, nachweis: [rechnung(f), NF(form, masseVon(f), 'inhalt', AT(f)), `${n} · ${AT(f)} = ${T(n * f.A, 'cm²')}`, UM(T(n * f.A, 'cm²'), dm2)] }); },
  ]);

  const formel = (text, f, nach, loesung, fehler, hilfen) => ({ format: 'term', text, loesung, variablen: [...new Set(f.replace(/[^a-zA-Z]/g, '').split(''))].filter((v) => v !== nach).sort(), typischeFehler: fehler.map(([wert, fehlvorstellung]) => ({ wert, fehlvorstellung })), hilfen, form: 'formel', vor: `${nach} =`, nachweis: [{ art: 'formel', gleichung: f, nach }] });
  S(LZ, 'E', [
    () => { const [f, nach, loesung, fehler] = D ? wahl([['A = {g·h⁄2}', 'h', '2 · A : g', [['A : g', HV], ['A · g : 2', FG], ['A : (2 · g)', FG]]], ['A = {g·h⁄2}', 'g', '2 · A : h', [['A : h', HV], ['A · h : 2', FG], ['A : (2 · h)', FG]]]])
      : P ? wahl([['u = 2 · (a + b)', 'b', 'u : 2 − a', [['u : 2 + a', FG], ['u − 2 · a', SV], ['(u − a) : 2', 'klammer-ignoriert']]], ['u = 2 · (a + b)', 'a', 'u : 2 − b', [['u : 2 + b', FG], ['u − 2 · b', SV], ['(u − b) : 2', 'klammer-ignoriert']]]])
        : wahl([['A = {a+c⁄2} · h', 'h', '2 · A : (a + c)', [['A : (a + c)', HV], ['2 · A : a + c', 'klammer-ignoriert'], ['A · (a + c) : 2', FG]]], ['A = {a+c⁄2} · h', 'c', '2 · A : h − a', [['2 · A : h + a', FG], ['A : h − a', HV], ['2 · A : (h − a)', 'klammer-ignoriert']]]]);
      return formel(`Stelle die Formel ${f} ${f.startsWith('u') ? 'für den Umfang' : 'für den Flächeninhalt'} ${N.des} nach ${nach} um.`, f, nach, loesung, fehler, hR('E', form)); },
    () => { // Rückwärts in mehreren Schritten
      if (form === 'trapez') { const f = ziehe(form, { mal: wahl([0.5, 1.5]) }); if (!f) return null;
        return lg('E', `${Ein} hat ${gegeben(f, 'c', true)}. Berechne die Seite c.`, mm(f.p.c, 'cm'), 'cm', rueckFehler(f, 'c'), hR('E', form), { nachweis: [...rueck(f, 'c'), NG(form, masseVon(f), 'c', AT(f))] }); }
      const f = ziehe(form, { mal: wahl([5, 10]), max: 8 }); if (!f) return null; const dm2 = T(f.A, 'dm²'); if (/,\d{3}/.test(dm2)) return null; const mmH = T(mm(f.p.h, 'cm'), 'mm');
      return lg('E', `${Ein} hat den Flächeninhalt A = ${dm2} und die Höhe h = ${mmH}. Berechne die Grundseite g in cm.`, mm(f.p.g, 'cm'), 'cm', [...rueckFehler(f, 'g'), [mm(f.p.g, 'cm') / 10, UZ], [mm(f.p.g, 'cm') * 10, EN]], hR('E', form),
        { verlangt: true, nachweis: [UM(dm2, AT(f)), `${mmH} = ${lang(f.p.h, f)}`, ...rueck(f, 'g'), NG(form, masseVon(f), 'g', AT(f))] }); },
    () => { // Seite als Term, Flächeninhalt gegeben: Gleichung lösen
      const x = zz(2, 9), p = zz(1, 6), q = wahl([2, 3, 4, 5, 6]);
      const [g, text, fehler] = D ? [`${q} · (x + ${p}) = ${q * (x + p)}`, `Ein Dreieck hat die Grundseite g = x + ${p} und die Höhe h = ${2 * q} (in cm). Sein Flächeninhalt ist ${q * (x + p)} cm². Es gilt also ${q} · (x + ${p}) = ${q * (x + p)}. Löse die Gleichung.`, [[x + p, 'gl-seitenwert-statt-x'], [q * (x + p) - p, 'klammer-ignoriert']]]
        : P ? [`${q} · (x + ${p}) = ${q * (x + p)}`, `Ein Parallelogramm hat die Grundseite g = x + ${p} und die Höhe h = ${q} (in cm). Sein Flächeninhalt ist ${q * (x + p)} cm². Es gilt also ${q} · (x + ${p}) = ${q * (x + p)}. Löse die Gleichung.`, [[x + p, 'gl-seitenwert-statt-x'], [q * (x + p) - p, 'klammer-ignoriert']]]
          : [`${q} · (2x + ${p}) = ${q * (2 * x + p)}`, `Ein Trapez hat die parallelen Seiten a = x + ${p} und c = x und die Höhe h = ${2 * q} (in cm). Sein Flächeninhalt ist ${q * (2 * x + p)} cm². Es gilt also ${q} · (2x + ${p}) = ${q * (2 * x + p)}. Löse die Gleichung.`, [[2 * x + p, 'gl-seitenwert-statt-x'], [2 * x, SV]]];
      return gl(text, g, x, 'ergebnis', fehler, H('E', 'Teile zuerst beide Seiten durch die Zahl vor der Klammer. Löse dann nach x auf.')); },
    () => { const [text, k] = wahl(FAKTOREN_RUECK[form]);
      return faktorAufgabe(`${Ein} wird verändert: ${text} Gib an, wie sich die Höhe ändern muss.`, k, 'Sie', `Stelle ${FORMEL[form]} nach h um und vergleiche vorher und nachher.`); },
    () => { const f = ziehe(form, { mal: wahl([1, 0.5]) }); if (!f) return null; const A = f.A / 100, a = wahl([2, 2.5, 3, 4, 5, 6, 7.5, 8, 10].filter((d) => ganz((A / d) * 10) && A / d >= 1.5 && d !== f.p.g && d !== f.p.h)); if (!a) return null; const b = A / a;
      return lg('E', `${Ein} hat ${gegeben(f)}. Ein Rechteck mit der Seite a = ${dz(a)} cm ist dazu flächengleich. Berechne die Seite b des Rechtecks.`, Math.round(b * 10), 'cm', [[Math.round(2 * b * 10), D || form === 'trapez' ? HV : FV], [Math.round((b / 2) * 10), FV], [Math.round(A * 10), SV]].filter(([w]) => ganz(w)), hR('E', form),
        { nachweis: [rechnung(f), NF(form, masseVon(f), 'inhalt', AT(f)), `${AT(f)} : ${dz(a)} cm = ${dz(b)} cm`] }); },
    () => { const [satz, e, rand] = wahl(SACH[form].filter((x) => x[1] === 'm')), f = sachU(form, e, { art: wahl(ARTEN[form]), k: wahl([1, 0.5, 1.5]) }); if (!f) return null; const u = f.u / 1000, preis = wahl([4, 6, 8, 12]), kosten = u * preis; if (!ganz(kosten * 100)) return null;
      return zahl(`Rechne im Heft: ${satz} ${rand} Ein Meter kostet ${preis} €. Berechne die Kosten.`, ganz(kosten) ? kosten : dz(kosten), [[(f.A / 1e6) * preis, UF], [u, SV], [(u + f.p.h) * preis, HU]].filter(([w]) => ganz(w * 100) && w !== kosten).map(([w, fv]) => [ganz(w) ? w : dz(w), fv]), hS('E', form),
        { einheit: '€', bild: seitenBild(f, { hoehe: true }), nachweis: [umfangRechnung(f), NB('umfang', T(f.u, e)), MASS(T(f.u, e), dz(u)), `${dz(u)} · ${preis} = ${dz(kosten)}`] }); },
  ]);
}
