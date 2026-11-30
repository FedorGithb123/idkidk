const { createHash } = require('node:crypto');
const { copyFileSync, mkdirSync, readFileSync, writeFileSync } = require('node:fs');
const path = require('node:path');

const source = path.join(__dirname, '../../docs');
const output = path.join(__dirname, '../dist');
const assets = ['questions.js', 'app.js', 'shots.css'];
let html = readFileSync(path.join(source, 'index.html'), 'utf8');

mkdirSync(output, { recursive: true });
for (const asset of assets) {
  const file = path.join(source, asset);
  const version = createHash('sha256').update(readFileSync(file)).digest('hex').slice(0, 12);
  copyFileSync(file, path.join(output, asset));
  const reference = new RegExp(`((?:src|href)=")${asset.replace('.', '\\.')}[^"]*"`);
  if (!reference.test(html)) throw new Error(`Missing HTML reference for ${asset}`);
  html = html.replace(reference, (_, prefix) => `${prefix}${asset}?v=${version}"`);
}
writeFileSync(path.join(output, 'index.html'), html);
