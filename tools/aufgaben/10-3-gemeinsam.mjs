// Gemeinsame Bausteine für Klasse 10, Kapitel 3 „Körper“ (ADR 0088).
// Fragerunde mit Nils (2026-12-04): Das Kapitel hebt Prisma, Zylinder und Pyramide auf Prüfungsniveau und führt Kegel und Kugel neu ein.
// - Kegel und Kugel gibt es auf allen Stufen. F hat immer ein Bild, die Formel steht im Auftrag, die Zahlen sind rund. G hat ein Bild und
//   nimmt die Formel vom Merkzettel. M rechnet frei, auch rückwärts. E verknüpft mehrere Schritte und begründet.
// - Gerechnet wird ab F mit Taschenrechner und π-Taste (`taschenrechner: true`), gerundet auf eine Stelle nach dem Komma. 0,1 daneben gilt
//   als richtig (`toleranz`), und das Ergebnis mit π ≈ 3,14 gilt auch (`auch`). Ohne Taschenrechner sind nur Aufgaben zum Erkennen,
//   Zuordnen, Wählen einer Formel und Schätzen (Stil Pflichtteil A1).
// - Satz des Pythagoras ab F (das Teildreieck ist im Bild gefärbt), Trigonometrie ab G in einem Schritt, auf M frei, auf E über mehrere
//   Teildreiecke.
// - Wörter: Mantellinie s, Spitze, Kugel, Halbkugel, Mittelpunkt ab F; Achsenschnitt ab G; Kreisausschnitt, Mittelpunktswinkel,
//   Öffnungswinkel, Dichte ab M. Die Höhe heißt bei jedem Körper Körperhöhe h_K. Es heißt „Mantel“, nie „Mantelfläche“.
//
// Bilder: Kegel, Kugel, Halbkugel und zusammengesetzte Körper als Bau (koerperbilder.js, Form „bau“, Maße im Raum), Pyramiden und Prismen
// als eckige Körper, Netze auf Karopapier (der Mantel des Kegels als Kreisausschnitt). Alle Bilder sind maßstäblich.
//
// Nachweise (tools/pruefe-koerper10.mjs rechnet und misst jeden nach, ohne etwas aus den Erzeugern zu benutzen):
// - kegel { was, r | d, h?, s?, V?, M?, O?, alpha?, mal?, luecke? }: Größe am Kegel (s, h, r, G, M, O, V, alpha, oeffnung, neigung).
// - kugel { was, r | d | V | O, halb?, kreis?, innen?, mal?, luecke? }: Größe an Kugel oder Halbkugel (V, O, r, d).
// - zylinder, pyramide wie in Klasse 9 Kapitel 7; prisma { was, grund | G, u, h, mal?, luecke? }.
// - koerper { was: 'V' | 'O', mal?, ohneBoden?, luecke? }: Volumen oder Oberflächeninhalt des Baus im Bild, aus den Teilen gerechnet.
// - rechnung { zeilen }, wert { term, luecke? }, urteil { behauptet, term }, aussagen, paare, frei { grund }.

import { S, TR, OHNE, ur, sinG, cosG, tanG, asinG, acosG, atanG, runde, klarSt } from './10-1-gemeinsam.mjs';
import { H, Z, zz, wahl, mische, kind, luecken, tabelle, zuordnen, lk, zl, wahl1, opt, L, n2t, cm, L1, rund, aw, aussagen, AUFTRAG_AUSSAGEN, r1,
  PI, RUNDE, ENDE, zp, LP, lueckenP, tabelleP, RG, WERT, PAARE, FREI, AUSSAGEN, fl, vol, bildkarten, ZYL, PYR, KOE, zylBild, zylNetz, pyrBild, pyrNetz,
  quadrat, rechteckG, sechseck, bau, zylT, quaT, pyrT, ms, zt, lueckenT, lr, TRIPEL, zG, zM, zO, zV } from './9-7-gemeinsam.mjs';

export { S, TR, OHNE, ur, sinG, cosG, tanG, asinG, acosG, atanG, runde, klarSt, H, Z, zz, wahl, mische, kind, luecken, tabelle, zuordnen, lk, zl, wahl1, opt, L, n2t, cm,
  L1, rund, aw, aussagen, AUFTRAG_AUSSAGEN, r1, PI, RUNDE, ENDE, zp, LP, lueckenP, tabelleP, RG, WERT, PAARE, FREI, AUSSAGEN, fl, vol, bildkarten, ZYL, PYR, KOE,
  zylBild, zylNetz, pyrBild, pyrNetz, quadrat, rechteckG, sechseck, bau, zylT, quaT, pyrT, ms, zt, lueckenT, lr, TRIPEL, zG, zM, zO, zV };

// ---------- Fehlvorstellungen ----------
export const RD = 'radius-durchmesser', PV = 'pi-vergessen', UF = 'umfang-flaeche-verwechselt', EG = 'zyl-eine-grundflaeche', RQ = 'zyl-r-nicht-quadriert',
  DV = 'pyr-drittel-vergessen', SV = 'pyr-seitenhoehe-im-volumen', KH = 'pyr-koerperhoehe-im-mantel', DG = 'pyr-dreieck-ganz', ED = 'pyr-ein-dreieck',
  KL = 'klebeflaeche-mitgezaehlt', VO = 'volumen-oberflaeche-verwechselt', GS = 'pyth-ganze-grundseite', PP = 'prisma-pyramide', WV = 'kreis-wurzel-vergessen',
  SS = 'sach-schritt-vergessen', SF = 'sach-frage-verfehlt', HF = 'pyth-hypotenuse-falsch', KA = 'pyth-kathete-addiert', PW = 'pyth-wurzel-vergessen',
  KV = 'trig-kathete-vertauscht', FU = 'trig-falsch-umgestellt', UV = 'trig-umkehr-vergessen', RA = 'runden-abschneiden', LI = 'liter-nicht-dm3',
  GV = 'prisma-grundflaeche-vergessen', HV = 'prisma-hoehe-verwechselt', DH = 'prisma-dreieck-halb', FV = 'formel-verwechselt', EA = 'einheiten-nicht-angeglichen';
export const HM = 'keg-hoehe-mantellinie', KD = 'keg-drittel-vergessen', M2 = 'keg-mantel-zwei-pi', NW = 'keg-netz-winkel', OH = 'keg-oeffnung-halb',
  K23 = 'kug-hochzahl', K43 = 'kug-vier-drittel', KW = 'kug-wurzel-falsch', HK = 'kug-halbkugel-kreis', EK = 'kug-ein-kreis', DI = 'dichte-vergessen',
  CS = 'cav-schief-anders', HA = 'hohlraum-addiert', SN = 'streckenzug-netz', PG = 'prozent-vergleich-grundwert';

// ---------- Zahlen ----------
const RZ = (x) => Math.round(x * 1000) / 1000;
export const hyp = (a, b) => Math.hypot(a, b);
export const kat = (c, a) => Math.sqrt(c * c - a * a);
// Kegel mit π: Mantel, Oberfläche, Volumen. Kugel: Volumen, Oberfläche.
export const kM = (p, r, s) => p * r * s, kO = (p, r, s) => p * r * r + p * r * s, kV = (p, r, h) => (p * r * r * h) / 3;
export const uV = (p, r) => (4 / 3) * p * r ** 3, uO = (p, r) => 4 * p * r * r;
// Kegel mit ganzen Zahlen: [r, h_K, s].
export const KEGEL = [[3, 4, 5], [6, 8, 10], [5, 12, 13], [9, 12, 15], [8, 15, 17], [12, 5, 13], [4, 3, 5], [8, 6, 10], [12, 16, 20], [15, 8, 17]];
export const KEGEL_F = [[3, 4, 5], [6, 8, 10], [5, 12, 13], [4, 3, 5], [8, 6, 10]];
// Größe mit Einheit als Text.
export const gr = (x) => `${n2t(x)}°`;
export const proz = (x) => `${n2t(x)} %`;
// Zahl mit Taschenrechner, genau (ohne Runden).
export const zg = (text, loesung, fehler, hilfen, extra) => TR(zl(text, L1(rund(loesung, 4)), (fehler ?? []).map(([x, fv]) => [x == null || !Number.isFinite(x) || x <= 0 ? null : rund(x, 4), fv]), hilfen, extra));
// Auswahl mit Taschenrechner.
export const awT = (...x) => TR(aw(...x));

// ---------- Nachweise ----------
export const KEG = (was, geg, luecke, o = {}) => ({ art: 'kegel', was, ...geg, ...(luecke ? { luecke } : {}), ...o });
export const KUG = (was, geg, luecke, o = {}) => ({ art: 'kugel', was, ...geg, ...(luecke ? { luecke } : {}), ...o });
export const PRI = (was, geg, luecke, o = {}) => ({ art: 'prisma', was, ...geg, ...(luecke ? { luecke } : {}), ...o });

// ---------- Bilder ----------
const t = (name, x, e, frage) => (frage ? `${name} = ?` : `${name} = ${cm(x, e)}`);
// Kegel mit Radius r und Körperhöhe h. zeige: Buchstaben 'r', 'd', 'h', 's'; frage: ein Buchstabe. dreieck: Das Teildreieck aus r, h_K
// und s ist gefärbt. winkel: 'fuss' (Neigungswinkel der Mantellinie), 'spitze' (halber Öffnungswinkel), 'oeffnung' (ganzer), mit Text.
export function kegBild(r, h, e = 'cm', { zeige = 'rh', frage = null, dreieck = false, winkel = null, winkelText = null, werte = {}, kopf = false } = {}) {
  const masse = [], s = RZ(Math.hypot(r, h)), z0 = kopf ? h : 0, z1 = kopf ? 0 : h, F = (k) => (frage === k ? { frage: true } : {});
  if (zeige.includes('s')) masse.push({ von: [r, 0, z0], bis: [0, 0, z1], t: t('s', werte.s ?? r1(s), e, frage === 's'), ...F('s') });
  if (zeige.includes('r')) masse.push({ von: [0, 0, z0], bis: [r, 0, z0], t: t('r', werte.r ?? r, e, frage === 'r'), linie: true, ...F('r') });
  if (zeige.includes('d')) masse.push({ von: [-r, 0, z0], bis: [r, 0, z0], t: t('d', 2 * r, e, frage === 'd'), linie: true, ...F('d') });
  if (zeige.includes('h')) masse.push({ von: [0, 0, 0], bis: [0, 0, h], t: t('h_K', werte.h ?? h, e, frage === 'h'), linie: true, ...F('h') });
  const b = { art: 'koerper', form: 'bau', einheit: e, teile: [{ form: 'kegel', m: [0, 0], z: 0, r, h, ...(kopf ? { kopf: true } : {}) }], ...(masse.length ? { masse } : {}) };
  if (dreieck) { b.dreiecke = [[[0, 0, z0], [r, 0, z0], [0, 0, z1]]]; b.rechte = [{ s: [0, 0, z0], a: [r, 0, z0], b: [0, 0, z1] }]; }
  if (winkel === 'fuss') b.winkel = [{ s: [r, 0, z0], a: [0, 0, z0], b: [0, 0, z1], t: winkelText ?? '?', ...(winkelText ? {} : { frage: true }) }];
  if (winkel === 'spitze') b.winkel = [{ s: [0, 0, z1], a: [0, 0, z0], b: [r, 0, z0], t: winkelText ?? '?', ...(winkelText ? {} : { frage: true }) }];
  if (winkel === 'oeffnung') b.winkel = [{ s: [0, 0, z1], a: [-r, 0, z0], b: [r, 0, z0], t: winkelText ?? '?', ...(winkelText ? {} : { frage: true }) }];
  return b;
}
// Kugel und Halbkugel. zeige: 'r' oder 'd' oder ''.
export function kugBild(r, e = 'cm', { zeige = 'r', frage = null } = {}) {
  const masse = [];
  if (zeige.includes('r')) masse.push({ von: [0, 0, r], bis: [r, 0, r], t: t('r', r, e, frage === 'r'), linie: true, ...(frage === 'r' ? { frage: true } : {}) });
  if (zeige.includes('d')) masse.push({ von: [-r, 0, r], bis: [r, 0, r], t: t('d', 2 * r, e, frage === 'd'), linie: true, ...(frage === 'd' ? { frage: true } : {}) });
  return { art: 'koerper', form: 'bau', einheit: e, teile: [{ form: 'kugel', m: [0, 0], z: 0, r }], ...(masse.length ? { masse } : {}) };
}
export function halbBild(r, e = 'cm', { zeige = 'r', frage = null, kopf = false } = {}) {
  const masse = [], z = kopf ? r : 0;
  if (zeige.includes('r')) masse.push({ von: [0, 0, z], bis: [r, 0, z], t: t('r', r, e, frage === 'r'), linie: true, ...(frage === 'r' ? { frage: true } : {}) });
  if (zeige.includes('d')) masse.push({ von: [-r, 0, z], bis: [r, 0, z], t: t('d', 2 * r, e, frage === 'd'), linie: true, ...(frage === 'd' ? { frage: true } : {}) });
  return { art: 'koerper', form: 'bau', einheit: e, teile: [{ form: 'halbkugel', m: [0, 0], z, r, ...(kopf ? { kopf: true } : {}) }], ...(masse.length ? { masse } : {}) };
}
export const kegT = (m, z, r, h, o = {}) => ({ form: 'kegel', m, z, r, h, ...o });
export const halbT = (m, z, r, o = {}) => ({ form: 'halbkugel', m, z, r, ...o });
export const kugT = (m, z, r, o = {}) => ({ form: 'kugel', m, z, r, ...o });
// Netz eines Kegels auf Karopapier: Kreisausschnitt (Radius s, Mittelpunktswinkel 360° · r : s) und darunter der Grundkreis.
// zeige: Liste aus 'r', 's', 'alpha'; frage: einer davon. falsch: 'halb' (Mantel als Halbkreis), 'kreis' (Grundkreis zu klein),
// 'dreieck' (Mantel als Dreieck), 'ohne' (kein Grundkreis).
export function kegNetz(r, s, e = 'cm', { zeige = ['r', 's'], frage = null, falsch = null, werte = {} } = {}) {
  const alpha = falsch === 'halb' ? 180 : (360 * r) / s;
  const f = [0.5, 1, 2, 2.5, 5, 10, 20, 25, 50].find((x) => (2 * s) / x <= 16 && (s + 2 * r) / x <= 14) ?? 100;
  const S_ = RZ(s / f), R = RZ((falsch === 'kreis' ? r / 2 : r) / f), von = 270 - alpha / 2, bis = 270 + alpha / 2;
  const P = (w, l = S_) => [RZ(l * Math.cos((w * Math.PI) / 180)), RZ(l * Math.sin((w * Math.PI) / 180))];
  const masse = [], texte = [];
  if (zeige.includes('s')) masse.push({ von: [0, 0], bis: P(bis), t: frage === 's' ? 's = ?' : `s = ${cm(werte.s ?? s, e)}` });
  if (zeige.includes('r') && falsch !== 'ohne') masse.push({ von: [0, RZ(-S_ - R)], bis: [R, RZ(-S_ - R)], t: frage === 'r' ? 'r = ?' : `r = ${cm(werte.r ?? r, e)}`, seite: 'innen' });
  if (zeige.includes('alpha')) texte.push({ p: P(270, Math.min(S_ * 0.45, 3.2)), t: frage === 'alpha' ? 'α = ?' : `α = ${gr(werte.alpha ?? r1(alpha))}` });
  const b = { art: 'netz', einheit: e, massstab: f, ...(falsch === 'ohne' ? {} : { kreise: [{ m: [0, RZ(-S_ - R)], r: R }] }) };
  if (falsch === 'dreieck') b.flaechen = [{ ecken: [[0, 0], [-R, -S_], [R, -S_]] }];
  else b.sektoren = [{ m: [0, 0], r: S_, von, bis }];
  if (masse.length) b.masse = masse;
  if (texte.length) b.texte = texte;
  if (zeige.includes('r') && falsch !== 'ohne') b.linien = [{ von: [0, RZ(-S_ - R)], bis: [R, RZ(-S_ - R)] }];
  return b;
}
// Prisma mit beliebiger Grundfläche (Ecken gegen den Uhrzeigersinn). Liegend steht die Grundfläche vorn, die Körperhöhe läuft nach hinten.
// masse: [[von, bis, Text]] mit Eckennamen (A, B, … vorn, dann die zweite Grundfläche); hoehen: [[von, bis, Text]] in der Grundfläche.
export function prismaBild(grund, h, e = 'cm', { masse = [], hoehen = [], liegend = true, namen = false, strecken = [], dreiecke = null, rechte = null, hilfspunkte = null } = {}) {
  const b = { art: 'koerper', form: 'prisma', einheit: e, grund: grund.map((p) => p.map(RZ)), h, liegend, namen };
  if (masse.length) b.masse = masse.map(([von, bis, text, o = {}]) => ({ von, bis, t: typeof text === 'number' ? cm(text, e) : text, ...o }));
  if (hoehen.length) b.hoehen = hoehen.map(([von, bis, text, seite = 'rechts']) => ({ von, bis, t: typeof text === 'number' ? cm(text, e) : text, seite }));
  if (strecken.length) b.strecken = strecken;
  if (dreiecke) b.dreiecke = dreiecke;
  if (rechte) b.rechte = rechte;
  if (hilfspunkte) b.hilfspunkte = hilfspunkte;
  return b;
}
// Grundflächen: rechtwinkliges Dreieck (rechter Winkel bei A), gleichschenkliges Dreieck, gleichschenkliges Trapez, regelmäßiges Sechseck.
export const gRecht = (a, b) => [[0, 0], [a, 0], [0, b]];
export const gGleich = (g, h) => [[0, 0], [g, 0], [g / 2, h]];
export const gTrapez = (a, c, h) => [[0, 0], [a, 0], [(a + c) / 2, h], [(a - c) / 2, h]];
// Maß im Bau.
export const mq = (von, bis, text, e = 'cm', o = {}) => ms(von, bis, typeof text === 'number' ? cm(text, e) : text, o);
