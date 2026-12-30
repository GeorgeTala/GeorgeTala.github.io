// Genera src/mundo.json, el mapa del mundo que usa el globo de Viajes.
//
// Fuente: Natural Earth 1:110m (dominio público), en TopoJSON vía el paquete world-atlas.
// Cambios: cada país queda con su código ISO de dos letras (CA, FR, ...) en lugar del numérico,
// se le asigna su continente y la Guayana Francesa se separa de Francia para que al marcar
// Francia no se ilumine Sudamérica.
//
// Uso, desde la carpeta del repositorio:
//   npm install world-atlas topojson-client i18n-iso-countries countries-list
//   node src/mundo.build.mjs
import fs from 'node:fs';
import { createRequire } from 'node:module';

const require = createRequire(import.meta.url);
const topo = JSON.parse(fs.readFileSync(require.resolve('world-atlas/countries-110m.json'), 'utf8'));
const { feature } = require('topojson-client');
const iso = require('i18n-iso-countries');
const { countries } = require('countries-list');

const out = [];
for (const g of topo.objects.countries.geometries) {
  const code = g.id ? iso.numericToAlpha2(g.id) : undefined;
  delete g.properties;
  g.id = code;
  if (code === 'FR' && g.type === 'MultiPolygon') {
    // polígonos de Francia al oeste de -30° = Guayana Francesa
    const west = g.arcs.filter(p => {
      const f = feature(topo, { type: 'Polygon', arcs: p });
      return f.geometry.coordinates[0].every(c => c[0] < -30);
    });
    if (west.length) {
      g.arcs = g.arcs.filter(p => !west.includes(p));
      out.push({ type: west.length === 1 ? 'Polygon' : 'MultiPolygon', arcs: west.length === 1 ? west[0] : west, id: 'GF' });
    }
  }
  out.push(g);
}
topo.objects.countries.geometries = out;

// continente de cada país: NA, SA, EU, AF, AS, OC, AN (Antártida)
const continents = {};
for (const g of out) {
  if (!g.id) continue;
  const c = countries[g.id];
  continents[g.id] = g.id === 'AQ' ? 'AN' : (c && (c.continent || (c.continents && c.continents[0]))) || '';
}
topo.continents = continents;

const file = new URL('./mundo.json', import.meta.url);
fs.writeFileSync(file, JSON.stringify(topo));
console.log('src/mundo.json:', out.length, 'países,', fs.statSync(file).size, 'bytes');
