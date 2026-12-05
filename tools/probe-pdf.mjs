// Probeprüfung Klasse 10 (ADR 0099): Druckfassungen als PDF, je Prüfung eine Aufgabenfassung und eine Lösungsfassung.
// Es werden dieselben Bausteine benutzt wie im Lehrer-Dashboard (src/lehrer/probedruck.js) und dieselben Bilder wie bei den Kindern.
// Aufruf: node tools/probe-pdf.mjs [Ordner]   (Standard build/probepruefung; braucht esbuild und Playwright)
import { build } from 'esbuild';
import { readFileSync, writeFileSync, mkdirSync } from 'node:fs';
import { createRequire } from 'node:module';

const wurzel = new URL('../', import.meta.url);
const ordner = process.argv[2] ?? new URL('build/probepruefung', wurzel).pathname;
const pool = JSON.parse(readFileSync(new URL('aufgabenpool/klasse-10.json', wurzel), 'utf8'));
const eingang = `
import stil from './src/schueler/stil.css';
import { h } from './src/schueler/dom.js';
import { probeDruck, PROBEDRUCK_STIL } from './src/lehrer/probedruck.js';
window.drucke = (pruefung, loesung, minuten) => {
  document.head.append(h('style', {}, stil.replace(/^body \\{[^}]*\\}$/m, '') + PROBEDRUCK_STIL));
  document.body.replaceChildren(probeDruck(pruefung, { loesung, minuten }));
};`;
const ergebnis = await build({ stdin: { contents: eingang, resolveDir: wurzel.pathname, loader: 'js' }, bundle: true, format: 'iife', write: false,
  loader: { '.css': 'text' }, define: { MK_VERSION: JSON.stringify({ nummer: '0', datum: '', schueler: [], lehrkraft: [] }) }, logLevel: 'warning' });
mkdirSync(ordner, { recursive: true });
const html = `<!doctype html><html lang="de"><head><meta charset="utf-8"><title>Probeprüfung</title><style>body{margin:0;background:#fff}</style></head><body><script>${ergebnis.outputFiles[0].text}</script></body></html>`;
writeFileSync(`${ordner}/probedruck.html`, html);

const { chromium } = createRequire(import.meta.url)('playwright');
const browser = await chromium.launch();
const seite = await browser.newPage();
const fehler = [];
seite.on('pageerror', (e) => fehler.push(e.message));
await seite.goto(`file://${ordner}/probedruck.html`);
for (const p of pool.probepruefungen) for (const loesung of [false, true]) {
  await seite.evaluate(([pr, l, m]) => window.drucke(pr, l, m), [p, loesung, pool.probezeiten]);
  const datei = `${ordner}/Probepruefung-${p.id.slice(1)}${loesung ? '-Loesungen' : ''}.pdf`;
  await seite.pdf({ path: datei, format: 'A4', margin: { top: '14mm', bottom: '16mm', left: '14mm', right: '14mm' }, printBackground: true,
    displayHeaderFooter: true, headerTemplate: '<span></span>', footerTemplate: `<div style="font-size:8pt;width:100%;text-align:center;color:#666">${p.titel}${loesung ? ' · Lösungen' : ''} · Seite <span class="pageNumber"></span> von <span class="totalPages"></span></div>` });
  console.log(datei);
}
await browser.close();
if (fehler.length) throw new Error(fehler.join('\n'));
