// Gemeinsame Bausteine für Klasse 9, Kapitel 7 „Zylinder. Pyramide“ (ADR 0084).
// Fragerunde mit Nils (2026-12-03): F hat immer ein Bild mit allen Maßen, die Formel steht als Lückentext da, gerechnet wird mit ganzen
// Zahlen. G wechselt zwischen Radius und Durchmesser, rechnet mit Dezimalzahlen und gelenkt rückwärts. M rechnet frei rückwärts
// (auch den Radius mit √), in zwei Schritten, mit dem Satz des Pythagoras, gemischten Einheiten und in Sachaufgaben. E sucht Fehler,
// begründet, rechnet mit Variablen, wählt Formeln aus und vergleicht Pyramide und Prisma.
// π wie in Kapitel 6: F und G rechnen ohne Taschenrechner mit π ≈ 3,14, die Zahlen gehen glatt auf. M und E rechnen mit Taschenrechner
// und π-Taste (`taschenrechner: true`), runden auf eine Stelle nach dem Komma (Toleranz 0,1), und das Ergebnis mit 3,14 gilt auch.
// Pyramiden ohne π: F und G rechnen genau, M und E mit Taschenrechner, sobald eine Wurzel vorkommt.
// Wörter: Mantel (nie „Mantelfläche“), Körperhöhe h_K bei Zylinder und Pyramide, Seitenhöhe h_s, Grundkante a; Seitenkante erst ab M.
//
// Bilder: Zylinder und zusammengesetzte Körper als Bau (koerperbilder.js, Form „bau“, Maße im Raum), Pyramiden als eckiger Körper mit
// beliebiger Grundfläche und Strecken im Körper (Klasse 9 Kapitel 4), Netze auf Karopapier. Alle Bilder sind maßstäblich; das Feld
// `einheit` nennt die Einheit der Koordinaten, ein Netz hat dazu `massstab` (so viele Einheiten ist ein Kästchen).
//
// Nachweise (tools/pruefe-zylinder9.mjs rechnet und misst jeden nach, ohne etwas aus den Erzeugern zu benutzen):
// - zylinder { was, r | d, h, V?, M?, O?, G?, u?, mal?, luecke? }: Größe am Zylinder.
// - pyramide { was, grund, a, b?, g?, hg?, hK?, hs?, hsA?, hsB?, V?, M?, mal?, luecke? }: Größe an der Pyramide.
// - koerper { was: 'V' | 'O', mal?, luecke? }: Volumen oder Oberflächeninhalt des Körpers im Bild, vom Prüfer aus den Teilen gerechnet.
// - rechnung { zeilen }, wert { term, luecke? }, urteil { behauptet, term }, aussagen, paare, frei { grund } wie in Kapitel 6.

import { S, H, Z, zz, wahl, mische, kind, luecken, tabelle, zuordnen, lk, zl, wahl1, opt, auswahl, L, n2t, cm, L1, rund, aw, aussagen, AUFTRAG_AUSSAGEN,
  urteil, r1, TR, PI, p3, MIT314, RUNDE, zp, LP, lueckenP, tabelleP, RG, WERT, URT, PAARE, FREI, fl } from './9-6-gemeinsam.mjs';
import { bildkarten } from './6-3-koerper.mjs';

export { S, H, Z, zz, wahl, mische, kind, luecken, tabelle, zuordnen, lk, zl, wahl1, opt, auswahl, L, n2t, cm, L1, rund, aw, aussagen, AUFTRAG_AUSSAGEN,
  urteil, r1, TR, PI, p3, MIT314, RUNDE, zp, LP, lueckenP, tabelleP, RG, WERT, URT, PAARE, FREI, fl, bildkarten };

// ---------- Fehlvorstellungen ----------
export const RD = 'radius-durchmesser', PV = 'pi-vergessen', UF = 'umfang-flaeche-verwechselt', HG = 'halbkreis-ganz',
  EG = 'zyl-eine-grundflaeche', RQ = 'zyl-r-nicht-quadriert', MD = 'zyl-mantel-durchmesser', DV = 'pyr-drittel-vergessen',
  SV = 'pyr-seitenhoehe-im-volumen', KH = 'pyr-koerperhoehe-im-mantel', DG = 'pyr-dreieck-ganz', ED = 'pyr-ein-dreieck', EK = 'schraegbild-ellipse-kreis',
  KL = 'klebeflaeche-mitgezaehlt', LI = 'liter-nicht-dm3', VO = 'volumen-oberflaeche-verwechselt', TV = 'tiefe-nicht-verkuerzt', VK = 'verdeckte-kante-durchgezogen',
  GS = 'pyth-ganze-grundseite', PP = 'prisma-pyramide', RDF = 'kreisring-differenz', WV = 'kreis-wurzel-vergessen', SS = 'sach-schritt-vergessen', EV = 'einheit-verlangt', SF = 'sach-frage-verfehlt';

// ---------- Zahlen ----------
export const ENDE = 'Runde erst am Ende auf eine Stelle nach dem Komma.';
export const vol = (x, e = 'cm') => `${n2t(x)} ${e}³`;
const RZ = (x) => Math.round(x * 1000) / 1000;
// Zylinder mit π: Grundfläche, Umfang, Mantel, Oberfläche, Volumen.
export const zG = (p, r) => p * r * r, zU = (p, r) => 2 * p * r, zM = (p, r, h) => 2 * p * r * h, zO = (p, r, h) => 2 * p * r * r + 2 * p * r * h, zV = (p, r, h) => p * r * r * h;
// Mit 3,14 ohne Rechnerfehler.
export const q4 = (x) => rund(x, 4);

// ---------- Nachweise ----------
export const ZYL = (was, geg, luecke, o = {}) => ({ art: 'zylinder', was, ...geg, ...(luecke ? { luecke } : {}), ...o });
export const PYR = (was, geg, luecke, o = {}) => ({ art: 'pyramide', was, ...geg, ...(luecke ? { luecke } : {}), ...o });
export const KOE = (was, luecke, o = {}) => ({ art: 'koerper', was, ...(luecke ? { luecke } : {}), ...o });
export const AUSSAGEN = { art: 'aussagen' };

// ---------- Zylinder im Bild ----------
const t = (name, x, e, frage) => (frage ? `${name} = ?` : `${name} = ${cm(x, e)}`);
// Zylinder mit Radius r und Körperhöhe h. zeige: Buchstaben 'r', 'd', 'h'; frage: ein Buchstabe (Fragezeichen statt Maß).
export function zylBild(r, h, e = 'cm', { zeige = 'rh', frage = null, deckel = null, verdeckt = null } = {}) {
  const masse = [];
  if (zeige.includes('r')) masse.push({ von: [0, 0, h], bis: [r, 0, h], t: t('r', r, e, frage === 'r'), linie: true, ...(frage === 'r' ? { frage: true } : {}) });
  if (zeige.includes('d')) masse.push({ von: [-r, 0, h], bis: [r, 0, h], t: t('d', 2 * r, e, frage === 'd'), linie: true, ...(frage === 'd' ? { frage: true } : {}) });
  if (zeige.includes('h')) masse.push({ von: [r, 0, 0], bis: [r, 0, h], t: t('h_K', h, e, frage === 'h'), ...(frage === 'h' ? { frage: true } : {}) });
  return { art: 'koerper', form: 'bau', einheit: e, teile: [{ form: 'zylinder', m: [0, 0], z: 0, r, h }], ...(masse.length ? { masse } : {}), ...(deckel ? { deckel } : {}), ...(verdeckt ? { verdeckt } : {}) };
}
// Netz eines Zylinders auf Karopapier: Mantelrechteck (u × h), oben links und unten rechts je ein Kreis.
// zeige: 'u' (Länge des Rechtecks), 'h' (Breite), 'r' (Radius im oberen Kreis); frage: ein Buchstabe. falsch: 'd' (Rechteck nur d lang, Fehlerbild).
export function zylNetz(r, h, e = 'cm', { zeige = 'uh', frage = null, falsch = null, laenge = null } = {}) {
  const u = laenge ?? (falsch === 'd' ? 2 * r : 2 * PI * r);
  const f = [0.5, 1, 2, 2.5, 5, 10, 20, 25, 50].find((x) => u / x <= 20 && (h + 4 * r) / x <= 16) ?? 100;
  const U = RZ(u / f), Hh = RZ(h / f), R = RZ(r / f);
  const masse = [];
  if (zeige.includes('u')) masse.push({ von: [0, 0], bis: [U, 0], t: frage === 'u' ? 'u = ?' : laenge != null || falsch ? `${n2t(r1(u))} ${e}` : `u = ${n2t(r1(u))} ${e}` });
  if (zeige.includes('h')) masse.push({ von: [U, 0], bis: [U, Hh], t: t('h_K', h, e, frage === 'h') });
  if (zeige.includes('r')) masse.push({ von: [R, Hh + R], bis: [2 * R, Hh + R], t: t('r', r, e, frage === 'r'), seite: 'innen' });
  return { art: 'netz', einheit: e, massstab: f, flaechen: [{ ecken: [[0, 0], [U, 0], [U, Hh], [0, Hh]] }], kreise: [{ m: [R, RZ(Hh + R)], r: R }, ...(falsch === 'eins' ? [] : [{ m: [RZ(U - R), -R], r: R }])], ...(masse.length ? { masse } : {}) };
}

// ---------- Pyramiden im Bild ----------
// Grundflächen (gegen den Uhrzeigersinn, vorne links beginnend): Quadrat, Rechteck (a nach rechts, b nach hinten), regelmäßiges Sechseck.
export const quadrat = (a) => [[0, 0], [a, 0], [a, a], [0, a]];
export const rechteckG = (a, b) => [[0, 0], [a, 0], [a, b], [0, b]];
export const sechseck = (a) => { const c = [a, RZ((a * Math.sqrt(3)) / 2)]; return [0, 1, 2, 3, 4, 5].map((k) => [RZ(c[0] + a * Math.cos(((k * 60 - 120) * Math.PI) / 180)), RZ(c[1] + a * Math.sin(((k * 60 - 120) * Math.PI) / 180))]); };
// Pyramide im Schrägbild. Hilfspunkte: _M Mitte der Grundfläche, _H Mitte der vorderen Grundkante AB, _J Mitte der rechten Grundkante BC.
// zeige: Liste aus 'a', 'b', 'hK', 'hs', 'hs2', 's'; frage: einer davon; dreieck: das Hilfsdreieck aus h_K, a : 2 und h_s ist gefärbt.
export function pyrBild(grund, hK, e = 'cm', { zeige = ['a', 'hK'], frage = null, werte = {}, dreieck = false, namen = false, spitze = null, verdeckt = null, tiefe = null } = {}) {
  const n = grund.length, len = (i) => RZ(Math.hypot(grund[(i + 1) % n][0] - grund[i][0], grund[(i + 1) % n][1] - grund[i][1]));
  const B = 'ABCDEF';
  const sp = spitze ?? [grund.reduce((s, p) => s + p[0], 0) / n, grund.reduce((s, p) => s + p[1], 0) / n];
  const mH = [(grund[0][0] + grund[1][0]) / 2, (grund[0][1] + grund[1][1]) / 2], mJ = [(grund[1][0] + grund[2][0]) / 2, (grund[1][1] + grund[2][1]) / 2];
  const hs = RZ(Math.hypot(hK, Math.hypot(sp[0] - mH[0], sp[1] - mH[1]))), hs2 = RZ(Math.hypot(hK, Math.hypot(sp[0] - mJ[0], sp[1] - mJ[1])));
  const sK = RZ(Math.hypot(hK, Math.hypot(sp[0] - grund[1][0], sp[1] - grund[1][1])));
  const txt = (k, name, x) => (frage === k ? `${name} = ?` : `${name} = ${cm(werte[k] ?? x, e)}`);
  const masse = [], strecken = [];
  if (zeige.includes('a')) masse.push({ von: 'A', bis: 'B', t: txt('a', 'a', len(0)) });
  if (zeige.includes('b')) masse.push({ von: 'B', bis: 'C', t: txt('b', 'b', len(1)) });
  if (zeige.includes('hK')) strecken.push({ von: 'S', bis: '_M', t: txt('hK', 'h_K', hK), stil: 'hilfs', ...(frage === 'hK' ? { frage: true } : {}) });
  if (zeige.includes('hs')) strecken.push({ von: 'S', bis: '_H', t: txt('hs', 'h_s', hs), ...(frage === 'hs' ? { frage: true } : {}) });
  if (zeige.includes('hs2')) strecken.push({ von: 'S', bis: '_J', t: txt('hs2', 'h_s', hs2), ...(frage === 'hs2' ? { frage: true } : {}) });
  if (zeige.includes('s')) strecken.push({ von: 'S', bis: 'B', t: txt('s', 's', sK), ...(frage === 's' ? { frage: true } : {}) });
  const b = { art: 'koerper', form: 'pyramide', einheit: e, grund, h: hK, ...(spitze ? { spitze } : {}), namen,
    hilfspunkte: { _M: grund.map((_, i) => B[i]), _H: ['A', 'B'], ...(n > 3 ? { _J: ['B', 'C'] } : {}) } };
  // Die Mitte der Grundfläche als Mittel der Ecken stimmt für Quadrat, Rechteck und Sechseck. Für eine verschobene Spitze zählt die Spitze.
  if (spitze) b.hilfspunkte._M = null;
  if (masse.length) b.masse = masse;
  if (strecken.length) b.strecken = strecken;
  if (dreieck) { b.dreiecke = [['S', '_M', '_H']]; b.rechte = [{ s: '_M', a: 'S', b: '_H' }]; }
  if (verdeckt) b.verdeckt = verdeckt;
  if (tiefe != null) b.tiefe = tiefe;
  if (b.hilfspunkte._M === null) delete b.hilfspunkte._M;
  return b;
}
// Netz einer quadratischen Pyramide (Sternnetz): Quadrat mit vier Seitendreiecken. zeige: 'a', 'hs'.
export function pyrNetz(a, hs, e = 'cm', { zeige = ['a', 'hs'], frage = null, werte = {} } = {}) {
  const f = [0.5, 1, 2, 2.5, 5, 10, 20, 50].find((x) => (a + 2 * hs) / x <= 18) ?? 100;
  const A = RZ(a / f), Hs = RZ(hs / f), q = [[0, 0], [A, 0], [A, A], [0, A]];
  const fl2 = [{ ecken: q, farbe: 'grund' }, { ecken: [[0, 0], [A / 2, -Hs], [A, 0]] }, { ecken: [[A, 0], [A + Hs, A / 2], [A, A]] }, { ecken: [[A, A], [A / 2, A + Hs], [0, A]] }, { ecken: [[0, A], [-Hs, A / 2], [0, 0]] }];
  const masse = [];
  if (zeige.includes('a')) masse.push({ von: [0, A], bis: [A, A], t: frage === 'a' ? 'a = ?' : `a = ${cm(werte.a ?? a, e)}`, seite: 'innen' });
  if (zeige.includes('hs')) masse.push({ von: [A, A / 2], bis: [RZ(A + Hs), A / 2], t: frage === 'hs' ? 'h_s = ?' : `h_s = ${cm(werte.hs ?? hs, e)}` });
  return { art: 'netz', einheit: e, massstab: f, flaechen: fl2.map((x) => ({ ...x, ecken: x.ecken.map((p) => p.map(RZ)) })), masse, ...(zeige.includes('hs') ? { linien: [{ von: [A, A / 2], bis: [RZ(A + Hs), A / 2] }] } : {}) };
}

// ---------- Zusammengesetzte Körper ----------
export const bau = (teile, masse = [], e = 'cm', o = {}) => ({ art: 'koerper', form: 'bau', einheit: e, teile, ...(masse.length ? { masse } : {}), ...o });
export const zylT = (m, z, r, h, o = {}) => ({ form: 'zylinder', m, z, r, h, ...o });
export const quaT = (x, y, z, a, b, c, o = {}) => ({ form: 'quader', x, y, z, a, b, c, ...o });
export const pyrT = (grund, z, h, o = {}) => ({ form: 'pyramide', grund, z, h, ...o });
export const verschiebeG = (g, dx, dy) => g.map(([x, y]) => [RZ(x + dx), RZ(y + dy)]);
export const ms = (von, bis, text, o = {}) => ({ von, bis, t: text, ...o });

// ---------- Pyramiden ohne π ----------
export const HF = 'pyth-hypotenuse-falsch', KA = 'pyth-kathete-addiert', PW = 'pyth-wurzel-vergessen', FD = 'pyth-flaechendiagonale';
// Quadratische Pyramiden mit ganzzahligem Steigungsdreieck: [a, h_K, h_s] mit h_s² = h_K² + (a : 2)².
export const TRIPEL = [[6, 4, 5], [8, 3, 5], [10, 12, 13], [12, 8, 10], [16, 6, 10], [18, 12, 15], [24, 5, 13], [16, 15, 17], [14, 24, 25], [30, 8, 17]];
// Rechteckige Pyramiden mit ganzen Seitenhöhen: [a, b, h_K, h_s zur Kante a, h_s zur Kante b].
export const RECHT = [[18, 10, 12, 13, 15], [30, 12, 8, 10, 17], [20, 14, 24, 25, 26], [32, 10, 12, 13, 20]];
// Zahl mit Taschenrechner ohne π: auf eine Stelle gerundet, 0,1 daneben gilt.
export function zt(text, w, fehler, hilfen, extra = {}) {
  const l = r1(w), f = fehler.map(([x, fv]) => [x == null || !Number.isFinite(x) || x <= 0 || Math.abs(r1(x) - l) < 0.25 ? null : r1(x), fv]);
  return TR(zl(text, L1(l), f, hilfen, { toleranz: 0.1, ...extra }));
}
// Lücken mit Taschenrechner: Die genannten Lücken sind gerundet und haben Toleranz 0,1.
export function lueckenT(text, werte, hilfen, extra, gerundet = Object.keys(werte)) {
  const a = luecken(text, werte, hilfen, extra);
  for (const n of gerundet) a.luecken[n] = { ...a.luecken[n], toleranz: 0.1 };
  return TR(a);
}
// Lückenwert gerundet: lr(x, [[falsch, fv]]).
export const lr = (x, fehler = []) => lk(L1(r1(x)), fehler.map(([w, fv]) => [w == null || !Number.isFinite(w) || Math.abs(r1(w) - r1(x)) < 0.25 ? null : r1(w), fv]));
