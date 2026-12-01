import { test } from 'node:test';
import assert from 'node:assert/strict';
import { baignade, paddle, voile, hiver, estBise } from './score.js';

const calme = { eau: 23, air: 28, vent: 5, rafales: 8, dir: 200, code: 0 };

test('été calme : baignade et paddle parfaits, pas de voile', () => {
  assert.equal(baignade(calme), 3);
  assert.equal(paddle(calme), 3);
  assert.equal(voile(calme), 0);
  assert.equal(hiver(calme), 0);
});

test('bise forte : paddle non, voile parfait', () => {
  const bise = { ...calme, vent: 30, rafales: 45, dir: 45 };
  assert.ok(estBise(bise));
  assert.equal(paddle(bise), 0);
  assert.equal(voile(bise), 3);
  assert.equal(baignade(bise), 1);
});

test('orage : tout à zéro', () => {
  const orage = { ...calme, code: 95 };
  for (const f of [baignade, paddle, voile, hiver]) assert.equal(f(orage), 0);
});

test('hiver calme : bain d’hiver parfait', () => {
  assert.equal(hiver({ eau: 8, air: 3, vent: 6, rafales: 10, dir: 200, code: 3 }), 3);
});

import { verdict } from './score.js';
test('verdict : orage, bise, paddle, terrasse', () => {
  assert.match(verdict({ ...calme, code: 96 }).titre, /Orage/);
  assert.match(verdict({ ...calme, eau: 16, vent: 45, rafales: 60, dir: 45 }).titre, /bise/);
  assert.equal(verdict({ ...calme, eau: 16, vent: 22, rafales: 30, dir: 45 }).act, 'voile');
  assert.equal(verdict(calme).act, 'baignade');
  assert.equal(verdict({ ...calme, eau: 15, air: 12, vent: 4, rafales: 26, code: 63 }).sortir, true);
});

import { saison } from './score.js';
test('saison de bain d’hiver', () => {
  assert.equal(saison(new Date(2026, 10, 7)), '2026-2027');
  assert.equal(saison(new Date(2027, 1, 14)), '2026-2027');
  assert.equal(saison(new Date(2027, 8, 1)), '2027-2028');
});

import { lire, hiver as hiverNote } from './score.js';
test('lecture défensive des données météo', () => {
  const cur = { temperature_2m: 12, wind_speed_10m: 8, wind_gusts_10m: null, wind_direction_10m: 230, weather_code: 3 };
  assert.equal(lire(cur, null, 9).rafales, 12); // rafales estimées, pas 0
  assert.equal(lire({ ...cur, temperature_2m: undefined }, null, 9), null);
  assert.equal(lire({ temperature_2m: [1, 2], wind_speed_10m: [3] }, 1, null), null); // heure tronquée
  assert.equal(lire({ ...cur, temperature_2m: '12.5' }, null, NaN).air, 12.5);
  assert.equal(lire(cur, null, NaN).eau, null);
  assert.equal(hiverNote({ ...lire(cur, null, null) }), 0); // eau inconnue : pas de promesse
});

test('verdict : canicule, eau très chaude, gel', () => {
  assert.match(verdict({ ...calme, air: 33 }).titre, /Canicule/);
  assert.match(verdict({ ...calme, eau: 26 }).titre, /presque un bain/);
  assert.match(verdict({ eau: 7, air: -3, vent: 5, rafales: 9, dir: 200, code: 3, mois: 1 }).titre, /gèle/);
});

import { PHRASES as PH } from './score.js';
test('verdict et phrases en anglais', () => {
  assert.match(verdict(calme, 'en').titre, /In you go: the water’s 23°/);
  assert.match(verdict({ ...calme, code: 96 }, 'en').titre, /Storm/);
  for (const id of Object.keys(PH.fr)) assert.equal(PH.en[id].length, PH.fr[id].length);
});

test('qualité CIPEL : mauvaise = pas de baignade, polluée = bof au mieux', () => {
  assert.equal(baignade({ ...calme, qualite: 4 }), 0);
  assert.equal(baignade({ ...calme, qualite: 3 }), 1);
  assert.equal(baignade({ ...calme, qualite: 1 }), 3);
  assert.equal(hiver({ eau: 8, air: 3, vent: 6, rafales: 10, dir: 200, code: 3, qualite: 4 }), 0);
  assert.equal(paddle({ ...calme, qualite: 4 }), 3); // le paddle ne se boit pas
});

import { estHiver, cle, ACTIVITES as ACTS, qualiteRecente } from './score.js';
test('une seule case : bain d’hiver d’octobre à mai sous 15°', () => {
  const b = ACTS.find((a) => a.id === 'baignade');
  assert.equal(ACTS.length, 3);
  assert.equal(estHiver({ eau: 12, mois: 11 }), true);
  assert.equal(estHiver({ eau: 12, mois: 7 }), false);   // juillet : baignade froide, pas bain d'hiver
  assert.equal(estHiver({ eau: 16, mois: 1 }), false);
  assert.equal(cle(b, { eau: 9, mois: 2 }), 'hiver');
  assert.equal(b.note({ eau: 8, air: 3, vent: 6, rafales: 10, dir: 200, code: 3, mois: 12 }), 3); // note bain d'hiver
  assert.equal(b.note({ ...calme, eau: 12, mois: 7 }), 0); // note baignade en été
  assert.match(verdict({ eau: 9, air: 5, vent: 5, rafales: 9, dir: 200, code: 3, mois: 11 }).titre, /braves/);
});
test('qualité affichée seulement si l’analyse a moins de 30 jours', () => {
  const now = Date.UTC(2026, 10, 8);
  assert.equal(qualiteRecente({ qualite: 1, date: '01-09-2026' }, now), null);
  assert.equal(qualiteRecente({ qualite: 1, date: '20-10-2026' }, now)?.qualite, 1);
  assert.equal(qualiteRecente({ qualite: 1, plage: 'CIPEL' }, now), null); // classement annuel sans date
});

test('verdict : une autre variante à chaque tirage', () => {
  const c = { eau: 12, air: 6, vent: 4, rafales: 8, dir: 200, code: 1, mois: 11 };
  const vus = new Set([0, 1, 2, 3, 4].map((i) => verdict(c, 'fr', i).titre));
  assert.equal(vus.size, 5);
  for (const t of vus) assert.match(t, /12°/);
  assert.notEqual(verdict(c, 'en', 7).titre, verdict(c, 'en', 8).titre);
  assert.ok(verdict(c, 'fr', -3).titre); // entier négatif accepté
});

import { kite, wakeboard, wakesurf, TOUTES } from './score.js';
test('kite, wakeboard, wakesurf', () => {
  const base = { eau: 18, air: 20, dir: 200, code: 1 };
  assert.equal(kite({ ...base, vent: 28, rafales: 35 }), 3);
  assert.equal(kite({ ...base, vent: 28, rafales: 52 }), 2); // rafales irrégulières
  assert.equal(kite({ ...base, vent: 5, rafales: 8 }), 0);
  assert.equal(wakesurf({ ...base, vent: 4, rafales: 8 }), 3);
  assert.equal(wakesurf({ ...base, vent: 12, rafales: 22 }), 1);
  assert.equal(wakeboard({ ...base, vent: 12, rafales: 22 }), 2);
  const venteux = { ...base, vent: 28, rafales: 35 };
  assert.equal(verdict(venteux, 'fr', 0, TOUTES.filter((a) => ['baignade', 'kite'].includes(a.id))).act, 'kite');
  assert.notEqual(verdict(venteux).act, 'kite'); // pas activé : jamais proposé
});

import { windsurf, foil, bateau, ski } from './score.js';
test('windsurf, foil (downwind de bise), bateau, ski nautique', () => {
  const base = { eau: 18, air: 20, dir: 200, code: 1 };
  assert.equal(windsurf({ ...base, vent: 30, rafales: 45 }), 3);
  assert.equal(windsurf({ ...base, vent: 8, rafales: 12 }), 0);
  assert.equal(foil({ ...base, vent: 15, rafales: 20 }), 3);
  assert.equal(foil({ ...base, vent: 2, rafales: 4 }), 1); // pump foil
  assert.equal(foil({ ...base, dir: 45, vent: 40, rafales: 55 }), 3); // grosse bise : downwind
  assert.equal(bateau({ ...base, vent: 5, rafales: 10 }), 3);
  assert.equal(bateau({ ...base, dir: 45, vent: 30, rafales: 38 }), 1); // bise forte
  assert.equal(ski({ ...base, vent: 12, rafales: 22 }), wakeboard({ ...base, vent: 12, rafales: 22 }));
});

test('la nuit : réservé au jour pour les sports interdits de nuit, prudence pour paddle et foil, baignade/voile/bateau inchangés', async () => {
  const { lire, TOUTES, NUIT, phrase, verdict } = await import('./score.js');
  const mesure = { temperature_2m: 20, wind_speed_10m: 25, wind_gusts_10m: 30, wind_direction_10m: 200, weather_code: 0 };
  const jour = lire({ ...mesure, is_day: 1 }, null, 18), nuit = lire({ ...mesure, is_day: 0 }, null, 18), inconnu = lire(mesure, null, 18);
  assert.equal(jour.jour, true); assert.equal(nuit.jour, false);
  assert.equal(inconnu.jour, true, 'is_day absent : on suppose le jour, on ne bloque rien sans information');
  for (const a of TOUTES) {
    if (NUIT[a.id]) { assert.equal(a.note(nuit), 0, a.id + ' la nuit'); assert.equal(a.note(jour), a.note(inconnu), a.id + ' le jour'); }
    else assert.equal(a.note(nuit), a.note(jour), a.id + ' ne dépend pas de la nuit');
  }
  assert.deepEqual(Object.keys(NUIT).sort(), ['foil', 'kite', 'paddle', 'wakeboard', 'wakesurf', 'ski', 'windsurf'].sort());
  const kite = TOUTES.find((a) => a.id === 'kite'), baignade = TOUTES.find((a) => a.id === 'baignade');
  for (const L of ['fr', 'en', 'de', 'it']) {
    assert.notEqual(phrase(kite, nuit, 0, L), phrase(kite, jour, 0, L));
    assert.equal(phrase(baignade, nuit, 2, L), phrase(baignade, jour, 2, L));
    assert.match(verdict(nuit, L, 0).titre, /\S/); assert.equal(verdict(nuit, L, 0).act, null);
  }
});
