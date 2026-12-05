// Probeprüfung Klasse 10 (ADR 0099): Freigabe, Zeitablauf und Punkte. Ohne DOM; nutzen das Schüler-Dashboard, das Lehrer-Dashboard und die Tests.
// Ablauf wie die Realschulabschlussprüfung (Ausführungsbestimmungen 2027): Teil A1 ohne Hilfsmittel, nach Abgabe gesperrt,
// dann eine Pause, dann Teil A2 und Teil B zusammen. Die Zeit läuft weiter, auch wenn das Fenster zu ist; ist sie um, gilt die Arbeit als abgegeben.
// Freigabe in der Klassendatei: { id, pruefung: 'P1', minuten: { a1, pause, a2b }, a2bOffen, neu: { [code]: stempel } }.
//   `a2bOffen` false hält Teil A2 und B zurück (etwa, wenn sie an einem anderen Tag geschrieben werden). `neu` gibt einem Kind die Prüfung neu.
// Eintrag im Speicherstand (stand.probepruefung[schluessel]): { pruefung, beginn, a1Ende, a2Beginn, ende, antworten: { [teilId]: eingabe }, wahl: ['B1', 'B3'] }.
import { pruefeAntwort } from '../schueler/logik.js';
import { pruefeLoesungen } from '../schueler/quadrat.js';

export const STANDARD_MINUTEN = { a1: 45, pause: 20, a2b: 165 };
export const MAX_PUNKTE = 50;
// Nur Schreibweise: Der Wert stimmt, es fehlt Kürzen oder eine Endnull. In der Prüfung zählt der Wert.
const NUR_SCHREIBWEISE = new Set(['kuerzen', 'endnull', 'gemischt']);
const MIN = 60000;

export const pruefungVon = (pool, freigabe) => (pool?.probepruefungen ?? []).find((p) => p.id === freigabe?.pruefung) ?? null;
export function gueltigeFreigabe(f, pool) {
  if (!f || typeof f !== 'object' || !f.id || !pruefungVon(pool, f)) return null;
  const m = f.minuten ?? {}, zahl = (x, std) => (Number.isFinite(x) && x >= 0 && x <= 600 ? x : std);
  return { id: String(f.id), pruefung: f.pruefung, minuten: { a1: zahl(m.a1, STANDARD_MINUTEN.a1) || 1, pause: zahl(m.pause, STANDARD_MINUTEN.pause), a2b: zahl(m.a2b, STANDARD_MINUTEN.a2b) || 1 },
    a2bOffen: f.a2bOffen !== false, neu: f.neu && typeof f.neu === 'object' ? f.neu : {} };
}
// Ein Kind, dem die Lehrkraft die Prüfung neu gibt, bekommt einen neuen Eintrag; der alte bleibt im Speicherstand.
export const schluessel = (f, code) => (f.neu?.[code] ? `${f.id}~${f.neu[code]}` : f.id);
export const eintragVon = (stand, f) => (f && stand?.probepruefung?.[schluessel(f, stand.code)]) ?? null;

// Wo das Kind gerade steht: bereit (noch nicht begonnen), a1, pause, warten (A2/B noch nicht freigegeben), weiter (darf A2/B beginnen), a2b, fertig.
// `bis` ist das Ende der laufenden Zeit in Millisekunden. `a1Ende` und `ende` ergänzen eine Abgabe durch Zeitablauf.
export function phase(f, e, jetzt) {
  const t = typeof jetzt === 'number' ? jetzt : Date.parse(jetzt);
  if (!e?.beginn) return { name: 'bereit' };
  if (e.ende) return { name: 'fertig' };
  const beginn = Date.parse(e.beginn), a1Schluss = beginn + f.minuten.a1 * MIN;
  if (!e.a1Ende && t < a1Schluss) return { name: 'a1', bis: a1Schluss };
  const a1Ende = e.a1Ende ? Date.parse(e.a1Ende) : a1Schluss;
  if (!e.a2Beginn) {
    const pauseEnde = a1Ende + f.minuten.pause * MIN;
    if (t < pauseEnde) return { name: 'pause', bis: pauseEnde, a1Ende };
    return { name: f.a2bOffen ? 'weiter' : 'warten', a1Ende };
  }
  const schluss = Date.parse(e.a2Beginn) + f.minuten.a2b * MIN;
  if (t < schluss) return { name: 'a2b', bis: schluss, a1Ende };
  return { name: 'fertig', a1Ende, ende: schluss };
}
// Hält eine Abgabe durch Zeitablauf im Eintrag fest. true, wenn sich etwas geändert hat.
export function trageZeitNach(f, e, jetzt) {
  if (!e?.beginn || e.ende) return false;
  const p = phase(f, e, jetzt);
  let neu = false;
  const iso = (ms) => new Date(ms).toISOString();
  if (p.name !== 'a1' && !e.a1Ende) { e.a1Ende = iso(Date.parse(e.beginn) + f.minuten.a1 * MIN); e.a1Zeit = true; neu = true; }
  if (p.name === 'fertig' && !e.ende) { e.ende = iso(p.ende); e.endeZeit = true; neu = true; }
  return neu;
}

// ---------- Punkte ----------
const zaehlt = (e) => e.richtig || NUR_SCHREIBWEISE.has(e.nachbessern);
// Leer ist eine Antwort ohne Ziffer, Buchstaben oder Kreuz: auch „/“ aus einem leeren Bruch und „|“ aus einem leeren Punkt. Eine Zahl allein
// (die Anzahl der Lösungen beim Format „loesungen“) zählt nicht als Antwort.
const leer = (x) => x == null || (typeof x === 'string' ? /^[\s/|]*$/.test(x) : Array.isArray(x) ? x.every(leer) : typeof x === 'object' ? Object.entries(x).every(([k, v]) => k === 'anzahl' || leer(v)) : false);
export const istLeer = leer;
// Punkte eines Teils. Im Lückentext und in der Tabelle zählt jede Lücke für sich. Bei mehreren Lösungen gibt es Punkte
// anteilig je gefundener Lösung, abzüglich überzähliger. Sonst zählt der Teil ganz oder gar nicht.
export function punkteVonTeil(teil, eingabe) {
  if (leer(eingabe)) return 0;
  try {
    if (teil.format === 'luecken' || teil.format === 'tabelle') {
      return Object.entries(teil.luecken).reduce((summe, [name, l]) => {
        const ein = eingabe?.[name];
        if (ein == null || ein === '') return summe;
        return summe + (zaehlt(pruefeAntwort({ ...teil, format: 'luecken', luecken: { [name]: l } }, { [name]: ein })) ? l.punkte : 0);
      }, 0);
    }
    if (teil.format === 'loesungen') {
      const ist = (eingabe.werte ?? []).slice(0, eingabe.anzahl ?? 2).filter((w) => w !== '');
      const soll = teil.loesungen;
      if (!soll.length) return ist.length === 0 && eingabe.anzahl === 0 ? teil.punkte : 0;
      const trifft = (w, s) => zaehlt(pruefeLoesungen({ ...teil, loesungen: [s] }, { anzahl: 1, werte: [w] }));
      const gefunden = soll.filter((s) => ist.some((w) => trifft(w, s))).length;
      const zuviel = ist.filter((w) => !soll.some((s) => trifft(w, s))).length;
      return Math.max(0, Math.round(((gefunden - zuviel) / soll.length) * teil.punkte * 4) / 4);
    }
    return zaehlt(pruefeAntwort(teil, eingabe)) ? teil.punkte : 0;
  } catch { return 0; }
}
export const hoechstpunkteTeil = (teil) => (teil.luecken && (teil.format === 'luecken' || teil.format === 'tabelle') ? Object.values(teil.luecken).reduce((s, l) => s + l.punkte, 0) : teil.punkte);
export const WAHLGRUPPEN = ['B1', 'B2', 'B3'];

// Ergebnis eines Eintrags: Punkte je Aufgabe, je Prüfungsteil und gesamt. In Teil B zählen die zwei gewählten Wahlaufgaben;
// hat das Kind weniger gewählt, zählen die besten.
export function bewerte(pruefung, e) {
  const antworten = e?.antworten ?? {};
  const aufgaben = {}, teile = {};
  for (const t of pruefung.teile) for (const a of t.aufgaben) {
    const je = a.teile.map((x) => punkteVonTeil(x, antworten[x.id]));
    aufgaben[a.nr] = { punkte: je.reduce((s, p) => s + p, 0), max: a.punkte, teile: je, gruppe: a.gruppe ?? null, pruefungsteil: t.id };
  }
  const B = pruefung.teile.find((t) => t.id === 'B');
  const gruppenPunkte = Object.fromEntries(WAHLGRUPPEN.map((g) => [g, B.aufgaben.filter((a) => a.gruppe === g).reduce((s, a) => s + aufgaben[a.nr].punkte, 0)]));
  const gewaehlt = [...new Set((e?.wahl ?? []).filter((g) => WAHLGRUPPEN.includes(g)))].slice(0, B.wahl);
  const rest = WAHLGRUPPEN.filter((g) => !gewaehlt.includes(g)).sort((x, y) => gruppenPunkte[y] - gruppenPunkte[x] || x.localeCompare(y));
  const wahl = [...gewaehlt, ...rest].slice(0, B.wahl);
  for (const t of pruefung.teile) {
    const zaehlende = t.aufgaben.filter((a) => t.id !== 'B' || wahl.includes(a.gruppe));
    teile[t.id] = { punkte: zaehlende.reduce((s, a) => s + aufgaben[a.nr].punkte, 0), max: t.id === 'B' ? zaehlende.reduce((s, a) => s + a.punkte, 0) : t.aufgaben.reduce((s, a) => s + a.punkte, 0) };
  }
  const gesamt = Object.values(teile).reduce((s, t) => s + t.punkte, 0);
  return { gesamt, max: MAX_PUNKTE, teile, aufgaben, wahl, gewaehlt, gruppenPunkte };
}
export const punktText = (x) => String(Math.round(x * 100) / 100).replace('.', ',');

// Klassenübersicht für die Lehrkraft: je Kind Stand und Punkte, je Aufgabe der Mittelwert (in Teil B nur über die Kinder, für die sie zählt).
export function klassenErgebnis(pruefung, f, staende, jetzt) {
  const zeilen = staende.map(({ code, stand }) => {
    const e = eintragVon(stand, f), p = phase(f, e, jetzt);
    return { code, eintrag: e, phase: p.name, ergebnis: e?.beginn ? bewerte(pruefung, e) : null };
  });
  const aufgaben = pruefung.teile.flatMap((t) => t.aufgaben.map((a) => {
    const mit = zeilen.filter((z) => z.ergebnis && (z.phase === 'fertig' || (t.id === 'A1' && a1Abgegeben(z.phase))) && (!a.gruppe || z.ergebnis.wahl.includes(a.gruppe)));
    const mittel = mit.length ? mit.reduce((s, z) => s + z.ergebnis.aufgaben[a.nr].punkte, 0) / mit.length : null;
    return { nr: a.nr, pruefungsteil: t.id, max: a.punkte, mittel, anteil: mittel == null ? null : mittel / a.punkte, anzahl: mit.length };
  }));
  return { zeilen, aufgaben };
}

// Die richtige Antwort eines Teils als Text, für die Auswertung und das Lösungsheft. Im Lückentext stehen die Lösungen an Stelle der Lücken.
const minus = (x) => String(x).replace(/^-/, '−');
const hoch = (x) => [...minus(x)].map((c) => '⁻⁰¹²³⁴⁵⁶⁷⁸⁹'['−0123456789'.indexOf(c)] ?? c).join('');
export function loesungAlsText(teil) {
  switch (teil.format) {
    case 'luecken': return teil.text.split('\n').filter((z) => z.includes('{{')).map((z) => z.replace(/\{\{(\w+)\}\}/g, (_, n) => (n.startsWith('hoch') ? hoch(teil.luecken[n].loesung) : minus(teil.luecken[n].loesung)))).join('\n');
    case 'tabelle': return teil.tabelle.zeilen.map((z) => z.map((c, i) => (typeof c === 'object' ? `${teil.tabelle.kopf[i]} → ${minus(teil.luecken[c.luecke].loesung)}` : null)).filter(Boolean).join(', ')).join('\n');
    case 'auswahl': return teil.optionen.filter((o) => o.richtig).map((o) => `☒ ${o.text}`).join('\n');
    case 'term': return `${teil.vor ? `${teil.vor} ` : ''}${teil.loesung}`;
    case 'loesungen': return teil.was === 'schnittpunkt' ? teil.loesungen.map((p) => `(${p})`).join(' und ') : teil.loesungen.map((x, i) => `x${teil.loesungen.length > 1 ? '₁₂'[i] : ''} = ${x}`).join(', ');
    default: return minus(teil.loesung);
  }
}

// ---------- Für die Lehrkraft ----------
export const PHASE_TEXT = { bereit: 'noch nicht begonnen', a1: 'schreibt Teil A1', pause: 'Pause', warten: 'wartet auf Teil A2 und B', weiter: 'darf Teil A2 und B beginnen', a2b: 'schreibt Teil A2 und B', fertig: 'abgegeben' };
// Ist Teil A1 schon abgegeben? Erst dann zeigt die Übersicht seine Punkte; Teil A2 und B erst nach der Abgabe.
export function a1Abgegeben(phaseName) { return !['bereit', 'a1'].includes(phaseName); }
// Excel-Blätter: Übersicht je Kind, Punkte je Kind und Aufgabe, Mittelwerte je Aufgabe.
export function ergebnisTabellen(pruefung, f, staende, name, jetzt) {
  const { zeilen, aufgaben } = klassenErgebnis(pruefung, f, staende, jetzt);
  const sortiert = [...zeilen].sort((a, b) => name(a.code).localeCompare(name(b.code), 'de'));
  const teil = (r, id) => (r.ergebnis && (id === 'A1' ? a1Abgegeben(r.phase) : r.phase === 'fertig') ? r.ergebnis.teile[id].punkte : '');
  const uebersicht = [['Name', 'Code', 'Stand', 'Teil A1 (10)', 'Teil A2 (20)', 'Teil B (20)', 'Gesamt (50)', 'Gewählt in B'],
    ...sortiert.map((r) => [name(r.code), r.code, PHASE_TEXT[r.phase], teil(r, 'A1'), teil(r, 'A2'), teil(r, 'B'), r.phase === 'fertig' ? r.ergebnis.gesamt : '', r.phase === 'fertig' ? r.ergebnis.wahl.join(', ') : ''])];
  const alle = pruefung.teile.flatMap((t) => t.aufgaben.map((a) => ({ a, t: t.id })));
  const jeAufgabe = [['Name', ...alle.map(({ a }) => `${a.nr} (${a.punkte})`)],
    ...sortiert.map((r) => [name(r.code), ...alle.map(({ a, t }) => {
      if (!r.ergebnis || !(t === 'A1' ? a1Abgegeben(r.phase) : r.phase === 'fertig')) return '';
      if (a.gruppe && !r.ergebnis.wahl.includes(a.gruppe)) return '';
      return r.ergebnis.aufgaben[a.nr].punkte;
    })])];
  const mittel = [['Aufgabe', 'Teil', 'Punkte', 'Mittelwert', 'Anteil in %', 'Anzahl Kinder'],
    ...aufgaben.map((a) => [a.nr, a.pruefungsteil, a.max, a.mittel == null ? '' : Math.round(a.mittel * 100) / 100, a.anteil == null ? '' : Math.round(a.anteil * 100), a.anzahl])];
  return [{ name: 'Übersicht', zeilen: uebersicht }, { name: 'Punkte je Aufgabe', zeilen: jeAufgabe }, { name: 'Aufgaben', zeilen: mittel }];
}
