// Die Bilder zu den Aufgaben müssen genau das zeigen, was im Feld "bild" steht: Hier wird jedes Bild des Pools gezeichnet und nachgezählt.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';

// Kleiner Ersatz für das DOM: Die Zeichner brauchen nur createElementNS, setAttribute, append und textContent.
class Knoten {
  constructor(tag) { this.tag = tag; this.attribute = {}; this.kinder = []; this.style = {}; }
  setAttribute(name, wert) { this.attribute[name] = String(wert); }
  getAttribute(name) { return this.attribute[name] ?? null; }
  addEventListener() {}
  append(...kinder) { this.kinder.push(...kinder); }
  get textContent() { return this.kinder.map((k) => (k instanceof Knoten ? k.textContent : String(k))).join(''); }
  replaceChildren(...kinder) { this.kinder = kinder; }
  alle() { return [this, ...this.kinder.flatMap((k) => (k instanceof Knoten ? k.alle() : []))]; }
  klasse(name) { return this.alle().filter((k) => (k.attribute.class ?? '').split(' ').includes(name)); }
  texte() { return this.alle().filter((k) => k.tag === 'text').map((k) => k.kinder.filter((x) => !(x instanceof Knoten)).join('')); }
}
globalThis.SVGElement = Knoten;
globalThis.document = { createElementNS: (_, tag) => new Knoten(tag), createElement: (tag) => new Knoten(tag) };
const { aufgabenBild, BILDARTEN, teilBreiten } = await import('../src/schueler/aufgabenbilder.js');

const lies = (n) => JSON.parse(readFileSync(new URL(`../aufgabenpool/klasse-${n}.json`, import.meta.url), 'utf8'));
const pool = lies(5);
// Klasse 7 (ADR 0043) bringt das Thermometer und die Zahlengerade mit negativen Zahlen mit.
// Klasse 6 Kapitel 3 (ADR 0045) bringt Körper, Netze und Ansichten mit, Kapitel 8 (ADR 0058) Kreis- und Streifendiagramme.
// Kapitel 10 (ADR 0060) bringt das Bild „vieleck“ für Figuren mit schrägen Seiten und Kreisteilen mit.
// Klasse 7 Kapitel 3 (ADR 0061) bringt Streckenbild, Rechteckbild, Plattenrand und die Figur mit Variablen mit.
// Klasse 7 Kapitel 4 (ADR 0062) bringt die Gleichungswaage mit, Kapitel 5 (ADR 0063) das Haus der Vierecke.
// Klasse 8 Kapitel 1 (ADR 0068) bringt das Termfeld und die Ungleichung an der Zahlengeraden mit.
// Klasse 9 (ADR 0078, 0079) bringt Rechtecke, Würfel, Leiter, Quadrattafel, Wurzelkarten und Potenzreihe mit.
const mitBild = [...pool.aufgaben, ...lies(6).aufgaben.filter((a) => a.id.startsWith('6.3.') || a.id.startsWith('6.4.') || a.id.startsWith('6.5.') || a.id.startsWith('6.6.') || a.id.startsWith('6.7.') || a.id.startsWith('6.8.') || a.id.startsWith('6.10.')), ...lies(7).aufgaben, ...lies(8).aufgaben, ...lies(9).aufgaben, ...lies(10).aufgaben].filter((a) => a.bild);
const zahl = (x) => (typeof x === 'object' ? x.wert : x);
const lesbar = (x) => (typeof x === 'object' ? (x.frage ? '?' : String(x.text ?? x.wert).replace(/\s/g, '')) : String(x));

test('Jede Bildart des Pools hat einen Zeichner, und jedes Bild hat eine Beschreibung in Worten', () => {
  assert.ok(mitBild.length >= 200);
  for (const a of mitBild) {
    assert.ok(BILDARTEN.includes(a.bild.art), `${a.id}: ${a.bild.art}`);
    // Die Bilder aus Kapitel 1 stehen in einer figure; das Bild selbst trägt role="img".
    const wurzel = aufgabenBild(a.bild), svg = wurzel.tag === 'svg' ? wurzel : wurzel.alle().find((k) => k.attribute.role === 'img');
    assert.ok(svg, a.id);
    assert.ok(['svg', 'figure'].includes(svg.tag), a.id);
    assert.equal(svg.getAttribute('role'), 'img', a.id);
    assert.ok(svg.getAttribute('aria-label').length > 5, a.id);
    assert.doesNotMatch(svg.getAttribute('aria-label'), /undefined|NaN|null|false/, a.id);
    for (const k of svg.alle()) for (const [n, w] of Object.entries(k.attribute)) assert.doesNotMatch(w, /NaN|undefined/, `${a.id}: ${k.tag} ${n}`);
  }
});

test('Die Bilder zeigen genau die Anzahlen aus der Aufgabe', () => {
  const gezaehlt = {};
  for (const a of mitBild) {
    const b = a.bild, svg = aufgabenBild(b);
    gezaehlt[b.art] = (gezaehlt[b.art] ?? 0) + 1;
    const p = (art) => svg.klasse('plaettchen').filter((k) => k.attribute.class.split(' ').includes(art)).length;
    if (b.art === 'zehnerfeld') {
      assert.equal(p('voll'), b.belegt, a.id);
      assert.equal(p('hell'), b.dazu ?? 0, a.id);
      assert.equal(svg.alle().filter((k) => k.tag === 'rect').length >= b.felder, true, a.id);
    } else if (b.art === 'mengenbild') {
      assert.equal(p('voll'), b.anzahl, a.id);
      assert.equal(p('hell'), b.dazu ?? 0, a.id);
      assert.equal(p('weg'), b.weg ?? 0, a.id);
    } else if (b.art === 'gruppenbild') {
      assert.equal(svg.klasse('plaettchen').length, b.gruppen * b.je + (b.rest ?? 0), a.id);
    } else if (b.art === 'punktefeld') {
      assert.equal(svg.klasse('plaettchen').length, b.reihen * b.spalten, a.id);
      assert.equal(svg.klasse('trennlinie').length, b.trenn ? 1 : 0, a.id);
    } else if (b.art === 'quadratbild') {
      assert.equal(svg.klasse('kaestchen').length, b.seite * b.seite * (b.schichten ?? 1), a.id);
    } else if (b.art === 'paeckchen') {
      assert.equal(svg.klasse('paeckchen').length, b.paeckchen, a.id);
      assert.equal(p('hell'), b.paeckchen * b.je, a.id);
      assert.equal(p('voll'), b.einzeln ?? 0, a.id);
    } else if (b.art === 'zehnermaterial') {
      assert.equal(svg.klasse('platte').length, b.h ?? 0, a.id);
      assert.equal(svg.klasse('stange').length, b.z ?? 0, a.id);
      assert.equal(svg.klasse('wuerfel').length, b.e ?? 0, a.id);
      assert.equal(svg.klasse('weg').length, (b.weg?.h ?? 0) + (b.weg?.z ?? 0) + (b.weg?.e ?? 0), a.id);
    } else if (b.art === 'stellenwerttafel') {
      assert.equal(svg.klasse('plaettchen').length, b.plaettchen.reduce((x, y) => x + y, 0), a.id);
      for (const name of b.spalten) assert.ok(svg.texte().includes(name), `${a.id}: Spalte ${name}`);
    } else if (b.art === 'streifen') {
      // Das Ganze ist die Summe der Teile, und jede Zahl steht lesbar im Bild; die Unbekannte als Fragezeichen.
      assert.equal(b.teile.map(zahl).reduce((x, y) => x + y, 0), zahl(b.ganz), a.id);
      const texte = svg.texte().map((t) => t.replace(/\s/g, ''));
      for (const w of [b.ganz, ...b.teile]) assert.ok(texte.includes(lesbar(w)), `${a.id}: ${lesbar(w)} fehlt in ${texte}`);
      assert.equal(texte.filter((t) => t === '?').length, [b.ganz, ...b.teile].filter((w) => typeof w === 'object' && w.frage).length, a.id);
    } else if (b.art === 'strichliste') {
      // Je Zeile so viele Striche wie die Anzahl, und jeder fünfte liegt quer.
      const zeilen = svg.alle().filter((k) => k.tag === 'tr');
      assert.equal(zeilen.length, b.zeilen.length, a.id);
      b.zeilen.forEach((z, i) => {
        const st = zeilen[i].klasse('strich');
        assert.equal(st.length, z.anzahl, `${a.id}: ${z.name}`);
        if (!z.striche) assert.equal(st.filter((k) => k.attribute.class.includes('quer')).length, Math.floor(z.anzahl / 5), `${a.id}: ${z.name}`);
      });
    } else if (b.art === 'saeulen') {
      // Jede Säule ist genau so hoch (lang), wie ihr Wert über dem Anfang der Achse liegt: gleicher Maßstab für alle.
      const rects = svg.klasse('saeule'), werte = b.saeulen.filter((x) => typeof x.wert === 'number').map((x) => x.wert);
      assert.equal(rects.length, werte.filter((w) => w > (b.ab ?? 0)).length, a.id);
      const laenge = rects.map((r) => Number(r.attribute[b.liegend ? 'width' : 'height']));
      const mass = laenge.map((l, i) => l / (werte.filter((w) => w > (b.ab ?? 0))[i] - (b.ab ?? 0)));
      for (const x of mass) assert.ok(Math.abs(x - mass[0]) < 1e-6, `${a.id}: Maßstab ${mass}`);
      const texte = svg.texte();
      for (const x of b.saeulen) assert.ok(texte.includes(x.name), `${a.id}: ${x.name}`);
      assert.equal(texte.filter((t) => t === '?').length, b.saeulen.filter((x) => typeof x.wert === 'object').length, a.id);
    } else if (b.art === 'bilddiagramm') {
      // Ganze Bilder plus höchstens ein halbes je Zeile; dazu das eine Bild im Schlüssel.
      const ganz = b.zeilen.reduce((x, z) => x + (typeof z.wert === 'number' ? Math.floor(z.wert / b.je) : 0), 0);
      const halb = b.zeilen.filter((z) => typeof z.wert === 'number' && z.wert % b.je).length;
      assert.equal(svg.klasse('symbol').length, ganz + halb + 1, a.id);
      assert.equal(svg.klasse('halb').length, halb, a.id);
    } else if (b.art === 'schaetzbild') {
      // Kapitel 2: genau so viele Symbole, wie die Felder zusammen nennen. Das feste Raster hat eine Linie je Grenze.
      assert.equal(svg.klasse('symbol').length, b.felder.flat().reduce((x, y) => x + y, 0), a.id);
      if (b.raster === 'fest') assert.equal(svg.klasse('rasterlinien')[0].kinder.length, b.felder.length - 1 + b.felder[0].length - 1, a.id);
      assert.equal(svg.klasse('markiert').length, b.markiert ? 1 : 0, a.id);
    } else if (b.art === 'tafel') {
      // Kapitel 2: je Zeile eine Zelle je Spalte; Ziffern stehen lesbar da, Plättchen sind abgezählt.
      const zeilen = [b.werte, ...(b.weitere ?? [])], zellen = svg.alle().filter((k) => k.tag === 'td');
      assert.equal(zellen.length, zeilen.length * b.spalten.length, a.id);
      zeilen.flat().forEach((w, i) => {
        if (w == null || typeof w === 'object') return;
        if (b.plaettchen) assert.equal(zellen[i].alle().filter((k) => k.tag === 'circle').length, w, `${a.id}: Zelle ${i}`);
        else assert.equal(zellen[i].kinder.join(''), String(w), `${a.id}: Zelle ${i}`);
      });
    } else if (b.art === 'bruch') {
      // Kapitel 9 (ADR 0036): Jede Figur hat so viele Teile und so viele gefärbte Teile wie in der Aufgabe.
      const figuren = svg.klasse('bruchfigur');
      assert.equal(figuren.length, b.figuren.length, a.id);
      b.figuren.forEach((f, i) => {
        const je = f.form === 'rechteck' ? f.reihen * f.spalten : f.form === 'hundert' ? 100 : f.teile;
        assert.equal(figuren[i].klasse('bruchteil').length, je * (f.ganze ?? 1), a.id);
        assert.equal(figuren[i].klasse('voll').length, f.gefaerbt.length, a.id);
        assert.ok(f.gefaerbt.every((nr) => nr >= 0 && nr < je * (f.ganze ?? 1)), a.id);
      });
    } else if (b.art === 'zeichentafel') {
      assert.deepEqual(svg.alle().filter((k) => k.tag === 'th').map((k) => k.kinder.join('')), b.zeichen, a.id);
    } else if (b.art === 'vergleich') {
      const texte = svg.texte().map((t) => t.replace(/\s/g, ''));
      for (const w of [b.oben.wert, b.unten.wert]) assert.ok(texte.some((t) => t.includes(lesbar(w))), `${a.id}: ${lesbar(w)} fehlt in ${texte}`);
      assert.equal(Math.abs(zahl(b.oben.wert) - zahl(b.unten.wert)), zahl(b.unterschied), a.id);
    } else if (b.art === 'gitter') {
      // Kapitel 5: Karolinien, Punkte, Figuren, Linien und gefärbte Kästchen stehen genau so oft im Bild wie in der Aufgabe.
      const g = b;
      assert.equal(svg.klasse('karo').length, g.b + g.h + 2, a.id);
      assert.equal(svg.klasse('punkt').length, g.punkte?.length ?? 0, a.id);
      assert.equal(svg.klasse('figur').length, g.figuren?.length ?? 0, a.id);
      // Klasse 6 Kapitel 7 (ADR 0050): Im Schaubild kommen die Linienzüge dazu, und beide Achsennamen stehen im Bild.
      // Klasse 9 Kapitel 5 (ADR 0082): Jede Parabel ist mindestens ein Bogen (Linienzug der Klasse parabel).
      const boegen = svg.klasse('parabel').length;
      assert.ok(boegen >= (g.parabeln?.length ?? 0) && (boegen === 0) === !g.parabeln?.length, `${a.id}: Parabeln`);
      assert.equal(svg.klasse('linie').length, (g.linien?.length ?? 0) + (g.zuege?.length ?? 0) + boegen, a.id);
      assert.equal(svg.klasse('zug').length, (g.zuege?.length ?? 0) + boegen, a.id);
      if (g.skala) for (const n of [g.skala.x.name, g.skala.y.name]) assert.ok(svg.texte().includes(n), `${a.id}: Achsenname ${n} fehlt`);
      assert.equal(svg.klasse('zelle').length, g.zellen?.length ?? 0, a.id);
      assert.equal(svg.klasse('zentrum').length, g.zentrum ? 1 : 0, a.id);
      assert.equal(svg.klasse('achse').length, (g.achsen ? 2 : 0) + (g.linien ?? []).filter((l) => l.stil === 'achse').length, a.id);
      for (const p of g.punkte ?? []) if (p.n) assert.ok(svg.texte().includes(p.n), `${a.id}: Punkt ${p.n} ist nicht beschriftet`);
      // Klasse 7 (ADR 0043): Mit ursprung liegt der Nullpunkt im Gitter. Die Achsen tragen dann auch negative Zahlen mit echtem Minuszeichen.
      if (g.achsen && g.ursprung) { const links = g.ursprung[0] - (g.ursprung[0] % 2); assert.ok(svg.texte().includes(`−${links}`), `${a.id}: Achsenzahl −${links} fehlt`); }
      else if (g.achsen && g.skala) { const sk = g.skala.x, k = g.b - (g.b % (sk.jede ?? 1)), z = (k * sk.schritt).toFixed(sk.stellen ?? 0).replace('.', ','); assert.ok(svg.texte().includes(z), `${a.id}: Achsenzahl ${z} fehlt`); }
      else if (g.achsen) assert.ok(svg.texte().includes(String(g.b)) || g.b % 2 === 1, `${a.id}: Achsenzahl ${g.b} fehlt`);
    } else if (b.art === 'lineal') {
      // Jeder Millimeter hat einen Strich, jeder Zentimeter eine Zahl; die Strecke liegt auf dem Lineal.
      assert.equal(svg.klasse('mm').length, b.lang + 1, a.id);
      assert.equal(svg.klasse('cmzahl').length, Math.floor(b.lang / 10) + 1, a.id);
      assert.ok(b.von >= 0 && b.von < b.bis && b.bis <= b.lang, a.id);
      assert.equal(svg.klasse('strecke').length, 1, a.id);
    } else if (b.art === 'geld') {
      // Kapitel 6 (ADR 0033): jedes Stück genau einmal, Scheine ab 5 €.
      assert.equal(svg.klasse('schein').length + svg.klasse('muenzbild').length, b.stuecke.length, a.id);
      assert.equal(svg.klasse('schein').length, b.stuecke.filter((x) => x >= 500).length, a.id);
    } else if (b.art === 'uhr') {
      assert.equal(svg.klasse('uhr').length, b.uhren.length, a.id);
      assert.equal(svg.klasse('stundenzeiger').length, b.uhren.length, a.id);
      assert.equal(svg.klasse('minutenzeiger').length, b.uhren.length, a.id);
    } else if (b.art === 'waage') {
      assert.equal(svg.klasse('gewichtsstueck').length, b.gewichte.length + (b.linksDazu?.length ?? 0), a.id);
      assert.equal(svg.klasse('wiegegut').length, 1, a.id);
    } else if (b.art === 'karte') {
      assert.equal(svg.klasse('ort').length, b.orte.length, a.id);
      assert.equal(svg.klasse('cmzahl').length, b.lang / 10 + 1, a.id);
      assert.equal(svg.klasse('massstabsleiste').length, b.leiste ? 1 : 0, a.id);
      for (const o of b.orte) assert.ok(svg.texte().includes(o.n), `${a.id}: ${o.n}`);
    } else if (b.art === 'grundriss') {
      assert.equal(svg.klasse('massstabsleiste').length, b.leiste ? 1 : 0, a.id);
      assert.ok(svg.texte().some((t) => t.includes(b.name)), a.id);
    } else if (b.art === 'zeitleiste') {
      assert.equal(svg.klasse('bildfrage').length, 1, a.id);
      assert.equal(svg.texte().filter((t) => t.endsWith(' Uhr')).length, b.punkte.filter((x) => typeof x !== 'object').length, a.id);
    } else if (b.art === 'vergleichsbild') {
      assert.equal(svg.klasse('vergleich-klein').length, 1, a.id);
      assert.equal(svg.klasse('vergleich-gross').length, 1, a.id);
      assert.equal(svg.klasse('hilfslinie').length > 0, Boolean(b.hilfslinien), a.id);
    } else if (b.art === 'thermometer') {
      assert.equal(svg.klasse('glas').length, b.saeulen.length, a.id);
      assert.equal(svg.klasse('stand').length, b.saeulen.length, a.id);
      assert.equal(svg.klasse('name').length, b.saeulen.filter((t) => t.name).length, a.id);
      assert.equal(svg.klasse('skala').filter((k) => k.attribute.class.includes('null')).length, b.saeulen.length, `${a.id}: Die Null ist hervorgehoben`);
      assert.ok(svg.texte().includes('−10') || b.von > -10, `${a.id}: echtes Minuszeichen an der Skala`);
    } else if (b.art === 'kreisdiagramm') {
      // Klasse 6 Kapitel 8 (ADR 0058): ein Ausschnitt je Antwort, die Legende nennt jede Antwort.
      assert.equal(svg.klasse('ausschnitt').length, b.teile.length, a.id);
      const bildteil = svg.attribute?.role === 'img' ? svg : svg.alle().find((k) => k.attribute.role === 'img');
      for (const t of b.teile) assert.ok(bildteil.getAttribute('aria-label').includes(t.name), `${a.id}: ${t.name}`);
    } else if (b.art === 'streifendiagramm') {
      assert.equal(svg.klasse('abschnitt').length, b.teile.length, a.id);
    } else if (b.art === 'vieleck') {
      // Klasse 6 Kapitel 10 (ADR 0060): jede Höhe gestrichelt mit rechtem Winkel, jedes Maß und jeder Punktname als Text.
      assert.equal(svg.klasse('hoehe').length, (b.hoehen ?? []).length, a.id);
      // Eine Höhe mit winkel: false hat keine gezeichnete Grundseite und deshalb kein Zeichen für den rechten Winkel (ADR 0069).
      assert.equal(svg.klasse('rechterwinkel').length, (b.hoehen ?? []).filter((h) => h.winkel !== false).length, a.id);
      const texte = svg.texte();
      for (const m of [...(b.masse ?? []), ...(b.hoehen ?? [])]) assert.ok(texte.includes(m.frage ? '?' : m.text) || (!m.text && !m.frage), `${a.id}: Maß ${m.text}`);
      assert.equal(svg.klasse('skizzenhinweis').length, b.skizze ? 1 : 0, a.id);
    } else if (b.art === 'streckenbild') {
      // Klasse 7 Kapitel 3 (ADR 0061): ein Stück je Glied, jede Beschriftung als Text, Weggenommenes durchgestrichen.
      const stuecke = b.reihen.flatMap((r) => r.stuecke), texte = svg.texte();
      assert.equal(svg.klasse('stueck').length, stuecke.length, a.id);
      assert.equal(svg.klasse('wegstrich').length, stuecke.filter((x) => x.weg).length, a.id);
      assert.equal(svg.klasse('klammerlinie').length, b.reihen.filter((r) => r.gesamt).length, a.id);
      for (const x of stuecke) assert.ok(texte.includes(x.t), `${a.id}: Stück ${x.t}`);
      for (const r of b.reihen) if (r.name) assert.ok(texte.includes(r.name), `${a.id}: Reihe ${r.name}`);
    } else if (b.art === 'rechteckbild') {
      const texte = svg.texte();
      assert.equal(svg.klasse('stueck').length, b.teile.length, a.id);
      assert.equal(svg.klasse('umriss').length, 1, a.id);
      for (const t of b.teile) assert.ok(texte.includes(t.t) && (!t.innen || texte.includes(t.innen)), `${a.id}: Teil ${t.t}`);
      assert.ok(texte.includes(b.hoehe), `${a.id}: Höhe ${b.hoehe}`);
    } else if (b.art === 'plattenrand') {
      // Der Rand um ein Beet mit der Seite n hat 4n + 4 Platten, davon immer genau 4 Ecken.
      assert.equal(svg.klasse('platte').length, 4 * b.innen + 4, a.id);
      if (b.faerbung === 'ecken') assert.equal(svg.klasse('ecke').length, 4, a.id);
      if (b.faerbung === 'lang') assert.equal(svg.klasse('lang').length, 2 * (b.innen + 2), a.id);
      assert.ok(svg.texte().includes(String(b.name)), a.id);
    } else if (b.art === 'variablenfigur') {
      const texte = svg.texte();
      assert.equal(b.seiten.length, b.ecken.length, a.id);
      for (const t of b.seiten.filter(Boolean)) assert.ok(texte.includes(t), `${a.id}: Seite ${t}`);
      assert.equal(svg.klasse('skizzenhinweis').length, 1, a.id);
    } else if (b.art === 'termfeld') {
      // Klasse 8 Kapitel 1 (ADR 0068): ein Feld je Paar aus Breite und Höhe, jede Beschriftung als Text.
      const texte = svg.texte();
      assert.equal(svg.klasse('stueck').length, b.oben.length * b.links.length, a.id);
      assert.equal(svg.klasse('umriss').length, 1, a.id);
      for (const t of [...b.oben, ...b.links, ...(b.zellen ?? []).flat().filter(Boolean)]) assert.ok(texte.includes(t), `${a.id}: ${t}`);
    } else if (b.art === 'ungleichungsbild') {
      // Ein Grenzpunkt (voll bei ≤ und ≥), ein markierter Bereich, jede ganze Zahl beschriftet.
      const texte = svg.texte();
      assert.equal(svg.klasse('grenzpunkt').length, 1, a.id);
      assert.equal(svg.klasse('voll').length, b.voll ? 1 : 0, a.id);
      assert.equal(svg.klasse('bereich').length, 1, a.id);
      assert.ok(b.grenze > b.von && b.grenze < b.bis, a.id);
      for (let w = b.von; w <= b.bis; w++) assert.ok(texte.includes(String(w).replace('-', '−')), `${a.id}: ${w}`);
    } else if (b.art === 'viereckhaus') {
      // Klasse 7 Kapitel 5 (ADR 0063): 7 Felder, 8 Pfeile, ein offenes Feld zeigt ein Fragezeichen statt Name und Figur.
      const offen = b.offen ?? [], texte = svg.texte();
      assert.equal(svg.klasse('hausfeld').length, 7, a.id);
      assert.equal(svg.klasse('hauspfeil').length, 8, a.id);
      assert.equal(svg.klasse('hausfrage').length, offen.length, a.id);
      assert.equal(svg.klasse('hausform').length, 7 - offen.length, a.id);
      for (const n of offen) assert.ok(!texte.includes(n), `${a.id}: ${n} steht im offenen Feld`);
      assert.equal(svg.klasse('hauspfeil').filter((k) => k.attribute.class.includes('markiert')).length, (b.markiert ?? []).length, a.id);
    } else if (b.art === 'figur' && a.id.startsWith('7.5.')) {
      // Pfeilspitzen für parallele Seiten: je Seite so viele, wie im Bild steht. Jeder Winkel hat seinen Bogen oder sein Quadrat.
      assert.equal(svg.klasse('parpfeil').length, b.linien.reduce((n, l) => n + (l.par ?? 0), 0), a.id);
      assert.equal(svg.klasse('winkelbogen').length, (b.winkel ?? []).length, a.id);
      assert.equal(svg.klasse('masszahl').length, (b.masse ?? []).length, a.id);
    } else if (b.art === 'gleichungswaage') {
      // Klasse 7 Kapitel 4 (ADR 0062): je Säckchen x und je Gewicht ein Zeichen, Päckchen mehrfach, Weggenommenes durchgestrichen.
      const flach = (liste) => liste.flatMap((st) => (st?.paket ? Array.from({ length: st.paket }, () => st.inhalt).flat() : [st?.weg ?? st]));
      const alle = [...flach(b.links), ...flach(b.rechts)], texte = svg.texte();
      assert.equal(svg.klasse('saeckchen').length, alle.filter((x) => typeof x === 'string').length, a.id);
      assert.equal(svg.klasse('gewicht').length, alle.filter((x) => typeof x === 'number').length, a.id);
      assert.equal(svg.klasse('paket').length, [...b.links, ...b.rechts].reduce((n, x) => n + (x?.paket ?? 0), 0), a.id);
      assert.equal(svg.klasse('wegstrich').length, [...b.links, ...b.rechts].filter((x) => x?.weg != null).length, a.id);
      assert.equal(svg.klasse('schale').length, 2, a.id);
      for (const x of alle) assert.ok(texte.includes(String(x)), `${a.id}: Stück ${x}`);
    } else if (b.art === 'lupe') {
      // Zahlenstrahl mit Lupe (ADR 0047): ein Rahmen um den vergrößerten Schritt oben.
      assert.equal(svg.klasse('lupenrahmen').length, 1, a.id);
    } else if (b.art === 'einheitentafel') {
      const zeilen = [b.werte, ...(b.weitere ?? [])], zellen = svg.alle().filter((k) => k.tag === 'td');
      assert.equal(zellen.length, zeilen.length * b.spalten.length, a.id);
    }
  }
  for (const art of BILDARTEN) assert.ok(gezaehlt[art] > 0, `Keine Aufgabe mit Bildart ${art}`);
});

test('Streifenbild: Teile sind nach Größe geordnet breit, und kleine Teile bleiben lesbar', () => {
  const b = teilBreiten([90, 10], 300, 40);
  assert.equal(Math.round(b[0] + b[1]), 300);
  assert.ok(b[0] > b[1] && b[1] >= 40);
  const gleich = teilBreiten([25, 25], 200, 40);
  assert.equal(gleich[0], gleich[1]);
});
