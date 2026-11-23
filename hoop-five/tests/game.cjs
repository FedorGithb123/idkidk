const fs = require('node:fs');
const vm = require('node:vm');
const assert = require('node:assert/strict');
let now = Date.parse('2026-10-20T04:59:59Z');
class Clock extends Date {
  constructor(...args) { super(...(args.length ? args : [now])); }
  static now() { return now; }
}
const elements = new Map(), storage = new Map();
function element() { return { innerHTML: '', textContent: '', dataset: {}, setAttribute() {}, classList: { toggle() {} }, style: {}, showModal() {}, close() {} }; }
const context = {
  Date: Clock, Math, JSON, String, Number, Infinity, setInterval() {}, requestAnimationFrame() {}, TextEncoder, crypto: require('node:crypto').webcrypto,
  location: { origin: 'http://localhost:3000' }, navigator: {},
  localStorage: { getItem: key => storage.get(key), setItem: (key, value) => storage.set(key, value) },
  document: {
    addEventListener() {},
    getElementById(id) { if (!elements.has(id)) elements.set(id, element()); return elements.get(id); },
    querySelectorAll: () => [], querySelector: () => element(),
  },
};
vm.createContext(context);
const source = fs.readFileSync(require('node:path').join(__dirname, '../dist/app.js'), 'utf8').replace(/const ownerKeyHash='[^']+'/, "const ownerKeyHash='" + require('node:crypto').createHash('sha256').update('test-owner-secret').digest('hex') + "'");
vm.runInContext(fs.readFileSync(require('node:path').join(__dirname, '../dist/questions.js'), 'utf8'), context);
vm.runInContext(source, context);
const run = text => vm.runInContext(text, context);
assert.equal(run('view'), 'home');
assert.equal(elements.get('homeView').hidden, false);
assert.equal(elements.get('gameView').hidden, true);
assert.ok(!storage.has('hoop5:2026-10-19'));
run('tick()');
assert.ok(!storage.has('hoop5:2026-10-19'));
run('setup()');
assert.equal(run('view'), 'game');
assert.equal(elements.get('homeView').hidden, true);
assert.equal(elements.get('homeNav').hidden, true);
function finish() { run(`for(let i=state.index;i<5;i++){if(state.answers[i]===undefined){selected=questions[i][2];render();$('submit').onclick()}$('submit').onclick()}`); }
assert.equal(run('day'), '2026-10-19');
assert.equal(run('countdownText()'), '00:00:01');
run(`selected=questions[0][2];render();$('submit').onclick()`);
const dailyQuestions = run('JSON.stringify(questions)');
for (const difficulty of ['easy', 'medium', 'hard']) {
  run(`setup('${difficulty}')`);
  assert.equal(run('questions.length'), 5);
  assert.equal(run('new Set(questions.map(q=>q[0])).size'), 5);
  assert.ok(run('questions.every(q=>practicePools[mode].some(p=>p[0]===q[0]))'));
  const practiceQuestions = run('JSON.stringify(questions)');
  run(`selected=questions[0][2];render();$('submit').onclick()`);
  run(`setup('daily');setup('${difficulty}')`);
  assert.equal(run('JSON.stringify(questions)'), practiceQuestions);
  assert.equal(run('state.answers.length'), 1);
  finish();
  assert.equal(run('score()'), 5);
  assert.equal(run('stats.played'), 0);
  assert.match(elements.get('question').innerHTML, /Play another five/);
  assert.ok(!elements.get('question').innerHTML.includes('id="resultCountdown"'));
  elements.get('playMore').onclick();
  assert.equal(run('state.index'), 0);
  assert.equal(run('state.answers.length'), 0);
}
run(`setup('archive','2026-10-18')`);
const archiveQuestions = run('JSON.stringify(questions)');
finish();
assert.equal(run('stats.played'), 0);
assert.ok(storage.has('hoop5:2026-10-18'));
assert.match(elements.get('archiveList').innerHTML, /5\/5 · Completed/);
run(`setup('daily')`);
assert.equal(run('state.answers.length'), 1);
assert.equal(run('JSON.stringify(questions)'), dailyQuestions);
finish();
assert.equal(run('stats.played'), 1);
assert.match(elements.get('question').innerHTML, /Play again in/);
run(`setup('archive','2026-10-18')`);
assert.equal(run('state.index'), 5);
assert.equal(run('JSON.stringify(questions)'), archiveQuestions);
elements.get('playMore').onclick();
assert.equal(run('state.index'), 0);
assert.equal(run('JSON.stringify(questions)'), archiveQuestions);
for (const date of ['2026-10-19', '2027-01-01', '2026-10-13', 'not-a-date', '2026-02-30']) {
  run(`setup('archive', '${date}')`);
  assert.equal(run('day'), '2026-10-18');
}
now += 1000;
run('tick()');
assert.equal(run('mode'), 'archive');
assert.equal(run('day'), '2026-10-18');
run(`setup('daily')`);
assert.equal(run('day'), '2026-10-20');
assert.equal(run('state.index'), 0);
assert.equal(elements.get('countdown').textContent, '24:00:00');
finish();
assert.equal(run('stats.played'), 2);
assert.equal(run('stats.streak'), 2);
run(`setup('daily')`);
assert.equal(run('stats.played'), 2);
now += 86400000;
run('tick()');
assert.equal(run('day'), '2026-10-21');
assert.equal(run('state.index'), 0);
console.log('PASS: all practice difficulties, distinct questions, mode switching, saved progress, archive selection and replay, invalid dates, independent daily statistics, streaks, and midnight EST reset.');

// Every day in a full year gets five distinct questions; the old archive is stable.
assert.equal(run('bank.reduce((sum,pool)=>sum+pool.length,0)'), 1825);
assert.equal(run('legacyBank.reduce((sum,pool)=>sum+pool.length,0)'), 35);
const seen = new Set();
for (let offset = 0; offset < 365; offset++) {
  const date = new Date(Date.parse('2026-10-20') + offset * 86400000).toISOString().slice(0, 10);
  const daily = JSON.parse(run(`JSON.stringify(dailyQuestionsFor('${date}'))`));
  assert.equal(daily.length, 5);
  for (const question of daily) {
    assert.ok(!seen.has(question[0]), `Repeated daily question: ${date}`);
    seen.add(question[0]);
    assert.equal(new Set(question[1]).size, 4);
    assert.ok(Number.isInteger(question[2]) && question[2] >= 0 && question[2] < 4);
  }
}
assert.equal(seen.size, 1825);
assert.equal(run(`JSON.stringify(dailyQuestionsFor('2026-10-19'))`), dailyQuestions);
assert.equal(run(`JSON.stringify(dailyQuestionsFor('2026-10-18'))`), archiveQuestions);
console.log('PASS: 1,825 unique daily questions across 365 days, four distinct answer options, and stable historical archive.');

// Persisted deadlines: selection and page reloads never restart the shot clock.
assert.equal(elements.get('questionTimer').textContent, '15');
run('selected=questions[0][2];render()');
now+=14000;run('tick()');
assert.equal(elements.get('questionTimer').textContent, '01');
run('setup()');
assert.equal(elements.get('questionTimer').textContent, '01');
now+=1000;
// Reject a lock-in at the deadline even before the next interval tick.
run('selected=questions[0][2];$("submit").onclick()');
assert.equal(run('state.answers[0]'), -1);
assert.equal(run('score()'), 0);
assert.match(elements.get('question').innerHTML, /Time’s up/);
run('$("submit").onclick()');
assert.equal(run('state.index'), 1);
assert.equal(elements.get('questionTimer').textContent, '15');
now+=5000;run('setup("easy");setup("daily")');
assert.equal(elements.get('questionTimer').textContent, '10');
const before=run('JSON.stringify(state)');
assert.equal(run('ownerResetFrom(0)'), false);
assert.equal(run('JSON.stringify(state)'), before);
now+=10000;run('tick()');
assert.equal(run('state.answers[1]'), -1);
finish();
assert.equal(run('score()'), 3);
const seasonBeforeReset=JSON.parse(run('JSON.stringify(stats)'));
(async()=>{
 assert.equal(await run('unlockOwner("wrong-key")'), false);
 assert.equal(run('ownerResetFrom(0)'), false);
 assert.equal(await run('unlockOwner("test-owner-secret")'), true);
 assert.equal(run('ownerResetFrom(1)'), true);
 assert.equal(run('state.index'), 1);
 assert.equal(run('state.answers.length'), 1);
 assert.equal(run('state.answers[0]'), -1);
 assert.equal(elements.get('questionTimer').textContent, '15');
 assert.equal(run('stats.played'), seasonBeforeReset.played-1);
 assert.equal(run('stats.total'), seasonBeforeReset.total-3);
 finish();
 assert.equal(run('stats.played'), seasonBeforeReset.played);
 assert.equal(run('stats.total'), seasonBeforeReset.total+1);
 assert.equal(run('ownerResetFrom(0)'), true);
 assert.equal(run('state.answers.length'), 0);
 assert.equal(run('state.deadlines.length'), 1);
 assert.equal(elements.get('questionTimer').textContent, '15');
 run('ownerUnlocked=false');
 assert.equal(run('ownerResetFrom(0)'), false);
 assert.ok(!source.includes('resetToday'));
 run('showHome()');
 assert.equal(run('view'),'home');
 assert.equal(elements.get('homeView').hidden,false);
 assert.equal(elements.get('gameView').hidden,true);
 assert.equal(elements.get('homeNav').hidden,false);
 assert.match(elements.get('dailyPlay').textContent,/Continue daily/);
 const savedDeadline=run('state.deadlines[0]');
 now+=5000;run('tick()');
 assert.equal(run('view'),'home');
 assert.equal(run('state.deadlines[0]'),savedDeadline);
 run('setup()');assert.equal(elements.get('questionTimer').textContent,'10');
 run('showHome()');
 assert.equal(elements.get('archivePanel').hidden,true);
 elements.get('archiveToggle').onclick();
 assert.equal(elements.get('archivePanel').hidden,false);
 assert.equal(run('view'),'home');
 elements.get('archiveToggle').onclick();
 assert.equal(elements.get('archivePanel').hidden,true);
 console.log('PASS: homepage starts without a timer, focused game view, return-home navigation, resumable deadlines, and browsing archive without starting a game.');
 console.log('PASS: 15-second deadlines, late submissions rejected, timeout scoring, reload/mode-switch persistence, private-key validation, locked reset controls, and score/streak correction after resets.');
})().catch(error=>{console.error(error);process.exitCode=1});
