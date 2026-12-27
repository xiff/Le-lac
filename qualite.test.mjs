import { test } from 'node:test';
import assert from 'node:assert/strict';
import { associer } from './scripts/qualite.mjs';

const f = (nom, lon, lat, quality, alert = '') => ({ geometry: { coordinates: [lon, lat] }, properties: { name: nom, quality, alert } });
test('association à la plage CIPEL la plus proche', () => {
  const spots = [{ id: 'a', lat: 46.2105, lon: 6.1556 }, { id: 'b', lat: 46.40, lon: 6.59 }];
  const r = associer([
    f('Bains des P&acirc;quis &#8211; Genève', 6.1560, 46.2110, 'Eau de qualité excellente à bonne'),
    f('Loin', 6.30, 46.30, 'Eau de mauvaise qualité - ne pas se baigner'),
    f('Évian', 6.5905, 46.4005, 'Eau pouvant être momentanément polluée', 'Plage réouverte'),
  ], spots);
  assert.equal(r.a.qualite, 1);
  assert.match(r.a.plage, /– Genève/);
  assert.deepEqual(r.b, { plage: 'Évian', qualite: 3, alerte: 'Plage réouverte' });
  assert.equal(associer([f('Loin', 6.30, 46.30, 'Eau de qualité excellente à bonne')], spots).a, undefined);
});

import { fusionner, classeGe } from './scripts/qualite.mjs';
test('analyses genevoises prioritaires sur la CIPEL', () => {
  assert.equal(classeGe('Bonne'), 1); assert.equal(classeGe('Moyenne'), 2);
  assert.equal(classeGe('Peut être momentanément polluée'), 3); assert.equal(classeGe('Baignade interdite'), 4);
  const spots = [{ id: 'a', lat: 46.2105, lon: 6.1556 }, { id: 'b', lat: 46.40, lon: 6.59 }];
  const cipel = { a: { plage: 'CIPEL A', qualite: 1 }, b: { plage: 'CIPEL B', qualite: 1 } };
  const ge = [{ geometry: { coordinates: [6.1560, 46.2110] }, properties: { NOM_PLAGE: 'Pâquis', QUALITE: 'Moyenne', MISE_A_JOUR: '01-09-2026' } }];
  const r = fusionner(cipel, ge, spots);
  assert.deepEqual(r.a, { plage: 'Pâquis', qualite: 2, source: 'ge', date: '01-09-2026' });
  assert.deepEqual(r.b, cipel.b);
});

test('la Savonnière (785 m, commune voisine) ne vaut pas pour Corsier-Port', () => {
  const spots = [{ id: 'corsier-port', lat: 46.2668, lon: 6.2106 }];
  assert.deepEqual(associer([f('La Savonnière', 6.200996, 46.264789, 'Eau de qualité excellente à bonne')], spots), {});
  assert.deepEqual(fusionner({}, [{ geometry: { coordinates: [6.200897, 46.264509] }, properties: { NOM_PLAGE: 'Plage de la Savonnière', QUALITE: 'Bonne', MISE_A_JOUR: '31-08-2026' } }], spots), {});
});
