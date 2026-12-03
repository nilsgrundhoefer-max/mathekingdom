// Prüfungen für Klasse 10, Kapitel 1 „Trigonometrie“ (ADR 0086).
// Der Prüfer benutzt nichts aus den Erzeugern außer dem Rechenbaustein tools/trig10.mjs (Rechnerzahlen im Gradmaß). Er misst die Bilder nach:
// - Figuren (Bildart „figur“) sind maßstabsgetreue: Alle Längen mit Einheit passen zu einem Maßstab, jeder angeschriebene Winkel hat
//   seine Größe, ein Zeichen für den rechten Winkel steht nur an 90°. Gesuchte Längen und Winkel werden in der Figur gemessen.
// - Körper: Strecken und Winkel werden aus den Ecken des Körpers gerechnet (Quader, Prisma, Pyramide).
// - Einheitskreis und Sinuskurve: Punkte liegen dort, wo ihr Winkel sie hinsetzt; abgelesene Werte stimmen.
// - Seitenrollen (Hypotenuse, Gegenkathete, Ankathete) und Seitenverhältnisse werden in der Figur nachgeprüft.
// - Runden: Die Lösung ist der Rechnerwert, auf die verlangten Stellen gerundet. Bei „Runde erst am Ende“ gilt 0,1 daneben als richtig;
//   kein typischer Fehler liegt in dieser Toleranz.
// - Regeln der Fragerunden (2026-12-03): Jede Aufgabe sagt, ob der Taschenrechner erlaubt ist. Runden nur mit ihm. F mit Bild und ohne
//   Anforderungsbereich III. Kein Sinussatz, kein Kosinussatz. Strecken mit Überstrich erst ab M. Heftaufgaben nur auf M und E.
// tools/pruefe-pool.mjs ruft pruefeTrig10Aufgabe für jede Aufgabe mit einem Lernziel 10.1.… auf.

import { rechne, runde, trigGleichungen, sinG, cosG, tanG } from './trig10.mjs';
import { pruefeAntwort } from '../src/schueler/logik.js';
import { eckigerKoerper } from '../src/schueler/koerperbilder.js';
import { figurBildMaengel, winkelMass } from './pruefe-dreiecke.mjs';

export const istTrig10Lernziel = (id) => id.startsWith('10.1.');
export const trig10Gleichungen = (text) => trigGleichungen(text).map((g) => ({ ...g, groesse: true }));

const BILDER = ['figur', 'koerper', 'einheitskreis', 'sinuskurve'];
const EINHEIT = { mm: 0.001, cm: 0.01, dm: 0.1, m: 1, km: 1000 };
const zahl = (t) => (typeof t === 'number' ? t : rechne(String(t).trim()));
const nah = (x, y, rel = 0.003) => Number.isFinite(x) && Number.isFinite(y) && Math.abs(x - y) <= rel * Math.max(1, Math.abs(y)) + 1e-6;
const lsgT = (l) => String(l?.loesung ?? '');
const eingesetzt = (text, a) => String(text).replace(/\{\{(\w+)\}\}/g, (_, n) => (a.luecken?.[n] ? lsgT(a.luecken[n]) : '?'));
const ohneEinheit = (t) => String(t).replace(/\.$/, '').replace(/\s*(?:mm|cm|dm|km|m|°|Kästchen)(?:²|³)?$/, '').trim();
const V = (p, q) => [q[0] - p[0], q[1] - p[1]];
const len = (v) => Math.hypot(v[0], v[1]);
const det = (u, v) => u[0] * v[1] - u[1] * v[0];
const pt = (b, n) => b?.punkte?.find((p) => p.n === n)?.p ?? null;
const flaeche = (E) => Math.abs(E.reduce((s, p, i) => s + det(p, E[(i + 1) % E.length]), 0)) / 2;
const UEBER = '̅';

// ---------- Antworten ----------
function antworten(a, n) {
  if (n.luecke) return a.luecken?.[n.luecke] ? [lsgT(a.luecken[n.luecke])] : [];
  if (a.format === 'zahl') return [String(a.loesung)];
  if (a.format === 'auswahl') return a.optionen.filter((o) => o.richtig).map((o) => ohneEinheit(o.text)).filter((t) => Number.isFinite(zahl(t)));
  return [];
}
const falscheOptionen = (a, n) => (a.format === 'auswahl' && !n.luecke ? a.optionen.filter((o) => !o.richtig) : []);
// Toleranz der Antwort: 0,1 bei „Runde erst am Ende“, sonst genau auf die Stellen der Lösung.
const toleranzVon = (a, n) => (n.luecke ? a.luecken?.[n.luecke]?.toleranz : a.toleranz) ?? 0;
const stellenVon = (t) => (String(t).split(',')[1] ?? '').length;
// Passt die Antwort t zum Sollwert? Genau, oder mit Taschenrechner auf die Stellen der Antwort gerundet (bei Toleranz 0,1 daneben).
const passt = (a, n, t, soll) => { const x = zahl(t); return nah(x, soll, 0.002) || (a.taschenrechner && Math.abs(x - runde(soll, Math.max(stellenVon(t), 1))) <= toleranzVon(a, n) + 1e-9); };

// ---------- Figur ----------
function figurMassstab(b) {
  const k = [];
  for (const m of b.masse ?? []) {
    if (m.frage) continue;
    const x = String(m.t).match(/^(?:[a-zA-Z]+ = )?(\d+(?:,\d+)?) (mm|cm|dm|m|km)$/);
    if (!x) continue;
    const p = pt(b, m.a), q = pt(b, m.b);
    if (!p || !q) continue;
    k.push({ je: (Number(x[1].replace(',', '.')) * EINHEIT[x[2]]) / len(V(p, q)), einheit: x[2] });
  }
  if (!k.length) return { je: null, einheit: null, m: [] };
  const m = k.some((x) => !nah(x.je, k[0].je, 0.015)) ? ['Figur: Die Längen passen nicht zu einem gemeinsamen Maßstab'] : [];
  return { je: k[0].je, einheit: k[0].einheit, m };
}
function laenge(b, p, q) {
  const s = figurMassstab(b), P = pt(b, p), Q = pt(b, q);
  if (!s.je || !P || !Q) return NaN;
  return (len(V(P, Q)) * s.je) / EINHEIT[s.einheit];
}
function vieleckMass(b, ecken, was) {
  const s = figurMassstab(b), E = ecken.map((n) => pt(b, n));
  if (!s.je || E.some((p) => !p)) return NaN;
  const k = s.je / EINHEIT[s.einheit];
  return was === 'inhalt' ? flaeche(E) * k * k : E.reduce((u, p, i) => u + len(V(p, E[(i + 1) % E.length])), 0) * k;
}
// Eine Strecke in einem Text: „a“ (Name an der Seite der Figur) oder „A̅B̅“ (Überstrich). Liefert die zwei Ecken oder null.
function strecke(b, t) {
  const x = String(t).trim();
  const ueber = x.match(new RegExp(`^([A-Z])${UEBER}([A-Z])${UEBER}$`));
  if (ueber) return [ueber[1], ueber[2]];
  const m = (b?.masse ?? []).find((y) => String(y.t).split(' = ')[0] === x);
  return m ? [m.a, m.b] : null;
}
const gleicheStrecke = (u, v) => u && v && [...u].sort().join() === [...v].sort().join();
// Texte, in denen eine richtige Antwort stehen kann.
const richtigeTexte = (a) => [...(a.optionen ?? []).filter((o) => o.richtig).map((o) => o.text), ...(a.paare ?? []).flatMap((p) => [`${p.links} ${p.rechts}`])];
const enthaelt = (text, t) => new RegExp(`(?<![A-Za-zÄÖÜäöü${UEBER}])${t.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}(?![A-Za-zäöü${UEBER}])`).test(text);

// ---------- Körper ----------
function koerperPunkte(b) {
  const k = eckigerKoerper(b);
  if (!k) return null;
  const P = new Map(k.punkte);
  for (const [n, von] of Object.entries(b.hilfspunkte ?? {})) { const q = von.map((x) => P.get(x)); if (q.some((x) => !x)) return null; P.set(n, [0, 1, 2].map((i) => q.reduce((s, x) => s + x[i], 0) / q.length)); }
  return P;
}
const d3 = (p, q) => Math.hypot(p[0] - q[0], p[1] - q[1], p[2] - q[2]);
const w3 = (s, a, b) => { const u = [0, 1, 2].map((i) => a[i] - s[i]), v = [0, 1, 2].map((i) => b[i] - s[i]); return (Math.acos(Math.max(-1, Math.min(1, (u[0] * v[0] + u[1] * v[1] + u[2] * v[2]) / Math.hypot(...u) / Math.hypot(...v)))) * 180) / Math.PI; };

// ---------- Nachweise ----------
function nachweisMaengel(a) {
  const m = [], b = a.bild, opts = a.optionen ?? [];
  const messen = (n, soll, was) => {
    if (!Number.isFinite(soll)) { m.push(`Nachweis ${n.art}: ${was} lässt sich nicht bestimmen`); return; }
    const ist = antworten(a, n);
    if (!ist.length && !['auswahl', 'tabelle', 'zuordnen'].includes(a.format)) m.push(`Nachweis ${n.art} ohne Lösung`);
    for (const t of ist) if (Number.isFinite(zahl(t)) && !passt(a, n, t, soll)) m.push(`Nachweis ${n.art}: ${was} ist ${soll.toFixed(3)}, nicht ${t}`);
    for (const o of falscheOptionen(a, n)) { const x = zahl(ohneEinheit(o.text)); if (Number.isFinite(x) && passt(a, n, ohneEinheit(o.text), soll)) m.push(`Nachweis ${n.art}: Die falsche Antwort „${o.text}“ hat den richtigen Wert`); }
  };
  for (const n of a.nachweis ?? []) {
    switch (n.art) {
      case 'rechnung':
        for (const z of n.zeilen ?? []) {
          const e = eingesetzt(z, a), s = e.split(/ = | ≈ /), ops = [...e.matchAll(/ (=|≈) /g)].map((x) => x[1]);
          if (s.length < 2) { m.push(`Nachweis rechnung: keine Gleichung: ${z}`); continue; }
          for (let i = 0; i + 1 < s.length; i++) {
            const l = rechne(s[i]), r = rechne(s[i + 1]);
            if (!Number.isFinite(l) || !Number.isFinite(r)) { m.push(`Nachweis rechnung: ${e} lässt sich nicht nachrechnen`); continue; }
            const ok = ops[i] === '≈' ? Math.abs(l - r) <= 0.5 * 10 ** -stellenVon(s[i + 1]) + 1e-9 : Math.abs(l - r) <= 1e-9 * Math.max(1, Math.abs(r));
            if (!ok) m.push(`Nachweis rechnung: ${e} stimmt nicht`);
          }
        }
        break;
      case 'wert': {
        const w = rechne(eingesetzt(n.term, a));
        if (!Number.isFinite(w)) { m.push(`Nachweis wert: ${n.term} lässt sich nicht rechnen`); break; }
        messen(n, w, n.term);
        break;
      }
      case 'runden': {
        const w = rechne(eingesetzt(n.term, a));
        if (!Number.isFinite(w)) { m.push(`Nachweis runden: ${n.term} lässt sich nicht rechnen`); break; }
        const soll = runde(w, n.stellen ?? 1), ist = antworten(a, n), tol = toleranzVon(a, n);
        if (!ist.length && a.format !== 'auswahl') m.push('Nachweis runden ohne Lösung');
        if (a.format === 'auswahl' && !n.luecke) {
          // Der gerundete Wert steht in einer richtigen Antwort.
          const t = `${soll < 0 ? '−' : ''}${String(Math.abs(soll)).replace('.', ',')}`;
          if (!opts.some((o) => o.richtig && enthaelt(o.text.replace(/−/g, ' −'), t.replace(/−/g, '−')))) m.push(`Nachweis runden: ${n.term} ≈ ${t} steht in keiner richtigen Antwort`);
        }
        for (const t of ist) if (Math.abs(zahl(t) - soll) > tol + 1e-9) m.push(`Nachweis runden: ${n.term} ist gerundet ${soll}, nicht ${t}`);
        if (!a.taschenrechner) m.push('Nachweis runden: Gerundet wird nur mit Taschenrechner');
        // Ein typischer Fehler darf nicht in der Toleranz liegen.
        const l = n.luecke ? a.luecken?.[n.luecke] : a;
        for (const f of l?.typischeFehler ?? []) if (Math.abs(zahl(f.wert) - soll) <= tol + 1e-9) m.push(`Nachweis runden: typischer Fehler ${f.wert} liegt in der Toleranz`);
        break;
      }
      case 'mass': {
        if (b?.art !== 'figur') { m.push('Nachweis mass ohne Figur'); break; }
        messen(n, laenge(b, n.a, n.b), `${n.a}${n.b}`);
        const gefragt = (b.masse ?? []).find((x) => [x.a, x.b].sort().join() === [n.a, n.b].sort().join());
        if (gefragt && !gefragt.frage) m.push(`Nachweis mass: Die gesuchte Strecke ${n.a}${n.b} steht in der Figur schon da`);
        break;
      }
      case 'winkel': {
        if (b?.art !== 'figur') { m.push('Nachweis winkel ohne Figur'); break; }
        messen(n, winkelMass(b, { s: n.s, a: n.a, b: n.b }), `Der Winkel bei ${n.s}`);
        const gefragt = (b.winkel ?? []).find((x) => x.s === n.s && [x.a, x.b].sort().join() === [n.a, n.b].sort().join());
        if (gefragt && gefragt.wert != null && !gefragt.frage) m.push(`Nachweis winkel: Der gesuchte Winkel bei ${n.s} steht in der Figur schon da`);
        break;
      }
      case 'inhalt': case 'umfang':
        if (b?.art !== 'figur') { m.push(`Nachweis ${n.art} ohne Figur`); break; }
        messen(n, vieleckMass(b, n.ecken, n.art), `${n.art === 'umfang' ? 'Der Umfang' : 'Der Flächeninhalt'} von ${n.ecken.join('')}`);
        break;
      case 'seite': case 'verhaeltnis': {
        if (b?.art !== 'figur') { m.push(`Nachweis ${n.art} ohne Figur`); break; }
        const S = pt(b, n.s), R = pt(b, n.r);
        if (!S || !R) { m.push(`Nachweis ${n.art}: Ecke fehlt`); break; }
        // Das rechtwinklige Dreieck: s, r und die dritte Ecke q (bei seite das Ende der Hypotenuse).
        const q = n.art === 'seite' ? (n.rolle === 'hypotenuse' ? [n.a, n.b].find((x) => x !== n.s) : null) : n.q;
        const Q = q ? pt(b, q) : null;
        if (n.art === 'seite') {
          const recht = (b.winkel ?? []).some((w) => w.s === n.r && w.wert === 90);
          if (!recht) m.push(`Nachweis seite: Bei ${n.r} ist kein rechter Winkel eingezeichnet`);
          if (n.rolle === 'ankathete' && !gleicheStrecke([n.a, n.b], [n.s, n.r])) m.push(`Nachweis seite: ${n.a}${n.b} ist nicht die Ankathete zu ${n.s}`);
          if (n.rolle === 'hypotenuse' && (n.a === n.r || n.b === n.r || ![n.a, n.b].includes(n.s))) m.push(`Nachweis seite: ${n.a}${n.b} ist nicht die Hypotenuse`);
          if (n.rolle === 'gegenkathete' && (![n.a, n.b].includes(n.r) || [n.a, n.b].includes(n.s))) m.push(`Nachweis seite: ${n.a}${n.b} ist nicht die Gegenkathete zu ${n.s}`);
          if (n.rolle === 'hypotenuse' && Q && Math.abs(winkelMass(b, { s: n.r, a: n.s, b: q }) - 90) > 0.3) m.push('Nachweis seite: Das Dreieck hat bei r keinen rechten Winkel');
          if (n.t && !gleicheStrecke(strecke(b, n.t), [n.a, n.b])) m.push(`Nachweis seite: ${n.t} bezeichnet in der Figur nicht ${n.a}${n.b}`);
          if (n.t && !richtigeTexte(a).some((x) => enthaelt(x, n.t))) m.push(`Nachweis seite: Keine richtige Antwort nennt ${n.t}`);
          break;
        }
        if (!Q) { m.push('Nachweis verhaeltnis: Ecke fehlt'); break; }
        if (Math.abs(winkelMass(b, { s: n.r, a: n.s, b: n.q }) - 90) > 0.3) m.push(`Nachweis verhaeltnis: Bei ${n.r} ist kein rechter Winkel`);
        const w = winkelMass(b, { s: n.s, a: n.r, b: n.q }), [z, nn] = String(n.t).split(' : ').map((x) => strecke(b, x));
        if (!z || !nn) { m.push(`Nachweis verhaeltnis: ${n.t} nennt keine Strecken der Figur`); break; }
        const soll = { sin: sinG, cos: cosG, tan: tanG }[n.fkt](w), ist = len(V(pt(b, z[0]), pt(b, z[1]))) / len(V(pt(b, nn[0]), pt(b, nn[1])));
        if (!nah(soll, ist, 0.002)) m.push(`Nachweis verhaeltnis: ${n.fkt} bei ${n.s} ist ${soll.toFixed(3)}, ${n.t} ist ${ist.toFixed(3)}`);
        if (['auswahl', 'zuordnen'].includes(a.format) && !richtigeTexte(a).some((x) => enthaelt(x, n.t))) m.push(`Nachweis verhaeltnis: Keine richtige Antwort nennt ${n.t}`);
        break;
      }
      case 'koerper': case 'koerperwinkel': {
        if (b?.art !== 'koerper') { m.push(`Nachweis ${n.art} ohne Körperbild`); break; }
        const P = koerperPunkte(b);
        if (n.art === 'koerper') {
          const p = P?.get(n.von), q = P?.get(n.bis);
          if (!p || !q) { m.push(`Nachweis koerper: ${n.von} oder ${n.bis} fehlt`); break; }
          messen(n, d3(p, q), `${n.von}${n.bis}`);
        } else {
          const s = P?.get(n.s), p = P?.get(n.a), q = P?.get(n.b);
          if (!s || !p || !q) { m.push('Nachweis koerperwinkel: Punkt fehlt'); break; }
          messen(n, w3(s, p, q), `Der Winkel bei ${n.s}`);
        }
        break;
      }
      case 'kreis': {
        const soll = runde((n.was === 'sin' ? sinG : cosG)(n.winkel), n.stellen ?? 2);
        if (b?.art === 'einheitskreis' && !(b.punkte ?? []).some((p) => Math.abs(p.winkel - n.winkel) < 1e-9)) m.push(`Nachweis kreis: Im Bild fehlt der Punkt zu ${n.winkel}°`);
        for (const t of antworten(a, n)) if (Math.abs(zahl(t) - soll) > 1e-9) m.push(`Nachweis kreis: ${n.was} ${n.winkel}° ist ${soll}, nicht ${t}`);
        if (!antworten(a, n).length && a.format !== 'auswahl') m.push('Nachweis kreis ohne Lösung');
        break;
      }
      case 'urteil': {
        const w = rechne(n.term), st = n.stellen ?? 1;
        if (!Number.isFinite(w)) { m.push(`Nachweis urteil: ${n.term} lässt sich nicht rechnen`); break; }
        const soll = runde(w, st), stimmt = Math.abs(zahl(n.behauptet) - soll) < 1e-9;
        if (Boolean(n.stimmt) !== stimmt) m.push('Nachweis urteil: Die Angabe „stimmt“ passt nicht zur Behauptung');
        for (const o of opts) {
          if (/^Stimmt\.(\s|$)/.test(o.text)) { if (o.richtig !== stimmt) m.push('Nachweis urteil: „Stimmt.“ ist falsch eingestuft'); continue; }
          const x = o.text.match(/Richtig ist (.+?)(?: (?:mm|cm|dm|m|km)(?:²|³)?|°)?\.$/);
          if (!x) { m.push(`Nachweis urteil: „${o.text}“ nennt keinen Wert`); continue; }
          const v = zahl(x[1]);
          if (!Number.isFinite(v)) { m.push(`Nachweis urteil: „${o.text}“ nicht lesbar`); continue; }
          if ((Math.abs(v - soll) < 1e-9 && !stimmt) !== o.richtig) m.push(`Nachweis urteil: „${o.text}“ ist falsch eingestuft`);
        }
        break;
      }
      case 'aussagen': case 'paare': break;
      case 'frei': if (!n.grund) m.push('Nachweis frei ohne Grund'); break;
      default: m.push(`Nachweis der Art ${n.art} gibt es in diesem Kapitel nicht`);
    }
  }
  return m;
}

// ---------- Format ----------
const loesungOk = (x) => (typeof x === 'number' && Number.isFinite(x)) || (typeof x === 'string' && /^−?\d+(,\d+)?$/.test(x));
function fehlerMaengel(l, fv, was, toleranz) {
  const m = [];
  if (!loesungOk(l?.loesung)) m.push(`${was}: Die Lösung ist keine Zahl`);
  const w = (l?.typischeFehler ?? []).map((f) => zahl(f.wert));
  if (new Set(w).size !== w.length) m.push(`${was}: typischer Fehler doppelt`);
  for (const f of l?.typischeFehler ?? []) {
    if (!loesungOk(f.wert)) m.push(`${was}: typischer Fehler ${f.wert} ist keine Zahl`);
    if (Math.abs(zahl(f.wert) - zahl(l.loesung)) <= (toleranz ?? 0) + 1e-9) m.push(`${was}: typischer Fehler ${f.wert} ist gleich der Lösung oder liegt in ihrer Toleranz`);
    if (!(f.fehlvorstellung in fv)) m.push(`unbekannte Fehlvorstellung ${f.fehlvorstellung}`);
  }
  return m;
}
function formatMaengel(a, fv) {
  const m = [];
  if (a.format === 'zahl') { m.push(...fehlerMaengel(a, fv, 'Zahl', a.toleranz)); if (!pruefeAntwort(a, String(a.loesung)).richtig) m.push('Format: Die getippte Lösung wird nicht als richtig erkannt'); }
  if (a.format === 'luecken' || a.format === 'tabelle') {
    const namen = a.format === 'luecken' ? [...a.text.matchAll(/\{\{(\w+)\}\}/g)].map((x) => x[1]) : a.tabelle.zeilen.flat().filter((c) => typeof c === 'object' && c).map((c) => c.luecke);
    if (!namen.length) m.push('Format: keine Lücke');
    if (new Set(namen).size !== namen.length) m.push('Format: Lücke doppelt');
    for (const n of namen) if (!a.luecken?.[n]) m.push(`Lücke ${n} ohne Lösung`); else m.push(...fehlerMaengel(a.luecken[n], fv, `Lücke ${n}`, a.luecken[n].toleranz));
    for (const n of Object.keys(a.luecken ?? {})) if (!namen.includes(n)) m.push(`Lösung ${n} ohne Lücke`);
    if (namen.every((n) => a.luecken?.[n]) && !pruefeAntwort(a, Object.fromEntries(namen.map((n) => [n, String(a.luecken[n].loesung)]))).richtig) m.push('Format: Die getippte Lösung wird nicht als richtig erkannt');
    if (a.format === 'tabelle' && (!a.tabelle.kopf?.length || a.tabelle.zeilen.some((z) => z.length !== a.tabelle.kopf.length))) m.push('Format tabelle: Jede Zeile hat so viele Zellen wie der Kopf');
    for (const n of namen) { const l = a.luecken?.[n]; if (!l?.toleranz) continue; const x = zahl(l.loesung), tipp = (d) => Object.fromEntries(namen.map((k) => [k, k === n ? String(runde(x + d)).replace('.', ',').replace('-', '−') : String(a.luecken[k].loesung)]));
      if (!pruefeAntwort(a, tipp(0.1)).richtig || pruefeAntwort(a, tipp(0.2)).richtig) m.push(`Lücke ${n}: Die Toleranz von 0,1 greift nicht richtig`); }
  }
  if (a.format === 'zahl' && a.toleranz) { const x = zahl(a.loesung), t = (d) => String(runde(x + d)).replace('.', ',').replace('-', '−'); if (!pruefeAntwort(a, t(0.1)).richtig || !pruefeAntwort(a, t(-0.1)).richtig || pruefeAntwort(a, t(0.2)).richtig) m.push('Zahl: Die Toleranz von 0,1 greift nicht richtig'); }
  if (a.format === 'auswahl') for (const o of a.optionen) if (o.fehlvorstellung && !(o.fehlvorstellung in fv)) m.push(`unbekannte Fehlvorstellung ${o.fehlvorstellung}`);
  if (!['zahl', 'luecken', 'tabelle', 'auswahl', 'zuordnen'].includes(a.format)) m.push(`Format ${a.format} gibt es in diesem Kapitel nicht`);
  return m;
}

// ---------- Regeln der Fragerunden ----------
function regelMaengel(a) {
  const m = [], alle = [a.text, ...(a.optionen ?? []).map((o) => o.text), ...(a.paare ?? []).flatMap((p) => [p.links, p.rechts]), ...Object.values(a.hilfen ?? {})].join('\n');
  const sicht = alle.replace(/\{\{\w+\}\}/g, '▢');
  if (/(?<![−\d,⁄a-zäöüA-ZÄÖÜ(|])-\d/.test(sicht)) m.push('das Minus ist „−“ (U+2212), nicht der Bindestrich');
  if (typeof a.taschenrechner !== 'boolean') m.push('jede Aufgabe sagt, ob der Taschenrechner erlaubt ist (taschenrechner: true oder false)');
  if (a.heftaufgabe && !['M', 'E'].includes(a.niveau)) m.push('Heftaufgaben gibt es nur auf M und E');
  if (/Sinussatz|Kosinussatz/.test(sicht)) m.push('Sinussatz und Kosinussatz gehören nicht in dieses Kapitel');
  if (['F', 'G'].includes(a.niveau) && sicht.includes(UEBER)) m.push('Strecken mit Überstrich gibt es erst ab M');
  if (['F', 'G'].includes(a.niveau) && /½ · b · c · sin|Flächenformel/.test(sicht)) m.push('die Flächenformel mit sin gibt es erst ab M');
  const toleranz = Boolean(a.toleranz) || Object.values(a.luecken ?? {}).some((l) => l.toleranz);
  if (/Runde/.test(a.text) && !a.taschenrechner) m.push('gerundet wird nur mit Taschenrechner');
  if (toleranz !== /Runde erst am Ende/.test(a.text)) m.push('die Toleranz von 0,1 und der Satz „Runde erst am Ende“ gehören zusammen');
  if (toleranz && !a.taschenrechner) m.push('eine Toleranz gibt es nur mit Taschenrechner');
  if (a.niveau === 'F' && !a.bild) m.push('auf F braucht jede Aufgabe ein Bild');
  if (a.niveau === 'F' && a.afb === 3) m.push('auf F gibt es keinen Anforderungsbereich III');
  if (a.heftaufgabe && !/Kontrollwert/.test(a.text)) m.push('eine Heftaufgabe nennt einen Kontrollwert');
  // Gerundete Lösungen haben die Stellen, die der Auftrag verlangt.
  const st = /zwei Stellen/.test(a.text) ? 2 : /Runde/.test(a.text) ? 1 : null;
  if (st) for (const t of [...(a.format === 'zahl' ? [String(a.loesung)] : []), ...Object.values(a.luecken ?? {}).map((l) => String(l.loesung))]) if (stellenVon(t) > st) m.push(`die Lösung ${t} hat mehr Stellen als verlangt`);
  if (a.bild && !BILDER.includes(a.bild.art)) m.push(`Bild der Art ${a.bild.art} gibt es in diesem Kapitel nicht`);
  if (a.bild?.art === 'figur') {
    m.push(...figurBildMaengel(a.bild)); m.push(...figurMassstab(a.bild).m);
    for (const w of a.bild.winkel ?? []) if (w.wert === 90 && !w.frage && Math.abs(winkelMass(a.bild, w) - 90) > 0.3) m.push(`Figur: Das Zeichen für den rechten Winkel bei ${w.s} steht an einem Winkel von ${winkelMass(a.bild, w).toFixed(1)}°`);
  }
  if (a.bild?.art === 'koerper') {
    const P = koerperPunkte(a.bild);
    if (!P) m.push('Körperbild: Punkte lassen sich nicht bestimmen');
    else {
      for (const s of [...(a.bild.strecken ?? []), ...(a.bild.masse ?? [])]) {
        if (!P.get(s.von) || !P.get(s.bis)) { m.push(`Körperbild: ${s.von} oder ${s.bis} fehlt`); continue; }
        const x = String(s.t ?? '').match(/^(\d+(?:,\d+)?) (mm|cm|dm|m|km)$/);
        if (x && !s.frage && !nah(Number(x[1].replace(',', '.')), d3(P.get(s.von), P.get(s.bis)), 0.011)) m.push(`Körperbild: ${s.von}${s.bis} ist ${d3(P.get(s.von), P.get(s.bis)).toFixed(2)} lang, nicht ${s.t}`);
      }
      for (const w of a.bild.rechte ?? []) if (Math.abs(w3(P.get(w.s), P.get(w.a), P.get(w.b)) - 90) > 1e-4) m.push(`Körperbild: Bei ${w.s} ist kein rechter Winkel`);
      for (const w of a.bild.winkel ?? []) {
        if (![w.s, w.a, w.b].every((n) => P.get(n))) { m.push('Körperbild: Winkel zu einem fehlenden Punkt'); continue; }
        if (w.wert != null && !w.frage && Math.abs(w3(P.get(w.s), P.get(w.a), P.get(w.b)) - w.wert) > 0.06) m.push(`Körperbild: Der Winkel bei ${w.s} ist ${w3(P.get(w.s), P.get(w.a), P.get(w.b)).toFixed(2)}°, nicht ${w.wert}°`);
        if (w.wert == null && !w.n) m.push(`Körperbild: Winkel bei ${w.s} ohne Namen und ohne Größe`);
      }
    }
  }
  if (a.bild?.art === 'einheitskreis') {
    for (const p of a.bild.punkte ?? []) if (!Number.isFinite(p.winkel) || !p.n) m.push('Einheitskreis: Punkt ohne Winkel oder Namen');
    if (!(a.bild.punkte ?? []).length) m.push('Einheitskreis ohne Punkt');
  }
  if (a.bild?.art === 'sinuskurve') {
    for (const p of a.bild.punkte ?? []) if (!Number.isFinite(p.x) || p.x < 0 || p.x > (a.bild.bis ?? 360)) m.push('Sinuskurve: Punkt außerhalb');
    if (a.bild.gerade != null && !(Math.abs(a.bild.gerade) <= 1)) m.push('Sinuskurve: Die waagrechte Linie liegt außerhalb von −1 bis 1');
  }
  return m;
}

export function pruefeTrig10Aufgabe(a, fehlvorstellungen) {
  const m = [];
  m.push(...formatMaengel(a, fehlvorstellungen), ...regelMaengel(a), ...nachweisMaengel(a));
  if (!(a.nachweis ?? []).length) m.push('Nachweis fehlt');
  // Rechnungen im Auftrag stimmen, außer sie werden jemandem zugeschrieben (Fehlersuche).
  const text = eingesetzt(a.text, a);
  for (const zeile of text.split('\n').filter((z) => !/rechnet|behauptet|sagt|meint|schreibt|erhält|stellt|tippt|berechnet|Zeile \d/.test(z))) for (const g of trig10Gleichungen(zeile)) if (!g.ok) m.push(`Gleichung im Auftrag stimmt nicht: ${g.ganz}`);
  for (const o of (a.optionen ?? []).filter((x) => x.richtig)) for (const g of trig10Gleichungen(o.text)) if (!g.ok) m.push(`Gleichung in der richtigen Antwort stimmt nicht: ${g.ganz}`);
  return m;
}
