const assert=require('node:assert/strict'),fs=require('node:fs'),path=require('node:path'),vm=require('node:vm');
const root=path.join(__dirname,'..');
// Parse the CSV independently to audit every generated correct answer and distractor.
const lines=fs.readFileSync(path.join(root,'data/all_seasons.csv'),'utf8').trim().split('\n');
function parse(line){const result=[];let cell='',inside=false;for(let i=0;i<line.length;i++){const c=line[i];if(c==='"'){if(inside&&line[i+1]==='"'){cell+='"';i++}else inside=!inside}else if(c===','&&!inside){result.push(cell);cell=''}else cell+=c}result.push(cell);return result}

const header=parse(lines.shift());const rows=lines.map(line=>Object.fromEntries(parse(line).map((value,i)=>[header[i],value])));
const ctx=vm.createContext({});vm.runInContext(fs.readFileSync(path.join(root,'../docs/questions.js'),'utf8'),ctx);
const bank=JSON.parse(vm.runInContext('JSON.stringify(yearQuestionBank)',ctx));
const usedFacts=new Set(),prompts=new Set();let count=0;
for(const [tier,pool] of bank.entries()){
 assert.equal(pool.length,365);
 for(const q of pool){
  count++;const [prompt,options,index,explanation,source,metadata]=q,answer=options[index];
  assert.ok(!prompts.has(prompt));prompts.add(prompt);assert.equal(new Set(options).size,4);assert.ok(explanation.length>20);assert.ok(source.startsWith('https://www.kaggle.com/'));
  for(const fact of metadata.facts){assert.ok(!usedFacts.has(fact),`Repeated answer fact: ${fact}`);usedFacts.add(fact)}
  const [name,season,field]=metadata.facts[0].split('|');
  if(tier===0||tier===3){
   const row=rows.find(r=>r.player_name===name&&r.season===season);assert.ok(row);assert.equal(answer,name);
   const fields=tier===0?['pts']:['pts','reb','ast'];
   for(const f of fields)assert.ok(prompt.includes(Number(row[f]).toFixed(1)));
   for(const wrong of options.filter(v=>v!==answer)){
    const other=rows.find(r=>r.player_name===wrong&&r.season===season);assert.ok(other);
    if(tier===0)assert.ok(Number(other.pts)<=Number(row.pts)-8);
    else assert.ok(fields.some(f=>Number(other[f])!==Number(row[f])));
   }
  }else if(tier===1||tier===2){
   const f=tier===1?'draft_year':'college';assert.ok(rows.some(r=>r.player_name===name&&r[f]===answer));
  }else{
   const row=rows.find(r=>r.player_name===name&&r.season===season);assert.ok(row);assert.equal(answer,Number(row[field]).toFixed(1));assert.ok(prompt.includes(season));
  }
 }
}
assert.equal(count,1825);console.log(`PASS: ${count} unique sourced questions, correct answers and distractors audited against historical data; no reused answer facts.`);
