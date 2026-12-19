import { readFileSync, writeFileSync, readdirSync } from 'node:fs';

const file = readdirSync('/input')[0];
const rows = JSON.parse(readFileSync('/input/' + file, 'utf8'));

const seen = Object.create(null);
const names = [];
const flat = new Array(rows.length);

function walk(obj, prefix, out) {
  for (const k in obj) {
    const v = obj[k];
    const name = prefix ? prefix + '.' + k : k;
    if (v !== null && typeof v === 'object' && !Array.isArray(v)) {
      walk(v, name, out);
    } else {
      if (seen[name] === undefined) { seen[name] = 1; names.push(name); }
      out.push(name, v === null ? '' : typeof v === 'string' ? v : typeof v === 'object' ? JSON.stringify(v) : '' + v);
    }
  }
}

for (let i = 0; i < rows.length; i++) {
  const out = [];
  walk(rows[i], '', out);
  flat[i] = out;
}

names.sort();
const index = Object.create(null);
for (let i = 0; i < names.length; i++) index[names[i]] = i;
const n = names.length;
const quoteRe = /[",\n\r]/;
const esc = s => quoteRe.test(s) ? '"' + s.replaceAll('"', '""') + '"' : s;

const parts = [names.map(esc).join(','), '\n'];
for (let i = 0; i < flat.length; i++) {
  const cells = new Array(n);
  const out = flat[i];
  for (let j = 0; j < out.length; j += 2) cells[index[out[j]]] = esc(out[j + 1]);
  parts.push(cells.join(','), '\n');
}
writeFileSync('/output/' + file.replace(/\.in$/, '.out'), parts.join(''));
