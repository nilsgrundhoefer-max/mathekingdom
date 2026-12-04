// Prüfungen für Klasse 10, Kapitel 7 „Fit für die Prüfung“ (ADR 0092).
// Die meisten Aufgaben des Kapitels kommen aus den Erzeugern anderer Kapitel und nennen mit `pruefer` deren Lernziel und Niveaustufe;
// tools/pruefe-pool.mjs rechnet sie mit dem Prüfer des Herkunftskapitels nach und prüft hier nur die Regeln zu den Hilfsmitteln.
// Neu sind die Muster-Aufgaben (10.7.2-T1). Der Prüfer benutzt nichts aus dem Erzeuger:
// - Bild { art: 'muster', figuren: [{ nr, felder }] }: Die Figuren tragen die Nummern 1, 2, 3, …, kein Plättchen liegt doppelt,
//   und jede Figur hat genau c · nr² + a · nr + b Plättchen (Nachweis f: [c, a, b]).
// - Nachweis { art: 'muster', f, frage }:
//   anzahl { n }: Die Lösung ist die Anzahl in Figur n. zuwachs: Die Lösung ist a (nur lineare Muster).
//   luecken { n: { name: nr } }: Jede Lücke ist die Anzahl in ihrer Figur. koeffizienten: Die Lücken a und b sind a und b.
//   nummer { wert }: Die Lösung ist die Figur mit genau so vielen Plättchen. ab { grenze }: die erste Figur mit mehr Plättchen.
//   wachstum: Richtig ist genau die Antwort mit dem Zuwachs a.
//   term: Jede Antwort ist ein Term in n. Richtig sind genau die Terme, die für n = 1 bis 12 die Anzahl liefern.
//   urteil { behauptung: 'doppelt' | 'gibt' | 'gleicherZuwachs', … }: Die richtige Antwort beginnt passend mit „Stimmt.“ oder
//   „Stimmt nicht.“, und jede Zahl, die sie über eine Figur nennt, stimmt.
// - Nachweis { art: 'fit', term, fest? }: drei neue Kopfrechenaufgaben aus Teil A1 (volumengleiche Körper, Umfüllen, Anteil vom Anteil).
//   Die Lösung ist der Wert des Terms; jede Zahl des Terms steht im Auftrag, außer den festen Zahlen der Formel (`fest`).
// Regeln der Fragerunde (2026-12-04): Terme mit n erst ab G, quadratische Muster nur auf E, auf F und G immer mit Bild,
// ohne Hilfsmittel und ohne Heftaufgabe.

export const istFit10Lernziel = (id) => id.startsWith('10.7.');
// Teil A1 der Prüfung (7.1 bis 7.4) ist ohne Hilfsmittel.
export const FIT10_OHNE = /^10\.7\.[1-4]-/;

const wert = ([c, a, b], n) => c * n * n + a * n + b;

// Term in n ausrechnen: Zahlen, n, n², +, −, ·, Klammern und „(…)²“. Liefert null, wenn der Term nicht lesbar ist.
export function termWert(term, n) {
  const z = String(term).replace(/\s/g, '').replace(/−/g, '-').replace(/·/g, '*');
  let i = 0;
  const faktor = () => {
    let v;
    if (z[i] === '(') { i += 1; v = summe(); if (z[i] !== ')') throw new Error('Klammer'); i += 1; } else if (z[i] === 'n') { i += 1; v = n; } else { const m = /^\d+/.exec(z.slice(i)); if (!m) throw new Error('Zeichen'); i += m[0].length; v = Number(m[0]); }
    if (z[i] === '²') { i += 1; v *= v; }
    return v;
  };
  const produkt = () => { let v = faktor(); while (z[i] === '*' || z[i] === ':') { const durch = z[i] === ':'; i += 1; const w = faktor(); v = durch ? v / w : v * w; } return v; };
  function summe() { let v = z[i] === '-' ? (i += 1, -produkt()) : produkt(); while (z[i] === '+' || z[i] === '-') { const minus = z[i] === '-'; i += 1; const w = produkt(); v += minus ? -w : w; } return v; }
  try { const v = summe(); return i === z.length ? v : null; } catch { return null; }
}

export function pruefeFit10Aufgabe(a, fehlvorstellungen = {}) {
  const m = [], stufe = 'FGME'.indexOf(a.niveau);
  // Neue Rechenaufgaben aus Teil A1 (tools/aufgaben/10-7-neu.mjs): Der Term liefert die Lösung, und seine Zahlen stehen im Auftrag.
  const fit = (a.nachweis ?? []).find((x) => x?.art === 'fit');
  if (fit) {
    const soll = termWert(fit.term, 0);
    if (a.format !== 'zahl' || soll == null || !Number.isInteger(soll)) return ['Nachweis fit: Zahlaufgabe mit lesbarem Term und ganzer Lösung erwartet'];
    if (a.loesung !== soll) m.push(`Nachweis fit: Lösung ${a.loesung}, nachgerechnet ${soll}`);
    for (const zahl of fit.term.match(/\d+/g) ?? []) if (!(fit.fest ?? []).includes(Number(zahl)) && !new RegExp(`(?<![\\d,])${zahl}(?![\\d,])`).test(a.text)) m.push(`Nachweis fit: Die Zahl ${zahl} steht nicht im Auftrag`);
    for (const t of a.typischeFehler ?? []) { if (t.wert === soll) m.push('ein typischer Fehler ist die Lösung'); if (!fehlvorstellungen[t.fehlvorstellung]) m.push(`unbekannte Fehlvorstellung ${t.fehlvorstellung}`); }
    if (!(a.typischeFehler ?? []).length) m.push('Nachweis fit: mindestens ein typischer Fehler');
    if (a.taschenrechner !== false || a.niveau !== 'M') m.push('Nachweis fit: Kopfrechenaufgabe aus Teil A1 auf M, ohne Taschenrechner');
    return m;
  }
  if (a.lernziel !== '10.7.2-T1') return ['ohne pruefer gibt es in Kapitel 7 nur die Muster-Aufgaben (10.7.2-T1) und Aufgaben mit dem Nachweis fit'];
  const nw = (a.nachweis ?? []).find((x) => x?.art === 'muster');
  if (!nw || !Array.isArray(nw.f) || nw.f.length !== 3 || nw.f.some((x) => !Number.isInteger(x) || x < 0)) return ['Nachweis muster mit f: [c, a, b] fehlt'];
  const f = nw.f, [c, zu, fest] = f;
  if (c && stufe < 3) m.push('quadratische Muster gibt es nur auf E');
  if (!c && zu < 1) m.push('ein Muster wächst von Figur zu Figur');
  // Bild
  const b = a.bild;
  if (stufe <= 1 && b?.art !== 'muster') m.push('auf F und G zeigt jede Muster-Aufgabe das Muster im Bild');
  if (b) {
    if (b.art !== 'muster' || !Array.isArray(b.figuren) || b.figuren.length < 3 || b.figuren.length > 4) m.push('Bild: drei oder vier Figuren eines Musters');
    else b.figuren.forEach((fig, i) => {
      if (fig.nr !== i + 1) m.push(`Bild: Figur ${i + 1} trägt die Nummer ${fig.nr}`);
      const felder = fig.felder ?? [], verschieden = new Set(felder.map((p) => p.join('|')));
      if (felder.some((p) => !Array.isArray(p) || p.length !== 2 || p.some((x) => !Number.isInteger(x) || x < 0 || x > 11))) m.push(`Bild: Figur ${i + 1} mit ungültigem Feld`);
      if (verschieden.size !== felder.length) m.push(`Bild: Figur ${i + 1} mit doppeltem Plättchen`);
      if (felder.length !== wert(f, i + 1)) m.push(`Bild: Figur ${i + 1} hat ${felder.length} Plättchen, der Nachweis sagt ${wert(f, i + 1)}`);
    });
  }
  // Text
  const sicht = [a.text, ...(a.optionen ?? []).map((o) => o.text)].join('\n');
  if (stufe === 0 && /\bn\b|Term/.test(sicht)) m.push('Terme mit n gibt es erst ab G');
  if (!/Plättchen/.test(a.text)) m.push('im Auftrag steht, dass es um Plättchen geht');
  if (a.taschenrechner !== false) m.push('Muster-Aufgaben sind ohne Taschenrechner');
  const fvOk = (liste) => { for (const t of liste ?? []) if (!fehlvorstellungen[t.fehlvorstellung]) m.push(`unbekannte Fehlvorstellung ${t.fehlvorstellung}`); };
  const zahlLoesung = (soll, was) => {
    if (a.format !== 'zahl') { m.push(`${was}: Format zahl erwartet`); return; }
    if (a.loesung !== soll) m.push(`${was}: Lösung ${a.loesung}, nachgerechnet ${soll}`);
    if ((a.typischeFehler ?? []).some((t) => t.wert === soll)) m.push('ein typischer Fehler ist die Lösung');
    fvOk(a.typischeFehler);
  };
  const figurIm = (nr) => new RegExp(`Figur ${nr}\\b`).test(a.text);
  const optionen = a.optionen ?? [], richtige = optionen.filter((o) => o.richtig);
  if (a.format === 'auswahl') {
    if (optionen.length < 3 || new Set(optionen.map((o) => o.text)).size !== optionen.length) m.push('Auswahl: mindestens drei verschiedene Antworten');
    if (!richtige.length || (!a.mehrfach && richtige.length !== 1)) m.push('Auswahl: genau eine richtige Antwort (mit mehrfach mindestens eine)');
    for (const o of optionen) if (!o.richtig && !fehlvorstellungen[o.fehlvorstellung]) m.push(`falsche Antwort ohne bekannte Fehlvorstellung: ${o.text}`);
  }
  switch (nw.frage) {
    case 'anzahl':
      if (!Number.isInteger(nw.n) || nw.n < 1 || !figurIm(nw.n)) m.push('Nachweis anzahl: Die Figur steht nicht im Auftrag');
      zahlLoesung(wert(f, nw.n), 'Nachweis anzahl');
      break;
    case 'zuwachs':
      if (c) m.push('Nachweis zuwachs: nur bei linearen Mustern');
      zahlLoesung(zu, 'Nachweis zuwachs');
      break;
    case 'nummer': {
      const nr = Array.from({ length: 200 }, (_, i) => i + 1).find((n) => wert(f, n) === nw.wert);
      if (!nr || !a.text.includes(`${nw.wert} Plättchen`)) m.push('Nachweis nummer: Die Anzahl kommt im Muster oder im Auftrag nicht vor');
      zahlLoesung(nr, 'Nachweis nummer');
      break;
    }
    case 'ab': {
      const nr = Array.from({ length: 500 }, (_, i) => i + 1).find((n) => wert(f, n) > nw.grenze);
      if (!a.text.includes(`mehr als ${nw.grenze} Plättchen`)) m.push('Nachweis ab: Die Grenze steht nicht im Auftrag');
      zahlLoesung(nr, 'Nachweis ab');
      break;
    }
    case 'luecken':
    case 'koeffizienten': {
      if (a.format !== 'luecken') { m.push('Lückentext erwartet'); break; }
      const soll = nw.frage === 'koeffizienten' ? { a: zu, b: fest } : Object.fromEntries(Object.entries(nw.n ?? {}).map(([k, nr]) => [k, wert(f, nr)]));
      if (nw.frage === 'koeffizienten' && (c || !a.text.includes('{{a}} · n + {{b}}'))) m.push('Nachweis koeffizienten: lineares Muster mit „{{a}} · n + {{b}}“');
      if (nw.frage === 'luecken') for (const [k, nr] of Object.entries(nw.n ?? {})) if (!a.text.includes(`Figur ${nr}: {{${k}}}`)) m.push(`Lücke ${k} steht nicht bei Figur ${nr}`);
      const namen = Object.keys(a.luecken ?? {});
      if (namen.sort().join() !== Object.keys(soll).sort().join()) m.push('Lücken und Nachweis passen nicht zusammen');
      for (const k of namen) {
        if (a.luecken[k].loesung !== soll[k]) m.push(`Lücke ${k}: Lösung ${a.luecken[k].loesung}, nachgerechnet ${soll[k]}`);
        if ((a.luecken[k].typischeFehler ?? []).some((t) => t.wert === soll[k])) m.push(`Lücke ${k}: Ein typischer Fehler ist die Lösung`);
        fvOk(a.luecken[k].typischeFehler);
      }
      break;
    }
    case 'wachstum':
      if (c || a.format !== 'auswahl' || richtige.length !== 1 || !new RegExp(`immer ${zu} Plättchen dazu`).test(richtige[0].text)) m.push('Nachweis wachstum: Richtig ist die Antwort mit dem Zuwachs');
      for (const o of optionen) if (!o.richtig && new RegExp(`immer ${zu} Plättchen dazu`).test(o.text)) m.push('Nachweis wachstum: Eine falsche Antwort nennt den Zuwachs');
      break;
    case 'term':
      if (a.format !== 'auswahl') { m.push('Nachweis term: Auswahl erwartet'); break; }
      for (const o of optionen) {
        const werte = Array.from({ length: 12 }, (_, i) => termWert(o.text, i + 1));
        if (werte.some((w) => w == null)) { m.push(`Nachweis term: Term nicht lesbar: ${o.text}`); continue; }
        const passt = werte.every((w, i) => w === wert(f, i + 1));
        if (passt !== Boolean(o.richtig)) m.push(`Nachweis term: ${o.text} ist ${passt ? 'richtig' : 'falsch'}, steht aber als ${o.richtig ? 'richtig' : 'falsch'} da`);
      }
      if (a.mehrfach && richtige.length !== 2) m.push('Nachweis term: Mit mehrfach sind genau zwei gleichwertige Terme richtig (wie in der Prüfung)');
      break;
    case 'urteil': {
      if (a.format !== 'auswahl' || a.mehrfach || richtige.length !== 1) { m.push('Nachweis urteil: Auswahl mit genau einer richtigen Antwort'); break; }
      const text = richtige[0].text.replace(/\n/g, ' ');
      const stimmt = nw.behauptung === 'doppelt' ? wert(f, 2 * nw.n) === 2 * wert(f, nw.n)
        : nw.behauptung === 'gibt' ? Array.from({ length: 300 }, (_, i) => wert(f, i + 1)).includes(nw.wert)
          : nw.behauptung === 'gleicherZuwachs' ? c === 0 : null;
      if (stimmt == null) { m.push(`Nachweis urteil: unbekannte Behauptung ${nw.behauptung}`); break; }
      if (!(stimmt ? /^Stimmt\./ : /^Stimmt nicht\./).test(text)) m.push(`Nachweis urteil: Die Behauptung ${stimmt ? 'stimmt' : 'stimmt nicht'}, die richtige Antwort sagt es anders`);
      if (!optionen.some((o) => /^Stimmt\./.test(o.text)) || !optionen.some((o) => /^Stimmt nicht\./.test(o.text))) m.push('Nachweis urteil: Es gibt eine Antwort mit „Stimmt.“ und eine mit „Stimmt nicht.“');
      // Jede Zahl, die die richtige Antwort über eine Figur nennt, stimmt.
      for (const [, nr, v] of text.matchAll(/Figur (\d+) hat (\d+)/g)) if (wert(f, Number(nr)) !== Number(v)) m.push(`Nachweis urteil: Figur ${nr} hat ${wert(f, Number(nr))} Plättchen, nicht ${v}`);
      for (const [, nr] of text.matchAll(/Es ist Figur (\d+)/g)) if (wert(f, Number(nr)) !== nw.wert) m.push(`Nachweis urteil: Figur ${nr} hat nicht ${nw.wert} Plättchen`);
      const zu12 = /Zuerst kommen (\d+) Plättchen dazu, dann (\d+)/.exec(text);
      if (zu12 && (Number(zu12[1]) !== wert(f, 2) - wert(f, 1) || Number(zu12[2]) !== wert(f, 3) - wert(f, 2))) m.push('Nachweis urteil: Die Zuwächse in der richtigen Antwort stimmen nicht');
      if (nw.behauptung === 'gibt' && !a.text.includes(`genau ${nw.wert} Plättchen`)) m.push('Nachweis urteil: Die Anzahl steht nicht im Auftrag');
      if (nw.behauptung === 'gibt' && !stimmt) {
        const nb = /Figur (\d+) hat (\d+) und Figur (\d+) hat (\d+)/.exec(text);
        if (!nb || Number(nb[3]) !== Number(nb[1]) + 1 || !(Number(nb[2]) < nw.wert && nw.wert < Number(nb[4]))) m.push('Nachweis urteil: Die richtige Antwort nennt die beiden Nachbarfiguren, zwischen denen die Anzahl liegt');
      }
      break;
    }
    default: m.push(`Nachweis muster: unbekannte Frage ${nw.frage}`);
  }
  return m;
}
