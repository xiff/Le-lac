import { test } from 'node:test';
import assert from 'node:assert/strict';
import { page } from './scripts/pages.mjs';
import { SPOTS } from './spots.js';

test('page de plage : titre, adresse canonique, voisines et données structurées', () => {
  const vidy = SPOTS.find((s) => s.id === 'lausanne-vidy'), h = page(vidy);
  assert.match(h, /<title>Température de l’eau à Lausanne – Vidy aujourd’hui/);
  assert.match(h, /rel="canonical" href="https:\/\/monlac\.ch\/plage\/lausanne-vidy\/"/);
  assert.match(h, /href="\.\.\/lausanne-ouchy\/"/); // la plus proche figure parmi les voisines
  assert.equal((h.match(/data-eau=/g) || []).length, 4);
  assert.match(h, /"@type":"Beach"/);
  assert.match(h, /href="\.\.\/\.\.\/\?lang=fr&plage=lausanne-vidy"/);
});

test('page de plage en anglais : chemins un niveau plus bas, hreflang réciproques', () => {
  const vidy = SPOTS.find((s) => s.id === 'lausanne-vidy'), h = page(vidy, 'en');
  assert.match(h, /<html lang="en">/);
  assert.match(h, /<title>Water temperature at Lausanne – Vidy today · Lake Geneva/);
  assert.match(h, /rel="canonical" href="https:\/\/monlac\.ch\/plage\/lausanne-vidy\/en\/"/);
  assert.match(h, /hreflang="fr" href="https:\/\/monlac\.ch\/plage\/lausanne-vidy\/"/);
  assert.match(h, /href="\.\.\/\.\.\/lausanne-ouchy\/en\/"/);
  assert.match(h, /href="\.\.\/\.\.\/\.\.\/\?lang=en&plage=lausanne-vidy"/);
  assert.match(h, /src="\.\.\/\.\.\/plage\.js"/);
  assert.match(page(vidy), /hreflang="en" href="https:\/\/monlac\.ch\/plage\/lausanne-vidy\/en\/"/);
});

test('page Confidentialité : quatre langues, contact, services tiers, retour vers les autres langues', async () => {
  const { readFile } = await import('node:fs/promises');
  for (const [l, dir] of [['fr', ''], ['en', 'en/'], ['de', 'de/'], ['it', 'it/']]) {
    const h = await readFile(new URL(`./confidentialite/${dir}index.html`, import.meta.url), 'utf8');
    assert.match(h, new RegExp(`<html lang="${l}">`));
    for (const m of ['contact@monlac.ch', 'Open-Meteo', 'existenz.ch', 'GitHub', 'Cloudflare', 'hreflang="x-default"']) assert.ok(h.includes(m), `${l} : ${m}`);
  }
});

test('page Utilisation des images : quatre langues, contact, mention IA (cible de license dans les données structurées du blog)', async () => {
  const { readFile } = await import('node:fs/promises');
  for (const [l, dir] of [['fr', ''], ['en', 'en/'], ['de', 'de/'], ['it', 'it/']]) {
    const h = await readFile(new URL(`./images/${dir}index.html`, import.meta.url), 'utf8');
    assert.match(h, new RegExp(`<html lang="${l}">`));
    for (const m of ['contact@monlac.ch', 'SynthID', 'OpenStreetMap', `href="https://monlac.ch/images/${dir}"`]) assert.ok(h.includes(m), `${l} : ${m}`);
  }
});

test('sitemap : chaque adresse du blog a sa date de mise à jour', async () => {
  const { readFile } = await import('node:fs/promises');
  const s = await readFile(new URL('./sitemap.xml', import.meta.url), 'utf8');
  const blog = s.split('\n').filter((l) => l.includes('/blog/'));
  assert.ok(blog.length > 0);
  for (const l of blog) assert.match(l, /<lastmod>\d{4}-\d{2}-\d{2}<\/lastmod>/, l);
});
