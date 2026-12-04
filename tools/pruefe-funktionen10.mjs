// Prüfungen für Klasse 10, Kapitel 5 „Lineare und quadratische Funktionen“ (ADR 0090).
// Das Kapitel rechnet mit den Bausteinen der Klassen 8 und 9. Der Prüfer gibt deshalb jede Aufgabe an den Prüfer weiter, der ihre Art schon
// kennt: 10.5.1 (Geraden) an tools/pruefe-funktionen8.mjs, 10.5.4 (Gleichungssysteme) an tools/pruefe-lgs8.mjs, alle anderen (Parabeln,
// Schnittpunkte, Ungleichungen, Gleichungen aufstellen, Prüfungsaufgaben) an tools/pruefe-parabeln9.mjs.
// Selbst rechnet er nach, was neu ist (Liste in tools/aufgaben/10-5-gemeinsam.mjs): Abstand zweier Punkte, Steigungswinkel, Dreiecksfläche,
// quadratische Ungleichungen (auch die Ungleichungsbilder mit zwei Grenzen) und die offenen Aufgaben „Gib eine Parabel an, die …“.
// Dazu kommen die Regeln der Fragerunde (Nils, 2026-12-04): `taschenrechner` an jeder Aufgabe, Taschenrechner nur auf M und E, Toleranz nur
// mit Taschenrechner, Heftaufgaben nur auf M und E in L2, S2, Y2, N2, B1 und P1, „Kreuzung“ auf F und G und „Schnittpunkt“ ab M (bei
// Parabeln), „Berührpunkt“ nur auf E, Fachwörter der Formen ab M, „bx + c“ nur in 5.6 und 5.7 auf M und E, kein Graph und kein f(x).
// tools/pruefe-pool.mjs ruft pruefeFunktion10Aufgabe für jede Aufgabe mit einem Lernziel 10.5.… auf.

import { pruefeFunktion8Aufgabe, f8Gleichungen } from './pruefe-funktionen8.mjs';
import { pruefeLgs8Aufgabe, lgs8Gleichungen, lgs8HatBild } from './pruefe-lgs8.mjs';
import { pruefeParabel9Aufgabe, parabel9Gleichungen, zahl, fn } from './pruefe-parabeln9.mjs';
import { pruefeAntwort } from '../src/schueler/logik.js';

export const istFunktion10Lernziel = (id) => id.startsWith('10.5.');
const art = (id) => (id.startsWith('10.5.1-') ? 'gerade' : id.startsWith('10.5.4-') ? 'lgs' : 'parabel');
// Rechnungen im Text liest jeweils der Prüfer, an den die Aufgabe geht.
export const funktion10Gleichungen = (text, lernziel) => ({ gerade: f8Gleichungen, lgs: lgs8Gleichungen, parabel: parabel9Gleichungen }[art(lernziel ?? '')](text));
// Zählt auf F als Bild: die Wertetabelle zum Ausfüllen (Gleichungssysteme) und die Bildkarten.
export const funktion10HatBild = (a) => lgs8HatBild(a) || a.format === 'tabelle' || (a.optionen ?? []).some((o) => o.bild);

const EIGENE = ['abstand', 'winkel', 'flaeche', 'ungleichung', 'offen'];
const EPS = 1e-9;
const T = (x) => String(Math.round(x * 1e6) / 1e6).replace('.', ',').replace('-', '−');
const rund = (x, st) => Math.round((x + Math.sign(x) * 1e-12) * 10 ** st) / 10 ** st;
const richtige = (a) => (a.optionen ?? []).filter((o) => o.richtig);
const ZAHL = '−?\\d+(?:,\\d+)?(?:⁄\\d+)?';
const zahlenIn = (t) => (String(t).match(new RegExp(`(?<![\\w,⁄²])${ZAHL}`, 'g')) ?? []).map(zahl);
// Die Zahl(en), die die Aufgabe als Antwort erwartet.
function antworten(a, n) {
  if (n.luecke) return [zahl(String(a.luecken?.[n.luecke]?.loesung ?? ''))];
  if (a.format === 'zahl') return [zahl(String(a.loesung))];
  if (a.format === 'auswahl') return richtige(a).flatMap((o) => zahlenIn(o.text));
  return [];
}
const passt = (a, n, soll, was) => {
  const ist = antworten(a, n);
  if (!ist.length) return [`Nachweis ${n.art}: keine Antwort zum Vergleichen`];
  const ok = a.format === 'auswahl' ? ist.some((v) => Math.abs(v - soll) < EPS) : ist.every((v) => Math.abs(v - soll) < EPS);
  return ok ? [] : [`Nachweis ${n.art}: ${was} ist ${T(soll)}, nicht ${ist.map(T).join(', ')}`];
};

// ---------- Quadratische Ungleichungen ----------
// Lösungsmenge von f(x) z 0 für y = ax² + bx + c: { art: 'zwischen' | 'aussen' | 'keine' | 'alle' | 'ausser' | 'punkt' | 'links' | 'rechts', grenzen, rand }.
// rand: ob die Grenzen dazugehören (≤, ≥).
export function ungleichungsLoesung(f, z) {
  const rand = z === '≤' || z === '≥', unter = z === '<' || z === '≤';
  if (Math.abs(f.a) < EPS) { // Gerade
    if (Math.abs(f.b) < EPS) return { art: (unter ? f.c < 0 || (rand && f.c === 0) : f.c > 0 || (rand && f.c === 0)) ? 'alle' : 'keine', grenzen: [], rand };
    const x0 = -f.c / f.b, links = (f.b > 0) === unter;
    return { art: links ? 'links' : 'rechts', grenzen: [x0], rand };
  }
  const D = f.b * f.b - 4 * f.a * f.c, oben = f.a > 0, innen = oben === unter; // innen: Lösung zwischen den Nullstellen
  if (D > EPS) { const w = Math.sqrt(D), x1 = (-f.b - w) / (2 * f.a), x2 = (-f.b + w) / (2 * f.a); return { art: innen ? 'zwischen' : 'aussen', grenzen: [Math.min(x1, x2), Math.max(x1, x2)], rand }; }
  if (Math.abs(D) < EPS) { const x0 = -f.b / (2 * f.a); return innen ? { art: rand ? 'punkt' : 'keine', grenzen: rand ? [x0] : [], rand } : { art: rand ? 'alle' : 'ausser', grenzen: rand ? [] : [x0], rand }; }
  return { art: innen ? 'keine' : 'alle', grenzen: [], rand };
}
const gleicheMenge = (u, v) => u.art === v.art && u.grenzen.length === v.grenzen.length && u.grenzen.every((g, i) => Math.abs(g - v.grenzen[i]) < 1e-6) && (u.grenzen.length === 0 || u.rand === v.rand);
// Eine Beschreibung der Lösung als Text lesen: „−1 < x < 3“, „x < −1 oder x > 3“, „x ≤ 2“, „keine Zahl“, „alle Zahlen“.
export function liesBereich(text) {
  const t = String(text).trim().replace(/\.$/, '').replace(/^Das stimmt nicht\.\s*/, '').replace(/^(?:Die Lösung(?:en)? (?:ist|sind):?|Lösung:)\s*/, '');
  let m;
  if ((m = t.match(new RegExp(`^(${ZAHL}) (<|≤) x (<|≤) (${ZAHL})$`)))) return { art: 'zwischen', grenzen: [zahl(m[1]), zahl(m[4])], rand: m[2] === '≤' };
  if ((m = t.match(new RegExp(`^x (<|≤) (${ZAHL}) oder x (>|≥) (${ZAHL})$`)))) return { art: 'aussen', grenzen: [zahl(m[2]), zahl(m[4])], rand: m[1] === '≤' };
  if ((m = t.match(new RegExp(`^x (<|≤|>|≥) (${ZAHL})$`)))) return { art: m[1] === '<' || m[1] === '≤' ? 'links' : 'rechts', grenzen: [zahl(m[2])], rand: m[1].length === 1 && m[1] !== '<' && m[1] !== '>' };
  if ((m = t.match(new RegExp(`^x = (${ZAHL})$`)))) return { art: 'punkt', grenzen: [zahl(m[1])], rand: true };
  if (/^(?:Keine Zahl|keine Zahl|Es gibt keine Lösung|Keine Lösung)/.test(t)) return { art: 'keine', grenzen: [], rand: false };
  if (/^(?:Alle Zahlen|alle Zahlen|Jede Zahl|jede Zahl)/.test(t)) return { art: 'alle', grenzen: [], rand: false };
  if ((m = t.match(new RegExp(`^(?:Alle Zahlen|Jede Zahl) außer (${ZAHL})$`)))) return { art: 'ausser', grenzen: [zahl(m[1])], rand: false };
  return null;
}
const ausBild = (b) => (b?.art !== 'ungleichungsbild' ? null : { art: b.richtung, grenzen: b.richtung === 'zwischen' || b.richtung === 'aussen' ? [b.grenze, b.grenze2] : [b.grenze], rand: Boolean(b.voll) });
const einsetzen = (text, a) => String(text).replace(/\{\{(\w+)\}\}/g, (_, n) => String(a.luecken?.[n]?.loesung ?? '?'));

function ungleichungMaengel(a, n) {
  const m = [], f = fn(n.f);
  if (!f) return [`Nachweis ungleichung: y = ${n.f} ist nicht lesbar`];
  const l = ungleichungsLoesung(f, n.zeichen);
  const soll = { art: n.bereich, grenzen: (n.grenzen ?? []).map(zahl), rand: n.zeichen === '≤' || n.zeichen === '≥' };
  if (!gleicheMenge(l, soll)) return [`Nachweis ungleichung: ${n.f} ${n.zeichen} 0 hat die Lösung ${l.art} ${l.grenzen.map(T).join(' und ')}, angegeben ${n.bereich} ${(n.grenzen ?? []).join(' und ')}`];
  if (a.format === 'auswahl') {
    for (const o of a.optionen ?? []) {
      const b = o.bild ? ausBild(o.bild) : liesBereich(o.text);
      if (!b) { if (o.richtig) m.push(`Nachweis ungleichung: „${o.text}“ lässt sich nicht lesen`); continue; }
      if (gleicheMenge(b, l) !== Boolean(o.richtig)) m.push(`Nachweis ungleichung: ${o.bild ? `Bildkarte ${o.text}` : `„${o.text}“`} ist falsch eingestuft`);
    }
  } else if (a.format === 'luecken') {
    const zeile = String(a.text).split('\n').find((z) => /\{\{\w+\}\}/.test(z) && /x/.test(z));
    const b = zeile && liesBereich(einsetzen(zeile, a));
    if (!b || !gleicheMenge(b, l)) m.push(`Nachweis ungleichung: Die Lücken ergeben nicht die Lösung (${zeile ? einsetzen(zeile, a) : 'keine Zeile mit x'})`);
  } else m.push(`Nachweis ungleichung: Format ${a.format} wird nicht nachgerechnet`);
  return m;
}

// ---------- Offene Aufgaben ----------
// Wie viele gemeinsame Punkte haben y = a(x − d)² + e und y = Ax² + Bx + C? −1 heißt: unendlich viele.
const gemeinsam = (a, d, e, [A, B, C]) => { const p = a - A, q = -2 * a * d - B, r = a * d * d + e - C;
  if (Math.abs(p) < EPS) return Math.abs(q) < EPS ? (Math.abs(r) < EPS ? -1 : 0) : 1;
  const D = q * q - 4 * p * r; return Math.abs(D) < EPS ? 1 : D > 0 ? 2 : 0; };
function offenMaengel(a, fv) {
  const m = [], o = a.offen;
  if (a.format !== 'luecken' || !o || !Number.isFinite(o.a) || o.a === 0 || !Array.isArray(o.bedingungen) || !o.bedingungen.length) return ['offen: Lückentext mit a ≠ 0 und Bedingungen'];
  const d = zahl(String(a.luecken?.d?.loesung)), e = zahl(String(a.luecken?.e?.loesung));
  for (const b of o.bedingungen) if (gemeinsam(o.a, d, e, b.k) !== b.anzahl) m.push(`offen: Das Beispiel S(${T(d)}|${T(e)}) hat mit ${b.k.join(', ')} nicht ${b.anzahl} gemeinsame Punkte`);
  if (!pruefeAntwort(a, { d: String(a.luecken.d.loesung), e: String(a.luecken.e.loesung) }).richtig) m.push('offen: Das Beispiel wird nicht als richtig erkannt');
  // Ein Scheitel, der eine Bedingung verletzt, ist falsch (zum Beispiel der Scheitel der anderen Parabel oder S(0|0)).
  const probe = [[0, 0], [d + 1, e], [d, e + 1], [d, e - 1], [-d, -e]].find(([u, v]) => o.bedingungen.some((b) => gemeinsam(o.a, u, v, b.k) !== b.anzahl));
  if (probe && pruefeAntwort(a, { d: T(probe[0]), e: T(probe[1]) }).richtig) m.push(`offen: S(${T(probe[0])}|${T(probe[1])}) wird als richtig erkannt`);
  if (o.fehlvorstellung && !(o.fehlvorstellung in fv)) m.push(`unbekannte Fehlvorstellung ${o.fehlvorstellung}`);
  if (!['M', 'E'].includes(a.niveau)) m.push('offene Aufgaben „Gib eine Parabel an, die …“ gibt es ab M (Wahlteil B der Prüfung, ADR 0093)');
  return m;
}

// ---------- Eigene Nachweise ----------
const liesM = (t) => zahl(String(t));
function eigeneMaengel(a, liste, fv) {
  const m = [];
  for (const n of liste) {
    switch (n.art) {
      case 'abstand': {
        const d = Math.hypot(n.q[0] - n.p[0], n.q[1] - n.p[1]);
        m.push(...passt(a, n, rund(d, n.stellen), 'Der Abstand'));
        break;
      }
      case 'winkel': {
        if (n.rueck != null) { m.push(...passt(a, n, rund(Math.tan((n.rueck * Math.PI) / 180), n.stellen), 'Die Steigung')); break; }
        const s = liesM(n.m);
        if (!Number.isFinite(s)) { m.push(`Nachweis winkel: Steigung ${n.m} nicht lesbar`); break; }
        m.push(...passt(a, n, rund((Math.atan(Math.abs(s)) * 180) / Math.PI, n.stellen), 'Der Winkel'));
        break;
      }
      case 'flaeche': {
        const [[x1, y1], [x2, y2], [x3, y3]] = n.punkte, A = Math.abs((x2 - x1) * (y3 - y1) - (x3 - x1) * (y2 - y1)) / 2;
        m.push(...passt(a, n, rund(A, n.stellen), 'Der Flächeninhalt'));
        break;
      }
      case 'ungleichung': m.push(...ungleichungMaengel(a, n)); break;
      case 'offen': m.push(...offenMaengel(a, fv)); break;
      default: break;
    }
  }
  return m;
}

// ---------- Regeln der Fragerunde ----------
const HEFT = /^10\.5\.(1-L2|3-S2|4-Y2|5-N2|6-B1|7-P1)$/;
function regelMaengel(a) {
  const m = [], stufe = 'FGME'.indexOf(a.niveau);
  const alle = [a.text, ...(a.optionen ?? []).map((o) => o.text), ...(a.paare ?? []).flatMap((p) => [p.links, p.rechts]), ...(a.teile ?? []).map((t) => t.text), a.paar?.text, a.antwort?.text, ...(a.antwort?.optionen ?? []).map((o) => o.text), ...Object.values(a.hilfen ?? {}).map(String)].filter(Boolean).join('\n');
  if (typeof a.taschenrechner !== 'boolean') m.push('jede Aufgabe trägt taschenrechner (true oder false)');
  if (a.taschenrechner && stufe < 2) m.push('Taschenrechner gibt es erst ab M');
  const tol = a.toleranz != null || Object.values(a.luecken ?? {}).some((l) => l.toleranz != null);
  if (tol && !a.taschenrechner) m.push('Toleranz gibt es nur mit Taschenrechner');
  if (a.heftaufgabe && (stufe < 2 || !HEFT.test(a.lernziel))) m.push('Heftaufgaben gibt es nur auf M und E in L2, S2, Y2, N2, B1 und P1');
  if (a.heftaufgabe && !/^Im Heft:|\nIm Heft:| Im Heft:/.test(a.text)) m.push('Heftaufgaben enthalten den Auftrag „Im Heft:“');
  if (/\bGraph|Funktionsgraph/.test(alle)) m.push('das Bild heißt Schaubild, nicht Graph');
  if (/\bf\(x\)|\bg\(x\)/.test(alle)) m.push('kein f(x)');
  if (/Berührpunkt|berührt/.test(alle) && a.niveau !== 'E') m.push('„Berührpunkt“ und „berührt“ nur auf E');
  if (art(a.lernziel) === 'parabel') {
    if (/Kreuzung/.test(alle) && stufe >= 2) m.push('ab M heißt es „Schnittpunkt“, nicht „Kreuzung“');
    if (/Schnittpunkt|schneid/.test(alle) && stufe < 2) m.push('auf F und G heißt es „Kreuzung“, nicht „Schnittpunkt“');
  }
  if (/Scheitelform|Normalform|quadratische Ergänzung|Lösungsformel|Diskriminante|pq-Formel/.test(alle) && stufe < 2) m.push('Scheitelform, Normalform, quadratische Ergänzung, Lösungsformel und Diskriminante stehen erst ab M');
  if (/(?<![a\d,])x² [+−] bx/.test(alle) && !(stufe >= 2 && /^10\.5\.[67]-/.test(a.lernziel))) m.push('die Schreibweise y = x² + bx + c steht nur in 5.6 und 5.7 auf M und E');
  return m;
}

export function pruefeFunktion10Aufgabe(a, fehlvorstellungen) {
  const eigene = (a.nachweis ?? []).filter((n) => EIGENE.includes(n?.art));
  const kopie = { ...a, nachweis: (a.nachweis ?? []).filter((n) => !EIGENE.includes(n?.art)) };
  const weiter = { gerade: pruefeFunktion8Aufgabe, lgs: pruefeLgs8Aufgabe, parabel: pruefeParabel9Aufgabe }[art(a.lernziel)];
  const ohne = (x) => !/^Taschenrechner nur in 9\.5\.7/.test(x) && !(eigene.length && /^Nachweis fehlt$/.test(x))
    && !/^(Bild der Art ungleichungsbild|Bildkarte \w+: Bildart ungleichungsbild)/.test(x) && !/^Toleranz gibt es nur mit Taschenrechner$/.test(x)
    && !(a.offen && /^Lösung [de] ohne Lücke$/.test(x));
  const m = weiter(kopie, fehlvorstellungen).filter(ohne);
  m.push(...eigeneMaengel(a, eigene, fehlvorstellungen), ...regelMaengel(a));
  if (a.offen && !eigene.some((n) => n.art === 'offen')) m.push('offen: Nachweis offen fehlt');
  return m;
}
