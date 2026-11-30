// Reproducible, offline question generation from the checked-in historical dataset.
const fs = require('node:fs');
const path = require('node:path');
const root = path.resolve(__dirname, '..');
function csv(text) {
  const rows = []; let row = [], cell = '', quoted = false;
  for (let i = 0; i < text.length; i++) {
    const c = text[i];
    if (c === '"') { if (quoted && text[i + 1] === '"') { cell += '"'; i++; } else quoted = !quoted; }
    else if (!quoted && (c === ',' || c === '\n')) { row.push(cell.replace(/\r$/, '')); cell = ''; if (c === '\n') { rows.push(row); row = []; } }
    else cell += c;
  }
  if (cell || row.length) { row.push(cell); rows.push(row); }
  const headers = rows.shift();
  return rows.filter(r => r.length === headers.length).map(r => Object.fromEntries(headers.map((h, i) => [h, r[i]])));
}
const rows = csv(fs.readFileSync(path.join(root, 'data/all_seasons.csv'), 'utf8'));
let seed = 20261020;
function random() { seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0; return seed / 4294967296; }
function mix(values) { const a = [...values]; for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; }
const source = 'https://www.kaggle.com/datasets/justinas/nba-players-data';
const eligible = rows.filter(r => Number(r.gp) >= 40 && Number(r.pts) >= 8);
const seasons = new Map();
for (const r of eligible) { if (!seasons.has(r.season)) seasons.set(r.season, []); seasons.get(r.season).push(r); }
const players = new Map();
for (const r of eligible) { if (!players.has(r.player_name) || Number(r.pts) > Number(players.get(r.player_name).pts)) players.set(r.player_name, r); }
const prompts = new Set(), used = new Set(), bank = [[], [], [], [], []];
function add(tier, prompt, correct, wrong, explanation, facts) {
  if (prompts.has(prompt) || bank[tier].length >= 365 || facts.some(f => used.has(f))) return false;
  const distractors = mix([...new Set(wrong)].filter(v => v !== correct)).slice(0, 3);
  if (distractors.length !== 3) return false;
  const options = mix([correct, ...distractors]);
  bank[tier].push([prompt, options, options.indexOf(correct), explanation, source, { facts }]);
  prompts.add(prompt); facts.forEach(f => used.add(f)); return true;
}
const fact = (r, field) => `${r.player_name}|${r.season}|${field}`;
// Rookie: recognizable scorers and wide statistical gaps between choices.
for (const r of mix(eligible.filter(r => Number(r.pts) >= 20))) {
  const others = seasons.get(r.season).filter(p => Number(p.pts) <= Number(r.pts) - 8 && Number(p.pts) >= 8);
  add(0, `Who averaged ${Number(r.pts).toFixed(1)} points per game in the ${r.season} NBA regular season?`, r.player_name, others.map(p => p.player_name), `${r.player_name} averaged ${Number(r.pts).toFixed(1)} points across ${r.gp} regular-season games in ${r.season}. The other choices averaged at least 8 fewer points per game.`, [fact(r, 'pts')]);
}
// Starter: draft years of established rotation players; no season totals are reused.
for (const r of mix([...players.values()].filter(r => /^\d{4}$/.test(r.draft_year) && Number(r.pts) >= 12))) {
  const year = Number(r.draft_year);
  add(1, `In which year was ${r.player_name} selected in the NBA draft?`, String(year), [-4, -3, -2, -1, 1, 2, 3, 4].map(n => String(year + n)).filter(y => Number(y) >= 1947 && Number(y) <= 2019), `${r.player_name} was selected in the ${year} NBA draft, in round ${r.draft_round} at pick ${r.draft_number}.`, [`${r.player_name}|draft_year`]);
}
// All-Star: college basketball backgrounds, using actual colleges as distractors.
const colleges = [...new Set([...players.values()].map(r => r.college).filter(c => c && c !== 'None'))];
for (const r of mix([...players.values()].filter(r => r.college && r.college !== 'None'))) {
  add(2, `Which college is listed for ${r.player_name} in NBA player records?`, r.college, colleges, `${r.player_name}'s college is listed as ${r.college} in the historical player dataset.`, [`${r.player_name}|college`]);
}
// MVP: identify a player from a season's complete points/rebounds/assists line.
for (const r of mix(eligible.filter(r => Number(r.pts) >= 12))) {
  const fields = ['pts', 'reb', 'ast'];
  const line = fields.map(f => Number(r[f]).toFixed(1));
  const others = seasons.get(r.season).filter(p => p.player_name !== r.player_name && fields.some(f => Number(p[f]) !== Number(r[f])));
  add(3, `Who averaged ${line[0]} points, ${line[1]} rebounds and ${line[2]} assists in the ${r.season} NBA regular season?`, r.player_name, others.map(p => p.player_name), `${r.player_name} posted ${line[0]} points, ${line[1]} rebounds and ${line[2]} assists per game in ${r.season}, appearing in ${r.gp} games.`, fields.map(f => fact(r, f)));
}
// Legend: precise historical averages with close but distinct numerical choices.
for (const r of mix(eligible)) {
  for (const field of mix(['pts', 'reb', 'ast'])) {
    const label = { pts: 'points', reb: 'rebounds', ast: 'assists' }[field], value = Number(r[field]);
    if (value < 2) continue;
    const correct = value.toFixed(1);
    const wrong = [-2.1, -1.2, -.7, .7, 1.2, 2.1].map(n => (Math.round((value + n) * 10) / 10).toFixed(1)).filter(v => Number(v) >= 0);
    add(4, `How many ${label} per game did ${r.player_name} average in the ${r.season} NBA regular season (to one decimal place)?`, correct, wrong, `${r.player_name} averaged ${correct} ${label} per game over ${r.gp} appearances in the ${r.season} regular season.`, [fact(r, field)]);
  }
}
for (const [tier, questions] of bank.entries()) if (questions.length !== 365) throw Error(`Tier ${tier} only has ${questions.length} questions`);
const signatures = new Set();
for (const pool of bank) for (const q of pool) {
  const signature = q[0];
  if (signatures.has(signature) || new Set(q[1]).size !== 4) throw Error('Duplicate prompt or option');
  signatures.add(signature);
}
fs.writeFileSync(path.join(root, '../docs/questions.js'), '// Generated by scripts/build-questions.cjs. Historical NBA regular-season facts, 1996–2020.\nconst yearQuestionBank=' + JSON.stringify(bank) + ';\n');
console.log(`${signatures.size} unique questions generated; ${bank.map(p => p.length).join('/')} per difficulty tier.`);
